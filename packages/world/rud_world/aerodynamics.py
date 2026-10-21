"""Air loads on a slender booster and its grid fins: packages/sim/src/aerodynamics.ts.

The mission supplies its body's shape and puts the loads together (Falcon 9 with legs and a lattice of four fins
seen as two pairs, Super Heavy with four fins mixed one by one); the physics shared by both lives here.
"""

import jax
import jax.numpy as jnp

SLICES = 8  # slices the body is summed over for the slender-body side load


def smoothstep(x: jax.Array) -> jax.Array:
    """0 below 0, 1 above 1, an S-curve between."""
    c = jnp.clip(x, 0.0, 1.0)
    return c * c * (3 - 2 * c)


def drag_rise(mach: jax.Array) -> jax.Array:
    """Drag relative to subsonic: it climbs 60% through the transonic range, M 0.75 to 1.1 (dragRise)."""
    return 1 + 0.6 * smoothstep((mach - 0.75) / 0.35)


def fin_choke(mach: jax.Array) -> jax.Array:
    """Grid fin effectiveness relative to subsonic: the cells choke near Mach 1 and lose half their bite (finChoke)."""
    return 1 - 0.5 * smoothstep((mach - 0.75) / 0.15) * (1 - smoothstep((mach - 1.1) / 0.2))


def crossflow_rise(mach_cross: jax.Array) -> jax.Array:
    """A cylinder's crossflow drag relative to subsonic, by crossflow Mach number: it climbs half again from Mc 0.4
    to 1 (Jorgensen, NASA TR R-474, fig. 3) (crossflowRise)."""
    return 1 + 0.5 * smoothstep((mach_cross - 0.4) / 0.6)


def grid_fin_lift(alpha: jax.Array, stall: jax.Array, max_deflection: float, falloff: float) -> jax.Array:
    """Lift of a grid fin at angle of attack `alpha` (rad), 1 at full deflection `max_deflection`: linear up to
    `stall`, then it drops to 60% within a few degrees (`falloff`) and fades towards broadside (gridFinLift)."""
    slope = 1 / max_deflection
    beyond = jnp.abs(alpha) - stall
    post = jnp.sign(alpha) * slope * stall * (0.6 + 0.4 * jnp.exp(-beyond / falloff)) * jnp.maximum(jnp.cos(beyond), 0.0)
    return jnp.where(beyond <= 0, slope * alpha, post)


def slender_body(
    v_air: jax.Array,
    omega: jax.Array,
    air: jax.Array,
    sound: jax.Array,
    axial: jax.Array,
    h: jax.Array,
    com_xy: jax.Array,
    length: float,
    diameter: float,
    base_area: float,
    crossflow_factor: float,
    crossflow_drag: float,
) -> tuple[jax.Array, jax.Array]:
    """The body's air loads in the body frame, torques about the centre of mass (Aerodynamics.slenderBody): the
    axial drag given, on the axis; potential-flow lift at the leading end, -rho * A_base * |axial airspeed| * (its
    sideways airspeed) * cos(alpha / 2), which is Jorgensen's q * A_base * sin(2 alpha) * cos(alpha / 2); and
    crossflow drag on each slice, -1/2 rho * eta * Cdc * diameter * length * |u| u for its own sideways airspeed u,
    the turning included, so turning through the air is damped by the same physics (Allen & Perkins, NACA TR 1048;
    Jorgensen, NASA TR R-474). `h` is the centre of mass above the base, `com_xy` its offset from the axis."""
    cx, cy = com_xy
    speed = jnp.linalg.norm(v_air) + 1e-6
    # The leading end meets the air first: the base when falling base first, the top when climbing.
    lead = jnp.array([-cx, -cy, jnp.where(v_air[2] < 0, 0.0, length) - h])
    v_lead = v_air + jnp.cross(omega, lead)
    cos_alpha = jnp.abs(v_air[2]) / speed
    potential = -air * base_area * jnp.abs(v_air[2]) * jnp.sqrt((1 + cos_alpha) / 2)
    f_lead = jnp.array([potential * v_lead[0], potential * v_lead[1], 0.0])
    dz = length / SLICES
    r = jnp.stack([jnp.full(SLICES, -cx), jnp.full(SLICES, -cy), (jnp.arange(SLICES) + 0.5) * dz - h], axis=1)
    v = v_air + jnp.cross(omega, r)
    u = jnp.sqrt(v[:, 0] ** 2 + v[:, 1] ** 2)
    c = -0.5 * air * crossflow_factor * crossflow_drag * crossflow_rise(u / sound) * diameter * dz * u
    f_slices = jnp.stack([c * v[:, 0], c * v[:, 1], jnp.zeros(SLICES)], axis=1)
    force = jnp.array([0.0, 0.0, axial]) + f_lead + f_slices.sum(axis=0)
    torque = (
        jnp.cross(jnp.array([-cx, -cy, 0.0]), jnp.array([0.0, 0.0, axial]))
        + jnp.cross(lead, f_lead)
        + jnp.cross(r, f_slices).sum(axis=0)
    )
    return force, torque
