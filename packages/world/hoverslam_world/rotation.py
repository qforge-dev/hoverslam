"""Rotations as unit quaternions (w, x, y, z): packages/sim/src/math.ts."""

import jax
import jax.numpy as jnp


def quat_to_mat(q: jax.Array) -> jax.Array:
    """The rotation matrix of a unit quaternion: body frame to world frame (quatToMat)."""
    w, x, y, z = q
    return jnp.array(
        [
            [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
            [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
            [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
        ]
    )


def quat_mul(a: jax.Array, b: jax.Array) -> jax.Array:
    """The product a b of two quaternions (quatMul)."""
    aw, ax, ay, az = a
    bw, bx, by, bz = b
    return jnp.array(
        [
            aw * bw - ax * bx - ay * by - az * bz,
            aw * bx + ax * bw + ay * bz - az * by,
            aw * by - ax * bz + ay * bw + az * bx,
            aw * bz + ax * by - ay * bx + az * bw,
        ]
    )


def axis_angle(axis: jax.Array, angle: jax.Array) -> jax.Array:
    """The quaternion turning by `angle` about `axis`."""
    axis = axis / (jnp.linalg.norm(axis) + 1e-9)
    return jnp.concatenate([jnp.cos(angle / 2)[None], jnp.sin(angle / 2) * axis])


def tilt_of(quat: jax.Array) -> jax.Array:
    """Angle between the body's axis and world up."""
    return jnp.arccos(jnp.clip(quat_to_mat(quat)[2, 2], -1.0, 1.0))
