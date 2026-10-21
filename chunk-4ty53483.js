function D6($){if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1e4)return`${Math.round($/1000)}k`;return`${Math.round($)}`}function M6($){if($>=1e9)return`${($/1e9).toFixed(2)}B`;if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1000)return`${($/1000).toFixed(0)}k`;return`${$}`}function e1($){if($<60)return`${$.toFixed(0)}s`;if($<3600)return`${Math.floor($/60)}m ${String(Math.floor($%60)).padStart(2,"0")}s`;return`${Math.floor($/3600)}h ${String(Math.floor($%3600/60)).padStart(2,"0")}m`}var w6={outcome:"landed",stat:"landing_rate",attemptsDo:"land",itDoes:"lands",scenarioDoes:"lands",title:"Lands",nouns:"landings"};class $${scenarios;stat;trained;constructor($,J=w6.stat){this.scenarios=$;this.stat=J;this.trained=$.filter((Q)=>Q.in_training).map((Q)=>Q.key)}has($){return this.scenarios.some((J)=>J.key===$)}title($){return this.scenarios.find((J)=>J.key===$)?.title??$}stats($,J){return $.stats[J]??{}}lands($,J,Q=0){return this.rate($,J)>Q}rate($,J){return this.stats($,J)[this.stat]??0}landedIn($){return this.trained.filter((J)=>this.lands($,J)).length}trainedLandingRate($){return this.trained.reduce((J,Q)=>J+this.rate($,Q),0)/Math.max(this.trained.length,1)}}function J$($,J,Q,Z=w6.stat){let X=[];for(let K of J(new $$($.scenarios,Z))){let W=$.exams.findIndex((Y)=>{try{return K.reached(Y)}catch{return!1}});if(W>=0)X.push({key:K.key,kind:K.kind,title:K.title,detail:K.detail,exam:W})}return X.sort((K,W)=>K.exam-W.exam||Q.indexOf(K.kind)-Q.indexOf(W.kind))}var r0=($,J)=>[$[0]+J[0],$[1]+J[1],$[2]+J[2]],p1=($,J)=>[$[0]-J[0],$[1]-J[1],$[2]-J[2]],W6=($,J)=>[$[0]*J,$[1]*J,$[2]*J],v6=($,J)=>$[0]*J[0]+$[1]*J[1]+$[2]*J[2],S1=($,J)=>[$[1]*J[2]-$[2]*J[1],$[2]*J[0]-$[0]*J[2],$[0]*J[1]-$[1]*J[0]],d1=($)=>Math.hypot($[0],$[1],$[2]),$6=($,J)=>[v6($[0],J),v6($[1],J),v6($[2],J)],h6=($,J)=>[$[0][0]*J[0]+$[1][0]*J[1]+$[2][0]*J[2],$[0][1]*J[0]+$[1][1]*J[1]+$[2][1]*J[2],$[0][2]*J[0]+$[1][2]*J[1]+$[2][2]*J[2]],y5=($,J)=>[$[0][J],$[1][J],$[2][J]],Q1=($,J,Q)=>Math.min(Math.max($,J),Q),z1=($)=>$*Math.PI/180;function f5([$,J,Q,Z]){return[[1-2*(Q*Q+Z*Z),2*(J*Q-$*Z),2*(J*Z+$*Q)],[2*(J*Q+$*Z),1-2*(J*J+Z*Z),2*(Q*Z-$*J)],[2*(J*Z-$*Q),2*(Q*Z+$*J),1-2*(J*J+Q*Q)]]}function Q$($,J){let[Q,Z,X,K]=$,[W,Y,G,H]=J;return[Q*W-Z*Y-X*G-K*H,Q*Y+Z*W+X*H-K*G,Q*G-Z*H+X*W+K*Y,Q*H+Z*G-X*Y+K*W]}function h5($){let J=Q1($,0,1);return J*J*(3-2*J)}var v5=($)=>1+0.6*h5(($-0.75)/0.35),X$=($)=>1-0.5*h5(($-0.75)/0.15)*(1-h5(($-1.1)/0.2));function K$($,J,Q,Z){let X=1/Q,K=Math.abs($)-J;if(K<=0)return X*$;return Math.sign($)*X*J*(0.6+0.4*Math.exp(-K/Z))*Math.max(Math.cos(K),0)}var Z$=8,VZ=($)=>1+0.5*h5(($-0.4)/0.6);class n4{body;constructor($){this.body=$}finLift($,J){return K$($,J,this.body.finMaxDeflection,this.body.finStallFalloff)}loads($,J){let Q=this.body,{vAir:Z,omega:X,air:K,sound:W,fins:Y,legs:G,thrust:H,h:U}=$,[q,V]=$.comXY,F=d1(Z)+0.000001,D=F/W,M=0.5*K*F**2,N=Q1(4*-Z[2]/F,0,1),z=(Z[0]**2+Z[1]**2)/(F*F),_=J.drag_coefficient*v5(D),R=H/(M*Q.axialArea+1),L=Q.plumeShield*(1-Math.exp(-R/Q.plumeThrustScale))*N,P=_*Q.axialArea*(1-L)+Q.legDragArea*G*v5(D),A=-0.5*K*P*F*Z[2],k,x;if(Q.sideLoad!=="linear")[k,x]=this.slenderBody($,A);else{let B0=_+(Q.crossflowDrag-_)*z,c=[-0.5*K*B0*Q.lateralArea*F*Z[0],-0.5*K*B0*Q.lateralArea*F*Z[1]],Q0=Q.cpFraction??0.6,k0=(Q0+((Q.cpBroadside??0.5)-Q0)*z)*Q.length;k=[c[0],c[1],A];let E0=((Q.length-U)**3+U**3)/3,q0=-0.5*K*B0*(Q.lateralArea/Q.length)*F*E0;x=r0(S1([-q,-V,k0-U],k),[q0*X[0],q0*X[1],0])}let E=[-q,-V,Q.length-U-Q.finDrop],O=r0(Z,S1(X,E)),I=d1(O)+0.000001,j=I/W,v=0.5*K*I**2,h=[-O[0],-O[1],-O[2]],m=z1(J.fin_stall_angle),d=(B0)=>B0-Math.PI*Math.floor((B0+Math.PI/2)/Math.PI),a=[this.finLift(d(Y[0]*Q.finMaxDeflection+Math.atan2(h[0],h[2])),m)*Math.sign(h[2]),this.finLift(d(Y[1]*Q.finMaxDeflection+Math.atan2(h[1],h[2])),m)*Math.sign(h[2])],g=Q1(4*Math.abs(h[2])/I,0,1),Y0=J.grid_fin_authority*v*Q.finArea*g*X$(j),t=v*Q.finDragArea*v5(j)*(1+Q.finInducedDrag*((a[0]*g)**2+(a[1]*g)**2)),G0=r0([a[0]*Y0,a[1]*Y0,0],W6(O,-t/I));return{drag:k,dragTorque:x,fins:G0,finsTorque:S1(E,G0)}}slenderBody($,J){let Q=this.body,{vAir:Z,omega:X,air:K,sound:W,h:Y}=$,[G,H]=$.comXY,U=d1(Z)+0.000001,q=Q.lateralArea/Q.length,{crossflowFactor:V,baseArea:F}=Q,D=[0,0,J],M=S1([-G,-H,0],D),N=(A,k)=>{D[0]+=k[0],D[1]+=k[1],M=r0(M,S1(A,k))},z=[-G,-H,(Z[2]<0?0:Q.length)-Y],_=r0(Z,S1(X,z)),R=Math.abs(Z[2])/U,L=-K*F*Math.abs(Z[2])*Math.sqrt((1+R)/2);N(z,[L*_[0],L*_[1],0]);let P=Q.length/Z$;for(let A=0;A<Z$;A++){let k=[-G,-H,(A+0.5)*P-Y],x=r0(Z,S1(X,k)),E=Math.hypot(x[0],x[1]),O=-0.5*K*V*Q.crossflowDrag*VZ(E/W)*q*P*E;N(k,[O*x[0],O*x[1],0])}return[D,M]}}function p5($,J){return J.air_density*Math.exp(-Math.max($,0)/J.scale_height)}function W$($){return Math.sqrt(401.87*(288.15-0.0065*Q1($,0,11000)))}function g5($,J,Q,Z){let X=Z.wind_speed*Math.min(Math.pow(Math.max($,1)/10,Z.wind_shear),3),K=z1(Z.wind_direction+Z.wind_veer*$/1000),[W,Y,G]=Q.micro,H=Q1((J-Y)/8,0,1),U=Z.microburst_strength*W*Math.sin(Math.PI*H)**2;return[X*Math.cos(K)+Q.gust[0]+Q.turb[0]+0.4*U*Math.cos(G),X*Math.sin(K)+Q.gust[1]+Q.turb[1]+0.4*U*Math.sin(G),Q.updraft+Q.turb[2]-U]}function Y$($,J,Q,Z){let X=(K,W,Y)=>{let G=Math.exp(-Q/W);return K*G+Y*Math.sqrt(1-G*G)*Z.gaussian()};$.gust=[X($.gust[0],J.gust_timescale,J.gust_strength),X($.gust[1],J.gust_timescale,J.gust_strength)],$.turb=[X($.turb[0],0.4,J.turbulence),X($.turb[1],0.4,J.turbulence),X($.turb[2],0.4,J.turbulence)],$.updraft=X($.updraft,6,J.updraft)}function G$($,J){let Q=[J.gaussian()*$.gust_strength,J.gaussian()*$.gust_strength],Z=[J.gaussian()*$.turbulence,J.gaussian()*$.turbulence,J.gaussian()*$.turbulence],X=J.gaussian()*$.updraft;return{gust:Q,turb:Z,updraft:X}}function H$($,J){return[J.uniform()<$.microburst_chance?1:0,3+J.uniform()*22,J.uniform()*6.283]}class i4{specs;byName;constructor($,J){this.specs=$,this.byName=new Map($.map((Z)=>[Z.name,Z]));let Q=J.filter((Z)=>!this.byName.has(Z));if(Q.length)throw Error(`Parameter table lacks ${Q.join(", ")}`)}spec($){return this.byName.get($)}values($={}){return Object.fromEntries(this.specs.map((J)=>[J.name,$[J.name]??J.nominal]))}}class $5{tensors=new Map;constructor($,J){for(let Q of J){let Z=Q.shape.reduce((X,K)=>X*K,1);this.tensors.set(Q.name,{data:$.subarray(Q.offset,Q.offset+Z),shape:Q.shape})}}static fromBuffer($,J){return new $5(new Float32Array($),J)}static pilotParameters($){return $.filter((J)=>J.name.startsWith("actor.")).reduce((J,Q)=>J+Q.shape.reduce((Z,X)=>Z*X,1),0)}act($){let J=this.tensor("norm_mean").data,Q=this.tensor("norm_var").data,Z=new Float32Array($.length);for(let G=0;G<$.length;G++)Z[G]=Q1((($[G]??0)-(J[G]??0))/Math.sqrt((Q[G]??1)+0.00000001),-10,10);let X=Array.from(this.mlp("actor",Z)),K=this.mlp("critic",Z),W=K[0]??0,Y=K[1]??0;return{action:X,value:W,confidence:1/(1+Math.exp(-Y))}}tensor($){let J=this.tensors.get($);if(!J)throw Error(`Policy file lacks ${$}`);return J}mlp($,J){let Q=J;for(let Z=0;Z<3;Z++){let X=this.tensor(`${$}.${Z}.w`),K=this.tensor(`${$}.${Z}.b`),W=X.shape[0]??0,Y=X.shape[1]??0,G=new Float32Array(Y);for(let H=0;H<Y;H++)G[H]=K.data[H]??0;for(let H=0;H<W;H++){let U=Q[H]??0;if(U===0)continue;let q=H*Y;for(let V=0;V<Y;V++)G[V]=(G[V]??0)+U*(X.data[q+V]??0)}if(Z<2)for(let H=0;H<Y;H++){let U=G[H]??0;G[H]=U/(1+Math.exp(-U))}Q=G}return Q}}class o4{source;spare=null;constructor($=Math.random){this.source=$}reseed($){this.source=$}uniform(){return this.source()}gaussian(){if(this.spare!==null){let Z=this.spare;return this.spare=null,Z}let $=0;while($===0)$=this.source();let J=this.source(),Q=Math.sqrt(-2*Math.log($));return this.spare=Q*Math.sin(2*Math.PI*J),Q*Math.cos(2*Math.PI*J)}}var J5=0,U$=["x","y","z","qw","qx","qy","qz","vx","vy","vz","thrust","engine_on","starting","gimbal_x","gimbal_y","fin_x","fin_y","rcs_x","rcs_y","rcs_z","fuel","wind_x","wind_y","wind_z","contacts","value","confidence","t","outcome","gps_out"];var q$=["qw","qx","qy","qz"],FZ=[["x","vx"],["y","vy"],["z","vz"]],NZ=["deck_x","deck_y","deck_z","deck_roll","deck_pitch","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll"],zZ=["outcome","contacts","engine_on","starting","gps_out"];async function m5($,J){let Q=await fetch($,J);if(!Q.ok)throw Error(`Cannot load ${$}: ${Q.status}`);return Q}class s4{base;constructor($="runs"){this.base=$}async list(){try{return await(await m5(`${this.base}/runs.json`,{cache:"no-store"})).json()}catch{return[]}}async open($){let J=await(await m5(`${this.base}/${$}/index.json`,{cache:"no-store"})).json();return new V$(`${this.base}/${$}`,$,J)}}class V${url;name;index;packed;nf;fields;flights=new Map;pending=new Map;scenarioData=new Map;starts=[];constructor($,J,Q){this.url=$;this.name=J;this.index=Q;this.packed=Q.packed??null,this.nf=this.packed?this.packed.lo.length:Q.exams[0]?.shape[3]??Q.frame_fields.length,this.fields=new Map(Q.frame_fields.slice(0,this.nf).map((X,K)=>[X,K]));let Z=U$.filter((X)=>!this.fields.has(X));if(Z.length)throw Error(`Run ${J} does not record ${Z.join(", ")}`);if(this.packed){let X=this.packed,[K,W]=Q.exams[0]?.shape??[0,0];for(let Y=0;Y<K;Y++){let G=new Int32Array(Q.exams.length*W),H=0;for(let U=0;U<Q.exams.length;U++)for(let q=0;q<W;q++)G[U*W+q]=H,H+=(X.ends[U]?.[Y*W+q]??0)+1;this.starts.push(G)}}}get exams(){return this.index.exams}get scenarios(){return this.index.scenarios}get hz(){return this.index.frame_hz}get bestExam(){return this.index.best_exam??this.exams.length-1}exam($){let J=this.exams[$];if(!J)throw Error(`Run ${this.name} has no exam ${$}`);return J}scenario($){let J=this.scenarios[$];if(!J)throw Error(`Run ${this.name} has no scenario ${$}`);return J}hasField($){return this.fields.has($)}policyUrl($){return this.packed?`${this.url}/model.bin`:`${this.url}/${this.exam($).name}.policy.bin`}async loadScenario($){if(!this.packed)return;let J=this.scenarioData.get($);if(J){await J;return}let{lo:Q,hi:Z}=this.packed,X=this.nf,K=this.scenario($).key,W=m5(`${this.url}/training/${K}.bin`).then((Y)=>Y.arrayBuffer()).then((Y)=>{let G=new Uint16Array(Y),H=new Float32Array(G.length);for(let U=0;U<G.length;U++){let q=U%X,V=Q[q]??0;H[U]=V+((Z[q]??0)-V)*(G[U]??0)/65535}return this.scenarioData.set($,H),H});this.scenarioData.set($,W),await W}async flightsOf($){let J=this.flights.get($);if(J)return J;let Q=this.exam($),[Z,X,K,W]=Q.shape;if(this.packed){let U={exam:$,S:Z,R:X,F:K,NF:this.nf,ends:Int32Array.from(this.packed.ends[$]??[]),outcomes:Int32Array.from(this.packed.outcomes[$]??[])};return this.flights.set($,U),U}let Y=this.pending.get($);if(Y)return Y;let G=this.field("outcome"),H=m5(`${this.url}/${Q.name}.flights.bin`).then((U)=>U.arrayBuffer()).then((U)=>{let q=new Float32Array(U),V=new Int32Array(Z*X).fill(K-1),F=new Int32Array(Z*X);for(let M=0;M<Z;M++)for(let N=0;N<X;N++)for(let z=0;z<K;z++){let _=q[((M*X+N)*K+z)*W+G]??0;if(_>0){V[M*X+N]=z,F[M*X+N]=_;break}}let D={exam:$,data:q,S:Z,R:X,F:K,NF:W,ends:V,outcomes:F};return this.flights.set($,D),this.pending.delete($),D});return this.pending.set($,H),H}warmUp(){if(this.packed)return;for(let $=0;$<this.exams.length;$++)this.flightsOf($).catch(()=>{return})}endOf($,J,Q){return $.ends[J*$.R+Q]??0}outcomeOf($,J,Q){return $.outcomes[J*$.R+Q]??0}frame($,J,Q,Z,X={}){let K=this.locate($,J,Q);if(!K)return null;let[W,Y]=K,{NF:G}=$,H=this.endOf($,J,Q),U=Math.min(Math.max(Z*this.hz,0),H),q=Math.floor(U),V=Math.min(q+1,H),F=U-q,D=Y+Math.max(q-1,0)*G,M=Y+q*G,N=Y+V*G,z=Y+Math.min(q+2,H)*G,_=(t,G0)=>W[t+G0]??0,R=X;for(let[t,G0]of this.fields)R[t]=_(M,G0)+(_(N,G0)-_(M,G0))*F;let{moving:L,splined:P,quat:A}=this.smoothKeys(),k=F*F,x=k*F,E=(V-q)/this.hz,O=2*x-3*k+1,I=(x-2*k+F)*E,j=3*k-2*x,v=(x-k)*E;for(let[t,G0,B0]of L)R[t]=O*_(M,G0)+I*_(M,B0)+j*_(N,G0)+v*_(N,B0);let h=(t,G0,B0,c)=>G0+0.5*F*(B0-t+F*(2*t-5*G0+4*B0-c+F*(3*(G0-B0)+c-t)));for(let[t,G0]of P)R[t]=h(_(D,G0),_(M,G0),_(N,G0),_(z,G0));let m=(t)=>{let G0=0;for(let B0 of A)G0+=_(t,B0)*_(M,B0);return G0<0?-1:1},d=m(D),a=m(N),g=m(z),Y0=0;for(let t of A){let G0=h(d*_(D,t),_(M,t),a*_(N,t),g*_(z,t));Y0+=G0*G0}Y0=Math.sqrt(Y0)||1,q$.forEach((t,G0)=>{let B0=A[G0]??0;R[t]=h(d*_(D,B0),_(M,B0),a*_(N,B0),g*_(z,B0))/Y0});for(let t of zZ)R[t]=_(M,this.field(t));return R.index=q,R.ended=U>=H&&this.outcomeOf($,J,Q)>0,X}smooth=null;smoothKeys(){if(!this.smooth){let $=[];for(let[Q,Z]of FZ){let X=this.fields.get(Q),K=this.fields.get(Z);if(X!==void 0&&K!==void 0)$.push([Q,X,K])}let J=[];for(let Q of NZ){let Z=this.fields.get(Q);if(Z!==void 0)J.push([Q,Z])}this.smooth={moving:$,splined:J,quat:q$.map((Q)=>this.field(Q))}}return this.smooth}series($,J,Q,Z){let X=this.endOf($,J,Q),K=new Float32Array(X+1),W=this.locate($,J,Q),Y=this.fields.get(Z);if(!W||Y===void 0)return K;let[G,H]=W;for(let U=0;U<=X;U++)K[U]=G[H+U*$.NF+Y]??0;return K}field($){let J=this.fields.get($);if(J===void 0)throw Error(`Run ${this.name} does not record ${$}`);return J}locate($,J,Q){if(!this.packed)return $.data?[$.data,(J*$.R+Q)*$.F*$.NF]:null;let Z=this.scenarioData.get(J);if(!(Z instanceof Float32Array))return null;return[Z,(this.starts[J]?.[$.exam*$.R+Q]??0)*this.nf]}}function l5($,J,Q){let Z=$.exams[J]?.totals?.flights;if(Z)return Z;let X=$.scenarios.filter((Y)=>Y.in_training).map((Y)=>Y.key),K=0,W=0;for(let Y of $.exams.slice(0,J+1)){let G=X.reduce((H,U)=>H+(Y.stats[U]?.flight_time??0),0)/Math.max(X.length,1);K+=(Y.steps-W)/Math.max(G/Q,1),W=Y.steps}return K}var p6=($)=>Math.max($-300,0)/343,b1=($)=>Math.pow(10,$/20),W1={engine:-4,crackle:-18,throb:-16,ignition:-6,windCalm:-32,windStorm:-12,rush:-14,sea:-26,seaRough:-16,rain:-20,legs:-18,touchdown:-2,rcs:-24,explosion:0,splash:-4,thunder:-8};var a4={engine_near:{file:"engine_near.mp3",trim:8},engine_far:{file:"engine_far.mp3",trim:8},engine_rumble:{file:"engine_rumble.mp3",trim:4},ignition:{file:"ignition.mp3",trim:2},sonic_boom:{file:"sonic_boom.mp3",trim:0},explosion:{file:"explosion.mp3",trim:0}};function r4($,J,Q){let Z=Math.floor($.sampleRate*J),X=$.createBuffer(1,Z,$.sampleRate),K=X.getChannelData(0),W=0,Y=0,G=0,H=0;for(let F=0;F<Z;F++){let D=Math.random()*2-1;if(Q==="brown")W=(W+0.02*D)/1.02,K[F]=W;else if(Q==="pink")Y=0.997*Y+0.029591*D,G=0.985*G+0.032534*D,H=0.95*H+0.048056*D,K[F]=Y+G+H+D*0.1848;else K[F]=D}let U=0;for(let F=0;F<Z;F++)U+=(K[F]??0)**2;let q=0.25/Math.sqrt(U/Z);for(let F=0;F<Z;F++)K[F]=(K[F]??0)*q;let V=Math.min(2048,Z>>4);for(let F=0;F<V;F++){let D=F/V;K[F]=(K[F]??0)*D,K[Z-1-F]=(K[Z-1-F]??0)*D}return X}class Y6{clipBase;enabled=!1;g=null;history=[];volumes={master:1,engine:1,ambience:1,effects:1};constructor($="sounds/"){this.clipBase=$}start(){if(this.g){this.g.ctx.resume(),this.enabled=!0;return}this.enabled=!0;let $=new AudioContext,J=r4($,4,"white"),Q=r4($,4,"pink"),Z=r4($,6,"brown"),X=$.createGain();X.gain.value=this.volumes.master;let K=$.createDynamicsCompressor();K.threshold.value=-3,K.knee.value=0,K.ratio.value=20,K.attack.value=0.002,K.release.value=0.15,X.connect(K).connect($.destination);let W=(N)=>{let z=$.createGain();return z.gain.value=this.volumes[N],z.connect(X),z},Y={engine:W("engine"),ambience:W("ambience"),effects:W("effects")},G=$.createBuffer(2,$.sampleRate*2,$.sampleRate);for(let N=0;N<2;N++){let z=G.getChannelData(N);for(let _=0;_<z.length;_++)z[_]=(Math.random()*2-1)*Math.pow(1-_/z.length,4)*0.25}let H=$.createConvolver();H.buffer=G;let U=$.createGain();U.gain.value=b1(-14),H.connect(U).connect(Y.effects);let q=$.createBiquadFilter();q.type="lowpass",q.frequency.value=4000,q.connect(Y.engine);let V=$.createOscillator();V.type="sawtooth",V.frequency.value=38;let F=$.createBiquadFilter();F.type="lowpass",F.frequency.value=110;let D=$.createGain();D.gain.value=0,V.connect(F).connect(D).connect(q),V.start();let M=(N,z,_)=>{let R=$.createBufferSource();R.buffer=N,R.loop=!0,R.playbackRate.value=0.95+Math.random()*0.1;let L=R,P=[];for(let[k,x,E]of z){let O=$.createBiquadFilter();O.type=k,O.frequency.value=x,O.Q.value=E,L.connect(O),L=O,P.push(O)}let A=$.createGain();return A.gain.value=0,L.connect(A).connect(_),R.start(0,Math.random()*N.duration),{src:R,filters:P,gain:A}};this.g={ctx:$,white:J,pink:Q,brown:Z,master:X,limiter:K,buses:Y,reverb:H,engineAir:q,throb:V,throbGain:D,engine:M(Z,[["lowpass",900,0.5]],q),crackle:M(J,[["bandpass",1400,0.8]],q),wind:M(Q,[["bandpass",500,0.6]],Y.ambience),rush:M(Q,[["bandpass",900,0.9]],Y.ambience),sea:M(Z,[["lowpass",600,0.5]],Y.ambience),rain:M(J,[["highpass",3000,0.6]],Y.ambience),clips:{},real:{},streamOut:null},this.loadClips(this.g)}stop(){this.enabled=!1,this.g?.ctx.suspend()}setVolume($,J){this.volumes[$]=J;let Q=this.g;if(!Q)return;($==="master"?Q.master:Q.buses[$]).gain.setTargetAtTime(J,Q.ctx.currentTime,0.05)}recordingStream(){let $=this.g;if(!$)return null;if(!$.streamOut)$.streamOut=$.ctx.createMediaStreamDestination(),$.limiter.connect($.streamOut);return $.streamOut.stream}async loadClips($){await Promise.all(Object.entries(a4).map(async([J,Q])=>{try{let Z=await(await fetch(this.clipBase+Q.file)).arrayBuffer();$.clips[J]=await $.ctx.decodeAudioData(Z)}catch(Z){console.warn(`sound ${J} unavailable, using synthesis`,Z)}}));for(let J of["engine_near","engine_far","engine_rumble"]){let Q=$.clips[J];if(!Q)continue;let Z=$.ctx.createBufferSource();Z.buffer=Q,Z.loop=!0;let X=$.ctx.createGain();X.gain.value=0,Z.connect(X).connect($.engineAir),Z.start(0,Math.random()*Q.duration),$.real[J]={src:Z,gain:X}}}play($,J,Q=1,Z=0,X=1){let K=this.g,W=K?.clips[$];if(!K||!this.enabled||!W)return!1;let Y=K.ctx.currentTime+Z,G=K.ctx.createBufferSource();G.buffer=W,G.playbackRate.value=X;let H=K.ctx.createGain();H.gain.value=b1(J+a4[$].trim)*Q,G.connect(H).connect(K.buses.effects);let U=K.ctx.createGain();return U.gain.value=0.5,H.connect(U).connect(K.reverb),G.start(Y),!0}set($,J,Q=0.08){if(this.g)$.setTargetAtTime(J,this.g.ctx.currentTime,Q)}static distanceGain($,J){return J/Math.max($,J)}update({time:$,thrust:J,distance:Q,airspeed:Z,windSpeed:X,rain:K,waveHeight:W,sea:Y=!0,timeScale:G}){let H=this.g;if(!this.enabled||!H)return;this.history.push([$,J]);let U=$-p6(Q);while(this.history.length>2&&(this.history[1]?.[0]??1/0)<=U)this.history.shift();let q=this.history[0],V=q&&q[0]<=U?q[1]:0,F=G>0?1:0,D=Y6.distanceGain(Q,60),M=20*Math.log10(0.35+0.65*V),N=V>0.01?F:0;if(H.real.engine_near||H.real.engine_far){let k=Math.min(Math.max(1-(Q-80)/500,0),1),x=b1(W1.engine+M)*D*N,E=0.92+0.1*V,O=[["engine_near",Math.sqrt(k)],["engine_far",Math.sqrt(1-k)],["engine_rumble",0.6]];for(let[I,j]of O){let v=H.real[I];if(!v)continue;this.set(v.gain.gain,x*j*b1(a4[I].trim),0.03),v.src.playbackRate.setTargetAtTime(E,H.ctx.currentTime,0.2)}this.set(H.engine.gain.gain,0),this.set(H.crackle.gain.gain,0),this.set(H.throbGain.gain,b1(W1.throb-6)*D*N)}else this.set(H.engine.gain.gain,b1(W1.engine+M)*D*N),this.set(H.crackle.gain.gain,b1(W1.crackle+M)*D*N),this.set(H.throbGain.gain,b1(W1.throb)*D*N);H.throb.frequency.setTargetAtTime(32+12*V,H.ctx.currentTime,0.2),this.set(H.engineAir.frequency,600+6000*Math.pow(D,0.7),0.2);let z=Math.min(X/25,1);this.set(H.wind.gain.gain,b1(W1.windCalm+(W1.windStorm-W1.windCalm)*z)*F,0.4);let _=H.wind.filters[0];if(_)this.set(_.frequency,350+500*z,0.4);let R=Math.min(Z/250,1);this.set(H.rush.gain.gain,R>0.05?b1(W1.rush)*R*D*F:0,0.2);let L=H.rush.filters[0];if(L)this.set(L.frequency,500+1200*R,0.2);let P=0.75+0.25*Math.sin($*0.6)*Math.sin($*0.23),A=W1.sea+(W1.seaRough-W1.sea)*Math.min(W/5,1);this.set(H.sea.gain.gain,Y?b1(A)*P*F:0,0.5),this.set(H.rain.gain.gain,K>0.02?b1(W1.rain)*Math.sqrt(K)*F:0,0.5)}burst({buffer:$,filter:J="lowpass",from:Q=2000,to:Z=200,q:X=0.7,level:K=-12,attack:W=0.005,decay:Y=1.5,wet:G=!0,gain:H=1}){let U=this.g;if(!this.enabled||!U)return;let q=U.ctx,V=q.currentTime,F=$??U.white,D=q.createBufferSource();D.buffer=F;let M=q.createBiquadFilter();M.type=J,M.Q.value=X,M.frequency.setValueAtTime(Q,V),M.frequency.exponentialRampToValueAtTime(Math.max(Z,20),V+Y);let N=q.createGain(),z=Math.max(b1(K)*H,0.0001);if(N.gain.setValueAtTime(0.0001,V),N.gain.exponentialRampToValueAtTime(z,V+W),N.gain.exponentialRampToValueAtTime(0.0001,V+Y),D.connect(M).connect(N).connect(U.buses.effects),G)N.connect(U.reverb);D.start(V,Math.random()*(F.duration-Y-0.2)),D.stop(V+Y+0.1)}tone({from:$=80,to:J=40,type:Q="sine",level:Z=-12,decay:X=0.4,delay:K=0,gain:W=1}){let Y=this.g;if(!this.enabled||!Y)return;let G=Y.ctx,H=G.currentTime+K,U=G.createOscillator();U.type=Q,U.frequency.setValueAtTime($,H),U.frequency.exponentialRampToValueAtTime(J,H+X);let q=G.createGain();q.gain.setValueAtTime(0.0001,H),q.gain.exponentialRampToValueAtTime(Math.max(b1(Z)*W,0.0001),H+0.005),q.gain.exponentialRampToValueAtTime(0.0001,H+X),U.connect(q).connect(Y.buses.effects),U.start(H),U.stop(H+X+0.05)}impact({level:$,gain:J=1,delay:Q=0,lowpass:Z=null,bandpass:X=null,q:K=0.8,decay:W=0.35}){let Y=this.g;if(!Y)return;let G=Y.ctx,H=G.currentTime+Q,U=G.createBufferSource();U.buffer=Y.white;let q=G.createBiquadFilter();q.type=X?"bandpass":"lowpass",q.frequency.value=X??Z??1000,q.Q.value=K;let V=G.createGain();V.gain.setValueAtTime(Math.max(b1($)*J,0.0001),H),V.gain.exponentialRampToValueAtTime(0.0001,H+W),U.connect(q).connect(V).connect(Y.buses.effects),V.connect(Y.reverb),U.start(H,Math.random()*2),U.stop(H+W+0.05)}ring($,J,Q=1){let Z=this.g;if(!Z)return;let X=Z.ctx,K=X.currentTime,W=X.createGain();W.gain.value=Math.max(b1(J)*Q,0.0001)/Math.sqrt($.length),W.connect(Z.buses.effects);let Y=X.createGain();Y.gain.value=0.8,W.connect(Y).connect(Z.reverb);for(let[G,H]of $){let U=X.createOscillator();U.frequency.value=G*(0.98+Math.random()*0.04);let q=X.createGain(),V=0.4+Math.random()*0.6;q.gain.setValueAtTime(0.0001,K),q.gain.exponentialRampToValueAtTime(V,K+0.004),q.gain.exponentialRampToValueAtTime(0.0001,K+H),U.connect(q).connect(W),U.start(K),U.stop(K+H+0.05)}}ignition($=200){let J=Y6.distanceGain($,60);if(this.play("ignition",W1.ignition,J,p6($)))return;this.burst({buffer:this.g?.brown,from:1800,to:150,level:W1.ignition,gain:J,decay:1,attack:0.03})}legs($=100){if(p6($)>0){setTimeout(()=>this.legs(300),p6($)*1000);return}let J=Y6.distanceGain($,30);this.burst({filter:"highpass",from:3000,to:1800,level:W1.legs-6,gain:J,decay:0.5,wet:!1});for(let Q=0;Q<4;Q++)this.tone({from:230+Math.random()*40,to:100,type:"triangle",level:W1.legs,gain:J,decay:0.18,delay:0.45+Q*0.07})}touchdown($=2,J=60){if(p6(J)>0){setTimeout(()=>this.touchdown($,300),p6(J)*1000);return}if(!this.enabled||!this.g)return;let Q=Math.min($/6,1),Z=Y6.distanceGain(J,30),X=W1.touchdown+6*Q;[0,0.028+Math.random()*0.02,0.055+Math.random()*0.03,0.09+Math.random()*0.04].forEach((W,Y)=>{let G=Z*(Y===0?1:0.6+Math.random()*0.3);this.tone({from:70-Y*4,to:26,level:X-2,gain:G,decay:0.9,delay:W}),this.impact({level:X-4,gain:G,delay:W,lowpass:900}),this.impact({level:X-12,gain:G,delay:W,bandpass:2600,q:4,decay:0.12})}),this.ring([[61,2.4],[97,1.9],[142,1.6],[211,1.2],[287,1],[431,0.7],[613,0.55],[877,0.4],[1243,0.3]],X-8,Z),this.burst({filter:"bandpass",from:3200,to:1400,q:1.2,level:W1.legs-4,gain:Z,decay:0.7,attack:0.04})}rcs($=60){this.burst({filter:"highpass",from:4500,to:3500,level:W1.rcs,gain:Y6.distanceGain($,30),decay:0.25,attack:0.01,wet:!1})}sonicBoom($=2000){this.play("sonic_boom",W1.explosion-4,Math.max(Y6.distanceGain($,1500),0.4),0.3)}explosion($=150,J=1){let Q=Math.max(Y6.distanceGain($,150),0.2)*J;if(this.play("explosion",W1.explosion,Q,p6($)))return;setTimeout(()=>{this.burst({buffer:this.g?.brown,from:3000,to:40,level:W1.explosion,gain:Q,decay:4,attack:0.004}),this.burst({filter:"bandpass",from:2500,to:300,q:1,level:W1.explosion-10,gain:Q,decay:1.4}),this.tone({from:60,to:25,level:W1.explosion-4,gain:Q,decay:2.2});for(let Z=0;Z<10;Z++)setTimeout(()=>this.burst({filter:"bandpass",from:1800+Math.random()*1500,to:800,q:3,level:W1.explosion-16,gain:Q,decay:0.15,wet:!1}),200+Math.random()*2500)},p6($)*1000)}splash($=150,J=1){let Q=Math.max(Y6.distanceGain($,100),0.2)*J;this.burst({buffer:this.g?.pink,from:5000,to:300,level:W1.splash,gain:Q,decay:2.5,attack:0.01}),this.tone({from:70,to:30,level:W1.splash-6,gain:Q,decay:1})}thunder($=3000){setTimeout(()=>{this.burst({buffer:this.g?.brown,from:900,to:50,level:W1.thunder,decay:4.5,attack:0.25})},Math.min($/343,8)*1000)}}var Y8={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},G8={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var OJ=2;var BJ=0,y8=1,_5=2,EJ=0,_J=1,B4=2;var CJ=5;var wJ=201;var LJ=205;var AJ=1,kJ=2,IJ=3,E4=4;var TJ=6,SJ=7;var f8=1000;var PJ=1006;var xJ=1008;var v8=1016;var _4="srgb";var bJ="srgb";class n6{addEventListener($,J){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[$]===void 0)Q[$]=[];if(Q[$].indexOf(J)===-1)Q[$].push(J)}hasEventListener($,J){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[$]!==void 0&&Q[$].indexOf(J)!==-1}removeEventListener($,J){if(this._listeners===void 0)return;let Z=this._listeners[$];if(Z!==void 0){let X=Z.indexOf(J);if(X!==-1)Z.splice(X,1)}}dispatchEvent($){if(this._listeners===void 0)return;let Q=this._listeners[$.type];if(Q!==void 0){$.target=this;let Z=Q.slice(0);for(let X=0,K=Z.length;X<K;X++)Z[X].call(this,$);$.target=null}}}var j1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],F$=1234567,U5=Math.PI/180,D5=180/Math.PI;function H8(){let $=Math.random()*4294967295|0,J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(j1[$&255]+j1[$>>8&255]+j1[$>>16&255]+j1[$>>24&255]+"-"+j1[J&255]+j1[J>>8&255]+"-"+j1[J>>16&15|64]+j1[J>>24&255]+"-"+j1[Q&63|128]+j1[Q>>8&255]+"-"+j1[Q>>16&255]+j1[Q>>24&255]+j1[Z&255]+j1[Z>>8&255]+j1[Z>>16&255]+j1[Z>>24&255]).toLowerCase()}function E1($,J,Q){return Math.max(J,Math.min(Q,$))}function f7($,J){return($%J+J)%J}function DZ($,J,Q,Z,X){return Z+($-J)*(X-Z)/(Q-J)}function MZ($,J,Q){if($!==J)return(Q-$)/(J-$);else return 0}function q5($,J,Q){return(1-Q)*$+Q*J}function RZ($,J,Q,Z){return q5($,J,1-Math.exp(-Q*Z))}function OZ($,J=1){return J-Math.abs(f7($,J*2)-J)}function BZ($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*(3-2*$)}function EZ($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*$*($*($*6-15)+10)}function _Z($,J){return $+Math.floor(Math.random()*(J-$+1))}function CZ($,J){return $+Math.random()*(J-$)}function wZ($){return $*(0.5-Math.random())}function LZ($){if($!==void 0)F$=$;let J=F$+=1831565813;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}function AZ($){return $*U5}function kZ($){return $*D5}function IZ($){return($&$-1)===0&&$!==0}function TZ($){return Math.pow(2,Math.ceil(Math.log($)/Math.LN2))}function SZ($){return Math.pow(2,Math.floor(Math.log($)/Math.LN2))}function PZ($,J,Q,Z,X){let{cos:K,sin:W}=Math,Y=K(Q/2),G=W(Q/2),H=K((J+Z)/2),U=W((J+Z)/2),q=K((J-Z)/2),V=W((J-Z)/2),F=K((Z-J)/2),D=W((Z-J)/2);switch(X){case"XYX":$.set(Y*U,G*q,G*V,Y*H);break;case"YZY":$.set(G*V,Y*U,G*q,Y*H);break;case"ZXZ":$.set(G*q,G*V,Y*U,Y*H);break;case"XZX":$.set(Y*U,G*D,G*F,Y*H);break;case"YXY":$.set(G*F,Y*U,G*D,Y*H);break;case"ZYZ":$.set(G*D,G*F,Y*U,Y*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+X)}}function S8($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return $/4294967295;case Uint16Array:return $/65535;case Uint8Array:return $/255;case Int32Array:return Math.max($/2147483647,-1);case Int16Array:return Math.max($/32767,-1);case Int8Array:return Math.max($/127,-1);default:throw Error("Invalid component type.")}}function g1($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return Math.round($*4294967295);case Uint16Array:return Math.round($*65535);case Uint8Array:return Math.round($*255);case Int32Array:return Math.round($*2147483647);case Int16Array:return Math.round($*32767);case Int8Array:return Math.round($*127);default:throw Error("Invalid component type.")}}var s0={DEG2RAD:U5,RAD2DEG:D5,generateUUID:H8,clamp:E1,euclideanModulo:f7,mapLinear:DZ,inverseLerp:MZ,lerp:q5,damp:RZ,pingpong:OZ,smoothstep:BZ,smootherstep:EZ,randInt:_Z,randFloat:CZ,randFloatSpread:wZ,seededRandom:LZ,degToRad:AZ,radToDeg:kZ,isPowerOfTwo:IZ,ceilPowerOfTwo:TZ,floorPowerOfTwo:SZ,setQuaternionFromProperEuler:PZ,normalize:g1,denormalize:S8};class o{constructor($=0,J=0){o.prototype.isVector2=!0,this.x=$,this.y=J}get width(){return this.x}set width($){this.x=$}get height(){return this.y}set height($){this.y=$}set($,J){return this.x=$,this.y=J,this}setScalar($){return this.x=$,this.y=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y)}copy($){return this.x=$.x,this.y=$.y,this}add($){return this.x+=$.x,this.y+=$.y,this}addScalar($){return this.x+=$,this.y+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this}sub($){return this.x-=$.x,this.y-=$.y,this}subScalar($){return this.x-=$,this.y-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this}multiply($){return this.x*=$.x,this.y*=$.y,this}multiplyScalar($){return this.x*=$,this.y*=$,this}divide($){return this.x/=$.x,this.y/=$.y,this}divideScalar($){return this.multiplyScalar(1/$)}applyMatrix3($){let J=this.x,Q=this.y,Z=$.elements;return this.x=Z[0]*J+Z[3]*Q+Z[6],this.y=Z[1]*J+Z[4]*Q+Z[7],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot($){return this.x*$.x+this.y*$.y}cross($){return this.x*$.y-this.y*$.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(E1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y;return J*J+Q*Q}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this}equals($){return $.x===this.x&&$.y===this.y}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this}rotateAround($,J){let Q=Math.cos(J),Z=Math.sin(J),X=this.x-$.x,K=this.y-$.y;return this.x=X*Q-K*Z+$.x,this.y=X*Z+K*Q+$.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class u0{constructor($,J,Q,Z,X,K,W,Y,G){if(u0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],$!==void 0)this.set($,J,Q,Z,X,K,W,Y,G)}set($,J,Q,Z,X,K,W,Y,G){let H=this.elements;return H[0]=$,H[1]=Z,H[2]=W,H[3]=J,H[4]=X,H[5]=Y,H[6]=Q,H[7]=K,H[8]=G,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],this}extractBasis($,J,Q){return $.setFromMatrix3Column(this,0),J.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4($){let J=$.elements;return this.set(J[0],J[4],J[8],J[1],J[5],J[9],J[2],J[6],J[10]),this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,X=this.elements,K=Q[0],W=Q[3],Y=Q[6],G=Q[1],H=Q[4],U=Q[7],q=Q[2],V=Q[5],F=Q[8],D=Z[0],M=Z[3],N=Z[6],z=Z[1],_=Z[4],R=Z[7],L=Z[2],P=Z[5],A=Z[8];return X[0]=K*D+W*z+Y*L,X[3]=K*M+W*_+Y*P,X[6]=K*N+W*R+Y*A,X[1]=G*D+H*z+U*L,X[4]=G*M+H*_+U*P,X[7]=G*N+H*R+U*A,X[2]=q*D+V*z+F*L,X[5]=q*M+V*_+F*P,X[8]=q*N+V*R+F*A,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[3]*=$,J[6]*=$,J[1]*=$,J[4]*=$,J[7]*=$,J[2]*=$,J[5]*=$,J[8]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],X=$[3],K=$[4],W=$[5],Y=$[6],G=$[7],H=$[8];return J*K*H-J*W*G-Q*X*H+Q*W*Y+Z*X*G-Z*K*Y}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],X=$[3],K=$[4],W=$[5],Y=$[6],G=$[7],H=$[8],U=H*K-W*G,q=W*Y-H*X,V=G*X-K*Y,F=J*U+Q*q+Z*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/F;return $[0]=U*D,$[1]=(Z*G-H*Q)*D,$[2]=(W*Q-Z*K)*D,$[3]=q*D,$[4]=(H*J-Z*Y)*D,$[5]=(Z*X-W*J)*D,$[6]=V*D,$[7]=(Q*Y-G*J)*D,$[8]=(K*J-Q*X)*D,this}transpose(){let $,J=this.elements;return $=J[1],J[1]=J[3],J[3]=$,$=J[2],J[2]=J[6],J[6]=$,$=J[5],J[5]=J[7],J[7]=$,this}getNormalMatrix($){return this.setFromMatrix4($).invert().transpose()}transposeIntoArray($){let J=this.elements;return $[0]=J[0],$[1]=J[3],$[2]=J[6],$[3]=J[1],$[4]=J[4],$[5]=J[7],$[6]=J[2],$[7]=J[5],$[8]=J[8],this}setUvTransform($,J,Q,Z,X,K,W){let Y=Math.cos(X),G=Math.sin(X);return this.set(Q*Y,Q*G,-Q*(Y*K+G*W)+K+$,-Z*G,Z*Y,-Z*(-G*K+Y*W)+W+J,0,0,1),this}scale($,J){return this.premultiply(t4.makeScale($,J)),this}rotate($){return this.premultiply(t4.makeRotation(-$)),this}translate($,J){return this.premultiply(t4.makeTranslation($,J)),this}makeTranslation($,J){if($.isVector2)this.set(1,0,$.x,0,1,$.y,0,0,1);else this.set(1,0,$,0,1,J,0,0,1);return this}makeRotation($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,Q,J,0,0,0,1),this}makeScale($,J){return this.set($,0,0,0,J,0,0,0,1),this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<9;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<9;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$}clone(){return new this.constructor().fromArray(this.elements)}}var t4=new u0;function jJ($){for(let J=$.length-1;J>=0;--J)if($[J]>=65535)return!0;return!1}function M5($){return document.createElementNS("http://www.w3.org/1999/xhtml",$)}function xZ(){let $=M5("canvas");return $.style.display="block",$}var N$={};function G5($){if($ in N$)return;N$[$]=!0,console.warn($)}function bZ($,J,Q){return new Promise(function(Z,X){function K(){switch($.clientWaitSync(J,$.SYNC_FLUSH_COMMANDS_BIT,0)){case $.WAIT_FAILED:X();break;case $.TIMEOUT_EXPIRED:setTimeout(K,Q);break;default:Z()}}setTimeout(K,Q)})}function jZ($){let J=$.elements;J[2]=0.5*J[2]+0.5*J[3],J[6]=0.5*J[6]+0.5*J[7],J[10]=0.5*J[10]+0.5*J[11],J[14]=0.5*J[14]+0.5*J[15]}function yZ($){let J=$.elements;if(J[11]===-1)J[10]=-J[10]-1,J[14]=-J[14];else J[10]=-J[10],J[14]=-J[14]+1}var a0={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,J,Q){if(this.enabled===!1||J===Q||!J||!Q)return $;if(this.spaces[J].transfer==="srgb")$.r=S6($.r),$.g=S6($.g),$.b=S6($.b);if(this.spaces[J].primaries!==this.spaces[Q].primaries)$.applyMatrix3(this.spaces[J].toXYZ),$.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")$.r=b8($.r),$.g=b8($.g),$.b=b8($.b);return $},fromWorkingColorSpace:function($,J){return this.convert($,this.workingColorSpace,J)},toWorkingColorSpace:function($,J){return this.convert($,J,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,J=this.workingColorSpace){return $.fromArray(this.spaces[J].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,J,Q){return $.copy(this.spaces[J].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}};function S6($){return $<0.04045?$*0.0773993808:Math.pow($*0.9478672986+0.0521327014,2.4)}function b8($){return $<0.0031308?$*12.92:1.055*Math.pow($,0.41666)-0.055}var z$=[0.64,0.33,0.3,0.6,0.15,0.06],D$=[0.2126,0.7152,0.0722],M$=[0.3127,0.329],R$=new u0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),O$=new u0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);a0.define({["srgb-linear"]:{primaries:z$,whitePoint:M$,transfer:"linear",toXYZ:R$,fromXYZ:O$,luminanceCoefficients:D$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:z$,whitePoint:M$,transfer:"srgb",toXYZ:R$,fromXYZ:O$,luminanceCoefficients:D$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var M8;class yJ{static getDataURL($){if(/^data:/i.test($.src))return $.src;if(typeof HTMLCanvasElement>"u")return $.src;let J;if($ instanceof HTMLCanvasElement)J=$;else{if(M8===void 0)M8=M5("canvas");M8.width=$.width,M8.height=$.height;let Q=M8.getContext("2d");if($ instanceof ImageData)Q.putImageData($,0,0);else Q.drawImage($,0,0,$.width,$.height);J=M8}if(J.width>2048||J.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",$),J.toDataURL("image/jpeg",0.6);else return J.toDataURL("image/png")}static sRGBToLinear($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap){let J=M5("canvas");J.width=$.width,J.height=$.height;let Q=J.getContext("2d");Q.drawImage($,0,0,$.width,$.height);let Z=Q.getImageData(0,0,$.width,$.height),X=Z.data;for(let K=0;K<X.length;K++)X[K]=S6(X[K]/255)*255;return Q.putImageData(Z,0,0),J}else if($.data){let J=$.data.slice(0);for(let Q=0;Q<J.length;Q++)if(J instanceof Uint8Array||J instanceof Uint8ClampedArray)J[Q]=Math.floor(S6(J[Q]/255)*255);else J[Q]=S6(J[Q]);return{data:J,width:$.width,height:$.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),$}}var fZ=0;class v7{constructor($=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fZ++}),this.uuid=H8(),this.data=$,this.dataReady=!0,this.version=0}set needsUpdate($){if($===!0)this.version++}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.images[this.uuid]!==void 0)return $.images[this.uuid];let Q={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let X;if(Array.isArray(Z)){X=[];for(let K=0,W=Z.length;K<W;K++)if(Z[K].isDataTexture)X.push(e4(Z[K].image));else X.push(e4(Z[K]))}else X=e4(Z);Q.url=X}if(!J)$.images[this.uuid]=Q;return Q}}function e4($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap)return yJ.getDataURL($);else if($.data)return{data:Array.from($.data),width:$.width,height:$.height,type:$.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var vZ=0;class x1 extends n6{constructor($=x1.DEFAULT_IMAGE,J=x1.DEFAULT_MAPPING,Q=1001,Z=1001,X=1006,K=1008,W=1023,Y=1009,G=x1.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vZ++}),this.uuid=H8(),this.name="",this.source=new v7($),this.mipmaps=[],this.mapping=J,this.channel=0,this.wrapS=Q,this.wrapT=Z,this.magFilter=X,this.minFilter=K,this.anisotropy=G,this.format=W,this.internalFormat=null,this.type=Y,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new u0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image($=null){this.source.data=$}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy($){return this.name=$.name,this.source=$.source,this.mipmaps=$.mipmaps.slice(0),this.mapping=$.mapping,this.channel=$.channel,this.wrapS=$.wrapS,this.wrapT=$.wrapT,this.magFilter=$.magFilter,this.minFilter=$.minFilter,this.anisotropy=$.anisotropy,this.format=$.format,this.internalFormat=$.internalFormat,this.type=$.type,this.offset.copy($.offset),this.repeat.copy($.repeat),this.center.copy($.center),this.rotation=$.rotation,this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrix.copy($.matrix),this.generateMipmaps=$.generateMipmaps,this.premultiplyAlpha=$.premultiplyAlpha,this.flipY=$.flipY,this.unpackAlignment=$.unpackAlignment,this.colorSpace=$.colorSpace,this.userData=JSON.parse(JSON.stringify($.userData)),this.needsUpdate=!0,this}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.textures[this.uuid]!==void 0)return $.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON($).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!J)$.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv($){if(this.mapping!==300)return $;if($.applyMatrix3(this.matrix),$.x<0||$.x>1)switch(this.wrapS){case 1000:$.x=$.x-Math.floor($.x);break;case 1001:$.x=$.x<0?0:1;break;case 1002:if(Math.abs(Math.floor($.x)%2)===1)$.x=Math.ceil($.x)-$.x;else $.x=$.x-Math.floor($.x);break}if($.y<0||$.y>1)switch(this.wrapT){case 1000:$.y=$.y-Math.floor($.y);break;case 1001:$.y=$.y<0?0:1;break;case 1002:if(Math.abs(Math.floor($.y)%2)===1)$.y=Math.ceil($.y)-$.y;else $.y=$.y-Math.floor($.y);break}if(this.flipY)$.y=1-$.y;return $}set needsUpdate($){if($===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate($){if($===!0)this.pmremVersion++}}x1.DEFAULT_IMAGE=null;x1.DEFAULT_MAPPING=300;x1.DEFAULT_ANISOTROPY=1;class t0{constructor($=0,J=0,Q=0,Z=1){t0.prototype.isVector4=!0,this.x=$,this.y=J,this.z=Q,this.w=Z}get width(){return this.z}set width($){this.z=$}get height(){return this.w}set height($){this.w=$}set($,J,Q,Z){return this.x=$,this.y=J,this.z=Q,this.w=Z,this}setScalar($){return this.x=$,this.y=$,this.z=$,this.w=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setW($){return this.w=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;case 3:this.w=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this.w=$.w!==void 0?$.w:1,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this.w+=$.w,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this.w+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this.w=$.w+J.w,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this.w+=$.w*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this.w-=$.w,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this.w-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this.w=$.w-J.w,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this.w*=$.w,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this.w*=$,this}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,X=this.w,K=$.elements;return this.x=K[0]*J+K[4]*Q+K[8]*Z+K[12]*X,this.y=K[1]*J+K[5]*Q+K[9]*Z+K[13]*X,this.z=K[2]*J+K[6]*Q+K[10]*Z+K[14]*X,this.w=K[3]*J+K[7]*Q+K[11]*Z+K[15]*X,this}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this.w/=$.w,this}divideScalar($){return this.multiplyScalar(1/$)}setAxisAngleFromQuaternion($){this.w=2*Math.acos($.w);let J=Math.sqrt(1-$.w*$.w);if(J<0.0001)this.x=1,this.y=0,this.z=0;else this.x=$.x/J,this.y=$.y/J,this.z=$.z/J;return this}setAxisAngleFromRotationMatrix($){let J,Q,Z,X,K=0.01,W=0.1,Y=$.elements,G=Y[0],H=Y[4],U=Y[8],q=Y[1],V=Y[5],F=Y[9],D=Y[2],M=Y[6],N=Y[10];if(Math.abs(H-q)<0.01&&Math.abs(U-D)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(H+q)<0.1&&Math.abs(U+D)<0.1&&Math.abs(F+M)<0.1&&Math.abs(G+V+N-3)<0.1)return this.set(1,0,0,0),this;J=Math.PI;let _=(G+1)/2,R=(V+1)/2,L=(N+1)/2,P=(H+q)/4,A=(U+D)/4,k=(F+M)/4;if(_>R&&_>L)if(_<0.01)Q=0,Z=0.707106781,X=0.707106781;else Q=Math.sqrt(_),Z=P/Q,X=A/Q;else if(R>L)if(R<0.01)Q=0.707106781,Z=0,X=0.707106781;else Z=Math.sqrt(R),Q=P/Z,X=k/Z;else if(L<0.01)Q=0.707106781,Z=0.707106781,X=0;else X=Math.sqrt(L),Q=A/X,Z=k/X;return this.set(Q,Z,X,J),this}let z=Math.sqrt((M-F)*(M-F)+(U-D)*(U-D)+(q-H)*(q-H));if(Math.abs(z)<0.001)z=1;return this.x=(M-F)/z,this.y=(U-D)/z,this.z=(q-H)/z,this.w=Math.acos((G+V+N-1)/2),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this.w=J[15],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this.w=Math.min(this.w,$.w),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this.w=Math.max(this.w,$.w),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this.w=Math.max($.w,Math.min(J.w,this.w)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this.w=Math.max($,Math.min(J,this.w)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z+this.w*$.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this.w+=($.w-this.w)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this.w=$.w+(J.w-$.w)*Q,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z&&$.w===this.w}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this.w=$[J+3],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$[J+3]=this.w,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this.w=$.getW(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fJ extends n6{constructor($=1,J=1,Q={}){super();this.isRenderTarget=!0,this.width=$,this.height=J,this.depth=1,this.scissor=new t0(0,0,$,J),this.scissorTest=!1,this.viewport=new t0(0,0,$,J);let Z={width:$,height:J,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let X=new x1(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);X.flipY=!1,X.generateMipmaps=Q.generateMipmaps,X.internalFormat=Q.internalFormat,this.textures=[];let K=Q.count;for(let W=0;W<K;W++)this.textures[W]=X.clone(),this.textures[W].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture($){this.textures[0]=$}setSize($,J,Q=1){if(this.width!==$||this.height!==J||this.depth!==Q){this.width=$,this.height=J,this.depth=Q;for(let Z=0,X=this.textures.length;Z<X;Z++)this.textures[Z].image.width=$,this.textures[Z].image.height=J,this.textures[Z].image.depth=Q;this.dispose()}this.viewport.set(0,0,$,J),this.scissor.set(0,0,$,J)}clone(){return new this.constructor().copy(this)}copy($){this.width=$.width,this.height=$.height,this.depth=$.depth,this.scissor.copy($.scissor),this.scissorTest=$.scissorTest,this.viewport.copy($.viewport),this.textures.length=0;for(let Q=0,Z=$.textures.length;Q<Z;Q++)this.textures[Q]=$.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let J=Object.assign({},$.texture.image);if(this.texture.source=new v7(J),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,$.depthTexture!==null)this.depthTexture=$.depthTexture.clone();return this.samples=$.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class f1 extends fJ{constructor($=1,J=1,Q={}){super($,J,Q);this.isWebGLRenderTarget=!0}}class h7 extends x1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate($){this.layerUpdates.add($)}clearLayerUpdates(){this.layerUpdates.clear()}}class vJ extends x1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O6{constructor($=0,J=0,Q=0,Z=1){this.isQuaternion=!0,this._x=$,this._y=J,this._z=Q,this._w=Z}static slerpFlat($,J,Q,Z,X,K,W){let Y=Q[Z+0],G=Q[Z+1],H=Q[Z+2],U=Q[Z+3],q=X[K+0],V=X[K+1],F=X[K+2],D=X[K+3];if(W===0){$[J+0]=Y,$[J+1]=G,$[J+2]=H,$[J+3]=U;return}if(W===1){$[J+0]=q,$[J+1]=V,$[J+2]=F,$[J+3]=D;return}if(U!==D||Y!==q||G!==V||H!==F){let M=1-W,N=Y*q+G*V+H*F+U*D,z=N>=0?1:-1,_=1-N*N;if(_>Number.EPSILON){let L=Math.sqrt(_),P=Math.atan2(L,N*z);M=Math.sin(M*P)/L,W=Math.sin(W*P)/L}let R=W*z;if(Y=Y*M+q*R,G=G*M+V*R,H=H*M+F*R,U=U*M+D*R,M===1-W){let L=1/Math.sqrt(Y*Y+G*G+H*H+U*U);Y*=L,G*=L,H*=L,U*=L}}$[J]=Y,$[J+1]=G,$[J+2]=H,$[J+3]=U}static multiplyQuaternionsFlat($,J,Q,Z,X,K){let W=Q[Z],Y=Q[Z+1],G=Q[Z+2],H=Q[Z+3],U=X[K],q=X[K+1],V=X[K+2],F=X[K+3];return $[J]=W*F+H*U+Y*V-G*q,$[J+1]=Y*F+H*q+G*U-W*V,$[J+2]=G*F+H*V+W*q-Y*U,$[J+3]=H*F-W*U-Y*q-G*V,$}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get w(){return this._w}set w($){this._w=$,this._onChangeCallback()}set($,J,Q,Z){return this._x=$,this._y=J,this._z=Q,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy($){return this._x=$.x,this._y=$.y,this._z=$.z,this._w=$.w,this._onChangeCallback(),this}setFromEuler($,J=!0){let{_x:Q,_y:Z,_z:X,_order:K}=$,W=Math.cos,Y=Math.sin,G=W(Q/2),H=W(Z/2),U=W(X/2),q=Y(Q/2),V=Y(Z/2),F=Y(X/2);switch(K){case"XYZ":this._x=q*H*U+G*V*F,this._y=G*V*U-q*H*F,this._z=G*H*F+q*V*U,this._w=G*H*U-q*V*F;break;case"YXZ":this._x=q*H*U+G*V*F,this._y=G*V*U-q*H*F,this._z=G*H*F-q*V*U,this._w=G*H*U+q*V*F;break;case"ZXY":this._x=q*H*U-G*V*F,this._y=G*V*U+q*H*F,this._z=G*H*F+q*V*U,this._w=G*H*U-q*V*F;break;case"ZYX":this._x=q*H*U-G*V*F,this._y=G*V*U+q*H*F,this._z=G*H*F-q*V*U,this._w=G*H*U+q*V*F;break;case"YZX":this._x=q*H*U+G*V*F,this._y=G*V*U+q*H*F,this._z=G*H*F-q*V*U,this._w=G*H*U-q*V*F;break;case"XZY":this._x=q*H*U-G*V*F,this._y=G*V*U-q*H*F,this._z=G*H*F+q*V*U,this._w=G*H*U+q*V*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(J===!0)this._onChangeCallback();return this}setFromAxisAngle($,J){let Q=J/2,Z=Math.sin(Q);return this._x=$.x*Z,this._y=$.y*Z,this._z=$.z*Z,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix($){let J=$.elements,Q=J[0],Z=J[4],X=J[8],K=J[1],W=J[5],Y=J[9],G=J[2],H=J[6],U=J[10],q=Q+W+U;if(q>0){let V=0.5/Math.sqrt(q+1);this._w=0.25/V,this._x=(H-Y)*V,this._y=(X-G)*V,this._z=(K-Z)*V}else if(Q>W&&Q>U){let V=2*Math.sqrt(1+Q-W-U);this._w=(H-Y)/V,this._x=0.25*V,this._y=(Z+K)/V,this._z=(X+G)/V}else if(W>U){let V=2*Math.sqrt(1+W-Q-U);this._w=(X-G)/V,this._x=(Z+K)/V,this._y=0.25*V,this._z=(Y+H)/V}else{let V=2*Math.sqrt(1+U-Q-W);this._w=(K-Z)/V,this._x=(X+G)/V,this._y=(Y+H)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors($,J){let Q=$.dot(J)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs($.x)>Math.abs($.z))this._x=-$.y,this._y=$.x,this._z=0,this._w=Q;else this._x=0,this._y=-$.z,this._z=$.y,this._w=Q;else this._x=$.y*J.z-$.z*J.y,this._y=$.z*J.x-$.x*J.z,this._z=$.x*J.y-$.y*J.x,this._w=Q;return this.normalize()}angleTo($){return 2*Math.acos(Math.abs(E1(this.dot($),-1,1)))}rotateTowards($,J){let Q=this.angleTo($);if(Q===0)return this;let Z=Math.min(1,J/Q);return this.slerp($,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot($){return this._x*$._x+this._y*$._y+this._z*$._z+this._w*$._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let $=this.length();if($===0)this._x=0,this._y=0,this._z=0,this._w=1;else $=1/$,this._x=this._x*$,this._y=this._y*$,this._z=this._z*$,this._w=this._w*$;return this._onChangeCallback(),this}multiply($){return this.multiplyQuaternions(this,$)}premultiply($){return this.multiplyQuaternions($,this)}multiplyQuaternions($,J){let{_x:Q,_y:Z,_z:X,_w:K}=$,W=J._x,Y=J._y,G=J._z,H=J._w;return this._x=Q*H+K*W+Z*G-X*Y,this._y=Z*H+K*Y+X*W-Q*G,this._z=X*H+K*G+Q*Y-Z*W,this._w=K*H-Q*W-Z*Y-X*G,this._onChangeCallback(),this}slerp($,J){if(J===0)return this;if(J===1)return this.copy($);let Q=this._x,Z=this._y,X=this._z,K=this._w,W=K*$._w+Q*$._x+Z*$._y+X*$._z;if(W<0)this._w=-$._w,this._x=-$._x,this._y=-$._y,this._z=-$._z,W=-W;else this.copy($);if(W>=1)return this._w=K,this._x=Q,this._y=Z,this._z=X,this;let Y=1-W*W;if(Y<=Number.EPSILON){let V=1-J;return this._w=V*K+J*this._w,this._x=V*Q+J*this._x,this._y=V*Z+J*this._y,this._z=V*X+J*this._z,this.normalize(),this}let G=Math.sqrt(Y),H=Math.atan2(G,W),U=Math.sin((1-J)*H)/G,q=Math.sin(J*H)/G;return this._w=K*U+this._w*q,this._x=Q*U+this._x*q,this._y=Z*U+this._y*q,this._z=X*U+this._z*q,this._onChangeCallback(),this}slerpQuaternions($,J,Q){return this.copy($).slerp(J,Q)}random(){let $=2*Math.PI*Math.random(),J=2*Math.PI*Math.random(),Q=Math.random(),Z=Math.sqrt(1-Q),X=Math.sqrt(Q);return this.set(Z*Math.sin($),Z*Math.cos($),X*Math.sin(J),X*Math.cos(J))}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._w===this._w}fromArray($,J=0){return this._x=$[J],this._y=$[J+1],this._z=$[J+2],this._w=$[J+3],this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._w,$}fromBufferAttribute($,J){return this._x=$.getX(J),this._y=$.getY(J),this._z=$.getZ(J),this._w=$.getW(J),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor($=0,J=0,Q=0){C.prototype.isVector3=!0,this.x=$,this.y=J,this.z=Q}set($,J,Q){if(Q===void 0)Q=this.z;return this.x=$,this.y=J,this.z=Q,this}setScalar($){return this.x=$,this.y=$,this.z=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this}multiplyVectors($,J){return this.x=$.x*J.x,this.y=$.y*J.y,this.z=$.z*J.z,this}applyEuler($){return this.applyQuaternion(B$.setFromEuler($))}applyAxisAngle($,J){return this.applyQuaternion(B$.setFromAxisAngle($,J))}applyMatrix3($){let J=this.x,Q=this.y,Z=this.z,X=$.elements;return this.x=X[0]*J+X[3]*Q+X[6]*Z,this.y=X[1]*J+X[4]*Q+X[7]*Z,this.z=X[2]*J+X[5]*Q+X[8]*Z,this}applyNormalMatrix($){return this.applyMatrix3($).normalize()}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,X=$.elements,K=1/(X[3]*J+X[7]*Q+X[11]*Z+X[15]);return this.x=(X[0]*J+X[4]*Q+X[8]*Z+X[12])*K,this.y=(X[1]*J+X[5]*Q+X[9]*Z+X[13])*K,this.z=(X[2]*J+X[6]*Q+X[10]*Z+X[14])*K,this}applyQuaternion($){let J=this.x,Q=this.y,Z=this.z,X=$.x,K=$.y,W=$.z,Y=$.w,G=2*(K*Z-W*Q),H=2*(W*J-X*Z),U=2*(X*Q-K*J);return this.x=J+Y*G+K*U-W*H,this.y=Q+Y*H+W*G-X*U,this.z=Z+Y*U+X*H-K*G,this}project($){return this.applyMatrix4($.matrixWorldInverse).applyMatrix4($.projectionMatrix)}unproject($){return this.applyMatrix4($.projectionMatrixInverse).applyMatrix4($.matrixWorld)}transformDirection($){let J=this.x,Q=this.y,Z=this.z,X=$.elements;return this.x=X[0]*J+X[4]*Q+X[8]*Z,this.y=X[1]*J+X[5]*Q+X[9]*Z,this.z=X[2]*J+X[6]*Q+X[10]*Z,this.normalize()}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this}divideScalar($){return this.multiplyScalar(1/$)}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this}cross($){return this.crossVectors(this,$)}crossVectors($,J){let{x:Q,y:Z,z:X}=$,K=J.x,W=J.y,Y=J.z;return this.x=Z*Y-X*W,this.y=X*K-Q*Y,this.z=Q*W-Z*K,this}projectOnVector($){let J=$.lengthSq();if(J===0)return this.set(0,0,0);let Q=$.dot(this)/J;return this.copy($).multiplyScalar(Q)}projectOnPlane($){return $7.copy(this).projectOnVector($),this.sub($7)}reflect($){return this.sub($7.copy($).multiplyScalar(2*this.dot($)))}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(E1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y,Z=this.z-$.z;return J*J+Q*Q+Z*Z}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)+Math.abs(this.z-$.z)}setFromSpherical($){return this.setFromSphericalCoords($.radius,$.phi,$.theta)}setFromSphericalCoords($,J,Q){let Z=Math.sin(J)*$;return this.x=Z*Math.sin(Q),this.y=Math.cos(J)*$,this.z=Z*Math.cos(Q),this}setFromCylindrical($){return this.setFromCylindricalCoords($.radius,$.theta,$.y)}setFromCylindricalCoords($,J,Q){return this.x=$*Math.sin(J),this.y=Q,this.z=$*Math.cos(J),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this}setFromMatrixScale($){let J=this.setFromMatrixColumn($,0).length(),Q=this.setFromMatrixColumn($,1).length(),Z=this.setFromMatrixColumn($,2).length();return this.x=J,this.y=Q,this.z=Z,this}setFromMatrixColumn($,J){return this.fromArray($.elements,J*4)}setFromMatrix3Column($,J){return this.fromArray($.elements,J*3)}setFromEuler($){return this.x=$._x,this.y=$._y,this.z=$._z,this}setFromColor($){return this.x=$.r,this.y=$.g,this.z=$.b,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let $=Math.random()*Math.PI*2,J=Math.random()*2-1,Q=Math.sqrt(1-J*J);return this.x=Q*Math.cos($),this.y=J,this.z=Q*Math.sin($),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var $7=new C,B$=new O6;class h8{constructor($=new C(1/0,1/0,1/0),J=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=$,this.max=J}set($,J){return this.min.copy($),this.max.copy(J),this}setFromArray($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J+=3)this.expandByPoint(G6.fromArray($,J));return this}setFromBufferAttribute($){this.makeEmpty();for(let J=0,Q=$.count;J<Q;J++)this.expandByPoint(G6.fromBufferAttribute($,J));return this}setFromPoints($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J++)this.expandByPoint($[J]);return this}setFromCenterAndSize($,J){let Q=G6.copy(J).multiplyScalar(0.5);return this.min.copy($).sub(Q),this.max.copy($).add(Q),this}setFromObject($,J=!1){return this.makeEmpty(),this.expandByObject($,J)}clone(){return new this.constructor().copy(this)}copy($){return this.min.copy($.min),this.max.copy($.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter($){return this.isEmpty()?$.set(0,0,0):$.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize($){return this.isEmpty()?$.set(0,0,0):$.subVectors(this.max,this.min)}expandByPoint($){return this.min.min($),this.max.max($),this}expandByVector($){return this.min.sub($),this.max.add($),this}expandByScalar($){return this.min.addScalar(-$),this.max.addScalar($),this}expandByObject($,J=!1){$.updateWorldMatrix(!1,!1);let Q=$.geometry;if(Q!==void 0){let X=Q.getAttribute("position");if(J===!0&&X!==void 0&&$.isInstancedMesh!==!0)for(let K=0,W=X.count;K<W;K++){if($.isMesh===!0)$.getVertexPosition(K,G6);else G6.fromBufferAttribute(X,K);G6.applyMatrix4($.matrixWorld),this.expandByPoint(G6)}else{if($.boundingBox!==void 0){if($.boundingBox===null)$.computeBoundingBox();u5.copy($.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();u5.copy(Q.boundingBox)}u5.applyMatrix4($.matrixWorld),this.union(u5)}}let Z=$.children;for(let X=0,K=Z.length;X<K;X++)this.expandByObject(Z[X],J);return this}containsPoint($){return $.x>=this.min.x&&$.x<=this.max.x&&$.y>=this.min.y&&$.y<=this.max.y&&$.z>=this.min.z&&$.z<=this.max.z}containsBox($){return this.min.x<=$.min.x&&$.max.x<=this.max.x&&this.min.y<=$.min.y&&$.max.y<=this.max.y&&this.min.z<=$.min.z&&$.max.z<=this.max.z}getParameter($,J){return J.set(($.x-this.min.x)/(this.max.x-this.min.x),($.y-this.min.y)/(this.max.y-this.min.y),($.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox($){return $.max.x>=this.min.x&&$.min.x<=this.max.x&&$.max.y>=this.min.y&&$.min.y<=this.max.y&&$.max.z>=this.min.z&&$.min.z<=this.max.z}intersectsSphere($){return this.clampPoint($.center,G6),G6.distanceToSquared($.center)<=$.radius*$.radius}intersectsPlane($){let J,Q;if($.normal.x>0)J=$.normal.x*this.min.x,Q=$.normal.x*this.max.x;else J=$.normal.x*this.max.x,Q=$.normal.x*this.min.x;if($.normal.y>0)J+=$.normal.y*this.min.y,Q+=$.normal.y*this.max.y;else J+=$.normal.y*this.max.y,Q+=$.normal.y*this.min.y;if($.normal.z>0)J+=$.normal.z*this.min.z,Q+=$.normal.z*this.max.z;else J+=$.normal.z*this.max.z,Q+=$.normal.z*this.min.z;return J<=-$.constant&&Q>=-$.constant}intersectsTriangle($){if(this.isEmpty())return!1;this.getCenter(Q5),d5.subVectors(this.max,Q5),R8.subVectors($.a,Q5),O8.subVectors($.b,Q5),B8.subVectors($.c,Q5),g6.subVectors(O8,R8),m6.subVectors(B8,O8),t6.subVectors(R8,B8);let J=[0,-g6.z,g6.y,0,-m6.z,m6.y,0,-t6.z,t6.y,g6.z,0,-g6.x,m6.z,0,-m6.x,t6.z,0,-t6.x,-g6.y,g6.x,0,-m6.y,m6.x,0,-t6.y,t6.x,0];if(!J7(J,R8,O8,B8,d5))return!1;if(J=[1,0,0,0,1,0,0,0,1],!J7(J,R8,O8,B8,d5))return!1;return c5.crossVectors(g6,m6),J=[c5.x,c5.y,c5.z],J7(J,R8,O8,B8,d5)}clampPoint($,J){return J.copy($).clamp(this.min,this.max)}distanceToPoint($){return this.clampPoint($,G6).distanceTo($)}getBoundingSphere($){if(this.isEmpty())$.makeEmpty();else this.getCenter($.center),$.radius=this.getSize(G6).length()*0.5;return $}intersect($){if(this.min.max($.min),this.max.min($.max),this.isEmpty())this.makeEmpty();return this}union($){return this.min.min($.min),this.max.max($.max),this}applyMatrix4($){if(this.isEmpty())return this;return L6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4($),L6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4($),L6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4($),L6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4($),L6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4($),L6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4($),L6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4($),L6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4($),this.setFromPoints(L6),this}translate($){return this.min.add($),this.max.add($),this}equals($){return $.min.equals(this.min)&&$.max.equals(this.max)}}var L6=[new C,new C,new C,new C,new C,new C,new C,new C],G6=new C,u5=new h8,R8=new C,O8=new C,B8=new C,g6=new C,m6=new C,t6=new C,Q5=new C,d5=new C,c5=new C,e6=new C;function J7($,J,Q,Z,X){for(let K=0,W=$.length-3;K<=W;K+=3){e6.fromArray($,K);let Y=X.x*Math.abs(e6.x)+X.y*Math.abs(e6.y)+X.z*Math.abs(e6.z),G=J.dot(e6),H=Q.dot(e6),U=Z.dot(e6);if(Math.max(-Math.max(G,H,U),Math.min(G,H,U))>Y)return!1}return!0}var hZ=new h8,Z5=new C,Q7=new C;class p8{constructor($=new C,J=-1){this.isSphere=!0,this.center=$,this.radius=J}set($,J){return this.center.copy($),this.radius=J,this}setFromPoints($,J){let Q=this.center;if(J!==void 0)Q.copy(J);else hZ.setFromPoints($).getCenter(Q);let Z=0;for(let X=0,K=$.length;X<K;X++)Z=Math.max(Z,Q.distanceToSquared($[X]));return this.radius=Math.sqrt(Z),this}copy($){return this.center.copy($.center),this.radius=$.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint($){return $.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint($){return $.distanceTo(this.center)-this.radius}intersectsSphere($){let J=this.radius+$.radius;return $.center.distanceToSquared(this.center)<=J*J}intersectsBox($){return $.intersectsSphere(this)}intersectsPlane($){return Math.abs($.distanceToPoint(this.center))<=this.radius}clampPoint($,J){let Q=this.center.distanceToSquared($);if(J.copy($),Q>this.radius*this.radius)J.sub(this.center).normalize(),J.multiplyScalar(this.radius).add(this.center);return J}getBoundingBox($){if(this.isEmpty())return $.makeEmpty(),$;return $.set(this.center,this.center),$.expandByScalar(this.radius),$}applyMatrix4($){return this.center.applyMatrix4($),this.radius=this.radius*$.getMaxScaleOnAxis(),this}translate($){return this.center.add($),this}expandByPoint($){if(this.isEmpty())return this.center.copy($),this.radius=0,this;Z5.subVectors($,this.center);let J=Z5.lengthSq();if(J>this.radius*this.radius){let Q=Math.sqrt(J),Z=(Q-this.radius)*0.5;this.center.addScaledVector(Z5,Z/Q),this.radius+=Z}return this}union($){if($.isEmpty())return this;if(this.isEmpty())return this.copy($),this;if(this.center.equals($.center)===!0)this.radius=Math.max(this.radius,$.radius);else Q7.subVectors($.center,this.center).setLength($.radius),this.expandByPoint(Z5.copy($.center).add(Q7)),this.expandByPoint(Z5.copy($.center).sub(Q7));return this}equals($){return $.center.equals(this.center)&&$.radius===this.radius}clone(){return new this.constructor().copy(this)}}var A6=new C,Z7=new C,n5=new C,l6=new C,X7=new C,i5=new C,K7=new C;class g8{constructor($=new C,J=new C(0,0,-1)){this.origin=$,this.direction=J}set($,J){return this.origin.copy($),this.direction.copy(J),this}copy($){return this.origin.copy($.origin),this.direction.copy($.direction),this}at($,J){return J.copy(this.origin).addScaledVector(this.direction,$)}lookAt($){return this.direction.copy($).sub(this.origin).normalize(),this}recast($){return this.origin.copy(this.at($,A6)),this}closestPointToPoint($,J){J.subVectors($,this.origin);let Q=J.dot(this.direction);if(Q<0)return J.copy(this.origin);return J.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint($){return Math.sqrt(this.distanceSqToPoint($))}distanceSqToPoint($){let J=A6.subVectors($,this.origin).dot(this.direction);if(J<0)return this.origin.distanceToSquared($);return A6.copy(this.origin).addScaledVector(this.direction,J),A6.distanceToSquared($)}distanceSqToSegment($,J,Q,Z){Z7.copy($).add(J).multiplyScalar(0.5),n5.copy(J).sub($).normalize(),l6.copy(this.origin).sub(Z7);let X=$.distanceTo(J)*0.5,K=-this.direction.dot(n5),W=l6.dot(this.direction),Y=-l6.dot(n5),G=l6.lengthSq(),H=Math.abs(1-K*K),U,q,V,F;if(H>0)if(U=K*Y-W,q=K*W-Y,F=X*H,U>=0)if(q>=-F)if(q<=F){let D=1/H;U*=D,q*=D,V=U*(U+K*q+2*W)+q*(K*U+q+2*Y)+G}else q=X,U=Math.max(0,-(K*q+W)),V=-U*U+q*(q+2*Y)+G;else q=-X,U=Math.max(0,-(K*q+W)),V=-U*U+q*(q+2*Y)+G;else if(q<=-F)U=Math.max(0,-(-K*X+W)),q=U>0?-X:Math.min(Math.max(-X,-Y),X),V=-U*U+q*(q+2*Y)+G;else if(q<=F)U=0,q=Math.min(Math.max(-X,-Y),X),V=q*(q+2*Y)+G;else U=Math.max(0,-(K*X+W)),q=U>0?X:Math.min(Math.max(-X,-Y),X),V=-U*U+q*(q+2*Y)+G;else q=K>0?-X:X,U=Math.max(0,-(K*q+W)),V=-U*U+q*(q+2*Y)+G;if(Q)Q.copy(this.origin).addScaledVector(this.direction,U);if(Z)Z.copy(Z7).addScaledVector(n5,q);return V}intersectSphere($,J){A6.subVectors($.center,this.origin);let Q=A6.dot(this.direction),Z=A6.dot(A6)-Q*Q,X=$.radius*$.radius;if(Z>X)return null;let K=Math.sqrt(X-Z),W=Q-K,Y=Q+K;if(Y<0)return null;if(W<0)return this.at(Y,J);return this.at(W,J)}intersectsSphere($){return this.distanceSqToPoint($.center)<=$.radius*$.radius}distanceToPlane($){let J=$.normal.dot(this.direction);if(J===0){if($.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot($.normal)+$.constant)/J;return Q>=0?Q:null}intersectPlane($,J){let Q=this.distanceToPlane($);if(Q===null)return null;return this.at(Q,J)}intersectsPlane($){let J=$.distanceToPoint(this.origin);if(J===0)return!0;if($.normal.dot(this.direction)*J<0)return!0;return!1}intersectBox($,J){let Q,Z,X,K,W,Y,G=1/this.direction.x,H=1/this.direction.y,U=1/this.direction.z,q=this.origin;if(G>=0)Q=($.min.x-q.x)*G,Z=($.max.x-q.x)*G;else Q=($.max.x-q.x)*G,Z=($.min.x-q.x)*G;if(H>=0)X=($.min.y-q.y)*H,K=($.max.y-q.y)*H;else X=($.max.y-q.y)*H,K=($.min.y-q.y)*H;if(Q>K||X>Z)return null;if(X>Q||isNaN(Q))Q=X;if(K<Z||isNaN(Z))Z=K;if(U>=0)W=($.min.z-q.z)*U,Y=($.max.z-q.z)*U;else W=($.max.z-q.z)*U,Y=($.min.z-q.z)*U;if(Q>Y||W>Z)return null;if(W>Q||Q!==Q)Q=W;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at(Q>=0?Q:Z,J)}intersectsBox($){return this.intersectBox($,A6)!==null}intersectTriangle($,J,Q,Z,X){X7.subVectors(J,$),i5.subVectors(Q,$),K7.crossVectors(X7,i5);let K=this.direction.dot(K7),W;if(K>0){if(Z)return null;W=1}else if(K<0)W=-1,K=-K;else return null;l6.subVectors(this.origin,$);let Y=W*this.direction.dot(i5.crossVectors(l6,i5));if(Y<0)return null;let G=W*this.direction.dot(X7.cross(l6));if(G<0)return null;if(Y+G>K)return null;let H=-W*l6.dot(K7);if(H<0)return null;return this.at(H/K,X)}applyMatrix4($){return this.origin.applyMatrix4($),this.direction.transformDirection($),this}equals($){return $.origin.equals(this.origin)&&$.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $1{constructor($,J,Q,Z,X,K,W,Y,G,H,U,q,V,F,D,M){if($1.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],$!==void 0)this.set($,J,Q,Z,X,K,W,Y,G,H,U,q,V,F,D,M)}set($,J,Q,Z,X,K,W,Y,G,H,U,q,V,F,D,M){let N=this.elements;return N[0]=$,N[4]=J,N[8]=Q,N[12]=Z,N[1]=X,N[5]=K,N[9]=W,N[13]=Y,N[2]=G,N[6]=H,N[10]=U,N[14]=q,N[3]=V,N[7]=F,N[11]=D,N[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $1().fromArray(this.elements)}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],J[9]=Q[9],J[10]=Q[10],J[11]=Q[11],J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],J[15]=Q[15],this}copyPosition($){let J=this.elements,Q=$.elements;return J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],this}setFromMatrix3($){let J=$.elements;return this.set(J[0],J[3],J[6],0,J[1],J[4],J[7],0,J[2],J[5],J[8],0,0,0,0,1),this}extractBasis($,J,Q){return $.setFromMatrixColumn(this,0),J.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis($,J,Q){return this.set($.x,J.x,Q.x,0,$.y,J.y,Q.y,0,$.z,J.z,Q.z,0,0,0,0,1),this}extractRotation($){let J=this.elements,Q=$.elements,Z=1/E8.setFromMatrixColumn($,0).length(),X=1/E8.setFromMatrixColumn($,1).length(),K=1/E8.setFromMatrixColumn($,2).length();return J[0]=Q[0]*Z,J[1]=Q[1]*Z,J[2]=Q[2]*Z,J[3]=0,J[4]=Q[4]*X,J[5]=Q[5]*X,J[6]=Q[6]*X,J[7]=0,J[8]=Q[8]*K,J[9]=Q[9]*K,J[10]=Q[10]*K,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromEuler($){let J=this.elements,Q=$.x,Z=$.y,X=$.z,K=Math.cos(Q),W=Math.sin(Q),Y=Math.cos(Z),G=Math.sin(Z),H=Math.cos(X),U=Math.sin(X);if($.order==="XYZ"){let q=K*H,V=K*U,F=W*H,D=W*U;J[0]=Y*H,J[4]=-Y*U,J[8]=G,J[1]=V+F*G,J[5]=q-D*G,J[9]=-W*Y,J[2]=D-q*G,J[6]=F+V*G,J[10]=K*Y}else if($.order==="YXZ"){let q=Y*H,V=Y*U,F=G*H,D=G*U;J[0]=q+D*W,J[4]=F*W-V,J[8]=K*G,J[1]=K*U,J[5]=K*H,J[9]=-W,J[2]=V*W-F,J[6]=D+q*W,J[10]=K*Y}else if($.order==="ZXY"){let q=Y*H,V=Y*U,F=G*H,D=G*U;J[0]=q-D*W,J[4]=-K*U,J[8]=F+V*W,J[1]=V+F*W,J[5]=K*H,J[9]=D-q*W,J[2]=-K*G,J[6]=W,J[10]=K*Y}else if($.order==="ZYX"){let q=K*H,V=K*U,F=W*H,D=W*U;J[0]=Y*H,J[4]=F*G-V,J[8]=q*G+D,J[1]=Y*U,J[5]=D*G+q,J[9]=V*G-F,J[2]=-G,J[6]=W*Y,J[10]=K*Y}else if($.order==="YZX"){let q=K*Y,V=K*G,F=W*Y,D=W*G;J[0]=Y*H,J[4]=D-q*U,J[8]=F*U+V,J[1]=U,J[5]=K*H,J[9]=-W*H,J[2]=-G*H,J[6]=V*U+F,J[10]=q-D*U}else if($.order==="XZY"){let q=K*Y,V=K*G,F=W*Y,D=W*G;J[0]=Y*H,J[4]=-U,J[8]=G*H,J[1]=q*U+D,J[5]=K*H,J[9]=V*U-F,J[2]=F*U-V,J[6]=W*H,J[10]=D*U+q}return J[3]=0,J[7]=0,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromQuaternion($){return this.compose(pZ,$,gZ)}lookAt($,J,Q){let Z=this.elements;if(i1.subVectors($,J),i1.lengthSq()===0)i1.z=1;if(i1.normalize(),u6.crossVectors(Q,i1),u6.lengthSq()===0){if(Math.abs(Q.z)===1)i1.x+=0.0001;else i1.z+=0.0001;i1.normalize(),u6.crossVectors(Q,i1)}return u6.normalize(),o5.crossVectors(i1,u6),Z[0]=u6.x,Z[4]=o5.x,Z[8]=i1.x,Z[1]=u6.y,Z[5]=o5.y,Z[9]=i1.y,Z[2]=u6.z,Z[6]=o5.z,Z[10]=i1.z,this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,X=this.elements,K=Q[0],W=Q[4],Y=Q[8],G=Q[12],H=Q[1],U=Q[5],q=Q[9],V=Q[13],F=Q[2],D=Q[6],M=Q[10],N=Q[14],z=Q[3],_=Q[7],R=Q[11],L=Q[15],P=Z[0],A=Z[4],k=Z[8],x=Z[12],E=Z[1],O=Z[5],I=Z[9],j=Z[13],v=Z[2],h=Z[6],m=Z[10],d=Z[14],a=Z[3],g=Z[7],Y0=Z[11],t=Z[15];return X[0]=K*P+W*E+Y*v+G*a,X[4]=K*A+W*O+Y*h+G*g,X[8]=K*k+W*I+Y*m+G*Y0,X[12]=K*x+W*j+Y*d+G*t,X[1]=H*P+U*E+q*v+V*a,X[5]=H*A+U*O+q*h+V*g,X[9]=H*k+U*I+q*m+V*Y0,X[13]=H*x+U*j+q*d+V*t,X[2]=F*P+D*E+M*v+N*a,X[6]=F*A+D*O+M*h+N*g,X[10]=F*k+D*I+M*m+N*Y0,X[14]=F*x+D*j+M*d+N*t,X[3]=z*P+_*E+R*v+L*a,X[7]=z*A+_*O+R*h+L*g,X[11]=z*k+_*I+R*m+L*Y0,X[15]=z*x+_*j+R*d+L*t,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[4]*=$,J[8]*=$,J[12]*=$,J[1]*=$,J[5]*=$,J[9]*=$,J[13]*=$,J[2]*=$,J[6]*=$,J[10]*=$,J[14]*=$,J[3]*=$,J[7]*=$,J[11]*=$,J[15]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[4],Z=$[8],X=$[12],K=$[1],W=$[5],Y=$[9],G=$[13],H=$[2],U=$[6],q=$[10],V=$[14],F=$[3],D=$[7],M=$[11],N=$[15];return F*(+X*Y*U-Z*G*U-X*W*q+Q*G*q+Z*W*V-Q*Y*V)+D*(+J*Y*V-J*G*q+X*K*q-Z*K*V+Z*G*H-X*Y*H)+M*(+J*G*U-J*W*V-X*K*U+Q*K*V+X*W*H-Q*G*H)+N*(-Z*W*H-J*Y*U+J*W*q+Z*K*U-Q*K*q+Q*Y*H)}transpose(){let $=this.elements,J;return J=$[1],$[1]=$[4],$[4]=J,J=$[2],$[2]=$[8],$[8]=J,J=$[6],$[6]=$[9],$[9]=J,J=$[3],$[3]=$[12],$[12]=J,J=$[7],$[7]=$[13],$[13]=J,J=$[11],$[11]=$[14],$[14]=J,this}setPosition($,J,Q){let Z=this.elements;if($.isVector3)Z[12]=$.x,Z[13]=$.y,Z[14]=$.z;else Z[12]=$,Z[13]=J,Z[14]=Q;return this}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],X=$[3],K=$[4],W=$[5],Y=$[6],G=$[7],H=$[8],U=$[9],q=$[10],V=$[11],F=$[12],D=$[13],M=$[14],N=$[15],z=U*M*G-D*q*G+D*Y*V-W*M*V-U*Y*N+W*q*N,_=F*q*G-H*M*G-F*Y*V+K*M*V+H*Y*N-K*q*N,R=H*D*G-F*U*G+F*W*V-K*D*V-H*W*N+K*U*N,L=F*U*Y-H*D*Y-F*W*q+K*D*q+H*W*M-K*U*M,P=J*z+Q*_+Z*R+X*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return $[0]=z*A,$[1]=(D*q*X-U*M*X-D*Z*V+Q*M*V+U*Z*N-Q*q*N)*A,$[2]=(W*M*X-D*Y*X+D*Z*G-Q*M*G-W*Z*N+Q*Y*N)*A,$[3]=(U*Y*X-W*q*X-U*Z*G+Q*q*G+W*Z*V-Q*Y*V)*A,$[4]=_*A,$[5]=(H*M*X-F*q*X+F*Z*V-J*M*V-H*Z*N+J*q*N)*A,$[6]=(F*Y*X-K*M*X-F*Z*G+J*M*G+K*Z*N-J*Y*N)*A,$[7]=(K*q*X-H*Y*X+H*Z*G-J*q*G-K*Z*V+J*Y*V)*A,$[8]=R*A,$[9]=(F*U*X-H*D*X-F*Q*V+J*D*V+H*Q*N-J*U*N)*A,$[10]=(K*D*X-F*W*X+F*Q*G-J*D*G-K*Q*N+J*W*N)*A,$[11]=(H*W*X-K*U*X-H*Q*G+J*U*G+K*Q*V-J*W*V)*A,$[12]=L*A,$[13]=(H*D*Z-F*U*Z+F*Q*q-J*D*q-H*Q*M+J*U*M)*A,$[14]=(F*W*Z-K*D*Z-F*Q*Y+J*D*Y+K*Q*M-J*W*M)*A,$[15]=(K*U*Z-H*W*Z+H*Q*Y-J*U*Y-K*Q*q+J*W*q)*A,this}scale($){let J=this.elements,Q=$.x,Z=$.y,X=$.z;return J[0]*=Q,J[4]*=Z,J[8]*=X,J[1]*=Q,J[5]*=Z,J[9]*=X,J[2]*=Q,J[6]*=Z,J[10]*=X,J[3]*=Q,J[7]*=Z,J[11]*=X,this}getMaxScaleOnAxis(){let $=this.elements,J=$[0]*$[0]+$[1]*$[1]+$[2]*$[2],Q=$[4]*$[4]+$[5]*$[5]+$[6]*$[6],Z=$[8]*$[8]+$[9]*$[9]+$[10]*$[10];return Math.sqrt(Math.max(J,Q,Z))}makeTranslation($,J,Q){if($.isVector3)this.set(1,0,0,$.x,0,1,0,$.y,0,0,1,$.z,0,0,0,1);else this.set(1,0,0,$,0,1,0,J,0,0,1,Q,0,0,0,1);return this}makeRotationX($){let J=Math.cos($),Q=Math.sin($);return this.set(1,0,0,0,0,J,-Q,0,0,Q,J,0,0,0,0,1),this}makeRotationY($){let J=Math.cos($),Q=Math.sin($);return this.set(J,0,Q,0,0,1,0,0,-Q,0,J,0,0,0,0,1),this}makeRotationZ($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,0,Q,J,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis($,J){let Q=Math.cos(J),Z=Math.sin(J),X=1-Q,K=$.x,W=$.y,Y=$.z,G=X*K,H=X*W;return this.set(G*K+Q,G*W-Z*Y,G*Y+Z*W,0,G*W+Z*Y,H*W+Q,H*Y-Z*K,0,G*Y-Z*W,H*Y+Z*K,X*Y*Y+Q,0,0,0,0,1),this}makeScale($,J,Q){return this.set($,0,0,0,0,J,0,0,0,0,Q,0,0,0,0,1),this}makeShear($,J,Q,Z,X,K){return this.set(1,Q,X,0,$,1,K,0,J,Z,1,0,0,0,0,1),this}compose($,J,Q){let Z=this.elements,X=J._x,K=J._y,W=J._z,Y=J._w,G=X+X,H=K+K,U=W+W,q=X*G,V=X*H,F=X*U,D=K*H,M=K*U,N=W*U,z=Y*G,_=Y*H,R=Y*U,L=Q.x,P=Q.y,A=Q.z;return Z[0]=(1-(D+N))*L,Z[1]=(V+R)*L,Z[2]=(F-_)*L,Z[3]=0,Z[4]=(V-R)*P,Z[5]=(1-(q+N))*P,Z[6]=(M+z)*P,Z[7]=0,Z[8]=(F+_)*A,Z[9]=(M-z)*A,Z[10]=(1-(q+D))*A,Z[11]=0,Z[12]=$.x,Z[13]=$.y,Z[14]=$.z,Z[15]=1,this}decompose($,J,Q){let Z=this.elements,X=E8.set(Z[0],Z[1],Z[2]).length(),K=E8.set(Z[4],Z[5],Z[6]).length(),W=E8.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)X=-X;$.x=Z[12],$.y=Z[13],$.z=Z[14],H6.copy(this);let G=1/X,H=1/K,U=1/W;return H6.elements[0]*=G,H6.elements[1]*=G,H6.elements[2]*=G,H6.elements[4]*=H,H6.elements[5]*=H,H6.elements[6]*=H,H6.elements[8]*=U,H6.elements[9]*=U,H6.elements[10]*=U,J.setFromRotationMatrix(H6),Q.x=X,Q.y=K,Q.z=W,this}makePerspective($,J,Q,Z,X,K,W=2000){let Y=this.elements,G=2*X/(J-$),H=2*X/(Q-Z),U=(J+$)/(J-$),q=(Q+Z)/(Q-Z),V,F;if(W===2000)V=-(K+X)/(K-X),F=-2*K*X/(K-X);else if(W===2001)V=-K/(K-X),F=-K*X/(K-X);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return Y[0]=G,Y[4]=0,Y[8]=U,Y[12]=0,Y[1]=0,Y[5]=H,Y[9]=q,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=V,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic($,J,Q,Z,X,K,W=2000){let Y=this.elements,G=1/(J-$),H=1/(Q-Z),U=1/(K-X),q=(J+$)*G,V=(Q+Z)*H,F,D;if(W===2000)F=(K+X)*U,D=-2*U;else if(W===2001)F=X*U,D=-1*U;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return Y[0]=2*G,Y[4]=0,Y[8]=0,Y[12]=-q,Y[1]=0,Y[5]=2*H,Y[9]=0,Y[13]=-V,Y[2]=0,Y[6]=0,Y[10]=D,Y[14]=-F,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<16;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<16;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$[J+9]=Q[9],$[J+10]=Q[10],$[J+11]=Q[11],$[J+12]=Q[12],$[J+13]=Q[13],$[J+14]=Q[14],$[J+15]=Q[15],$}}var E8=new C,H6=new $1,pZ=new C(0,0,0),gZ=new C(1,1,1),u6=new C,o5=new C,i1=new C,E$=new $1,_$=new O6;class s1{constructor($=0,J=0,Q=0,Z=s1.DEFAULT_ORDER){this.isEuler=!0,this._x=$,this._y=J,this._z=Q,this._order=Z}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get order(){return this._order}set order($){this._order=$,this._onChangeCallback()}set($,J,Q,Z=this._order){return this._x=$,this._y=J,this._z=Q,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy($){return this._x=$._x,this._y=$._y,this._z=$._z,this._order=$._order,this._onChangeCallback(),this}setFromRotationMatrix($,J=this._order,Q=!0){let Z=$.elements,X=Z[0],K=Z[4],W=Z[8],Y=Z[1],G=Z[5],H=Z[9],U=Z[2],q=Z[6],V=Z[10];switch(J){case"XYZ":if(this._y=Math.asin(E1(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-H,V),this._z=Math.atan2(-K,X);else this._x=Math.atan2(q,G),this._z=0;break;case"YXZ":if(this._x=Math.asin(-E1(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(W,V),this._z=Math.atan2(Y,G);else this._y=Math.atan2(-U,X),this._z=0;break;case"ZXY":if(this._x=Math.asin(E1(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-U,V),this._z=Math.atan2(-K,G);else this._y=0,this._z=Math.atan2(Y,X);break;case"ZYX":if(this._y=Math.asin(-E1(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(q,V),this._z=Math.atan2(Y,X);else this._x=0,this._z=Math.atan2(-K,G);break;case"YZX":if(this._z=Math.asin(E1(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,G),this._y=Math.atan2(-U,X);else this._x=0,this._y=Math.atan2(W,V);break;case"XZY":if(this._z=Math.asin(-E1(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(q,G),this._y=Math.atan2(W,X);else this._x=Math.atan2(-H,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+J)}if(this._order=J,Q===!0)this._onChangeCallback();return this}setFromQuaternion($,J,Q){return E$.makeRotationFromQuaternion($),this.setFromRotationMatrix(E$,J,Q)}setFromVector3($,J=this._order){return this.set($.x,$.y,$.z,J)}reorder($){return _$.setFromEuler(this),this.setFromQuaternion(_$,$)}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._order===this._order}fromArray($){if(this._x=$[0],this._y=$[1],this._z=$[2],$[3]!==void 0)this._order=$[3];return this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._order,$}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}s1.DEFAULT_ORDER="XYZ";class p7{constructor(){this.mask=1}set($){this.mask=(1<<$|0)>>>0}enable($){this.mask|=1<<$|0}enableAll(){this.mask=-1}toggle($){this.mask^=1<<$|0}disable($){this.mask&=~(1<<$|0)}disableAll(){this.mask=0}test($){return(this.mask&$.mask)!==0}isEnabled($){return(this.mask&(1<<$|0))!==0}}var mZ=0,C$=new C,_8=new O6,k6=new $1,s5=new C,X5=new C,lZ=new C,uZ=new O6,w$=new C(1,0,0),L$=new C(0,1,0),A$=new C(0,0,1),k$={type:"added"},dZ={type:"removed"},C8={type:"childadded",child:null},W7={type:"childremoved",child:null};class _1 extends n6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:mZ++}),this.uuid=H8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_1.DEFAULT_UP.clone();let $=new C,J=new s1,Q=new O6,Z=new C(1,1,1);function X(){Q.setFromEuler(J,!1)}function K(){J.setFromQuaternion(Q,void 0,!1)}J._onChange(X),Q._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:$},rotation:{configurable:!0,enumerable:!0,value:J},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new $1},normalMatrix:{value:new u0}}),this.matrix=new $1,this.matrixWorld=new $1,this.matrixAutoUpdate=_1.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new p7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4($){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply($),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion($){return this.quaternion.premultiply($),this}setRotationFromAxisAngle($,J){this.quaternion.setFromAxisAngle($,J)}setRotationFromEuler($){this.quaternion.setFromEuler($,!0)}setRotationFromMatrix($){this.quaternion.setFromRotationMatrix($)}setRotationFromQuaternion($){this.quaternion.copy($)}rotateOnAxis($,J){return _8.setFromAxisAngle($,J),this.quaternion.multiply(_8),this}rotateOnWorldAxis($,J){return _8.setFromAxisAngle($,J),this.quaternion.premultiply(_8),this}rotateX($){return this.rotateOnAxis(w$,$)}rotateY($){return this.rotateOnAxis(L$,$)}rotateZ($){return this.rotateOnAxis(A$,$)}translateOnAxis($,J){return C$.copy($).applyQuaternion(this.quaternion),this.position.add(C$.multiplyScalar(J)),this}translateX($){return this.translateOnAxis(w$,$)}translateY($){return this.translateOnAxis(L$,$)}translateZ($){return this.translateOnAxis(A$,$)}localToWorld($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(this.matrixWorld)}worldToLocal($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(k6.copy(this.matrixWorld).invert())}lookAt($,J,Q){if($.isVector3)s5.copy($);else s5.set($,J,Q);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),X5.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)k6.lookAt(X5,s5,this.up);else k6.lookAt(s5,X5,this.up);if(this.quaternion.setFromRotationMatrix(k6),Z)k6.extractRotation(Z.matrixWorld),_8.setFromRotationMatrix(k6),this.quaternion.premultiply(_8.invert())}add($){if(arguments.length>1){for(let J=0;J<arguments.length;J++)this.add(arguments[J]);return this}if($===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",$),this;if($&&$.isObject3D)$.removeFromParent(),$.parent=this,this.children.push($),$.dispatchEvent(k$),C8.child=$,this.dispatchEvent(C8),C8.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",$);return this}remove($){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let J=this.children.indexOf($);if(J!==-1)$.parent=null,this.children.splice(J,1),$.dispatchEvent(dZ),W7.child=$,this.dispatchEvent(W7),W7.child=null;return this}removeFromParent(){let $=this.parent;if($!==null)$.remove(this);return this}clear(){return this.remove(...this.children)}attach($){if(this.updateWorldMatrix(!0,!1),k6.copy(this.matrixWorld).invert(),$.parent!==null)$.parent.updateWorldMatrix(!0,!1),k6.multiply($.parent.matrixWorld);return $.applyMatrix4(k6),$.removeFromParent(),$.parent=this,this.children.push($),$.updateWorldMatrix(!1,!0),$.dispatchEvent(k$),C8.child=$,this.dispatchEvent(C8),C8.child=null,this}getObjectById($){return this.getObjectByProperty("id",$)}getObjectByName($){return this.getObjectByProperty("name",$)}getObjectByProperty($,J){if(this[$]===J)return this;for(let Q=0,Z=this.children.length;Q<Z;Q++){let K=this.children[Q].getObjectByProperty($,J);if(K!==void 0)return K}return}getObjectsByProperty($,J,Q=[]){if(this[$]===J)Q.push(this);let Z=this.children;for(let X=0,K=Z.length;X<K;X++)Z[X].getObjectsByProperty($,J,Q);return Q}getWorldPosition($){return this.updateWorldMatrix(!0,!1),$.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X5,$,lZ),$}getWorldScale($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X5,uZ,$),$}getWorldDirection($){this.updateWorldMatrix(!0,!1);let J=this.matrixWorld.elements;return $.set(J[8],J[9],J[10]).normalize()}raycast(){}traverse($){$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverse($)}traverseVisible($){if(this.visible===!1)return;$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverseVisible($)}traverseAncestors($){let J=this.parent;if(J!==null)$(J),J.traverseAncestors($)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld($){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].updateMatrixWorld($)}updateWorldMatrix($,J){let Q=this.parent;if($===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(J===!0){let Z=this.children;for(let X=0,K=Z.length;X<K;X++)Z[X].updateWorldMatrix(!1,!0)}}toJSON($){let J=$===void 0||typeof $==="string",Q={};if(J)$={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((W)=>({boxInitialized:W.boxInitialized,boxMin:W.box.min.toArray(),boxMax:W.box.max.toArray(),sphereInitialized:W.sphereInitialized,sphereRadius:W.sphere.radius,sphereCenter:W.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON($),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON($);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function X(W,Y){if(W[Y.uuid]===void 0)W[Y.uuid]=Y.toJSON($);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON($).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON($).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=X($.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let Y=W.shapes;if(Array.isArray(Y))for(let G=0,H=Y.length;G<H;G++){let U=Y[G];X($.shapes,U)}else X($.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)X($.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let Y=0,G=this.material.length;Y<G;Y++)W.push(X($.materials,this.material[Y]));Z.material=W}else Z.material=X($.materials,this.material);if(this.children.length>0){Z.children=[];for(let W=0;W<this.children.length;W++)Z.children.push(this.children[W].toJSON($).object)}if(this.animations.length>0){Z.animations=[];for(let W=0;W<this.animations.length;W++){let Y=this.animations[W];Z.animations.push(X($.animations,Y))}}if(J){let W=K($.geometries),Y=K($.materials),G=K($.textures),H=K($.images),U=K($.shapes),q=K($.skeletons),V=K($.animations),F=K($.nodes);if(W.length>0)Q.geometries=W;if(Y.length>0)Q.materials=Y;if(G.length>0)Q.textures=G;if(H.length>0)Q.images=H;if(U.length>0)Q.shapes=U;if(q.length>0)Q.skeletons=q;if(V.length>0)Q.animations=V;if(F.length>0)Q.nodes=F}return Q.object=Z,Q;function K(W){let Y=[];for(let G in W){let H=W[G];delete H.metadata,Y.push(H)}return Y}}clone($){return new this.constructor().copy(this,$)}copy($,J=!0){if(this.name=$.name,this.up.copy($.up),this.position.copy($.position),this.rotation.order=$.rotation.order,this.quaternion.copy($.quaternion),this.scale.copy($.scale),this.matrix.copy($.matrix),this.matrixWorld.copy($.matrixWorld),this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrixWorldAutoUpdate=$.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=$.matrixWorldNeedsUpdate,this.layers.mask=$.layers.mask,this.visible=$.visible,this.castShadow=$.castShadow,this.receiveShadow=$.receiveShadow,this.frustumCulled=$.frustumCulled,this.renderOrder=$.renderOrder,this.animations=$.animations.slice(),this.userData=JSON.parse(JSON.stringify($.userData)),J===!0)for(let Q=0;Q<$.children.length;Q++){let Z=$.children[Q];this.add(Z.clone())}return this}}_1.DEFAULT_UP=new C(0,1,0);_1.DEFAULT_MATRIX_AUTO_UPDATE=!0;_1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U6=new C,I6=new C,Y7=new C,T6=new C,w8=new C,L8=new C,I$=new C,G7=new C,H7=new C,U7=new C,q7=new t0,V7=new t0,F7=new t0;class q6{constructor($=new C,J=new C,Q=new C){this.a=$,this.b=J,this.c=Q}static getNormal($,J,Q,Z){Z.subVectors(Q,J),U6.subVectors($,J),Z.cross(U6);let X=Z.lengthSq();if(X>0)return Z.multiplyScalar(1/Math.sqrt(X));return Z.set(0,0,0)}static getBarycoord($,J,Q,Z,X){U6.subVectors(Z,J),I6.subVectors(Q,J),Y7.subVectors($,J);let K=U6.dot(U6),W=U6.dot(I6),Y=U6.dot(Y7),G=I6.dot(I6),H=I6.dot(Y7),U=K*G-W*W;if(U===0)return X.set(0,0,0),null;let q=1/U,V=(G*Y-W*H)*q,F=(K*H-W*Y)*q;return X.set(1-V-F,F,V)}static containsPoint($,J,Q,Z){if(this.getBarycoord($,J,Q,Z,T6)===null)return!1;return T6.x>=0&&T6.y>=0&&T6.x+T6.y<=1}static getInterpolation($,J,Q,Z,X,K,W,Y){if(this.getBarycoord($,J,Q,Z,T6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(X,T6.x),Y.addScaledVector(K,T6.y),Y.addScaledVector(W,T6.z),Y}static getInterpolatedAttribute($,J,Q,Z,X,K){return q7.setScalar(0),V7.setScalar(0),F7.setScalar(0),q7.fromBufferAttribute($,J),V7.fromBufferAttribute($,Q),F7.fromBufferAttribute($,Z),K.setScalar(0),K.addScaledVector(q7,X.x),K.addScaledVector(V7,X.y),K.addScaledVector(F7,X.z),K}static isFrontFacing($,J,Q,Z){return U6.subVectors(Q,J),I6.subVectors($,J),U6.cross(I6).dot(Z)<0?!0:!1}set($,J,Q){return this.a.copy($),this.b.copy(J),this.c.copy(Q),this}setFromPointsAndIndices($,J,Q,Z){return this.a.copy($[J]),this.b.copy($[Q]),this.c.copy($[Z]),this}setFromAttributeAndIndices($,J,Q,Z){return this.a.fromBufferAttribute($,J),this.b.fromBufferAttribute($,Q),this.c.fromBufferAttribute($,Z),this}clone(){return new this.constructor().copy(this)}copy($){return this.a.copy($.a),this.b.copy($.b),this.c.copy($.c),this}getArea(){return U6.subVectors(this.c,this.b),I6.subVectors(this.a,this.b),U6.cross(I6).length()*0.5}getMidpoint($){return $.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal($){return q6.getNormal(this.a,this.b,this.c,$)}getPlane($){return $.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord($,J){return q6.getBarycoord($,this.a,this.b,this.c,J)}getInterpolation($,J,Q,Z,X){return q6.getInterpolation($,this.a,this.b,this.c,J,Q,Z,X)}containsPoint($){return q6.containsPoint($,this.a,this.b,this.c)}isFrontFacing($){return q6.isFrontFacing(this.a,this.b,this.c,$)}intersectsBox($){return $.intersectsTriangle(this)}closestPointToPoint($,J){let Q=this.a,Z=this.b,X=this.c,K,W;w8.subVectors(Z,Q),L8.subVectors(X,Q),G7.subVectors($,Q);let Y=w8.dot(G7),G=L8.dot(G7);if(Y<=0&&G<=0)return J.copy(Q);H7.subVectors($,Z);let H=w8.dot(H7),U=L8.dot(H7);if(H>=0&&U<=H)return J.copy(Z);let q=Y*U-H*G;if(q<=0&&Y>=0&&H<=0)return K=Y/(Y-H),J.copy(Q).addScaledVector(w8,K);U7.subVectors($,X);let V=w8.dot(U7),F=L8.dot(U7);if(F>=0&&V<=F)return J.copy(X);let D=V*G-Y*F;if(D<=0&&G>=0&&F<=0)return W=G/(G-F),J.copy(Q).addScaledVector(L8,W);let M=H*F-V*U;if(M<=0&&U-H>=0&&V-F>=0)return I$.subVectors(X,Z),W=(U-H)/(U-H+(V-F)),J.copy(Z).addScaledVector(I$,W);let N=1/(M+D+q);return K=D*N,W=q*N,J.copy(Q).addScaledVector(w8,K).addScaledVector(L8,W)}equals($){return $.a.equals(this.a)&&$.b.equals(this.b)&&$.c.equals(this.c)}}var hJ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},d6={h:0,s:0,l:0},a5={h:0,s:0,l:0};function N7($,J,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return $+(J-$)*6*Q;if(Q<0.5)return J;if(Q<0.6666666666666666)return $+(J-$)*6*(0.6666666666666666-Q);return $}class N0{constructor($,J,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set($,J,Q)}set($,J,Q){if(J===void 0&&Q===void 0){let Z=$;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB($,J,Q);return this}setScalar($){return this.r=$,this.g=$,this.b=$,this}setHex($,J="srgb"){return $=Math.floor($),this.r=($>>16&255)/255,this.g=($>>8&255)/255,this.b=($&255)/255,a0.toWorkingColorSpace(this,J),this}setRGB($,J,Q,Z=a0.workingColorSpace){return this.r=$,this.g=J,this.b=Q,a0.toWorkingColorSpace(this,Z),this}setHSL($,J,Q,Z=a0.workingColorSpace){if($=f7($,1),J=E1(J,0,1),Q=E1(Q,0,1),J===0)this.r=this.g=this.b=Q;else{let X=Q<=0.5?Q*(1+J):Q+J-Q*J,K=2*Q-X;this.r=N7(K,X,$+0.3333333333333333),this.g=N7(K,X,$),this.b=N7(K,X,$-0.3333333333333333)}return a0.toWorkingColorSpace(this,Z),this}setStyle($,J="srgb"){function Q(X){if(X===void 0)return;if(parseFloat(X)<1)console.warn("THREE.Color: Alpha component of "+$+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec($)){let X,K=Z[1],W=Z[2];switch(K){case"rgb":case"rgba":if(X=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return Q(X[4]),this.setRGB(Math.min(255,parseInt(X[1],10))/255,Math.min(255,parseInt(X[2],10))/255,Math.min(255,parseInt(X[3],10))/255,J);if(X=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return Q(X[4]),this.setRGB(Math.min(100,parseInt(X[1],10))/100,Math.min(100,parseInt(X[2],10))/100,Math.min(100,parseInt(X[3],10))/100,J);break;case"hsl":case"hsla":if(X=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return Q(X[4]),this.setHSL(parseFloat(X[1])/360,parseFloat(X[2])/100,parseFloat(X[3])/100,J);break;default:console.warn("THREE.Color: Unknown color model "+$)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec($)){let X=Z[1],K=X.length;if(K===3)return this.setRGB(parseInt(X.charAt(0),16)/15,parseInt(X.charAt(1),16)/15,parseInt(X.charAt(2),16)/15,J);else if(K===6)return this.setHex(parseInt(X,16),J);else console.warn("THREE.Color: Invalid hex color "+$)}else if($&&$.length>0)return this.setColorName($,J);return this}setColorName($,J="srgb"){let Q=hJ[$.toLowerCase()];if(Q!==void 0)this.setHex(Q,J);else console.warn("THREE.Color: Unknown color "+$);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy($){return this.r=$.r,this.g=$.g,this.b=$.b,this}copySRGBToLinear($){return this.r=S6($.r),this.g=S6($.g),this.b=S6($.b),this}copyLinearToSRGB($){return this.r=b8($.r),this.g=b8($.g),this.b=b8($.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex($="srgb"){return a0.fromWorkingColorSpace(y1.copy(this),$),Math.round(E1(y1.r*255,0,255))*65536+Math.round(E1(y1.g*255,0,255))*256+Math.round(E1(y1.b*255,0,255))}getHexString($="srgb"){return("000000"+this.getHex($).toString(16)).slice(-6)}getHSL($,J=a0.workingColorSpace){a0.fromWorkingColorSpace(y1.copy(this),J);let{r:Q,g:Z,b:X}=y1,K=Math.max(Q,Z,X),W=Math.min(Q,Z,X),Y,G,H=(W+K)/2;if(W===K)Y=0,G=0;else{let U=K-W;switch(G=H<=0.5?U/(K+W):U/(2-K-W),K){case Q:Y=(Z-X)/U+(Z<X?6:0);break;case Z:Y=(X-Q)/U+2;break;case X:Y=(Q-Z)/U+4;break}Y/=6}return $.h=Y,$.s=G,$.l=H,$}getRGB($,J=a0.workingColorSpace){return a0.fromWorkingColorSpace(y1.copy(this),J),$.r=y1.r,$.g=y1.g,$.b=y1.b,$}getStyle($="srgb"){a0.fromWorkingColorSpace(y1.copy(this),$);let{r:J,g:Q,b:Z}=y1;if($!=="srgb")return`color(${$} ${J.toFixed(3)} ${Q.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(J*255)},${Math.round(Q*255)},${Math.round(Z*255)})`}offsetHSL($,J,Q){return this.getHSL(d6),this.setHSL(d6.h+$,d6.s+J,d6.l+Q)}add($){return this.r+=$.r,this.g+=$.g,this.b+=$.b,this}addColors($,J){return this.r=$.r+J.r,this.g=$.g+J.g,this.b=$.b+J.b,this}addScalar($){return this.r+=$,this.g+=$,this.b+=$,this}sub($){return this.r=Math.max(0,this.r-$.r),this.g=Math.max(0,this.g-$.g),this.b=Math.max(0,this.b-$.b),this}multiply($){return this.r*=$.r,this.g*=$.g,this.b*=$.b,this}multiplyScalar($){return this.r*=$,this.g*=$,this.b*=$,this}lerp($,J){return this.r+=($.r-this.r)*J,this.g+=($.g-this.g)*J,this.b+=($.b-this.b)*J,this}lerpColors($,J,Q){return this.r=$.r+(J.r-$.r)*Q,this.g=$.g+(J.g-$.g)*Q,this.b=$.b+(J.b-$.b)*Q,this}lerpHSL($,J){this.getHSL(d6),$.getHSL(a5);let Q=q5(d6.h,a5.h,J),Z=q5(d6.s,a5.s,J),X=q5(d6.l,a5.l,J);return this.setHSL(Q,Z,X),this}setFromVector3($){return this.r=$.x,this.g=$.y,this.b=$.z,this}applyMatrix3($){let J=this.r,Q=this.g,Z=this.b,X=$.elements;return this.r=X[0]*J+X[3]*Q+X[6]*Z,this.g=X[1]*J+X[4]*Q+X[7]*Z,this.b=X[2]*J+X[5]*Q+X[8]*Z,this}equals($){return $.r===this.r&&$.g===this.g&&$.b===this.b}fromArray($,J=0){return this.r=$[J],this.g=$[J+1],this.b=$[J+2],this}toArray($=[],J=0){return $[J]=this.r,$[J+1]=this.g,$[J+2]=this.b,$}fromBufferAttribute($,J){return this.r=$.getX(J),this.g=$.getY(J),this.b=$.getZ(J),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var y1=new N0;N0.NAMES=hJ;var cZ=0;class i6 extends n6{static get type(){return"Material"}get type(){return this.constructor.type}set type($){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:cZ++}),this.uuid=H8(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new N0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest($){if(this._alphaTest>0!==$>0)this.version++;this._alphaTest=$}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues($){if($===void 0)return;for(let J in $){let Q=$[J];if(Q===void 0){console.warn(`THREE.Material: parameter '${J}' has value of undefined.`);continue}let Z=this[J];if(Z===void 0){console.warn(`THREE.Material: '${J}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(Q);else if(Z&&Z.isVector3&&(Q&&Q.isVector3))Z.copy(Q);else this[J]=Q}}toJSON($){let J=$===void 0||typeof $==="string";if(J)$={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON($).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON($).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON($).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON($).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON($).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON($).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON($).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON($).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON($).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON($).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON($).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON($).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON($).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON($).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON($).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON($).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON($).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON($).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON($).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON($).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON($).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON($).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON($).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON($).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function Z(X){let K=[];for(let W in X){let Y=X[W];delete Y.metadata,K.push(Y)}return K}if(J){let X=Z($.textures),K=Z($.images);if(X.length>0)Q.textures=X;if(K.length>0)Q.images=K}return Q}clone(){return new this.constructor().copy(this)}copy($){this.name=$.name,this.blending=$.blending,this.side=$.side,this.vertexColors=$.vertexColors,this.opacity=$.opacity,this.transparent=$.transparent,this.blendSrc=$.blendSrc,this.blendDst=$.blendDst,this.blendEquation=$.blendEquation,this.blendSrcAlpha=$.blendSrcAlpha,this.blendDstAlpha=$.blendDstAlpha,this.blendEquationAlpha=$.blendEquationAlpha,this.blendColor.copy($.blendColor),this.blendAlpha=$.blendAlpha,this.depthFunc=$.depthFunc,this.depthTest=$.depthTest,this.depthWrite=$.depthWrite,this.stencilWriteMask=$.stencilWriteMask,this.stencilFunc=$.stencilFunc,this.stencilRef=$.stencilRef,this.stencilFuncMask=$.stencilFuncMask,this.stencilFail=$.stencilFail,this.stencilZFail=$.stencilZFail,this.stencilZPass=$.stencilZPass,this.stencilWrite=$.stencilWrite;let J=$.clippingPlanes,Q=null;if(J!==null){let Z=J.length;Q=Array(Z);for(let X=0;X!==Z;++X)Q[X]=J[X].clone()}return this.clippingPlanes=Q,this.clipIntersection=$.clipIntersection,this.clipShadows=$.clipShadows,this.shadowSide=$.shadowSide,this.colorWrite=$.colorWrite,this.precision=$.precision,this.polygonOffset=$.polygonOffset,this.polygonOffsetFactor=$.polygonOffsetFactor,this.polygonOffsetUnits=$.polygonOffsetUnits,this.dithering=$.dithering,this.alphaTest=$.alphaTest,this.alphaHash=$.alphaHash,this.alphaToCoverage=$.alphaToCoverage,this.premultipliedAlpha=$.premultipliedAlpha,this.forceSinglePass=$.forceSinglePass,this.visible=$.visible,this.toneMapped=$.toneMapped,this.userData=JSON.parse(JSON.stringify($.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate($){if($===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class P6 extends i6{static get type(){return"MeshBasicMaterial"}constructor($){super();this.isMeshBasicMaterial=!0,this.color=new N0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s1,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.specularMap=$.specularMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.combine=$.combine,this.reflectivity=$.reflectivity,this.refractionRatio=$.refractionRatio,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.fog=$.fog,this}}var B1=new C,r5=new o;class I1{constructor($,J,Q=!1){if(Array.isArray($))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=$,this.itemSize=J,this.count=$!==void 0?$.length/J:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate($){if($===!0)this.version++}setUsage($){return this.usage=$,this}addUpdateRange($,J){this.updateRanges.push({start:$,count:J})}clearUpdateRanges(){this.updateRanges.length=0}copy($){return this.name=$.name,this.array=new $.array.constructor($.array),this.itemSize=$.itemSize,this.count=$.count,this.normalized=$.normalized,this.usage=$.usage,this.gpuType=$.gpuType,this}copyAt($,J,Q){$*=this.itemSize,Q*=J.itemSize;for(let Z=0,X=this.itemSize;Z<X;Z++)this.array[$+Z]=J.array[Q+Z];return this}copyArray($){return this.array.set($),this}applyMatrix3($){if(this.itemSize===2)for(let J=0,Q=this.count;J<Q;J++)r5.fromBufferAttribute(this,J),r5.applyMatrix3($),this.setXY(J,r5.x,r5.y);else if(this.itemSize===3)for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.applyMatrix3($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}applyMatrix4($){for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.applyMatrix4($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}applyNormalMatrix($){for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.applyNormalMatrix($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}transformDirection($){for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.transformDirection($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}set($,J=0){return this.array.set($,J),this}getComponent($,J){let Q=this.array[$*this.itemSize+J];if(this.normalized)Q=S8(Q,this.array);return Q}setComponent($,J,Q){if(this.normalized)Q=g1(Q,this.array);return this.array[$*this.itemSize+J]=Q,this}getX($){let J=this.array[$*this.itemSize];if(this.normalized)J=S8(J,this.array);return J}setX($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize]=J,this}getY($){let J=this.array[$*this.itemSize+1];if(this.normalized)J=S8(J,this.array);return J}setY($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+1]=J,this}getZ($){let J=this.array[$*this.itemSize+2];if(this.normalized)J=S8(J,this.array);return J}setZ($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+2]=J,this}getW($){let J=this.array[$*this.itemSize+3];if(this.normalized)J=S8(J,this.array);return J}setW($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+3]=J,this}setXY($,J,Q){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this}setXYZ($,J,Q,Z){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array),Z=g1(Z,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this}setXYZW($,J,Q,Z,X){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array),Z=g1(Z,this.array),X=g1(X,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this.array[$+3]=X,this}onUpload($){return this.onUploadCallback=$,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let $={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")$.name=this.name;if(this.usage!==35044)$.usage=this.usage;return $}}class g7 extends I1{constructor($,J,Q){super(new Uint16Array($),J,Q)}}class m7 extends I1{constructor($,J,Q){super(new Uint32Array($),J,Q)}}class o0 extends I1{constructor($,J,Q){super(new Float32Array($),J,Q)}}var nZ=0,J6=new $1,z7=new _1,A8=new C,o1=new h8,K5=new h8,k1=new C;class q1 extends n6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nZ++}),this.uuid=H8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex($){if(Array.isArray($))this.index=new((jJ($))?m7:g7)($,1);else this.index=$;return this}setIndirect($){return this.indirect=$,this}getIndirect(){return this.indirect}getAttribute($){return this.attributes[$]}setAttribute($,J){return this.attributes[$]=J,this}deleteAttribute($){return delete this.attributes[$],this}hasAttribute($){return this.attributes[$]!==void 0}addGroup($,J,Q=0){this.groups.push({start:$,count:J,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange($,J){this.drawRange.start=$,this.drawRange.count=J}applyMatrix4($){let J=this.attributes.position;if(J!==void 0)J.applyMatrix4($),J.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let X=new u0().getNormalMatrix($);Q.applyNormalMatrix(X),Q.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection($),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion($){return J6.makeRotationFromQuaternion($),this.applyMatrix4(J6),this}rotateX($){return J6.makeRotationX($),this.applyMatrix4(J6),this}rotateY($){return J6.makeRotationY($),this.applyMatrix4(J6),this}rotateZ($){return J6.makeRotationZ($),this.applyMatrix4(J6),this}translate($,J,Q){return J6.makeTranslation($,J,Q),this.applyMatrix4(J6),this}scale($,J,Q){return J6.makeScale($,J,Q),this.applyMatrix4(J6),this}lookAt($){return z7.lookAt($),z7.updateMatrix(),this.applyMatrix4(z7.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(A8).negate(),this.translate(A8.x,A8.y,A8.z),this}setFromPoints($){let J=this.getAttribute("position");if(J===void 0){let Q=[];for(let Z=0,X=$.length;Z<X;Z++){let K=$[Z];Q.push(K.x,K.y,K.z||0)}this.setAttribute("position",new o0(Q,3))}else{for(let Q=0,Z=J.count;Q<Z;Q++){let X=$[Q];J.setXYZ(Q,X.x,X.y,X.z||0)}if($.length>J.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");J.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new h8;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if($!==void 0){if(this.boundingBox.setFromBufferAttribute($),J)for(let Q=0,Z=J.length;Q<Z;Q++){let X=J[Q];if(o1.setFromBufferAttribute(X),this.morphTargetsRelative)k1.addVectors(this.boundingBox.min,o1.min),this.boundingBox.expandByPoint(k1),k1.addVectors(this.boundingBox.max,o1.max),this.boundingBox.expandByPoint(k1);else this.boundingBox.expandByPoint(o1.min),this.boundingBox.expandByPoint(o1.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new p8;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if($){let Q=this.boundingSphere.center;if(o1.setFromBufferAttribute($),J)for(let X=0,K=J.length;X<K;X++){let W=J[X];if(K5.setFromBufferAttribute(W),this.morphTargetsRelative)k1.addVectors(o1.min,K5.min),o1.expandByPoint(k1),k1.addVectors(o1.max,K5.max),o1.expandByPoint(k1);else o1.expandByPoint(K5.min),o1.expandByPoint(K5.max)}o1.getCenter(Q);let Z=0;for(let X=0,K=$.count;X<K;X++)k1.fromBufferAttribute($,X),Z=Math.max(Z,Q.distanceToSquared(k1));if(J)for(let X=0,K=J.length;X<K;X++){let W=J[X],Y=this.morphTargetsRelative;for(let G=0,H=W.count;G<H;G++){if(k1.fromBufferAttribute(W,G),Y)A8.fromBufferAttribute($,G),k1.add(A8);Z=Math.max(Z,Q.distanceToSquared(k1))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let $=this.index,J=this.attributes;if($===null||J.position===void 0||J.normal===void 0||J.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:Z,uv:X}=J;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new I1(new Float32Array(4*Q.count),4));let K=this.getAttribute("tangent"),W=[],Y=[];for(let k=0;k<Q.count;k++)W[k]=new C,Y[k]=new C;let G=new C,H=new C,U=new C,q=new o,V=new o,F=new o,D=new C,M=new C;function N(k,x,E){G.fromBufferAttribute(Q,k),H.fromBufferAttribute(Q,x),U.fromBufferAttribute(Q,E),q.fromBufferAttribute(X,k),V.fromBufferAttribute(X,x),F.fromBufferAttribute(X,E),H.sub(G),U.sub(G),V.sub(q),F.sub(q);let O=1/(V.x*F.y-F.x*V.y);if(!isFinite(O))return;D.copy(H).multiplyScalar(F.y).addScaledVector(U,-V.y).multiplyScalar(O),M.copy(U).multiplyScalar(V.x).addScaledVector(H,-F.x).multiplyScalar(O),W[k].add(D),W[x].add(D),W[E].add(D),Y[k].add(M),Y[x].add(M),Y[E].add(M)}let z=this.groups;if(z.length===0)z=[{start:0,count:$.count}];for(let k=0,x=z.length;k<x;++k){let E=z[k],O=E.start,I=E.count;for(let j=O,v=O+I;j<v;j+=3)N($.getX(j+0),$.getX(j+1),$.getX(j+2))}let _=new C,R=new C,L=new C,P=new C;function A(k){L.fromBufferAttribute(Z,k),P.copy(L);let x=W[k];_.copy(x),_.sub(L.multiplyScalar(L.dot(x))).normalize(),R.crossVectors(P,x);let O=R.dot(Y[k])<0?-1:1;K.setXYZW(k,_.x,_.y,_.z,O)}for(let k=0,x=z.length;k<x;++k){let E=z[k],O=E.start,I=E.count;for(let j=O,v=O+I;j<v;j+=3)A($.getX(j+0)),A($.getX(j+1)),A($.getX(j+2))}}computeVertexNormals(){let $=this.index,J=this.getAttribute("position");if(J!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new I1(new Float32Array(J.count*3),3),this.setAttribute("normal",Q);else for(let q=0,V=Q.count;q<V;q++)Q.setXYZ(q,0,0,0);let Z=new C,X=new C,K=new C,W=new C,Y=new C,G=new C,H=new C,U=new C;if($)for(let q=0,V=$.count;q<V;q+=3){let F=$.getX(q+0),D=$.getX(q+1),M=$.getX(q+2);Z.fromBufferAttribute(J,F),X.fromBufferAttribute(J,D),K.fromBufferAttribute(J,M),H.subVectors(K,X),U.subVectors(Z,X),H.cross(U),W.fromBufferAttribute(Q,F),Y.fromBufferAttribute(Q,D),G.fromBufferAttribute(Q,M),W.add(H),Y.add(H),G.add(H),Q.setXYZ(F,W.x,W.y,W.z),Q.setXYZ(D,Y.x,Y.y,Y.z),Q.setXYZ(M,G.x,G.y,G.z)}else for(let q=0,V=J.count;q<V;q+=3)Z.fromBufferAttribute(J,q+0),X.fromBufferAttribute(J,q+1),K.fromBufferAttribute(J,q+2),H.subVectors(K,X),U.subVectors(Z,X),H.cross(U),Q.setXYZ(q+0,H.x,H.y,H.z),Q.setXYZ(q+1,H.x,H.y,H.z),Q.setXYZ(q+2,H.x,H.y,H.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let $=this.attributes.normal;for(let J=0,Q=$.count;J<Q;J++)k1.fromBufferAttribute($,J),k1.normalize(),$.setXYZ(J,k1.x,k1.y,k1.z)}toNonIndexed(){function $(W,Y){let{array:G,itemSize:H,normalized:U}=W,q=new G.constructor(Y.length*H),V=0,F=0;for(let D=0,M=Y.length;D<M;D++){if(W.isInterleavedBufferAttribute)V=Y[D]*W.data.stride+W.offset;else V=Y[D]*H;for(let N=0;N<H;N++)q[F++]=G[V++]}return new I1(q,H,U)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let J=new q1,Q=this.index.array,Z=this.attributes;for(let W in Z){let Y=Z[W],G=$(Y,Q);J.setAttribute(W,G)}let X=this.morphAttributes;for(let W in X){let Y=[],G=X[W];for(let H=0,U=G.length;H<U;H++){let q=G[H],V=$(q,Q);Y.push(V)}J.morphAttributes[W]=Y}J.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let W=0,Y=K.length;W<Y;W++){let G=K[W];J.addGroup(G.start,G.count,G.materialIndex)}return J}toJSON(){let $={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(Object.keys(this.userData).length>0)$.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let G in Y)if(Y[G]!==void 0)$[G]=Y[G];return $}$.data={attributes:{}};let J=this.index;if(J!==null)$.data.index={type:J.array.constructor.name,array:Array.prototype.slice.call(J.array)};let Q=this.attributes;for(let Y in Q){let G=Q[Y];$.data.attributes[Y]=G.toJSON($.data)}let Z={},X=!1;for(let Y in this.morphAttributes){let G=this.morphAttributes[Y],H=[];for(let U=0,q=G.length;U<q;U++){let V=G[U];H.push(V.toJSON($.data))}if(H.length>0)Z[Y]=H,X=!0}if(X)$.data.morphAttributes=Z,$.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)$.data.groups=JSON.parse(JSON.stringify(K));let W=this.boundingSphere;if(W!==null)$.data.boundingSphere={center:W.center.toArray(),radius:W.radius};return $}clone(){return new this.constructor().copy(this)}copy($){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let J={};this.name=$.name;let Q=$.index;if(Q!==null)this.setIndex(Q.clone(J));let Z=$.attributes;for(let G in Z){let H=Z[G];this.setAttribute(G,H.clone(J))}let X=$.morphAttributes;for(let G in X){let H=[],U=X[G];for(let q=0,V=U.length;q<V;q++)H.push(U[q].clone(J));this.morphAttributes[G]=H}this.morphTargetsRelative=$.morphTargetsRelative;let K=$.groups;for(let G=0,H=K.length;G<H;G++){let U=K[G];this.addGroup(U.start,U.count,U.materialIndex)}let W=$.boundingBox;if(W!==null)this.boundingBox=W.clone();let Y=$.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=$.drawRange.start,this.drawRange.count=$.drawRange.count,this.userData=$.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var T$=new $1,$8=new g8,t5=new p8,S$=new C,e5=new C,$4=new C,J4=new C,D7=new C,Q4=new C,P$=new C,Z4=new C;class b0 extends _1{constructor($=new q1,J=new P6){super();this.isMesh=!0,this.type="Mesh",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){if(super.copy($,J),$.morphTargetInfluences!==void 0)this.morphTargetInfluences=$.morphTargetInfluences.slice();if($.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},$.morphTargetDictionary);return this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Z.length;X<K;X++){let W=Z[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=X}}}}getVertexPosition($,J){let Q=this.geometry,Z=Q.attributes.position,X=Q.morphAttributes.position,K=Q.morphTargetsRelative;J.fromBufferAttribute(Z,$);let W=this.morphTargetInfluences;if(X&&W){Q4.set(0,0,0);for(let Y=0,G=X.length;Y<G;Y++){let H=W[Y],U=X[Y];if(H===0)continue;if(D7.fromBufferAttribute(U,$),K)Q4.addScaledVector(D7,H);else Q4.addScaledVector(D7.sub(J),H)}J.add(Q4)}return J}raycast($,J){let Q=this.geometry,Z=this.material,X=this.matrixWorld;if(Z===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(t5.copy(Q.boundingSphere),t5.applyMatrix4(X),$8.copy($.ray).recast($.near),t5.containsPoint($8.origin)===!1){if($8.intersectSphere(t5,S$)===null)return;if($8.origin.distanceToSquared(S$)>($.far-$.near)**2)return}if(T$.copy(X).invert(),$8.copy($.ray).applyMatrix4(T$),Q.boundingBox!==null){if($8.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections($,J,$8)}_computeIntersections($,J,Q){let Z,X=this.geometry,K=this.material,W=X.index,Y=X.attributes.position,G=X.attributes.uv,H=X.attributes.uv1,U=X.attributes.normal,q=X.groups,V=X.drawRange;if(W!==null)if(Array.isArray(K))for(let F=0,D=q.length;F<D;F++){let M=q[F],N=K[M.materialIndex],z=Math.max(M.start,V.start),_=Math.min(W.count,Math.min(M.start+M.count,V.start+V.count));for(let R=z,L=_;R<L;R+=3){let P=W.getX(R),A=W.getX(R+1),k=W.getX(R+2);if(Z=X4(this,N,$,Q,G,H,U,P,A,k),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=M.materialIndex,J.push(Z)}}else{let F=Math.max(0,V.start),D=Math.min(W.count,V.start+V.count);for(let M=F,N=D;M<N;M+=3){let z=W.getX(M),_=W.getX(M+1),R=W.getX(M+2);if(Z=X4(this,K,$,Q,G,H,U,z,_,R),Z)Z.faceIndex=Math.floor(M/3),J.push(Z)}}else if(Y!==void 0)if(Array.isArray(K))for(let F=0,D=q.length;F<D;F++){let M=q[F],N=K[M.materialIndex],z=Math.max(M.start,V.start),_=Math.min(Y.count,Math.min(M.start+M.count,V.start+V.count));for(let R=z,L=_;R<L;R+=3){let P=R,A=R+1,k=R+2;if(Z=X4(this,N,$,Q,G,H,U,P,A,k),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=M.materialIndex,J.push(Z)}}else{let F=Math.max(0,V.start),D=Math.min(Y.count,V.start+V.count);for(let M=F,N=D;M<N;M+=3){let z=M,_=M+1,R=M+2;if(Z=X4(this,K,$,Q,G,H,U,z,_,R),Z)Z.faceIndex=Math.floor(M/3),J.push(Z)}}}}function iZ($,J,Q,Z,X,K,W,Y){let G;if(J.side===1)G=Z.intersectTriangle(W,K,X,!0,Y);else G=Z.intersectTriangle(X,K,W,J.side===0,Y);if(G===null)return null;Z4.copy(Y),Z4.applyMatrix4($.matrixWorld);let H=Q.ray.origin.distanceTo(Z4);if(H<Q.near||H>Q.far)return null;return{distance:H,point:Z4.clone(),object:$}}function X4($,J,Q,Z,X,K,W,Y,G,H){$.getVertexPosition(Y,e5),$.getVertexPosition(G,$4),$.getVertexPosition(H,J4);let U=iZ($,J,Q,Z,e5,$4,J4,P$);if(U){let q=new C;if(q6.getBarycoord(P$,e5,$4,J4,q),X)U.uv=q6.getInterpolatedAttribute(X,Y,G,H,q,new o);if(K)U.uv1=q6.getInterpolatedAttribute(K,Y,G,H,q,new o);if(W){if(U.normal=q6.getInterpolatedAttribute(W,Y,G,H,q,new C),U.normal.dot(Z.direction)>0)U.normal.multiplyScalar(-1)}let V={a:Y,b:G,c:H,normal:new C,materialIndex:0};q6.getNormal(e5,$4,J4,V.normal),U.face=V,U.barycoord=q}return U}class O1 extends q1{constructor($=1,J=1,Q=1,Z=1,X=1,K=1){super();this.type="BoxGeometry",this.parameters={width:$,height:J,depth:Q,widthSegments:Z,heightSegments:X,depthSegments:K};let W=this;Z=Math.floor(Z),X=Math.floor(X),K=Math.floor(K);let Y=[],G=[],H=[],U=[],q=0,V=0;F("z","y","x",-1,-1,Q,J,$,K,X,0),F("z","y","x",1,-1,Q,J,-$,K,X,1),F("x","z","y",1,1,$,Q,J,Z,K,2),F("x","z","y",1,-1,$,Q,-J,Z,K,3),F("x","y","z",1,-1,$,J,Q,Z,X,4),F("x","y","z",-1,-1,$,J,-Q,Z,X,5),this.setIndex(Y),this.setAttribute("position",new o0(G,3)),this.setAttribute("normal",new o0(H,3)),this.setAttribute("uv",new o0(U,2));function F(D,M,N,z,_,R,L,P,A,k,x){let E=R/A,O=L/k,I=R/2,j=L/2,v=P/2,h=A+1,m=k+1,d=0,a=0,g=new C;for(let Y0=0;Y0<m;Y0++){let t=Y0*O-j;for(let G0=0;G0<h;G0++){let B0=G0*E-I;g[D]=B0*z,g[M]=t*_,g[N]=v,G.push(g.x,g.y,g.z),g[D]=0,g[M]=0,g[N]=P>0?1:-1,H.push(g.x,g.y,g.z),U.push(G0/A),U.push(1-Y0/k),d+=1}}for(let Y0=0;Y0<k;Y0++)for(let t=0;t<A;t++){let G0=q+t+h*Y0,B0=q+t+h*(Y0+1),c=q+(t+1)+h*(Y0+1),Q0=q+(t+1)+h*Y0;Y.push(G0,B0,Q0),Y.push(B0,c,Q0),a+=6}W.addGroup(V,a,x),V+=a,q+=d}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new O1($.width,$.height,$.depth,$.widthSegments,$.heightSegments,$.depthSegments)}}function j8($){let J={};for(let Q in $){J[Q]={};for(let Z in $[Q]){let X=$[Q][Z];if(X&&(X.isColor||X.isMatrix3||X.isMatrix4||X.isVector2||X.isVector3||X.isVector4||X.isTexture||X.isQuaternion))if(X.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),J[Q][Z]=null;else J[Q][Z]=X.clone();else if(Array.isArray(X))J[Q][Z]=X.slice();else J[Q][Z]=X}}return J}function m1($){let J={};for(let Q=0;Q<$.length;Q++){let Z=j8($[Q]);for(let X in Z)J[X]=Z[X]}return J}function oZ($){let J=[];for(let Q=0;Q<$.length;Q++)J.push($[Q].clone());return J}function pJ($){let J=$.getRenderTarget();if(J===null)return $.outputColorSpace;if(J.isXRRenderTarget===!0)return J.texture.colorSpace;return a0.workingColorSpace}var l1={clone:j8,merge:m1},sZ=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aZ=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class G1 extends i6{static get type(){return"ShaderMaterial"}constructor($){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sZ,this.fragmentShader=aZ,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,$!==void 0)this.setValues($)}copy($){return super.copy($),this.fragmentShader=$.fragmentShader,this.vertexShader=$.vertexShader,this.uniforms=j8($.uniforms),this.uniformsGroups=oZ($.uniformsGroups),this.defines=Object.assign({},$.defines),this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.fog=$.fog,this.lights=$.lights,this.clipping=$.clipping,this.extensions=Object.assign({},$.extensions),this.glslVersion=$.glslVersion,this}toJSON($){let J=super.toJSON($);J.glslVersion=this.glslVersion,J.uniforms={};for(let Z in this.uniforms){let K=this.uniforms[Z].value;if(K&&K.isTexture)J.uniforms[Z]={type:"t",value:K.toJSON($).uuid};else if(K&&K.isColor)J.uniforms[Z]={type:"c",value:K.getHex()};else if(K&&K.isVector2)J.uniforms[Z]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)J.uniforms[Z]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)J.uniforms[Z]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)J.uniforms[Z]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)J.uniforms[Z]={type:"m4",value:K.toArray()};else J.uniforms[Z]={value:K}}if(Object.keys(this.defines).length>0)J.defines=this.defines;J.vertexShader=this.vertexShader,J.fragmentShader=this.fragmentShader,J.lights=this.lights,J.clipping=this.clipping;let Q={};for(let Z in this.extensions)if(this.extensions[Z]===!0)Q[Z]=!0;if(Object.keys(Q).length>0)J.extensions=Q;return J}}class l7 extends _1{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $1,this.projectionMatrix=new $1,this.projectionMatrixInverse=new $1,this.coordinateSystem=2000}copy($,J){return super.copy($,J),this.matrixWorldInverse.copy($.matrixWorldInverse),this.projectionMatrix.copy($.projectionMatrix),this.projectionMatrixInverse.copy($.projectionMatrixInverse),this.coordinateSystem=$.coordinateSystem,this}getWorldDirection($){return super.getWorldDirection($).negate()}updateMatrixWorld($){super.updateMatrixWorld($),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix($,J){super.updateWorldMatrix($,J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var c6=new C,x$=new o,b$=new o;class P1 extends l7{constructor($=50,J=1,Q=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=$,this.zoom=1,this.near=Q,this.far=Z,this.focus=10,this.aspect=J,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.fov=$.fov,this.zoom=$.zoom,this.near=$.near,this.far=$.far,this.focus=$.focus,this.aspect=$.aspect,this.view=$.view===null?null:Object.assign({},$.view),this.filmGauge=$.filmGauge,this.filmOffset=$.filmOffset,this}setFocalLength($){let J=0.5*this.getFilmHeight()/$;this.fov=D5*2*Math.atan(J),this.updateProjectionMatrix()}getFocalLength(){let $=Math.tan(U5*0.5*this.fov);return 0.5*this.getFilmHeight()/$}getEffectiveFOV(){return D5*2*Math.atan(Math.tan(U5*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds($,J,Q){c6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),J.set(c6.x,c6.y).multiplyScalar(-$/c6.z),c6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(c6.x,c6.y).multiplyScalar(-$/c6.z)}getViewSize($,J){return this.getViewBounds($,x$,b$),J.subVectors(b$,x$)}setViewOffset($,J,Q,Z,X,K){if(this.aspect=$/J,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=X,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=this.near,J=$*Math.tan(U5*0.5*this.fov)/this.zoom,Q=2*J,Z=this.aspect*Q,X=-0.5*Z,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:G}=K;X+=K.offsetX*Z/Y,J-=K.offsetY*Q/G,Z*=K.width/Y,Q*=K.height/G}let W=this.filmOffset;if(W!==0)X+=$*W/this.getFilmWidth();this.projectionMatrix.makePerspective(X,X+Z,J,J-Q,$,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.fov=this.fov,J.object.zoom=this.zoom,J.object.near=this.near,J.object.far=this.far,J.object.focus=this.focus,J.object.aspect=this.aspect,this.view!==null)J.object.view=Object.assign({},this.view);return J.object.filmGauge=this.filmGauge,J.object.filmOffset=this.filmOffset,J}}var k8=-90,I8=1;class gJ extends _1{constructor($,J,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new P1(k8,I8,$,J);Z.layers=this.layers,this.add(Z);let X=new P1(k8,I8,$,J);X.layers=this.layers,this.add(X);let K=new P1(k8,I8,$,J);K.layers=this.layers,this.add(K);let W=new P1(k8,I8,$,J);W.layers=this.layers,this.add(W);let Y=new P1(k8,I8,$,J);Y.layers=this.layers,this.add(Y);let G=new P1(k8,I8,$,J);G.layers=this.layers,this.add(G)}updateCoordinateSystem(){let $=this.coordinateSystem,J=this.children.concat(),[Q,Z,X,K,W,Y]=J;for(let G of J)this.remove(G);if($===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),X.up.set(0,0,-1),X.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if($===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),X.up.set(0,0,1),X.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+$);for(let G of J)this.add(G),G.updateMatrixWorld()}update($,J){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==$.coordinateSystem)this.coordinateSystem=$.coordinateSystem,this.updateCoordinateSystem();let[X,K,W,Y,G,H]=this.children,U=$.getRenderTarget(),q=$.getActiveCubeFace(),V=$.getActiveMipmapLevel(),F=$.xr.enabled;$.xr.enabled=!1;let D=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,$.setRenderTarget(Q,0,Z),$.render(J,X),$.setRenderTarget(Q,1,Z),$.render(J,K),$.setRenderTarget(Q,2,Z),$.render(J,W),$.setRenderTarget(Q,3,Z),$.render(J,Y),$.setRenderTarget(Q,4,Z),$.render(J,G),Q.texture.generateMipmaps=D,$.setRenderTarget(Q,5,Z),$.render(J,H),$.setRenderTarget(U,q,V),$.xr.enabled=F,Q.texture.needsPMREMUpdate=!0}}class u7 extends x1{constructor($,J,Q,Z,X,K,W,Y,G,H){$=$!==void 0?$:[],J=J!==void 0?J:301;super($,J,Q,Z,X,K,W,Y,G,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images($){this.image=$}}class mJ extends f1{constructor($=1,J={}){super($,$,J);this.isWebGLCubeRenderTarget=!0;let Q={width:$,height:$,depth:1},Z=[Q,Q,Q,Q,Q,Q];this.texture=new u7(Z,J.mapping,J.wrapS,J.wrapT,J.magFilter,J.minFilter,J.format,J.type,J.anisotropy,J.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=J.generateMipmaps!==void 0?J.generateMipmaps:!1,this.texture.minFilter=J.minFilter!==void 0?J.minFilter:1006}fromEquirectangularTexture($,J){this.texture.type=J.type,this.texture.colorSpace=J.colorSpace,this.texture.generateMipmaps=J.generateMipmaps,this.texture.minFilter=J.minFilter,this.texture.magFilter=J.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},Z=new O1(5,5,5),X=new G1({name:"CubemapFromEquirect",uniforms:j8(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});X.uniforms.tEquirect.value=J;let K=new b0(Z,X),W=J.minFilter;if(J.minFilter===1008)J.minFilter=1006;return new gJ(1,10,this).update($,K),J.minFilter=W,K.geometry.dispose(),K.material.dispose(),this}clear($,J,Q,Z){let X=$.getRenderTarget();for(let K=0;K<6;K++)$.setRenderTarget(this,K),$.clear(J,Q,Z);$.setRenderTarget(X)}}var M7=new C,rZ=new C,tZ=new u0;class Q6{constructor($=new C(1,0,0),J=0){this.isPlane=!0,this.normal=$,this.constant=J}set($,J){return this.normal.copy($),this.constant=J,this}setComponents($,J,Q,Z){return this.normal.set($,J,Q),this.constant=Z,this}setFromNormalAndCoplanarPoint($,J){return this.normal.copy($),this.constant=-J.dot(this.normal),this}setFromCoplanarPoints($,J,Q){let Z=M7.subVectors(Q,J).cross(rZ.subVectors($,J)).normalize();return this.setFromNormalAndCoplanarPoint(Z,$),this}copy($){return this.normal.copy($.normal),this.constant=$.constant,this}normalize(){let $=1/this.normal.length();return this.normal.multiplyScalar($),this.constant*=$,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint($){return this.normal.dot($)+this.constant}distanceToSphere($){return this.distanceToPoint($.center)-$.radius}projectPoint($,J){return J.copy($).addScaledVector(this.normal,-this.distanceToPoint($))}intersectLine($,J){let Q=$.delta(M7),Z=this.normal.dot(Q);if(Z===0){if(this.distanceToPoint($.start)===0)return J.copy($.start);return null}let X=-($.start.dot(this.normal)+this.constant)/Z;if(X<0||X>1)return null;return J.copy($.start).addScaledVector(Q,X)}intersectsLine($){let J=this.distanceToPoint($.start),Q=this.distanceToPoint($.end);return J<0&&Q>0||Q<0&&J>0}intersectsBox($){return $.intersectsPlane(this)}intersectsSphere($){return $.intersectsPlane(this)}coplanarPoint($){return $.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4($,J){let Q=J||tZ.getNormalMatrix($),Z=this.coplanarPoint(M7).applyMatrix4($),X=this.normal.applyMatrix3(Q).normalize();return this.constant=-Z.dot(X),this}translate($){return this.constant-=$.dot(this.normal),this}equals($){return $.normal.equals(this.normal)&&$.constant===this.constant}clone(){return new this.constructor().copy(this)}}var J8=new p8,K4=new C;class C4{constructor($=new Q6,J=new Q6,Q=new Q6,Z=new Q6,X=new Q6,K=new Q6){this.planes=[$,J,Q,Z,X,K]}set($,J,Q,Z,X,K){let W=this.planes;return W[0].copy($),W[1].copy(J),W[2].copy(Q),W[3].copy(Z),W[4].copy(X),W[5].copy(K),this}copy($){let J=this.planes;for(let Q=0;Q<6;Q++)J[Q].copy($.planes[Q]);return this}setFromProjectionMatrix($,J=2000){let Q=this.planes,Z=$.elements,X=Z[0],K=Z[1],W=Z[2],Y=Z[3],G=Z[4],H=Z[5],U=Z[6],q=Z[7],V=Z[8],F=Z[9],D=Z[10],M=Z[11],N=Z[12],z=Z[13],_=Z[14],R=Z[15];if(Q[0].setComponents(Y-X,q-G,M-V,R-N).normalize(),Q[1].setComponents(Y+X,q+G,M+V,R+N).normalize(),Q[2].setComponents(Y+K,q+H,M+F,R+z).normalize(),Q[3].setComponents(Y-K,q-H,M-F,R-z).normalize(),Q[4].setComponents(Y-W,q-U,M-D,R-_).normalize(),J===2000)Q[5].setComponents(Y+W,q+U,M+D,R+_).normalize();else if(J===2001)Q[5].setComponents(W,U,D,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+J);return this}intersectsObject($){if($.boundingSphere!==void 0){if($.boundingSphere===null)$.computeBoundingSphere();J8.copy($.boundingSphere).applyMatrix4($.matrixWorld)}else{let J=$.geometry;if(J.boundingSphere===null)J.computeBoundingSphere();J8.copy(J.boundingSphere).applyMatrix4($.matrixWorld)}return this.intersectsSphere(J8)}intersectsSprite($){return J8.center.set(0,0,0),J8.radius=0.7071067811865476,J8.applyMatrix4($.matrixWorld),this.intersectsSphere(J8)}intersectsSphere($){let J=this.planes,Q=$.center,Z=-$.radius;for(let X=0;X<6;X++)if(J[X].distanceToPoint(Q)<Z)return!1;return!0}intersectsBox($){let J=this.planes;for(let Q=0;Q<6;Q++){let Z=J[Q];if(K4.x=Z.normal.x>0?$.max.x:$.min.x,K4.y=Z.normal.y>0?$.max.y:$.min.y,K4.z=Z.normal.z>0?$.max.z:$.min.z,Z.distanceToPoint(K4)<0)return!1}return!0}containsPoint($){let J=this.planes;for(let Q=0;Q<6;Q++)if(J[Q].distanceToPoint($)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lJ(){let $=null,J=!1,Q=null,Z=null;function X(K,W){Q(K,W),Z=$.requestAnimationFrame(X)}return{start:function(){if(J===!0)return;if(Q===null)return;Z=$.requestAnimationFrame(X),J=!0},stop:function(){$.cancelAnimationFrame(Z),J=!1},setAnimationLoop:function(K){Q=K},setContext:function(K){$=K}}}function eZ($){let J=new WeakMap;function Q(Y,G){let{array:H,usage:U}=Y,q=H.byteLength,V=$.createBuffer();$.bindBuffer(G,V),$.bufferData(G,H,U),Y.onUploadCallback();let F;if(H instanceof Float32Array)F=$.FLOAT;else if(H instanceof Uint16Array)if(Y.isFloat16BufferAttribute)F=$.HALF_FLOAT;else F=$.UNSIGNED_SHORT;else if(H instanceof Int16Array)F=$.SHORT;else if(H instanceof Uint32Array)F=$.UNSIGNED_INT;else if(H instanceof Int32Array)F=$.INT;else if(H instanceof Int8Array)F=$.BYTE;else if(H instanceof Uint8Array)F=$.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)F=$.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:V,type:F,bytesPerElement:H.BYTES_PER_ELEMENT,version:Y.version,size:q}}function Z(Y,G,H){let{array:U,updateRanges:q}=G;if($.bindBuffer(H,Y),q.length===0)$.bufferSubData(H,0,U);else{q.sort((F,D)=>F.start-D.start);let V=0;for(let F=1;F<q.length;F++){let D=q[V],M=q[F];if(M.start<=D.start+D.count+1)D.count=Math.max(D.count,M.start+M.count-D.start);else++V,q[V]=M}q.length=V+1;for(let F=0,D=q.length;F<D;F++){let M=q[F];$.bufferSubData(H,M.start*U.BYTES_PER_ELEMENT,U,M.start,M.count)}G.clearUpdateRanges()}G.onUploadCallback()}function X(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return J.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let G=J.get(Y);if(G)$.deleteBuffer(G.buffer),J.delete(Y)}function W(Y,G){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let U=J.get(Y);if(!U||U.version<Y.version)J.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let H=J.get(Y);if(H===void 0)J.set(Y,Q(Y,G));else if(H.version<Y.version){if(H.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(H.buffer,Y,G),H.version=Y.version}}return{get:X,remove:K,update:W}}class o6 extends q1{constructor($=1,J=1,Q=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:$,height:J,widthSegments:Q,heightSegments:Z};let X=$/2,K=J/2,W=Math.floor(Q),Y=Math.floor(Z),G=W+1,H=Y+1,U=$/W,q=J/Y,V=[],F=[],D=[],M=[];for(let N=0;N<H;N++){let z=N*q-K;for(let _=0;_<G;_++){let R=_*U-X;F.push(R,-z,0),D.push(0,0,1),M.push(_/W),M.push(1-N/Y)}}for(let N=0;N<Y;N++)for(let z=0;z<W;z++){let _=z+G*N,R=z+G*(N+1),L=z+1+G*(N+1),P=z+1+G*N;V.push(_,R,P),V.push(R,L,P)}this.setIndex(V),this.setAttribute("position",new o0(F,3)),this.setAttribute("normal",new o0(D,3)),this.setAttribute("uv",new o0(M,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new o6($.width,$.height,$.widthSegments,$.heightSegments)}}var $X=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JX=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,QX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WX=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,YX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GX=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,HX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VX=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,FX=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,NX=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zX=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,DX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,MX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,OX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,BX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,EX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_X=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,CX=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wX=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,LX=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,AX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SX="gl_FragColor = linearToOutputTexel( gl_FragColor );",PX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xX=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jX=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fX=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mX=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dX=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cX=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,nX=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,iX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oX=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aX=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rX=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tX=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,eX=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$K=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,JK=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QK=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZK=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XK=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KK=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,HK=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UK=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VK=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FK=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NK=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zK=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,DK=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MK=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,RK=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,OK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EK=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_K=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,CK=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wK=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LK=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AK=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kK=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IK=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,TK=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SK=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PK=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xK=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bK=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jK=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yK=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fK=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vK=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hK=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pK=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gK=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mK=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lK=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uK=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dK=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cK=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nK=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iK=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oK=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,aK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tK=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eK=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$W=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QW=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XW=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KW=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,WW=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,YW=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,GW=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,HW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UW=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qW=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,VW=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,FW=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,NW=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zW=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DW=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MW=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,RW=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OW=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,BW=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,EW=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_W=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CW=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wW=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LW=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AW=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kW=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,IW=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TW=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SW=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,PW=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xW=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,c0={alphahash_fragment:$X,alphahash_pars_fragment:JX,alphamap_fragment:QX,alphamap_pars_fragment:ZX,alphatest_fragment:XX,alphatest_pars_fragment:KX,aomap_fragment:WX,aomap_pars_fragment:YX,batching_pars_vertex:GX,batching_vertex:HX,begin_vertex:UX,beginnormal_vertex:qX,bsdfs:VX,iridescence_fragment:FX,bumpmap_pars_fragment:NX,clipping_planes_fragment:zX,clipping_planes_pars_fragment:DX,clipping_planes_pars_vertex:MX,clipping_planes_vertex:RX,color_fragment:OX,color_pars_fragment:BX,color_pars_vertex:EX,color_vertex:_X,common:CX,cube_uv_reflection_fragment:wX,defaultnormal_vertex:LX,displacementmap_pars_vertex:AX,displacementmap_vertex:kX,emissivemap_fragment:IX,emissivemap_pars_fragment:TX,colorspace_fragment:SX,colorspace_pars_fragment:PX,envmap_fragment:xX,envmap_common_pars_fragment:bX,envmap_pars_fragment:jX,envmap_pars_vertex:yX,envmap_physical_pars_fragment:nX,envmap_vertex:fX,fog_vertex:vX,fog_pars_vertex:hX,fog_fragment:pX,fog_pars_fragment:gX,gradientmap_pars_fragment:mX,lightmap_pars_fragment:lX,lights_lambert_fragment:uX,lights_lambert_pars_fragment:dX,lights_pars_begin:cX,lights_toon_fragment:iX,lights_toon_pars_fragment:oX,lights_phong_fragment:sX,lights_phong_pars_fragment:aX,lights_physical_fragment:rX,lights_physical_pars_fragment:tX,lights_fragment_begin:eX,lights_fragment_maps:$K,lights_fragment_end:JK,logdepthbuf_fragment:QK,logdepthbuf_pars_fragment:ZK,logdepthbuf_pars_vertex:XK,logdepthbuf_vertex:KK,map_fragment:WK,map_pars_fragment:YK,map_particle_fragment:GK,map_particle_pars_fragment:HK,metalnessmap_fragment:UK,metalnessmap_pars_fragment:qK,morphinstance_vertex:VK,morphcolor_vertex:FK,morphnormal_vertex:NK,morphtarget_pars_vertex:zK,morphtarget_vertex:DK,normal_fragment_begin:MK,normal_fragment_maps:RK,normal_pars_fragment:OK,normal_pars_vertex:BK,normal_vertex:EK,normalmap_pars_fragment:_K,clearcoat_normal_fragment_begin:CK,clearcoat_normal_fragment_maps:wK,clearcoat_pars_fragment:LK,iridescence_pars_fragment:AK,opaque_fragment:kK,packing:IK,premultiplied_alpha_fragment:TK,project_vertex:SK,dithering_fragment:PK,dithering_pars_fragment:xK,roughnessmap_fragment:bK,roughnessmap_pars_fragment:jK,shadowmap_pars_fragment:yK,shadowmap_pars_vertex:fK,shadowmap_vertex:vK,shadowmask_pars_fragment:hK,skinbase_vertex:pK,skinning_pars_vertex:gK,skinning_vertex:mK,skinnormal_vertex:lK,specularmap_fragment:uK,specularmap_pars_fragment:dK,tonemapping_fragment:cK,tonemapping_pars_fragment:nK,transmission_fragment:iK,transmission_pars_fragment:oK,uv_pars_fragment:sK,uv_pars_vertex:aK,uv_vertex:rK,worldpos_vertex:tK,background_vert:eK,background_frag:$W,backgroundCube_vert:JW,backgroundCube_frag:QW,cube_vert:ZW,cube_frag:XW,depth_vert:KW,depth_frag:WW,distanceRGBA_vert:YW,distanceRGBA_frag:GW,equirect_vert:HW,equirect_frag:UW,linedashed_vert:qW,linedashed_frag:VW,meshbasic_vert:FW,meshbasic_frag:NW,meshlambert_vert:zW,meshlambert_frag:DW,meshmatcap_vert:MW,meshmatcap_frag:RW,meshnormal_vert:OW,meshnormal_frag:BW,meshphong_vert:EW,meshphong_frag:_W,meshphysical_vert:CW,meshphysical_frag:wW,meshtoon_vert:LW,meshtoon_frag:AW,points_vert:kW,points_frag:IW,shadow_vert:TW,shadow_frag:SW,sprite_vert:PW,sprite_frag:xW},V0={common:{diffuse:{value:new N0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u0}},envmap:{envMap:{value:null},envMapRotation:{value:new u0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u0},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new N0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new N0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0},uvTransform:{value:new u0}},sprite:{diffuse:{value:new N0(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}}},R6={basic:{uniforms:m1([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:m1([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new N0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:m1([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new N0(0)},specular:{value:new N0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:m1([V0.common,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.roughnessmap,V0.metalnessmap,V0.fog,V0.lights,{emissive:{value:new N0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:m1([V0.common,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.gradientmap,V0.fog,V0.lights,{emissive:{value:new N0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:m1([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:m1([V0.points,V0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:m1([V0.common,V0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:m1([V0.common,V0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:m1([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:m1([V0.sprite,V0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new u0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:m1([V0.common,V0.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:m1([V0.lights,V0.fog,{color:{value:new N0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};R6.physical={uniforms:m1([R6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u0},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u0},sheen:{value:0},sheenColor:{value:new N0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u0},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u0},attenuationDistance:{value:0},attenuationColor:{value:new N0(0)},specularColor:{value:new N0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u0},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var W4={r:0,b:0,g:0},Q8=new s1,bW=new $1;function jW($,J,Q,Z,X,K,W){let Y=new N0(0),G=K===!0?0:1,H,U,q=null,V=0,F=null;function D(_){let R=_.isScene===!0?_.background:null;if(R&&R.isTexture)R=(_.backgroundBlurriness>0?Q:J).get(R);return R}function M(_){let R=!1,L=D(_);if(L===null)z(Y,G);else if(L&&L.isColor)z(L,1),R=!0;let P=$.xr.getEnvironmentBlendMode();if(P==="additive")Z.buffers.color.setClear(0,0,0,1,W);else if(P==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,W);if($.autoClear||R)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil)}function N(_,R){let L=D(R);if(L&&(L.isCubeTexture||L.mapping===306)){if(U===void 0)U=new b0(new O1(1,1,1),new G1({name:"BackgroundCubeMaterial",uniforms:j8(R6.backgroundCube.uniforms),vertexShader:R6.backgroundCube.vertexShader,fragmentShader:R6.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(P,A,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(U);if(Q8.copy(R.backgroundRotation),Q8.x*=-1,Q8.y*=-1,Q8.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)Q8.y*=-1,Q8.z*=-1;if(U.material.uniforms.envMap.value=L,U.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,U.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(bW.makeRotationFromEuler(Q8)),U.material.toneMapped=a0.getTransfer(L.colorSpace)!=="srgb",q!==L||V!==L.version||F!==$.toneMapping)U.material.needsUpdate=!0,q=L,V=L.version,F=$.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}else if(L&&L.isTexture){if(H===void 0)H=new b0(new o6(2,2),new G1({name:"BackgroundMaterial",uniforms:j8(R6.background.uniforms),vertexShader:R6.background.vertexShader,fragmentShader:R6.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(H);if(H.material.uniforms.t2D.value=L,H.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,H.material.toneMapped=a0.getTransfer(L.colorSpace)!=="srgb",L.matrixAutoUpdate===!0)L.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(L.matrix),q!==L||V!==L.version||F!==$.toneMapping)H.material.needsUpdate=!0,q=L,V=L.version,F=$.toneMapping;H.layers.enableAll(),_.unshift(H,H.geometry,H.material,0,0,null)}}function z(_,R){_.getRGB(W4,pJ($)),Z.buffers.color.setClear(W4.r,W4.g,W4.b,R,W)}return{getClearColor:function(){return Y},setClearColor:function(_,R=1){Y.set(_),G=R,z(Y,G)},getClearAlpha:function(){return G},setClearAlpha:function(_){G=_,z(Y,G)},render:M,addToRenderList:N}}function yW($,J){let Q=$.getParameter($.MAX_VERTEX_ATTRIBS),Z={},X=V(null),K=X,W=!1;function Y(O,I,j,v,h){let m=!1,d=q(v,j,I);if(K!==d)K=d,H(K.object);if(m=F(O,v,j,h),m)D(O,v,j,h);if(h!==null)J.update(h,$.ELEMENT_ARRAY_BUFFER);if(m||W){if(W=!1,L(O,I,j,v),h!==null)$.bindBuffer($.ELEMENT_ARRAY_BUFFER,J.get(h).buffer)}}function G(){return $.createVertexArray()}function H(O){return $.bindVertexArray(O)}function U(O){return $.deleteVertexArray(O)}function q(O,I,j){let v=j.wireframe===!0,h=Z[O.id];if(h===void 0)h={},Z[O.id]=h;let m=h[I.id];if(m===void 0)m={},h[I.id]=m;let d=m[v];if(d===void 0)d=V(G()),m[v]=d;return d}function V(O){let I=[],j=[],v=[];for(let h=0;h<Q;h++)I[h]=0,j[h]=0,v[h]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:j,attributeDivisors:v,object:O,attributes:{},index:null}}function F(O,I,j,v){let h=K.attributes,m=I.attributes,d=0,a=j.getAttributes();for(let g in a)if(a[g].location>=0){let t=h[g],G0=m[g];if(G0===void 0){if(g==="instanceMatrix"&&O.instanceMatrix)G0=O.instanceMatrix;if(g==="instanceColor"&&O.instanceColor)G0=O.instanceColor}if(t===void 0)return!0;if(t.attribute!==G0)return!0;if(G0&&t.data!==G0.data)return!0;d++}if(K.attributesNum!==d)return!0;if(K.index!==v)return!0;return!1}function D(O,I,j,v){let h={},m=I.attributes,d=0,a=j.getAttributes();for(let g in a)if(a[g].location>=0){let t=m[g];if(t===void 0){if(g==="instanceMatrix"&&O.instanceMatrix)t=O.instanceMatrix;if(g==="instanceColor"&&O.instanceColor)t=O.instanceColor}let G0={};if(G0.attribute=t,t&&t.data)G0.data=t.data;h[g]=G0,d++}K.attributes=h,K.attributesNum=d,K.index=v}function M(){let O=K.newAttributes;for(let I=0,j=O.length;I<j;I++)O[I]=0}function N(O){z(O,0)}function z(O,I){let{newAttributes:j,enabledAttributes:v,attributeDivisors:h}=K;if(j[O]=1,v[O]===0)$.enableVertexAttribArray(O),v[O]=1;if(h[O]!==I)$.vertexAttribDivisor(O,I),h[O]=I}function _(){let{newAttributes:O,enabledAttributes:I}=K;for(let j=0,v=I.length;j<v;j++)if(I[j]!==O[j])$.disableVertexAttribArray(j),I[j]=0}function R(O,I,j,v,h,m,d){if(d===!0)$.vertexAttribIPointer(O,I,j,h,m);else $.vertexAttribPointer(O,I,j,v,h,m)}function L(O,I,j,v){M();let h=v.attributes,m=j.getAttributes(),d=I.defaultAttributeValues;for(let a in m){let g=m[a];if(g.location>=0){let Y0=h[a];if(Y0===void 0){if(a==="instanceMatrix"&&O.instanceMatrix)Y0=O.instanceMatrix;if(a==="instanceColor"&&O.instanceColor)Y0=O.instanceColor}if(Y0!==void 0){let{normalized:t,itemSize:G0}=Y0,B0=J.get(Y0);if(B0===void 0)continue;let{buffer:c,type:Q0,bytesPerElement:k0}=B0,E0=Q0===$.INT||Q0===$.UNSIGNED_INT||Y0.gpuType===1013;if(Y0.isInterleavedBufferAttribute){let q0=Y0.data,j0=q0.stride,h0=Y0.offset;if(q0.isInstancedInterleavedBuffer){for(let y0=0;y0<g.locationSize;y0++)z(g.location+y0,q0.meshPerAttribute);if(O.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=q0.meshPerAttribute*q0.count}else for(let y0=0;y0<g.locationSize;y0++)N(g.location+y0);$.bindBuffer($.ARRAY_BUFFER,c);for(let y0=0;y0<g.locationSize;y0++)R(g.location+y0,G0/g.locationSize,Q0,t,j0*k0,(h0+G0/g.locationSize*y0)*k0,E0)}else{if(Y0.isInstancedBufferAttribute){for(let q0=0;q0<g.locationSize;q0++)z(g.location+q0,Y0.meshPerAttribute);if(O.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=Y0.meshPerAttribute*Y0.count}else for(let q0=0;q0<g.locationSize;q0++)N(g.location+q0);$.bindBuffer($.ARRAY_BUFFER,c);for(let q0=0;q0<g.locationSize;q0++)R(g.location+q0,G0/g.locationSize,Q0,t,G0*k0,G0/g.locationSize*q0*k0,E0)}}else if(d!==void 0){let t=d[a];if(t!==void 0)switch(t.length){case 2:$.vertexAttrib2fv(g.location,t);break;case 3:$.vertexAttrib3fv(g.location,t);break;case 4:$.vertexAttrib4fv(g.location,t);break;default:$.vertexAttrib1fv(g.location,t)}}}}_()}function P(){x();for(let O in Z){let I=Z[O];for(let j in I){let v=I[j];for(let h in v)U(v[h].object),delete v[h];delete I[j]}delete Z[O]}}function A(O){if(Z[O.id]===void 0)return;let I=Z[O.id];for(let j in I){let v=I[j];for(let h in v)U(v[h].object),delete v[h];delete I[j]}delete Z[O.id]}function k(O){for(let I in Z){let j=Z[I];if(j[O.id]===void 0)continue;let v=j[O.id];for(let h in v)U(v[h].object),delete v[h];delete j[O.id]}}function x(){if(E(),W=!0,K===X)return;K=X,H(K.object)}function E(){X.geometry=null,X.program=null,X.wireframe=!1}return{setup:Y,reset:x,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:k,initAttributes:M,enableAttribute:N,disableUnusedAttributes:_}}function fW($,J,Q){let Z;function X(H){Z=H}function K(H,U){$.drawArrays(Z,H,U),Q.update(U,Z,1)}function W(H,U,q){if(q===0)return;$.drawArraysInstanced(Z,H,U,q),Q.update(U,Z,q)}function Y(H,U,q){if(q===0)return;J.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,H,0,U,0,q);let F=0;for(let D=0;D<q;D++)F+=U[D];Q.update(F,Z,1)}function G(H,U,q,V){if(q===0)return;let F=J.get("WEBGL_multi_draw");if(F===null)for(let D=0;D<H.length;D++)W(H[D],U[D],V[D]);else{F.multiDrawArraysInstancedWEBGL(Z,H,0,U,0,V,0,q);let D=0;for(let M=0;M<q;M++)D+=U[M]*V[M];Q.update(D,Z,1)}}this.setMode=X,this.render=K,this.renderInstances=W,this.renderMultiDraw=Y,this.renderMultiDrawInstances=G}function vW($,J,Q,Z){let X;function K(){if(X!==void 0)return X;if(J.has("EXT_texture_filter_anisotropic")===!0){let k=J.get("EXT_texture_filter_anisotropic");X=$.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else X=0;return X}function W(k){if(k!==1023&&Z.convert(k)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(k){let x=k===1016&&(J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float"));if(k!==1009&&Z.convert(k)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==1015&&!x)return!1;return!0}function G(k){if(k==="highp"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.HIGH_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.HIGH_FLOAT).precision>0)return"highp";k="mediump"}if(k==="mediump"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.MEDIUM_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=Q.precision!==void 0?Q.precision:"highp",U=G(H);if(U!==H)console.warn("THREE.WebGLRenderer:",H,"not supported, using",U,"instead."),H=U;let q=Q.logarithmicDepthBuffer===!0,V=Q.reverseDepthBuffer===!0&&J.has("EXT_clip_control"),F=$.getParameter($.MAX_TEXTURE_IMAGE_UNITS),D=$.getParameter($.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=$.getParameter($.MAX_TEXTURE_SIZE),N=$.getParameter($.MAX_CUBE_MAP_TEXTURE_SIZE),z=$.getParameter($.MAX_VERTEX_ATTRIBS),_=$.getParameter($.MAX_VERTEX_UNIFORM_VECTORS),R=$.getParameter($.MAX_VARYING_VECTORS),L=$.getParameter($.MAX_FRAGMENT_UNIFORM_VECTORS),P=D>0,A=$.getParameter($.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:G,textureFormatReadable:W,textureTypeReadable:Y,precision:H,logarithmicDepthBuffer:q,reverseDepthBuffer:V,maxTextures:F,maxVertexTextures:D,maxTextureSize:M,maxCubemapSize:N,maxAttributes:z,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:L,vertexTextures:P,maxSamples:A}}function hW($){let J=this,Q=null,Z=0,X=!1,K=!1,W=new Q6,Y=new u0,G={value:null,needsUpdate:!1};this.uniform=G,this.numPlanes=0,this.numIntersection=0,this.init=function(q,V){let F=q.length!==0||V||Z!==0||X;return X=V,Z=q.length,F},this.beginShadows=function(){K=!0,U(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(q,V){Q=U(q,V,0)},this.setState=function(q,V,F){let{clippingPlanes:D,clipIntersection:M,clipShadows:N}=q,z=$.get(q);if(!X||D===null||D.length===0||K&&!N)if(K)U(null);else H();else{let _=K?0:Z,R=_*4,L=z.clippingState||null;G.value=L,L=U(D,V,R,F);for(let P=0;P!==R;++P)L[P]=Q[P];z.clippingState=L,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function H(){if(G.value!==Q)G.value=Q,G.needsUpdate=Z>0;J.numPlanes=Z,J.numIntersection=0}function U(q,V,F,D){let M=q!==null?q.length:0,N=null;if(M!==0){if(N=G.value,D!==!0||N===null){let z=F+M*4,_=V.matrixWorldInverse;if(Y.getNormalMatrix(_),N===null||N.length<z)N=new Float32Array(z);for(let R=0,L=F;R!==M;++R,L+=4)W.copy(q[R]).applyMatrix4(_,Y),W.normal.toArray(N,L),N[L+3]=W.constant}G.value=N,G.needsUpdate=!0}return J.numPlanes=M,J.numIntersection=0,N}}function pW($){let J=new WeakMap;function Q(W,Y){if(Y===303)W.mapping=301;else if(Y===304)W.mapping=302;return W}function Z(W){if(W&&W.isTexture){let Y=W.mapping;if(Y===303||Y===304)if(J.has(W)){let G=J.get(W).texture;return Q(G,W.mapping)}else{let G=W.image;if(G&&G.height>0){let H=new mJ(G.height);return H.fromEquirectangularTexture($,W),J.set(W,H),W.addEventListener("dispose",X),Q(H.texture,W.mapping)}else return null}}return W}function X(W){let Y=W.target;Y.removeEventListener("dispose",X);let G=J.get(Y);if(G!==void 0)J.delete(Y),G.dispose()}function K(){J=new WeakMap}return{get:Z,dispose:K}}class C5 extends l7{constructor($=-1,J=1,Q=1,Z=-1,X=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=$,this.right=J,this.top=Q,this.bottom=Z,this.near=X,this.far=K,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.left=$.left,this.right=$.right,this.top=$.top,this.bottom=$.bottom,this.near=$.near,this.far=$.far,this.zoom=$.zoom,this.view=$.view===null?null:Object.assign({},$.view),this}setViewOffset($,J,Q,Z,X,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=X,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=(this.right-this.left)/(2*this.zoom),J=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,X=Q-$,K=Q+$,W=Z+J,Y=Z-J;if(this.view!==null&&this.view.enabled){let G=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;X+=G*this.view.offsetX,K=X+G*this.view.width,W-=H*this.view.offsetY,Y=W-H*this.view.height}this.projectionMatrix.makeOrthographic(X,K,W,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.zoom=this.zoom,J.object.left=this.left,J.object.right=this.right,J.object.top=this.top,J.object.bottom=this.bottom,J.object.near=this.near,J.object.far=this.far,this.view!==null)J.object.view=Object.assign({},this.view);return J}}var P8=4,j$=[0.125,0.215,0.35,0.446,0.526,0.582],K8=20,R7=new C5,y$=new N0,O7=null,B7=0,E7=0,_7=!1,X8=(1+Math.sqrt(5))/2,T8=1/X8,f$=[new C(-X8,T8,0),new C(X8,T8,0),new C(-T8,0,X8),new C(T8,0,X8),new C(0,X8,-T8),new C(0,X8,T8),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class R5{constructor($){this._renderer=$,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene($,J=0,Q=0.1,Z=100){O7=this._renderer.getRenderTarget(),B7=this._renderer.getActiveCubeFace(),E7=this._renderer.getActiveMipmapLevel(),_7=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let X=this._allocateTargets();if(X.depthBuffer=!0,this._sceneToCubeUV($,Q,Z,X),J>0)this._blur(X,0,0,J);return this._applyPMREM(X),this._cleanup(X),X}fromEquirectangular($,J=null){return this._fromTexture($,J)}fromCubemap($,J=null){return this._fromTexture($,J)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=p$(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=h$(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize($){this._lodMax=Math.floor(Math.log2($)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let $=0;$<this._lodPlanes.length;$++)this._lodPlanes[$].dispose()}_cleanup($){this._renderer.setRenderTarget(O7,B7,E7),this._renderer.xr.enabled=_7,$.scissorTest=!1,Y4($,0,0,$.width,$.height)}_fromTexture($,J){if($.mapping===301||$.mapping===302)this._setSize($.image.length===0?16:$.image[0].width||$.image[0].image.width);else this._setSize($.image.width/4);O7=this._renderer.getRenderTarget(),B7=this._renderer.getActiveCubeFace(),E7=this._renderer.getActiveMipmapLevel(),_7=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=J||this._allocateTargets();return this._textureToCubeUV($,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let $=3*Math.max(this._cubeSize,112),J=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},Z=v$($,J,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==$||this._pingPongRenderTarget.height!==J){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=v$($,J,Q);let{_lodMax:X}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gW(X)),this._blurMaterial=mW(X,$,J)}return Z}_compileMaterial($){let J=new b0(this._lodPlanes[0],$);this._renderer.compile(J,R7)}_sceneToCubeUV($,J,Q,Z){let W=new P1(90,1,J,Q),Y=[1,-1,1,1,1,1],G=[1,1,1,-1,-1,-1],H=this._renderer,U=H.autoClear,q=H.toneMapping;H.getClearColor(y$),H.toneMapping=0,H.autoClear=!1;let V=new P6({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),F=new b0(new O1,V),D=!1,M=$.background;if(M){if(M.isColor)V.color.copy(M),$.background=null,D=!0}else V.color.copy(y$),D=!0;for(let N=0;N<6;N++){let z=N%3;if(z===0)W.up.set(0,Y[N],0),W.lookAt(G[N],0,0);else if(z===1)W.up.set(0,0,Y[N]),W.lookAt(0,G[N],0);else W.up.set(0,Y[N],0),W.lookAt(0,0,G[N]);let _=this._cubeSize;if(Y4(Z,z*_,N>2?_:0,_,_),H.setRenderTarget(Z),D)H.render(F,W);H.render($,W)}F.geometry.dispose(),F.material.dispose(),H.toneMapping=q,H.autoClear=U,$.background=M}_textureToCubeUV($,J){let Q=this._renderer,Z=$.mapping===301||$.mapping===302;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=p$();this._cubemapMaterial.uniforms.flipEnvMap.value=$.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=h$();let X=Z?this._cubemapMaterial:this._equirectMaterial,K=new b0(this._lodPlanes[0],X),W=X.uniforms;W.envMap.value=$;let Y=this._cubeSize;Y4(J,0,0,3*Y,2*Y),Q.setRenderTarget(J),Q.render(K,R7)}_applyPMREM($){let J=this._renderer,Q=J.autoClear;J.autoClear=!1;let Z=this._lodPlanes.length;for(let X=1;X<Z;X++){let K=Math.sqrt(this._sigmas[X]*this._sigmas[X]-this._sigmas[X-1]*this._sigmas[X-1]),W=f$[(Z-X-1)%f$.length];this._blur($,X-1,X,K,W)}J.autoClear=Q}_blur($,J,Q,Z,X){let K=this._pingPongRenderTarget;this._halfBlur($,K,J,Q,Z,"latitudinal",X),this._halfBlur(K,$,Q,Q,Z,"longitudinal",X)}_halfBlur($,J,Q,Z,X,K,W){let Y=this._renderer,G=this._blurMaterial;if(K!=="latitudinal"&&K!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let H=3,U=new b0(this._lodPlanes[Z],G),q=G.uniforms,V=this._sizeLods[Q]-1,F=isFinite(X)?Math.PI/(2*V):2*Math.PI/(2*K8-1),D=X/F,M=isFinite(X)?1+Math.floor(H*D):K8;if(M>K8)console.warn(`sigmaRadians, ${X}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${K8}`);let N=[],z=0;for(let A=0;A<K8;++A){let k=A/D,x=Math.exp(-k*k/2);if(N.push(x),A===0)z+=x;else if(A<M)z+=2*x}for(let A=0;A<N.length;A++)N[A]=N[A]/z;if(q.envMap.value=$.texture,q.samples.value=M,q.weights.value=N,q.latitudinal.value=K==="latitudinal",W)q.poleAxis.value=W;let{_lodMax:_}=this;q.dTheta.value=F,q.mipInt.value=_-Q;let R=this._sizeLods[Z],L=3*R*(Z>_-P8?Z-_+P8:0),P=4*(this._cubeSize-R);Y4(J,L,P,3*R,2*R),Y.setRenderTarget(J),Y.render(U,R7)}}function gW($){let J=[],Q=[],Z=[],X=$,K=$-P8+1+j$.length;for(let W=0;W<K;W++){let Y=Math.pow(2,X);Q.push(Y);let G=1/Y;if(W>$-P8)G=j$[W-$+P8-1];else if(W===0)G=0;Z.push(G);let H=1/(Y-2),U=-H,q=1+H,V=[U,U,q,U,q,q,U,U,q,q,U,q],F=6,D=6,M=3,N=2,z=1,_=new Float32Array(M*D*F),R=new Float32Array(N*D*F),L=new Float32Array(z*D*F);for(let A=0;A<F;A++){let k=A%3*2/3-1,x=A>2?0:-1,E=[k,x,0,k+0.6666666666666666,x,0,k+0.6666666666666666,x+1,0,k,x,0,k+0.6666666666666666,x+1,0,k,x+1,0];_.set(E,M*D*A),R.set(V,N*D*A);let O=[A,A,A,A,A,A];L.set(O,z*D*A)}let P=new q1;if(P.setAttribute("position",new I1(_,M)),P.setAttribute("uv",new I1(R,N)),P.setAttribute("faceIndex",new I1(L,z)),J.push(P),X>P8)X--}return{lodPlanes:J,sizeLods:Q,sigmas:Z}}function v$($,J,Q){let Z=new f1($,J,Q);return Z.texture.mapping=306,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function Y4($,J,Q,Z,X){$.viewport.set(J,Q,Z,X),$.scissor.set(J,Q,Z,X)}function mW($,J,Q){let Z=new Float32Array(K8),X=new C(0,1,0);return new G1({name:"SphericalGaussianBlur",defines:{n:K8,CUBEUV_TEXEL_WIDTH:1/J,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${$}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:X}},vertexShader:d7(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function h$(){return new G1({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:d7(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function p$(){return new G1({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:d7(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function d7(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lW($){let J=new WeakMap,Q=null;function Z(Y){if(Y&&Y.isTexture){let G=Y.mapping,H=G===303||G===304,U=G===301||G===302;if(H||U){let q=J.get(Y),V=q!==void 0?q.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==V){if(Q===null)Q=new R5($);return q=H?Q.fromEquirectangular(Y,q):Q.fromCubemap(Y,q),q.texture.pmremVersion=Y.pmremVersion,J.set(Y,q),q.texture}else if(q!==void 0)return q.texture;else{let F=Y.image;if(H&&F&&F.height>0||U&&F&&X(F)){if(Q===null)Q=new R5($);return q=H?Q.fromEquirectangular(Y):Q.fromCubemap(Y),q.texture.pmremVersion=Y.pmremVersion,J.set(Y,q),Y.addEventListener("dispose",K),q.texture}else return null}}}return Y}function X(Y){let G=0,H=6;for(let U=0;U<H;U++)if(Y[U]!==void 0)G++;return G===H}function K(Y){let G=Y.target;G.removeEventListener("dispose",K);let H=J.get(G);if(H!==void 0)J.delete(G),H.dispose()}function W(){if(J=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:Z,dispose:W}}function uW($){let J={};function Q(Z){if(J[Z]!==void 0)return J[Z];let X;switch(Z){case"WEBGL_depth_texture":X=$.getExtension("WEBGL_depth_texture")||$.getExtension("MOZ_WEBGL_depth_texture")||$.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":X=$.getExtension("EXT_texture_filter_anisotropic")||$.getExtension("MOZ_EXT_texture_filter_anisotropic")||$.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":X=$.getExtension("WEBGL_compressed_texture_s3tc")||$.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":X=$.getExtension("WEBGL_compressed_texture_pvrtc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:X=$.getExtension(Z)}return J[Z]=X,X}return{has:function(Z){return Q(Z)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function(Z){let X=Q(Z);if(X===null)G5("THREE.WebGLRenderer: "+Z+" extension not supported.");return X}}}function dW($,J,Q,Z){let X={},K=new WeakMap;function W(q){let V=q.target;if(V.index!==null)J.remove(V.index);for(let D in V.attributes)J.remove(V.attributes[D]);for(let D in V.morphAttributes){let M=V.morphAttributes[D];for(let N=0,z=M.length;N<z;N++)J.remove(M[N])}V.removeEventListener("dispose",W),delete X[V.id];let F=K.get(V);if(F)J.remove(F),K.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Q.memory.geometries--}function Y(q,V){if(X[V.id]===!0)return V;return V.addEventListener("dispose",W),X[V.id]=!0,Q.memory.geometries++,V}function G(q){let V=q.attributes;for(let D in V)J.update(V[D],$.ARRAY_BUFFER);let F=q.morphAttributes;for(let D in F){let M=F[D];for(let N=0,z=M.length;N<z;N++)J.update(M[N],$.ARRAY_BUFFER)}}function H(q){let V=[],F=q.index,D=q.attributes.position,M=0;if(F!==null){let _=F.array;M=F.version;for(let R=0,L=_.length;R<L;R+=3){let P=_[R+0],A=_[R+1],k=_[R+2];V.push(P,A,A,k,k,P)}}else if(D!==void 0){let _=D.array;M=D.version;for(let R=0,L=_.length/3-1;R<L;R+=3){let P=R+0,A=R+1,k=R+2;V.push(P,A,A,k,k,P)}}else return;let N=new((jJ(V))?m7:g7)(V,1);N.version=M;let z=K.get(q);if(z)J.remove(z);K.set(q,N)}function U(q){let V=K.get(q);if(V){let F=q.index;if(F!==null){if(V.version<F.version)H(q)}}else H(q);return K.get(q)}return{get:Y,update:G,getWireframeAttribute:U}}function cW($,J,Q){let Z;function X(V){Z=V}let K,W;function Y(V){K=V.type,W=V.bytesPerElement}function G(V,F){$.drawElements(Z,F,K,V*W),Q.update(F,Z,1)}function H(V,F,D){if(D===0)return;$.drawElementsInstanced(Z,F,K,V*W,D),Q.update(F,Z,D)}function U(V,F,D){if(D===0)return;J.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,F,0,K,V,0,D);let N=0;for(let z=0;z<D;z++)N+=F[z];Q.update(N,Z,1)}function q(V,F,D,M){if(D===0)return;let N=J.get("WEBGL_multi_draw");if(N===null)for(let z=0;z<V.length;z++)H(V[z]/W,F[z],M[z]);else{N.multiDrawElementsInstancedWEBGL(Z,F,0,K,V,0,M,0,D);let z=0;for(let _=0;_<D;_++)z+=F[_]*M[_];Q.update(z,Z,1)}}this.setMode=X,this.setIndex=Y,this.render=G,this.renderInstances=H,this.renderMultiDraw=U,this.renderMultiDrawInstances=q}function nW($){let J={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(K,W,Y){switch(Q.calls++,W){case $.TRIANGLES:Q.triangles+=Y*(K/3);break;case $.LINES:Q.lines+=Y*(K/2);break;case $.LINE_STRIP:Q.lines+=Y*(K-1);break;case $.LINE_LOOP:Q.lines+=Y*K;break;case $.POINTS:Q.points+=Y*K;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",W);break}}function X(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:J,render:Q,programs:null,autoReset:!0,reset:X,update:Z}}function iW($,J,Q){let Z=new WeakMap,X=new t0;function K(W,Y,G){let H=W.morphTargetInfluences,U=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=U!==void 0?U.length:0,V=Z.get(Y);if(V===void 0||V.count!==q){let E=function(){k.dispose(),Z.delete(Y),Y.removeEventListener("dispose",E)};if(V!==void 0)V.texture.dispose();let F=Y.morphAttributes.position!==void 0,D=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,N=Y.morphAttributes.position||[],z=Y.morphAttributes.normal||[],_=Y.morphAttributes.color||[],R=0;if(F===!0)R=1;if(D===!0)R=2;if(M===!0)R=3;let L=Y.attributes.position.count*R,P=1;if(L>J.maxTextureSize)P=Math.ceil(L/J.maxTextureSize),L=J.maxTextureSize;let A=new Float32Array(L*P*4*q),k=new h7(A,L,P,q);k.type=1015,k.needsUpdate=!0;let x=R*4;for(let O=0;O<q;O++){let I=N[O],j=z[O],v=_[O],h=L*P*4*O;for(let m=0;m<I.count;m++){let d=m*x;if(F===!0)X.fromBufferAttribute(I,m),A[h+d+0]=X.x,A[h+d+1]=X.y,A[h+d+2]=X.z,A[h+d+3]=0;if(D===!0)X.fromBufferAttribute(j,m),A[h+d+4]=X.x,A[h+d+5]=X.y,A[h+d+6]=X.z,A[h+d+7]=0;if(M===!0)X.fromBufferAttribute(v,m),A[h+d+8]=X.x,A[h+d+9]=X.y,A[h+d+10]=X.z,A[h+d+11]=v.itemSize===4?X.w:1}}V={count:q,texture:k,size:new o(L,P)},Z.set(Y,V),Y.addEventListener("dispose",E)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)G.getUniforms().setValue($,"morphTexture",W.morphTexture,Q);else{let F=0;for(let M=0;M<H.length;M++)F+=H[M];let D=Y.morphTargetsRelative?1:1-F;G.getUniforms().setValue($,"morphTargetBaseInfluence",D),G.getUniforms().setValue($,"morphTargetInfluences",H)}G.getUniforms().setValue($,"morphTargetsTexture",V.texture,Q),G.getUniforms().setValue($,"morphTargetsTextureSize",V.size)}return{update:K}}function oW($,J,Q,Z){let X=new WeakMap;function K(G){let H=Z.render.frame,U=G.geometry,q=J.get(G,U);if(X.get(q)!==H)J.update(q),X.set(q,H);if(G.isInstancedMesh){if(G.hasEventListener("dispose",Y)===!1)G.addEventListener("dispose",Y);if(X.get(G)!==H){if(Q.update(G.instanceMatrix,$.ARRAY_BUFFER),G.instanceColor!==null)Q.update(G.instanceColor,$.ARRAY_BUFFER);X.set(G,H)}}if(G.isSkinnedMesh){let V=G.skeleton;if(X.get(V)!==H)V.update(),X.set(V,H)}return q}function W(){X=new WeakMap}function Y(G){let H=G.target;if(H.removeEventListener("dispose",Y),Q.remove(H.instanceMatrix),H.instanceColor!==null)Q.remove(H.instanceColor)}return{update:K,dispose:W}}class c7 extends x1{constructor($,J,Q,Z,X,K,W,Y,G,H=1026){if(H!==1026&&H!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&H===1026)Q=1014;if(Q===void 0&&H===1027)Q=1020;super(null,Z,X,K,W,Y,H,Q,G);this.isDepthTexture=!0,this.image={width:$,height:J},this.magFilter=W!==void 0?W:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy($){return super.copy($),this.compareFunction=$.compareFunction,this}toJSON($){let J=super.toJSON($);if(this.compareFunction!==null)J.compareFunction=this.compareFunction;return J}}var uJ=new x1,g$=new c7(1,1),dJ=new h7,cJ=new vJ,nJ=new u7,m$=[],l$=[],u$=new Float32Array(16),d$=new Float32Array(9),c$=new Float32Array(4);function m8($,J,Q){let Z=$[0];if(Z<=0||Z>0)return $;let X=J*Q,K=m$[X];if(K===void 0)K=new Float32Array(X),m$[X]=K;if(J!==0){Z.toArray(K,0);for(let W=1,Y=0;W!==J;++W)Y+=Q,$[W].toArray(K,Y)}return K}function C1($,J){if($.length!==J.length)return!1;for(let Q=0,Z=$.length;Q<Z;Q++)if($[Q]!==J[Q])return!1;return!0}function w1($,J){for(let Q=0,Z=J.length;Q<Z;Q++)$[Q]=J[Q]}function w4($,J){let Q=l$[J];if(Q===void 0)Q=new Int32Array(J),l$[J]=Q;for(let Z=0;Z!==J;++Z)Q[Z]=$.allocateTextureUnit();return Q}function sW($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1f(this.addr,J),Q[0]=J}function aW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2f(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(C1(Q,J))return;$.uniform2fv(this.addr,J),w1(Q,J)}}function rW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3f(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else if(J.r!==void 0){if(Q[0]!==J.r||Q[1]!==J.g||Q[2]!==J.b)$.uniform3f(this.addr,J.r,J.g,J.b),Q[0]=J.r,Q[1]=J.g,Q[2]=J.b}else{if(C1(Q,J))return;$.uniform3fv(this.addr,J),w1(Q,J)}}function tW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4f(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(C1(Q,J))return;$.uniform4fv(this.addr,J),w1(Q,J)}}function eW($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(C1(Q,J))return;$.uniformMatrix2fv(this.addr,!1,J),w1(Q,J)}else{if(C1(Q,Z))return;c$.set(Z),$.uniformMatrix2fv(this.addr,!1,c$),w1(Q,Z)}}function $Y($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(C1(Q,J))return;$.uniformMatrix3fv(this.addr,!1,J),w1(Q,J)}else{if(C1(Q,Z))return;d$.set(Z),$.uniformMatrix3fv(this.addr,!1,d$),w1(Q,Z)}}function JY($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(C1(Q,J))return;$.uniformMatrix4fv(this.addr,!1,J),w1(Q,J)}else{if(C1(Q,Z))return;u$.set(Z),$.uniformMatrix4fv(this.addr,!1,u$),w1(Q,Z)}}function QY($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1i(this.addr,J),Q[0]=J}function ZY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2i(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(C1(Q,J))return;$.uniform2iv(this.addr,J),w1(Q,J)}}function XY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3i(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(C1(Q,J))return;$.uniform3iv(this.addr,J),w1(Q,J)}}function KY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4i(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(C1(Q,J))return;$.uniform4iv(this.addr,J),w1(Q,J)}}function WY($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1ui(this.addr,J),Q[0]=J}function YY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2ui(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(C1(Q,J))return;$.uniform2uiv(this.addr,J),w1(Q,J)}}function GY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3ui(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(C1(Q,J))return;$.uniform3uiv(this.addr,J),w1(Q,J)}}function HY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4ui(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(C1(Q,J))return;$.uniform4uiv(this.addr,J),w1(Q,J)}}function UY($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;let K;if(this.type===$.SAMPLER_2D_SHADOW)g$.compareFunction=515,K=g$;else K=uJ;Q.setTexture2D(J||K,X)}function qY($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;Q.setTexture3D(J||cJ,X)}function VY($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;Q.setTextureCube(J||nJ,X)}function FY($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;Q.setTexture2DArray(J||dJ,X)}function NY($){switch($){case 5126:return sW;case 35664:return aW;case 35665:return rW;case 35666:return tW;case 35674:return eW;case 35675:return $Y;case 35676:return JY;case 5124:case 35670:return QY;case 35667:case 35671:return ZY;case 35668:case 35672:return XY;case 35669:case 35673:return KY;case 5125:return WY;case 36294:return YY;case 36295:return GY;case 36296:return HY;case 35678:case 36198:case 36298:case 36306:case 35682:return UY;case 35679:case 36299:case 36307:return qY;case 35680:case 36300:case 36308:case 36293:return VY;case 36289:case 36303:case 36311:case 36292:return FY}}function zY($,J){$.uniform1fv(this.addr,J)}function DY($,J){let Q=m8(J,this.size,2);$.uniform2fv(this.addr,Q)}function MY($,J){let Q=m8(J,this.size,3);$.uniform3fv(this.addr,Q)}function RY($,J){let Q=m8(J,this.size,4);$.uniform4fv(this.addr,Q)}function OY($,J){let Q=m8(J,this.size,4);$.uniformMatrix2fv(this.addr,!1,Q)}function BY($,J){let Q=m8(J,this.size,9);$.uniformMatrix3fv(this.addr,!1,Q)}function EY($,J){let Q=m8(J,this.size,16);$.uniformMatrix4fv(this.addr,!1,Q)}function _Y($,J){$.uniform1iv(this.addr,J)}function CY($,J){$.uniform2iv(this.addr,J)}function wY($,J){$.uniform3iv(this.addr,J)}function LY($,J){$.uniform4iv(this.addr,J)}function AY($,J){$.uniform1uiv(this.addr,J)}function kY($,J){$.uniform2uiv(this.addr,J)}function IY($,J){$.uniform3uiv(this.addr,J)}function TY($,J){$.uniform4uiv(this.addr,J)}function SY($,J,Q){let Z=this.cache,X=J.length,K=w4(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),w1(Z,K);for(let W=0;W!==X;++W)Q.setTexture2D(J[W]||uJ,K[W])}function PY($,J,Q){let Z=this.cache,X=J.length,K=w4(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),w1(Z,K);for(let W=0;W!==X;++W)Q.setTexture3D(J[W]||cJ,K[W])}function xY($,J,Q){let Z=this.cache,X=J.length,K=w4(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),w1(Z,K);for(let W=0;W!==X;++W)Q.setTextureCube(J[W]||nJ,K[W])}function bY($,J,Q){let Z=this.cache,X=J.length,K=w4(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),w1(Z,K);for(let W=0;W!==X;++W)Q.setTexture2DArray(J[W]||dJ,K[W])}function jY($){switch($){case 5126:return zY;case 35664:return DY;case 35665:return MY;case 35666:return RY;case 35674:return OY;case 35675:return BY;case 35676:return EY;case 5124:case 35670:return _Y;case 35667:case 35671:return CY;case 35668:case 35672:return wY;case 35669:case 35673:return LY;case 5125:return AY;case 36294:return kY;case 36295:return IY;case 36296:return TY;case 35678:case 36198:case 36298:case 36306:case 35682:return SY;case 35679:case 36299:case 36307:return PY;case 35680:case 36300:case 36308:case 36293:return xY;case 36289:case 36303:case 36311:case 36292:return bY}}class iJ{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.setValue=NY(J.type)}}class oJ{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.size=J.size,this.setValue=jY(J.type)}}class sJ{constructor($){this.id=$,this.seq=[],this.map={}}setValue($,J,Q){let Z=this.seq;for(let X=0,K=Z.length;X!==K;++X){let W=Z[X];W.setValue($,J[W.id],Q)}}}var C7=/(\w+)(\])?(\[|\.)?/g;function n$($,J){$.seq.push(J),$.map[J.id]=J}function yY($,J,Q){let Z=$.name,X=Z.length;C7.lastIndex=0;while(!0){let K=C7.exec(Z),W=C7.lastIndex,Y=K[1],G=K[2]==="]",H=K[3];if(G)Y=Y|0;if(H===void 0||H==="["&&W+2===X){n$(Q,H===void 0?new iJ(Y,$,J):new oJ(Y,$,J));break}else{let q=Q.map[Y];if(q===void 0)q=new sJ(Y),n$(Q,q);Q=q}}}class V5{constructor($,J){this.seq=[],this.map={};let Q=$.getProgramParameter(J,$.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;++Z){let X=$.getActiveUniform(J,Z),K=$.getUniformLocation(J,X.name);yY(X,K,this)}}setValue($,J,Q,Z){let X=this.map[J];if(X!==void 0)X.setValue($,Q,Z)}setOptional($,J,Q){let Z=J[Q];if(Z!==void 0)this.setValue($,Q,Z)}static upload($,J,Q,Z){for(let X=0,K=J.length;X!==K;++X){let W=J[X],Y=Q[W.id];if(Y.needsUpdate!==!1)W.setValue($,Y.value,Z)}}static seqWithValue($,J){let Q=[];for(let Z=0,X=$.length;Z!==X;++Z){let K=$[Z];if(K.id in J)Q.push(K)}return Q}}function i$($,J,Q){let Z=$.createShader(J);return $.shaderSource(Z,Q),$.compileShader(Z),Z}var fY=37297,vY=0;function hY($,J){let Q=$.split(`
`),Z=[],X=Math.max(J-6,0),K=Math.min(J+6,Q.length);for(let W=X;W<K;W++){let Y=W+1;Z.push(`${Y===J?">":" "} ${Y}: ${Q[W]}`)}return Z.join(`
`)}var o$=new u0;function pY($){a0._getMatrix(o$,a0.workingColorSpace,$);let J=`mat3( ${o$.elements.map((Q)=>Q.toFixed(4))} )`;switch(a0.getTransfer($)){case"linear":return[J,"LinearTransferOETF"];case"srgb":return[J,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",$),[J,"LinearTransferOETF"]}}function s$($,J,Q){let Z=$.getShaderParameter(J,$.COMPILE_STATUS),X=$.getShaderInfoLog(J).trim();if(Z&&X==="")return"";let K=/ERROR: 0:(\d+)/.exec(X);if(K){let W=parseInt(K[1]);return Q.toUpperCase()+`

`+X+`

`+hY($.getShaderSource(J),W)}else return X}function gY($,J){let Q=pY(J);return[`vec4 ${$}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function mY($,J){let Q;switch(J){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",J),Q="Linear"}return"vec3 "+$+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var G4=new C;function lY(){a0.getLuminanceCoefficients(G4);let $=G4.x.toFixed(4),J=G4.y.toFixed(4),Q=G4.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$}, ${J}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function uY($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(H5).join(`
`)}function dY($){let J=[];for(let Q in $){let Z=$[Q];if(Z===!1)continue;J.push("#define "+Q+" "+Z)}return J.join(`
`)}function cY($,J){let Q={},Z=$.getProgramParameter(J,$.ACTIVE_ATTRIBUTES);for(let X=0;X<Z;X++){let K=$.getActiveAttrib(J,X),W=K.name,Y=1;if(K.type===$.FLOAT_MAT2)Y=2;if(K.type===$.FLOAT_MAT3)Y=3;if(K.type===$.FLOAT_MAT4)Y=4;Q[W]={type:K.type,location:$.getAttribLocation(J,W),locationSize:Y}}return Q}function H5($){return $!==""}function a$($,J){let Q=J.numSpotLightShadows+J.numSpotLightMaps-J.numSpotLightShadowsWithMaps;return $.replace(/NUM_DIR_LIGHTS/g,J.numDirLights).replace(/NUM_SPOT_LIGHTS/g,J.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,J.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,J.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,J.numPointLights).replace(/NUM_HEMI_LIGHTS/g,J.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,J.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,J.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,J.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,J.numPointLightShadows)}function r$($,J){return $.replace(/NUM_CLIPPING_PLANES/g,J.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,J.numClippingPlanes-J.numClipIntersection)}var nY=/^[ \t]*#include +<([\w\d./]+)>/gm;function S7($){return $.replace(nY,oY)}var iY=new Map;function oY($,J){let Q=c0[J];if(Q===void 0){let Z=iY.get(J);if(Z!==void 0)Q=c0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',J,Z);else throw Error("Can not resolve #include <"+J+">")}return S7(Q)}var sY=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t$($){return $.replace(sY,aY)}function aY($,J,Q,Z){let X="";for(let K=parseInt(J);K<parseInt(Q);K++)X+=Z.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return X}function e$($){let J=`precision ${$.precision} float;
	precision ${$.precision} int;
	precision ${$.precision} sampler2D;
	precision ${$.precision} samplerCube;
	precision ${$.precision} sampler3D;
	precision ${$.precision} sampler2DArray;
	precision ${$.precision} sampler2DShadow;
	precision ${$.precision} samplerCubeShadow;
	precision ${$.precision} sampler2DArrayShadow;
	precision ${$.precision} isampler2D;
	precision ${$.precision} isampler3D;
	precision ${$.precision} isamplerCube;
	precision ${$.precision} isampler2DArray;
	precision ${$.precision} usampler2D;
	precision ${$.precision} usampler3D;
	precision ${$.precision} usamplerCube;
	precision ${$.precision} usampler2DArray;
	`;if($.precision==="highp")J+=`
#define HIGH_PRECISION`;else if($.precision==="mediump")J+=`
#define MEDIUM_PRECISION`;else if($.precision==="lowp")J+=`
#define LOW_PRECISION`;return J}function rY($){let J="SHADOWMAP_TYPE_BASIC";if($.shadowMapType===1)J="SHADOWMAP_TYPE_PCF";else if($.shadowMapType===2)J="SHADOWMAP_TYPE_PCF_SOFT";else if($.shadowMapType===3)J="SHADOWMAP_TYPE_VSM";return J}function tY($){let J="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case 301:case 302:J="ENVMAP_TYPE_CUBE";break;case 306:J="ENVMAP_TYPE_CUBE_UV";break}return J}function eY($){let J="ENVMAP_MODE_REFLECTION";if($.envMap)switch($.envMapMode){case 302:J="ENVMAP_MODE_REFRACTION";break}return J}function $2($){let J="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case 0:J="ENVMAP_BLENDING_MULTIPLY";break;case 1:J="ENVMAP_BLENDING_MIX";break;case 2:J="ENVMAP_BLENDING_ADD";break}return J}function J2($){let J=$.envMapCubeUVHeight;if(J===null)return null;let Q=Math.log2(J)-2,Z=1/J;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:Z,maxMip:Q}}function Q2($,J,Q,Z){let X=$.getContext(),K=Q.defines,W=Q.vertexShader,Y=Q.fragmentShader,G=rY(Q),H=tY(Q),U=eY(Q),q=$2(Q),V=J2(Q),F=uY(Q),D=dY(K),M=X.createProgram(),N,z,_=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(N=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,D].filter(H5).join(`
`),N.length>0)N+=`
`;if(z=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,D].filter(H5).join(`
`),z.length>0)z+=`
`}else N=[e$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,D,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+U:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+G:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(H5).join(`
`),z=[e$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,D,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+H:"",Q.envMap?"#define "+U:"",Q.envMap?"#define "+q:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+G:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?c0.tonemapping_pars_fragment:"",Q.toneMapping!==0?mY("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,gY("linearToOutputTexel",Q.outputColorSpace),lY(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(H5).join(`
`);if(W=S7(W),W=a$(W,Q),W=r$(W,Q),Y=S7(Y),Y=a$(Y,Q),Y=r$(Y,Q),W=t$(W),Y=t$(Y),Q.isRawShaderMaterial!==!0)_=`#version 300 es
`,N=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,z=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+z;let R=_+N+W,L=_+z+Y,P=i$(X,X.VERTEX_SHADER,R),A=i$(X,X.FRAGMENT_SHADER,L);if(X.attachShader(M,P),X.attachShader(M,A),Q.index0AttributeName!==void 0)X.bindAttribLocation(M,0,Q.index0AttributeName);else if(Q.morphTargets===!0)X.bindAttribLocation(M,0,"position");X.linkProgram(M);function k(I){if($.debug.checkShaderErrors){let j=X.getProgramInfoLog(M).trim(),v=X.getShaderInfoLog(P).trim(),h=X.getShaderInfoLog(A).trim(),m=!0,d=!0;if(X.getProgramParameter(M,X.LINK_STATUS)===!1)if(m=!1,typeof $.debug.onShaderError==="function")$.debug.onShaderError(X,M,P,A);else{let a=s$(X,P,"vertex"),g=s$(X,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+X.getError()+" - VALIDATE_STATUS "+X.getProgramParameter(M,X.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+a+`
`+g)}else if(j!=="")console.warn("THREE.WebGLProgram: Program Info Log:",j);else if(v===""||h==="")d=!1;if(d)I.diagnostics={runnable:m,programLog:j,vertexShader:{log:v,prefix:N},fragmentShader:{log:h,prefix:z}}}X.deleteShader(P),X.deleteShader(A),x=new V5(X,M),E=cY(X,M)}let x;this.getUniforms=function(){if(x===void 0)k(this);return x};let E;this.getAttributes=function(){if(E===void 0)k(this);return E};let O=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(O===!1)O=X.getProgramParameter(M,fY);return O},this.destroy=function(){Z.releaseStatesOfProgram(this),X.deleteProgram(M),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=vY++,this.cacheKey=J,this.usedTimes=1,this.program=M,this.vertexShader=P,this.fragmentShader=A,this}var Z2=0;class aJ{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update($){let{vertexShader:J,fragmentShader:Q}=$,Z=this._getShaderStage(J),X=this._getShaderStage(Q),K=this._getShaderCacheForMaterial($);if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;if(K.has(X)===!1)K.add(X),X.usedTimes++;return this}remove($){let J=this.materialCache.get($);for(let Q of J)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete($),this}getVertexShaderID($){return this._getShaderStage($.vertexShader).id}getFragmentShaderID($){return this._getShaderStage($.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial($){let J=this.materialCache,Q=J.get($);if(Q===void 0)Q=new Set,J.set($,Q);return Q}_getShaderStage($){let J=this.shaderCache,Q=J.get($);if(Q===void 0)Q=new rJ($),J.set($,Q);return Q}}class rJ{constructor($){this.id=Z2++,this.code=$,this.usedTimes=0}}function X2($,J,Q,Z,X,K,W){let Y=new p7,G=new aJ,H=new Set,U=[],q=X.logarithmicDepthBuffer,V=X.vertexTextures,F=X.precision,D={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){if(H.add(E),E===0)return"uv";return`uv${E}`}function N(E,O,I,j,v){let h=j.fog,m=v.geometry,d=E.isMeshStandardMaterial?j.environment:null,a=(E.isMeshStandardMaterial?Q:J).get(E.envMap||d),g=!!a&&a.mapping===306?a.image.height:null,Y0=D[E.type];if(E.precision!==null){if(F=X.getMaxPrecision(E.precision),F!==E.precision)console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",F,"instead.")}let t=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,G0=t!==void 0?t.length:0,B0=0;if(m.morphAttributes.position!==void 0)B0=1;if(m.morphAttributes.normal!==void 0)B0=2;if(m.morphAttributes.color!==void 0)B0=3;let c,Q0,k0,E0;if(Y0){let Z1=R6[Y0];c=Z1.vertexShader,Q0=Z1.fragmentShader}else c=E.vertexShader,Q0=E.fragmentShader,G.update(E),k0=G.getVertexShaderID(E),E0=G.getFragmentShaderID(E);let q0=$.getRenderTarget(),j0=$.state.buffers.depth.getReversed(),h0=v.isInstancedMesh===!0,y0=v.isBatchedMesh===!0,r=!!E.map,X0=!!E.matcap,S=!!a,C0=!!E.aoMap,K0=!!E.lightMap,A0=!!E.bumpMap,Z0=!!E.normalMap,f0=!!E.displacementMap,R0=!!E.emissiveMap,w0=!!E.metalnessMap,T=!!E.roughnessMap,B=E.anisotropy>0,p=E.clearcoat>0,i=E.dispersion>0,$0=E.iridescence>0,n=E.sheen>0,x0=E.transmission>0,F0=B&&!!E.anisotropyMap,z0=p&&!!E.clearcoatMap,p0=p&&!!E.clearcoatNormalMap,H0=p&&!!E.clearcoatRoughnessMap,_0=$0&&!!E.iridescenceMap,i0=$0&&!!E.iridescenceThicknessMap,v0=n&&!!E.sheenColorMap,L0=n&&!!E.sheenRoughnessMap,m0=!!E.specularMap,n0=!!E.specularColorMap,N1=!!E.specularIntensityMap,b=x0&&!!E.transmissionMap,W0=x0&&!!E.thicknessMap,s=!!E.gradientMap,e=!!E.alphaMap,O0=E.alphaTest>0,D0=!!E.alphaHash,d0=!!E.extensions,M1=0;if(E.toneMapped){if(q0===null||q0.isXRRenderTarget===!0)M1=$.toneMapping}let T1={shaderID:Y0,shaderType:E.type,shaderName:E.name,vertexShader:c,fragmentShader:Q0,defines:E.defines,customVertexShaderID:k0,customFragmentShaderID:E0,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:F,batching:y0,batchingColor:y0&&v._colorsTexture!==null,instancing:h0,instancingColor:h0&&v.instanceColor!==null,instancingMorph:h0&&v.morphTexture!==null,supportsVertexTextures:V,outputColorSpace:q0===null?$.outputColorSpace:q0.isXRRenderTarget===!0?q0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!E.alphaToCoverage,map:r,matcap:X0,envMap:S,envMapMode:S&&a.mapping,envMapCubeUVHeight:g,aoMap:C0,lightMap:K0,bumpMap:A0,normalMap:Z0,displacementMap:V&&f0,emissiveMap:R0,normalMapObjectSpace:Z0&&E.normalMapType===1,normalMapTangentSpace:Z0&&E.normalMapType===0,metalnessMap:w0,roughnessMap:T,anisotropy:B,anisotropyMap:F0,clearcoat:p,clearcoatMap:z0,clearcoatNormalMap:p0,clearcoatRoughnessMap:H0,dispersion:i,iridescence:$0,iridescenceMap:_0,iridescenceThicknessMap:i0,sheen:n,sheenColorMap:v0,sheenRoughnessMap:L0,specularMap:m0,specularColorMap:n0,specularIntensityMap:N1,transmission:x0,transmissionMap:b,thicknessMap:W0,gradientMap:s,opaque:E.transparent===!1&&E.blending===1&&E.alphaToCoverage===!1,alphaMap:e,alphaTest:O0,alphaHash:D0,combine:E.combine,mapUv:r&&M(E.map.channel),aoMapUv:C0&&M(E.aoMap.channel),lightMapUv:K0&&M(E.lightMap.channel),bumpMapUv:A0&&M(E.bumpMap.channel),normalMapUv:Z0&&M(E.normalMap.channel),displacementMapUv:f0&&M(E.displacementMap.channel),emissiveMapUv:R0&&M(E.emissiveMap.channel),metalnessMapUv:w0&&M(E.metalnessMap.channel),roughnessMapUv:T&&M(E.roughnessMap.channel),anisotropyMapUv:F0&&M(E.anisotropyMap.channel),clearcoatMapUv:z0&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:p0&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H0&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_0&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:i0&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:v0&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:L0&&M(E.sheenRoughnessMap.channel),specularMapUv:m0&&M(E.specularMap.channel),specularColorMapUv:n0&&M(E.specularColorMap.channel),specularIntensityMapUv:N1&&M(E.specularIntensityMap.channel),transmissionMapUv:b&&M(E.transmissionMap.channel),thicknessMapUv:W0&&M(E.thicknessMap.channel),alphaMapUv:e&&M(E.alphaMap.channel),vertexTangents:!!m.attributes.tangent&&(Z0||B),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!m.attributes.uv&&(r||e),fog:!!h,useFog:E.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:q,reverseDepthBuffer:j0,skinning:v.isSkinnedMesh===!0,morphTargets:m.morphAttributes.position!==void 0,morphNormals:m.morphAttributes.normal!==void 0,morphColors:m.morphAttributes.color!==void 0,morphTargetsCount:G0,morphTextureStride:B0,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:E.dithering,shadowMapEnabled:$.shadowMap.enabled&&I.length>0,shadowMapType:$.shadowMap.type,toneMapping:M1,decodeVideoTexture:r&&E.map.isVideoTexture===!0&&a0.getTransfer(E.map.colorSpace)==="srgb",decodeVideoTextureEmissive:R0&&E.emissiveMap.isVideoTexture===!0&&a0.getTransfer(E.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===2,flipSided:E.side===1,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:d0&&E.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(d0&&E.extensions.multiDraw===!0||y0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return T1.vertexUv1s=H.has(1),T1.vertexUv2s=H.has(2),T1.vertexUv3s=H.has(3),H.clear(),T1}function z(E){let O=[];if(E.shaderID)O.push(E.shaderID);else O.push(E.customVertexShaderID),O.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let I in E.defines)O.push(I),O.push(E.defines[I]);if(E.isRawShaderMaterial===!1)_(O,E),R(O,E),O.push($.outputColorSpace);return O.push(E.customProgramCacheKey),O.join()}function _(E,O){E.push(O.precision),E.push(O.outputColorSpace),E.push(O.envMapMode),E.push(O.envMapCubeUVHeight),E.push(O.mapUv),E.push(O.alphaMapUv),E.push(O.lightMapUv),E.push(O.aoMapUv),E.push(O.bumpMapUv),E.push(O.normalMapUv),E.push(O.displacementMapUv),E.push(O.emissiveMapUv),E.push(O.metalnessMapUv),E.push(O.roughnessMapUv),E.push(O.anisotropyMapUv),E.push(O.clearcoatMapUv),E.push(O.clearcoatNormalMapUv),E.push(O.clearcoatRoughnessMapUv),E.push(O.iridescenceMapUv),E.push(O.iridescenceThicknessMapUv),E.push(O.sheenColorMapUv),E.push(O.sheenRoughnessMapUv),E.push(O.specularMapUv),E.push(O.specularColorMapUv),E.push(O.specularIntensityMapUv),E.push(O.transmissionMapUv),E.push(O.thicknessMapUv),E.push(O.combine),E.push(O.fogExp2),E.push(O.sizeAttenuation),E.push(O.morphTargetsCount),E.push(O.morphAttributeCount),E.push(O.numDirLights),E.push(O.numPointLights),E.push(O.numSpotLights),E.push(O.numSpotLightMaps),E.push(O.numHemiLights),E.push(O.numRectAreaLights),E.push(O.numDirLightShadows),E.push(O.numPointLightShadows),E.push(O.numSpotLightShadows),E.push(O.numSpotLightShadowsWithMaps),E.push(O.numLightProbes),E.push(O.shadowMapType),E.push(O.toneMapping),E.push(O.numClippingPlanes),E.push(O.numClipIntersection),E.push(O.depthPacking)}function R(E,O){if(Y.disableAll(),O.supportsVertexTextures)Y.enable(0);if(O.instancing)Y.enable(1);if(O.instancingColor)Y.enable(2);if(O.instancingMorph)Y.enable(3);if(O.matcap)Y.enable(4);if(O.envMap)Y.enable(5);if(O.normalMapObjectSpace)Y.enable(6);if(O.normalMapTangentSpace)Y.enable(7);if(O.clearcoat)Y.enable(8);if(O.iridescence)Y.enable(9);if(O.alphaTest)Y.enable(10);if(O.vertexColors)Y.enable(11);if(O.vertexAlphas)Y.enable(12);if(O.vertexUv1s)Y.enable(13);if(O.vertexUv2s)Y.enable(14);if(O.vertexUv3s)Y.enable(15);if(O.vertexTangents)Y.enable(16);if(O.anisotropy)Y.enable(17);if(O.alphaHash)Y.enable(18);if(O.batching)Y.enable(19);if(O.dispersion)Y.enable(20);if(O.batchingColor)Y.enable(21);if(E.push(Y.mask),Y.disableAll(),O.fog)Y.enable(0);if(O.useFog)Y.enable(1);if(O.flatShading)Y.enable(2);if(O.logarithmicDepthBuffer)Y.enable(3);if(O.reverseDepthBuffer)Y.enable(4);if(O.skinning)Y.enable(5);if(O.morphTargets)Y.enable(6);if(O.morphNormals)Y.enable(7);if(O.morphColors)Y.enable(8);if(O.premultipliedAlpha)Y.enable(9);if(O.shadowMapEnabled)Y.enable(10);if(O.doubleSided)Y.enable(11);if(O.flipSided)Y.enable(12);if(O.useDepthPacking)Y.enable(13);if(O.dithering)Y.enable(14);if(O.transmission)Y.enable(15);if(O.sheen)Y.enable(16);if(O.opaque)Y.enable(17);if(O.pointsUvs)Y.enable(18);if(O.decodeVideoTexture)Y.enable(19);if(O.decodeVideoTextureEmissive)Y.enable(20);if(O.alphaToCoverage)Y.enable(21);E.push(Y.mask)}function L(E){let O=D[E.type],I;if(O){let j=R6[O];I=l1.clone(j.uniforms)}else I=E.uniforms;return I}function P(E,O){let I;for(let j=0,v=U.length;j<v;j++){let h=U[j];if(h.cacheKey===O){I=h,++I.usedTimes;break}}if(I===void 0)I=new Q2($,O,E,K),U.push(I);return I}function A(E){if(--E.usedTimes===0){let O=U.indexOf(E);U[O]=U[U.length-1],U.pop(),E.destroy()}}function k(E){G.remove(E)}function x(){G.dispose()}return{getParameters:N,getProgramCacheKey:z,getUniforms:L,acquireProgram:P,releaseProgram:A,releaseShaderCache:k,programs:U,dispose:x}}function K2(){let $=new WeakMap;function J(W){return $.has(W)}function Q(W){let Y=$.get(W);if(Y===void 0)Y={},$.set(W,Y);return Y}function Z(W){$.delete(W)}function X(W,Y,G){$.get(W)[Y]=G}function K(){$=new WeakMap}return{has:J,get:Q,remove:Z,update:X,dispose:K}}function W2($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.material.id!==J.material.id)return $.material.id-J.material.id;else if($.z!==J.z)return $.z-J.z;else return $.id-J.id}function $J($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.z!==J.z)return J.z-$.z;else return $.id-J.id}function JJ(){let $=[],J=0,Q=[],Z=[],X=[];function K(){J=0,Q.length=0,Z.length=0,X.length=0}function W(q,V,F,D,M,N){let z=$[J];if(z===void 0)z={id:q.id,object:q,geometry:V,material:F,groupOrder:D,renderOrder:q.renderOrder,z:M,group:N},$[J]=z;else z.id=q.id,z.object=q,z.geometry=V,z.material=F,z.groupOrder=D,z.renderOrder=q.renderOrder,z.z=M,z.group=N;return J++,z}function Y(q,V,F,D,M,N){let z=W(q,V,F,D,M,N);if(F.transmission>0)Z.push(z);else if(F.transparent===!0)X.push(z);else Q.push(z)}function G(q,V,F,D,M,N){let z=W(q,V,F,D,M,N);if(F.transmission>0)Z.unshift(z);else if(F.transparent===!0)X.unshift(z);else Q.unshift(z)}function H(q,V){if(Q.length>1)Q.sort(q||W2);if(Z.length>1)Z.sort(V||$J);if(X.length>1)X.sort(V||$J)}function U(){for(let q=J,V=$.length;q<V;q++){let F=$[q];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Q,transmissive:Z,transparent:X,init:K,push:Y,unshift:G,finish:U,sort:H}}function Y2(){let $=new WeakMap;function J(Z,X){let K=$.get(Z),W;if(K===void 0)W=new JJ,$.set(Z,[W]);else if(X>=K.length)W=new JJ,K.push(W);else W=K[X];return W}function Q(){$=new WeakMap}return{get:J,dispose:Q}}function G2(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={direction:new C,color:new N0};break;case"SpotLight":Q={position:new C,direction:new C,color:new N0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new C,color:new N0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new C,skyColor:new N0,groundColor:new N0};break;case"RectAreaLight":Q={color:new N0,position:new C,halfWidth:new C,halfHeight:new C};break}return $[J.id]=Q,Q}}}function H2(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return $[J.id]=Q,Q}}}var U2=0;function q2($,J){return(J.castShadow?2:0)-($.castShadow?2:0)+(J.map?1:0)-($.map?1:0)}function V2($){let J=new G2,Q=H2(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)Z.probe.push(new C);let X=new C,K=new $1,W=new $1;function Y(H){let U=0,q=0,V=0;for(let E=0;E<9;E++)Z.probe[E].set(0,0,0);let F=0,D=0,M=0,N=0,z=0,_=0,R=0,L=0,P=0,A=0,k=0;H.sort(q2);for(let E=0,O=H.length;E<O;E++){let I=H[E],j=I.color,v=I.intensity,h=I.distance,m=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)U+=j.r*v,q+=j.g*v,V+=j.b*v;else if(I.isLightProbe){for(let d=0;d<9;d++)Z.probe[d].addScaledVector(I.sh.coefficients[d],v);k++}else if(I.isDirectionalLight){let d=J.get(I);if(d.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let a=I.shadow,g=Q.get(I);g.shadowIntensity=a.intensity,g.shadowBias=a.bias,g.shadowNormalBias=a.normalBias,g.shadowRadius=a.radius,g.shadowMapSize=a.mapSize,Z.directionalShadow[F]=g,Z.directionalShadowMap[F]=m,Z.directionalShadowMatrix[F]=I.shadow.matrix,_++}Z.directional[F]=d,F++}else if(I.isSpotLight){let d=J.get(I);d.position.setFromMatrixPosition(I.matrixWorld),d.color.copy(j).multiplyScalar(v),d.distance=h,d.coneCos=Math.cos(I.angle),d.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),d.decay=I.decay,Z.spot[M]=d;let a=I.shadow;if(I.map){if(Z.spotLightMap[P]=I.map,P++,a.updateMatrices(I),I.castShadow)A++}if(Z.spotLightMatrix[M]=a.matrix,I.castShadow){let g=Q.get(I);g.shadowIntensity=a.intensity,g.shadowBias=a.bias,g.shadowNormalBias=a.normalBias,g.shadowRadius=a.radius,g.shadowMapSize=a.mapSize,Z.spotShadow[M]=g,Z.spotShadowMap[M]=m,L++}M++}else if(I.isRectAreaLight){let d=J.get(I);d.color.copy(j).multiplyScalar(v),d.halfWidth.set(I.width*0.5,0,0),d.halfHeight.set(0,I.height*0.5,0),Z.rectArea[N]=d,N++}else if(I.isPointLight){let d=J.get(I);if(d.color.copy(I.color).multiplyScalar(I.intensity),d.distance=I.distance,d.decay=I.decay,I.castShadow){let a=I.shadow,g=Q.get(I);g.shadowIntensity=a.intensity,g.shadowBias=a.bias,g.shadowNormalBias=a.normalBias,g.shadowRadius=a.radius,g.shadowMapSize=a.mapSize,g.shadowCameraNear=a.camera.near,g.shadowCameraFar=a.camera.far,Z.pointShadow[D]=g,Z.pointShadowMap[D]=m,Z.pointShadowMatrix[D]=I.shadow.matrix,R++}Z.point[D]=d,D++}else if(I.isHemisphereLight){let d=J.get(I);d.skyColor.copy(I.color).multiplyScalar(v),d.groundColor.copy(I.groundColor).multiplyScalar(v),Z.hemi[z]=d,z++}}if(N>0)if($.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=V0.LTC_FLOAT_1,Z.rectAreaLTC2=V0.LTC_FLOAT_2;else Z.rectAreaLTC1=V0.LTC_HALF_1,Z.rectAreaLTC2=V0.LTC_HALF_2;Z.ambient[0]=U,Z.ambient[1]=q,Z.ambient[2]=V;let x=Z.hash;if(x.directionalLength!==F||x.pointLength!==D||x.spotLength!==M||x.rectAreaLength!==N||x.hemiLength!==z||x.numDirectionalShadows!==_||x.numPointShadows!==R||x.numSpotShadows!==L||x.numSpotMaps!==P||x.numLightProbes!==k)Z.directional.length=F,Z.spot.length=M,Z.rectArea.length=N,Z.point.length=D,Z.hemi.length=z,Z.directionalShadow.length=_,Z.directionalShadowMap.length=_,Z.pointShadow.length=R,Z.pointShadowMap.length=R,Z.spotShadow.length=L,Z.spotShadowMap.length=L,Z.directionalShadowMatrix.length=_,Z.pointShadowMatrix.length=R,Z.spotLightMatrix.length=L+P-A,Z.spotLightMap.length=P,Z.numSpotLightShadowsWithMaps=A,Z.numLightProbes=k,x.directionalLength=F,x.pointLength=D,x.spotLength=M,x.rectAreaLength=N,x.hemiLength=z,x.numDirectionalShadows=_,x.numPointShadows=R,x.numSpotShadows=L,x.numSpotMaps=P,x.numLightProbes=k,Z.version=U2++}function G(H,U){let q=0,V=0,F=0,D=0,M=0,N=U.matrixWorldInverse;for(let z=0,_=H.length;z<_;z++){let R=H[z];if(R.isDirectionalLight){let L=Z.directional[q];L.direction.setFromMatrixPosition(R.matrixWorld),X.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(X),L.direction.transformDirection(N),q++}else if(R.isSpotLight){let L=Z.spot[F];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(N),L.direction.setFromMatrixPosition(R.matrixWorld),X.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(X),L.direction.transformDirection(N),F++}else if(R.isRectAreaLight){let L=Z.rectArea[D];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(N),W.identity(),K.copy(R.matrixWorld),K.premultiply(N),W.extractRotation(K),L.halfWidth.set(R.width*0.5,0,0),L.halfHeight.set(0,R.height*0.5,0),L.halfWidth.applyMatrix4(W),L.halfHeight.applyMatrix4(W),D++}else if(R.isPointLight){let L=Z.point[V];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(N),V++}else if(R.isHemisphereLight){let L=Z.hemi[M];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(N),M++}}}return{setup:Y,setupView:G,state:Z}}function QJ($){let J=new V2($),Q=[],Z=[];function X(U){H.camera=U,Q.length=0,Z.length=0}function K(U){Q.push(U)}function W(U){Z.push(U)}function Y(){J.setup(Q)}function G(U){J.setupView(Q,U)}let H={lightsArray:Q,shadowsArray:Z,camera:null,lights:J,transmissionRenderTarget:{}};return{init:X,state:H,setupLights:Y,setupLightsView:G,pushLight:K,pushShadow:W}}function F2($){let J=new WeakMap;function Q(X,K=0){let W=J.get(X),Y;if(W===void 0)Y=new QJ($),J.set(X,[Y]);else if(K>=W.length)Y=new QJ($),W.push(Y);else Y=W[K];return Y}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}class tJ extends i6{static get type(){return"MeshDepthMaterial"}constructor($){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues($)}copy($){return super.copy($),this.depthPacking=$.depthPacking,this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this}}class eJ extends i6{static get type(){return"MeshDistanceMaterial"}constructor($){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues($)}copy($){return super.copy($),this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this}}var N2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function D2($,J,Q){let Z=new C4,X=new o,K=new o,W=new t0,Y=new tJ({depthPacking:3201}),G=new eJ,H={},U=Q.maxTextureSize,q={[0]:1,[1]:0,[2]:2},V=new G1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:N2,fragmentShader:z2}),F=V.clone();F.defines.HORIZONTAL_PASS=1;let D=new q1;D.setAttribute("position",new I1(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new b0(D,V),N=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let z=this.type;this.render=function(A,k,x){if(N.enabled===!1)return;if(N.autoUpdate===!1&&N.needsUpdate===!1)return;if(A.length===0)return;let E=$.getRenderTarget(),O=$.getActiveCubeFace(),I=$.getActiveMipmapLevel(),j=$.state;j.setBlending(0),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let v=z!==3&&this.type===3,h=z===3&&this.type!==3;for(let m=0,d=A.length;m<d;m++){let a=A[m],g=a.shadow;if(g===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;X.copy(g.mapSize);let Y0=g.getFrameExtents();if(X.multiply(Y0),K.copy(g.mapSize),X.x>U||X.y>U){if(X.x>U)K.x=Math.floor(U/Y0.x),X.x=K.x*Y0.x,g.mapSize.x=K.x;if(X.y>U)K.y=Math.floor(U/Y0.y),X.y=K.y*Y0.y,g.mapSize.y=K.y}if(g.map===null||v===!0||h===!0){let G0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(g.map!==null)g.map.dispose();g.map=new f1(X.x,X.y,G0),g.map.texture.name=a.name+".shadowMap",g.camera.updateProjectionMatrix()}$.setRenderTarget(g.map),$.clear();let t=g.getViewportCount();for(let G0=0;G0<t;G0++){let B0=g.getViewport(G0);W.set(K.x*B0.x,K.y*B0.y,K.x*B0.z,K.y*B0.w),j.viewport(W),g.updateMatrices(a,G0),Z=g.getFrustum(),L(k,x,g.camera,a,this.type)}if(g.isPointLightShadow!==!0&&this.type===3)_(g,x);g.needsUpdate=!1}z=this.type,N.needsUpdate=!1,$.setRenderTarget(E,O,I)};function _(A,k){let x=J.update(M);if(V.defines.VSM_SAMPLES!==A.blurSamples)V.defines.VSM_SAMPLES=A.blurSamples,F.defines.VSM_SAMPLES=A.blurSamples,V.needsUpdate=!0,F.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new f1(X.x,X.y);V.uniforms.shadow_pass.value=A.map.texture,V.uniforms.resolution.value=A.mapSize,V.uniforms.radius.value=A.radius,$.setRenderTarget(A.mapPass),$.clear(),$.renderBufferDirect(k,null,x,V,M,null),F.uniforms.shadow_pass.value=A.mapPass.texture,F.uniforms.resolution.value=A.mapSize,F.uniforms.radius.value=A.radius,$.setRenderTarget(A.map),$.clear(),$.renderBufferDirect(k,null,x,F,M,null)}function R(A,k,x,E){let O=null,I=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)O=I;else if(O=x.isPointLight===!0?G:Y,$.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let j=O.uuid,v=k.uuid,h=H[j];if(h===void 0)h={},H[j]=h;let m=h[v];if(m===void 0)m=O.clone(),h[v]=m,k.addEventListener("dispose",P);O=m}if(O.visible=k.visible,O.wireframe=k.wireframe,E===3)O.side=k.shadowSide!==null?k.shadowSide:k.side;else O.side=k.shadowSide!==null?k.shadowSide:q[k.side];if(O.alphaMap=k.alphaMap,O.alphaTest=k.alphaTest,O.map=k.map,O.clipShadows=k.clipShadows,O.clippingPlanes=k.clippingPlanes,O.clipIntersection=k.clipIntersection,O.displacementMap=k.displacementMap,O.displacementScale=k.displacementScale,O.displacementBias=k.displacementBias,O.wireframeLinewidth=k.wireframeLinewidth,O.linewidth=k.linewidth,x.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let j=$.properties.get(O);j.light=x}return O}function L(A,k,x,E,O){if(A.visible===!1)return;if(A.layers.test(k.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&O===3)&&(!A.frustumCulled||Z.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let v=J.update(A),h=A.material;if(Array.isArray(h)){let m=v.groups;for(let d=0,a=m.length;d<a;d++){let g=m[d],Y0=h[g.materialIndex];if(Y0&&Y0.visible){let t=R(A,Y0,E,O);A.onBeforeShadow($,A,k,x,v,t,g),$.renderBufferDirect(x,null,v,t,A,g),A.onAfterShadow($,A,k,x,v,t,g)}}}else if(h.visible){let m=R(A,h,E,O);A.onBeforeShadow($,A,k,x,v,m,null),$.renderBufferDirect(x,null,v,m,A,null),A.onAfterShadow($,A,k,x,v,m,null)}}}let j=A.children;for(let v=0,h=j.length;v<h;v++)L(j[v],k,x,E,O)}function P(A){A.target.removeEventListener("dispose",P);for(let x in H){let E=H[x],O=A.target.uuid;if(O in E)E[O].dispose(),delete E[O]}}}var M2={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function R2($,J){function Q(){let b=!1,W0=new t0,s=null,e=new t0(0,0,0,0);return{setMask:function(O0){if(s!==O0&&!b)$.colorMask(O0,O0,O0,O0),s=O0},setLocked:function(O0){b=O0},setClear:function(O0,D0,d0,M1,T1){if(T1===!0)O0*=M1,D0*=M1,d0*=M1;if(W0.set(O0,D0,d0,M1),e.equals(W0)===!1)$.clearColor(O0,D0,d0,M1),e.copy(W0)},reset:function(){b=!1,s=null,e.set(-1,0,0,0)}}}function Z(){let b=!1,W0=!1,s=null,e=null,O0=null;return{setReversed:function(D0){if(W0!==D0){let d0=J.get("EXT_clip_control");if(W0)d0.clipControlEXT(d0.LOWER_LEFT_EXT,d0.ZERO_TO_ONE_EXT);else d0.clipControlEXT(d0.LOWER_LEFT_EXT,d0.NEGATIVE_ONE_TO_ONE_EXT);let M1=O0;O0=null,this.setClear(M1)}W0=D0},getReversed:function(){return W0},setTest:function(D0){if(D0)q0($.DEPTH_TEST);else j0($.DEPTH_TEST)},setMask:function(D0){if(s!==D0&&!b)$.depthMask(D0),s=D0},setFunc:function(D0){if(W0)D0=M2[D0];if(e!==D0){switch(D0){case 0:$.depthFunc($.NEVER);break;case 1:$.depthFunc($.ALWAYS);break;case 2:$.depthFunc($.LESS);break;case 3:$.depthFunc($.LEQUAL);break;case 4:$.depthFunc($.EQUAL);break;case 5:$.depthFunc($.GEQUAL);break;case 6:$.depthFunc($.GREATER);break;case 7:$.depthFunc($.NOTEQUAL);break;default:$.depthFunc($.LEQUAL)}e=D0}},setLocked:function(D0){b=D0},setClear:function(D0){if(O0!==D0){if(W0)D0=1-D0;$.clearDepth(D0),O0=D0}},reset:function(){b=!1,s=null,e=null,O0=null,W0=!1}}}function X(){let b=!1,W0=null,s=null,e=null,O0=null,D0=null,d0=null,M1=null,T1=null;return{setTest:function(Z1){if(!b)if(Z1)q0($.STENCIL_TEST);else j0($.STENCIL_TEST)},setMask:function(Z1){if(W0!==Z1&&!b)$.stencilMask(Z1),W0=Z1},setFunc:function(Z1,_6,N6){if(s!==Z1||e!==_6||O0!==N6)$.stencilFunc(Z1,_6,N6),s=Z1,e=_6,O0=N6},setOp:function(Z1,_6,N6){if(D0!==Z1||d0!==_6||M1!==N6)$.stencilOp(Z1,_6,N6),D0=Z1,d0=_6,M1=N6},setLocked:function(Z1){b=Z1},setClear:function(Z1){if(T1!==Z1)$.clearStencil(Z1),T1=Z1},reset:function(){b=!1,W0=null,s=null,e=null,O0=null,D0=null,d0=null,M1=null,T1=null}}}let K=new Q,W=new Z,Y=new X,G=new WeakMap,H=new WeakMap,U={},q={},V=new WeakMap,F=[],D=null,M=!1,N=null,z=null,_=null,R=null,L=null,P=null,A=null,k=new N0(0,0,0),x=0,E=!1,O=null,I=null,j=null,v=null,h=null,m=$.getParameter($.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,a=0,g=$.getParameter($.VERSION);if(g.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(g)[1]),d=a>=1;else if(g.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),d=a>=2;let Y0=null,t={},G0=$.getParameter($.SCISSOR_BOX),B0=$.getParameter($.VIEWPORT),c=new t0().fromArray(G0),Q0=new t0().fromArray(B0);function k0(b,W0,s,e){let O0=new Uint8Array(4),D0=$.createTexture();$.bindTexture(b,D0),$.texParameteri(b,$.TEXTURE_MIN_FILTER,$.NEAREST),$.texParameteri(b,$.TEXTURE_MAG_FILTER,$.NEAREST);for(let d0=0;d0<s;d0++)if(b===$.TEXTURE_3D||b===$.TEXTURE_2D_ARRAY)$.texImage3D(W0,0,$.RGBA,1,1,e,0,$.RGBA,$.UNSIGNED_BYTE,O0);else $.texImage2D(W0+d0,0,$.RGBA,1,1,0,$.RGBA,$.UNSIGNED_BYTE,O0);return D0}let E0={};E0[$.TEXTURE_2D]=k0($.TEXTURE_2D,$.TEXTURE_2D,1),E0[$.TEXTURE_CUBE_MAP]=k0($.TEXTURE_CUBE_MAP,$.TEXTURE_CUBE_MAP_POSITIVE_X,6),E0[$.TEXTURE_2D_ARRAY]=k0($.TEXTURE_2D_ARRAY,$.TEXTURE_2D_ARRAY,1,1),E0[$.TEXTURE_3D]=k0($.TEXTURE_3D,$.TEXTURE_3D,1,1),K.setClear(0,0,0,1),W.setClear(1),Y.setClear(0),q0($.DEPTH_TEST),W.setFunc(3),A0(!1),Z0(1),q0($.CULL_FACE),C0(0);function q0(b){if(U[b]!==!0)$.enable(b),U[b]=!0}function j0(b){if(U[b]!==!1)$.disable(b),U[b]=!1}function h0(b,W0){if(q[b]!==W0){if($.bindFramebuffer(b,W0),q[b]=W0,b===$.DRAW_FRAMEBUFFER)q[$.FRAMEBUFFER]=W0;if(b===$.FRAMEBUFFER)q[$.DRAW_FRAMEBUFFER]=W0;return!0}return!1}function y0(b,W0){let s=F,e=!1;if(b){if(s=V.get(W0),s===void 0)s=[],V.set(W0,s);let O0=b.textures;if(s.length!==O0.length||s[0]!==$.COLOR_ATTACHMENT0){for(let D0=0,d0=O0.length;D0<d0;D0++)s[D0]=$.COLOR_ATTACHMENT0+D0;s.length=O0.length,e=!0}}else if(s[0]!==$.BACK)s[0]=$.BACK,e=!0;if(e)$.drawBuffers(s)}function r(b){if(D!==b)return $.useProgram(b),D=b,!0;return!1}let X0={[100]:$.FUNC_ADD,[101]:$.FUNC_SUBTRACT,[102]:$.FUNC_REVERSE_SUBTRACT};X0[103]=$.MIN,X0[104]=$.MAX;let S={[200]:$.ZERO,[201]:$.ONE,[202]:$.SRC_COLOR,[204]:$.SRC_ALPHA,[210]:$.SRC_ALPHA_SATURATE,[208]:$.DST_COLOR,[206]:$.DST_ALPHA,[203]:$.ONE_MINUS_SRC_COLOR,[205]:$.ONE_MINUS_SRC_ALPHA,[209]:$.ONE_MINUS_DST_COLOR,[207]:$.ONE_MINUS_DST_ALPHA,[211]:$.CONSTANT_COLOR,[212]:$.ONE_MINUS_CONSTANT_COLOR,[213]:$.CONSTANT_ALPHA,[214]:$.ONE_MINUS_CONSTANT_ALPHA};function C0(b,W0,s,e,O0,D0,d0,M1,T1,Z1){if(b===0){if(M===!0)j0($.BLEND),M=!1;return}if(M===!1)q0($.BLEND),M=!0;if(b!==5){if(b!==N||Z1!==E){if(z!==100||L!==100)$.blendEquation($.FUNC_ADD),z=100,L=100;if(Z1)switch(b){case 1:$.blendFuncSeparate($.ONE,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.ONE,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFuncSeparate($.ZERO,$.SRC_COLOR,$.ZERO,$.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case 1:$.blendFuncSeparate($.SRC_ALPHA,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.SRC_ALPHA,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFunc($.ZERO,$.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}_=null,R=null,P=null,A=null,k.set(0,0,0),x=0,N=b,E=Z1}return}if(O0=O0||W0,D0=D0||s,d0=d0||e,W0!==z||O0!==L)$.blendEquationSeparate(X0[W0],X0[O0]),z=W0,L=O0;if(s!==_||e!==R||D0!==P||d0!==A)$.blendFuncSeparate(S[s],S[e],S[D0],S[d0]),_=s,R=e,P=D0,A=d0;if(M1.equals(k)===!1||T1!==x)$.blendColor(M1.r,M1.g,M1.b,T1),k.copy(M1),x=T1;N=b,E=!1}function K0(b,W0){b.side===2?j0($.CULL_FACE):q0($.CULL_FACE);let s=b.side===1;if(W0)s=!s;A0(s),b.blending===1&&b.transparent===!1?C0(0):C0(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),W.setFunc(b.depthFunc),W.setTest(b.depthTest),W.setMask(b.depthWrite),K.setMask(b.colorWrite);let e=b.stencilWrite;if(Y.setTest(e),e)Y.setMask(b.stencilWriteMask),Y.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),Y.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass);R0(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?q0($.SAMPLE_ALPHA_TO_COVERAGE):j0($.SAMPLE_ALPHA_TO_COVERAGE)}function A0(b){if(O!==b){if(b)$.frontFace($.CW);else $.frontFace($.CCW);O=b}}function Z0(b){if(b!==0){if(q0($.CULL_FACE),b!==I)if(b===1)$.cullFace($.BACK);else if(b===2)$.cullFace($.FRONT);else $.cullFace($.FRONT_AND_BACK)}else j0($.CULL_FACE);I=b}function f0(b){if(b!==j){if(d)$.lineWidth(b);j=b}}function R0(b,W0,s){if(b){if(q0($.POLYGON_OFFSET_FILL),v!==W0||h!==s)$.polygonOffset(W0,s),v=W0,h=s}else j0($.POLYGON_OFFSET_FILL)}function w0(b){if(b)q0($.SCISSOR_TEST);else j0($.SCISSOR_TEST)}function T(b){if(b===void 0)b=$.TEXTURE0+m-1;if(Y0!==b)$.activeTexture(b),Y0=b}function B(b,W0,s){if(s===void 0)if(Y0===null)s=$.TEXTURE0+m-1;else s=Y0;let e=t[s];if(e===void 0)e={type:void 0,texture:void 0},t[s]=e;if(e.type!==b||e.texture!==W0){if(Y0!==s)$.activeTexture(s),Y0=s;$.bindTexture(b,W0||E0[b]),e.type=b,e.texture=W0}}function p(){let b=t[Y0];if(b!==void 0&&b.type!==void 0)$.bindTexture(b.type,null),b.type=void 0,b.texture=void 0}function i(){try{$.compressedTexImage2D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function $0(){try{$.compressedTexImage3D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function n(){try{$.texSubImage2D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function x0(){try{$.texSubImage3D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function F0(){try{$.compressedTexSubImage2D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function z0(){try{$.compressedTexSubImage3D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function p0(){try{$.texStorage2D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function H0(){try{$.texStorage3D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _0(){try{$.texImage2D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function i0(){try{$.texImage3D.apply($,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function v0(b){if(c.equals(b)===!1)$.scissor(b.x,b.y,b.z,b.w),c.copy(b)}function L0(b){if(Q0.equals(b)===!1)$.viewport(b.x,b.y,b.z,b.w),Q0.copy(b)}function m0(b,W0){let s=H.get(W0);if(s===void 0)s=new WeakMap,H.set(W0,s);let e=s.get(b);if(e===void 0)e=$.getUniformBlockIndex(W0,b.name),s.set(b,e)}function n0(b,W0){let e=H.get(W0).get(b);if(G.get(W0)!==e)$.uniformBlockBinding(W0,e,b.__bindingPointIndex),G.set(W0,e)}function N1(){$.disable($.BLEND),$.disable($.CULL_FACE),$.disable($.DEPTH_TEST),$.disable($.POLYGON_OFFSET_FILL),$.disable($.SCISSOR_TEST),$.disable($.STENCIL_TEST),$.disable($.SAMPLE_ALPHA_TO_COVERAGE),$.blendEquation($.FUNC_ADD),$.blendFunc($.ONE,$.ZERO),$.blendFuncSeparate($.ONE,$.ZERO,$.ONE,$.ZERO),$.blendColor(0,0,0,0),$.colorMask(!0,!0,!0,!0),$.clearColor(0,0,0,0),$.depthMask(!0),$.depthFunc($.LESS),W.setReversed(!1),$.clearDepth(1),$.stencilMask(4294967295),$.stencilFunc($.ALWAYS,0,4294967295),$.stencilOp($.KEEP,$.KEEP,$.KEEP),$.clearStencil(0),$.cullFace($.BACK),$.frontFace($.CCW),$.polygonOffset(0,0),$.activeTexture($.TEXTURE0),$.bindFramebuffer($.FRAMEBUFFER,null),$.bindFramebuffer($.DRAW_FRAMEBUFFER,null),$.bindFramebuffer($.READ_FRAMEBUFFER,null),$.useProgram(null),$.lineWidth(1),$.scissor(0,0,$.canvas.width,$.canvas.height),$.viewport(0,0,$.canvas.width,$.canvas.height),U={},Y0=null,t={},q={},V=new WeakMap,F=[],D=null,M=!1,N=null,z=null,_=null,R=null,L=null,P=null,A=null,k=new N0(0,0,0),x=0,E=!1,O=null,I=null,j=null,v=null,h=null,c.set(0,0,$.canvas.width,$.canvas.height),Q0.set(0,0,$.canvas.width,$.canvas.height),K.reset(),W.reset(),Y.reset()}return{buffers:{color:K,depth:W,stencil:Y},enable:q0,disable:j0,bindFramebuffer:h0,drawBuffers:y0,useProgram:r,setBlending:C0,setMaterial:K0,setFlipSided:A0,setCullFace:Z0,setLineWidth:f0,setPolygonOffset:R0,setScissorTest:w0,activeTexture:T,bindTexture:B,unbindTexture:p,compressedTexImage2D:i,compressedTexImage3D:$0,texImage2D:_0,texImage3D:i0,updateUBOMapping:m0,uniformBlockBinding:n0,texStorage2D:p0,texStorage3D:H0,texSubImage2D:n,texSubImage3D:x0,compressedTexSubImage2D:F0,compressedTexSubImage3D:z0,scissor:v0,viewport:L0,reset:N1}}function ZJ($,J,Q,Z){let X=O2(Z);switch(Q){case 1021:return $*J;case 1024:return $*J;case 1025:return $*J*2;case 1028:return $*J/X.components*X.byteLength;case 1029:return $*J/X.components*X.byteLength;case 1030:return $*J*2/X.components*X.byteLength;case 1031:return $*J*2/X.components*X.byteLength;case 1022:return $*J*3/X.components*X.byteLength;case 1023:return $*J*4/X.components*X.byteLength;case 1033:return $*J*4/X.components*X.byteLength;case 33776:case 33777:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 33778:case 33779:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 35841:case 35843:return Math.max($,16)*Math.max(J,8)/4;case 35840:case 35842:return Math.max($,8)*Math.max(J,8)/2;case 36196:case 37492:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 37496:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37808:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37809:return Math.floor(($+4)/5)*Math.floor((J+3)/4)*16;case 37810:return Math.floor(($+4)/5)*Math.floor((J+4)/5)*16;case 37811:return Math.floor(($+5)/6)*Math.floor((J+4)/5)*16;case 37812:return Math.floor(($+5)/6)*Math.floor((J+5)/6)*16;case 37813:return Math.floor(($+7)/8)*Math.floor((J+4)/5)*16;case 37814:return Math.floor(($+7)/8)*Math.floor((J+5)/6)*16;case 37815:return Math.floor(($+7)/8)*Math.floor((J+7)/8)*16;case 37816:return Math.floor(($+9)/10)*Math.floor((J+4)/5)*16;case 37817:return Math.floor(($+9)/10)*Math.floor((J+5)/6)*16;case 37818:return Math.floor(($+9)/10)*Math.floor((J+7)/8)*16;case 37819:return Math.floor(($+9)/10)*Math.floor((J+9)/10)*16;case 37820:return Math.floor(($+11)/12)*Math.floor((J+9)/10)*16;case 37821:return Math.floor(($+11)/12)*Math.floor((J+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil($/4)*Math.ceil(J/4)*16;case 36283:case 36284:return Math.ceil($/4)*Math.ceil(J/4)*8;case 36285:case 36286:return Math.ceil($/4)*Math.ceil(J/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function O2($){switch($){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${$}.`)}function B2($,J,Q,Z,X,K,W){let Y=J.has("WEBGL_multisampled_render_to_texture")?J.get("WEBGL_multisampled_render_to_texture"):null,G=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new o,U=new WeakMap,q,V=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function D(T,B){return F?new OffscreenCanvas(T,B):M5("canvas")}function M(T,B,p){let i=1,$0=w0(T);if($0.width>p||$0.height>p)i=p/Math.max($0.width,$0.height);if(i<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let n=Math.floor(i*$0.width),x0=Math.floor(i*$0.height);if(q===void 0)q=D(n,x0);let F0=B?D(n,x0):q;return F0.width=n,F0.height=x0,F0.getContext("2d").drawImage(T,0,0,n,x0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$0.width+"x"+$0.height+") to ("+n+"x"+x0+")."),F0}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$0.width+"x"+$0.height+").");return T}return T}function N(T){return T.generateMipmaps}function z(T){$.generateMipmap(T)}function _(T){if(T.isWebGLCubeRenderTarget)return $.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return $.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return $.TEXTURE_2D_ARRAY;return $.TEXTURE_2D}function R(T,B,p,i,$0=!1){if(T!==null){if($[T]!==void 0)return $[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let n=B;if(B===$.RED){if(p===$.FLOAT)n=$.R32F;if(p===$.HALF_FLOAT)n=$.R16F;if(p===$.UNSIGNED_BYTE)n=$.R8}if(B===$.RED_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.R8UI;if(p===$.UNSIGNED_SHORT)n=$.R16UI;if(p===$.UNSIGNED_INT)n=$.R32UI;if(p===$.BYTE)n=$.R8I;if(p===$.SHORT)n=$.R16I;if(p===$.INT)n=$.R32I}if(B===$.RG){if(p===$.FLOAT)n=$.RG32F;if(p===$.HALF_FLOAT)n=$.RG16F;if(p===$.UNSIGNED_BYTE)n=$.RG8}if(B===$.RG_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RG8UI;if(p===$.UNSIGNED_SHORT)n=$.RG16UI;if(p===$.UNSIGNED_INT)n=$.RG32UI;if(p===$.BYTE)n=$.RG8I;if(p===$.SHORT)n=$.RG16I;if(p===$.INT)n=$.RG32I}if(B===$.RGB_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RGB8UI;if(p===$.UNSIGNED_SHORT)n=$.RGB16UI;if(p===$.UNSIGNED_INT)n=$.RGB32UI;if(p===$.BYTE)n=$.RGB8I;if(p===$.SHORT)n=$.RGB16I;if(p===$.INT)n=$.RGB32I}if(B===$.RGBA_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RGBA8UI;if(p===$.UNSIGNED_SHORT)n=$.RGBA16UI;if(p===$.UNSIGNED_INT)n=$.RGBA32UI;if(p===$.BYTE)n=$.RGBA8I;if(p===$.SHORT)n=$.RGBA16I;if(p===$.INT)n=$.RGBA32I}if(B===$.RGB){if(p===$.UNSIGNED_INT_5_9_9_9_REV)n=$.RGB9_E5}if(B===$.RGBA){let x0=$0?"linear":a0.getTransfer(i);if(p===$.FLOAT)n=$.RGBA32F;if(p===$.HALF_FLOAT)n=$.RGBA16F;if(p===$.UNSIGNED_BYTE)n=x0==="srgb"?$.SRGB8_ALPHA8:$.RGBA8;if(p===$.UNSIGNED_SHORT_4_4_4_4)n=$.RGBA4;if(p===$.UNSIGNED_SHORT_5_5_5_1)n=$.RGB5_A1}if(n===$.R16F||n===$.R32F||n===$.RG16F||n===$.RG32F||n===$.RGBA16F||n===$.RGBA32F)J.get("EXT_color_buffer_float");return n}function L(T,B){let p;if(T){if(B===null||B===1014||B===1020)p=$.DEPTH24_STENCIL8;else if(B===1015)p=$.DEPTH32F_STENCIL8;else if(B===1012)p=$.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===1014||B===1020)p=$.DEPTH_COMPONENT24;else if(B===1015)p=$.DEPTH_COMPONENT32F;else if(B===1012)p=$.DEPTH_COMPONENT16;return p}function P(T,B){if(N(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006)return Math.log2(Math.max(B.width,B.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return B.mipmaps.length;else return 1}function A(T){let B=T.target;if(B.removeEventListener("dispose",A),x(B),B.isVideoTexture)U.delete(B)}function k(T){let B=T.target;B.removeEventListener("dispose",k),O(B)}function x(T){let B=Z.get(T);if(B.__webglInit===void 0)return;let p=T.source,i=V.get(p);if(i){let $0=i[B.__cacheKey];if($0.usedTimes--,$0.usedTimes===0)E(T);if(Object.keys(i).length===0)V.delete(p)}Z.remove(T)}function E(T){let B=Z.get(T);$.deleteTexture(B.__webglTexture);let p=T.source,i=V.get(p);delete i[B.__cacheKey],W.memory.textures--}function O(T){let B=Z.get(T);if(T.depthTexture)T.depthTexture.dispose(),Z.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let i=0;i<6;i++){if(Array.isArray(B.__webglFramebuffer[i]))for(let $0=0;$0<B.__webglFramebuffer[i].length;$0++)$.deleteFramebuffer(B.__webglFramebuffer[i][$0]);else $.deleteFramebuffer(B.__webglFramebuffer[i]);if(B.__webglDepthbuffer)$.deleteRenderbuffer(B.__webglDepthbuffer[i])}else{if(Array.isArray(B.__webglFramebuffer))for(let i=0;i<B.__webglFramebuffer.length;i++)$.deleteFramebuffer(B.__webglFramebuffer[i]);else $.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)$.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)$.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let i=0;i<B.__webglColorRenderbuffer.length;i++)if(B.__webglColorRenderbuffer[i])$.deleteRenderbuffer(B.__webglColorRenderbuffer[i])}if(B.__webglDepthRenderbuffer)$.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let p=T.textures;for(let i=0,$0=p.length;i<$0;i++){let n=Z.get(p[i]);if(n.__webglTexture)$.deleteTexture(n.__webglTexture),W.memory.textures--;Z.remove(p[i])}Z.remove(T)}let I=0;function j(){I=0}function v(){let T=I;if(T>=X.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+X.maxTextures);return I+=1,T}function h(T){let B=[];return B.push(T.wrapS),B.push(T.wrapT),B.push(T.wrapR||0),B.push(T.magFilter),B.push(T.minFilter),B.push(T.anisotropy),B.push(T.internalFormat),B.push(T.format),B.push(T.type),B.push(T.generateMipmaps),B.push(T.premultiplyAlpha),B.push(T.flipY),B.push(T.unpackAlignment),B.push(T.colorSpace),B.join()}function m(T,B){let p=Z.get(T);if(T.isVideoTexture)f0(T);if(T.isRenderTargetTexture===!1&&T.version>0&&p.__version!==T.version){let i=T.image;if(i===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(i.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q0(p,T,B);return}}Q.bindTexture($.TEXTURE_2D,p.__webglTexture,$.TEXTURE0+B)}function d(T,B){let p=Z.get(T);if(T.version>0&&p.__version!==T.version){Q0(p,T,B);return}Q.bindTexture($.TEXTURE_2D_ARRAY,p.__webglTexture,$.TEXTURE0+B)}function a(T,B){let p=Z.get(T);if(T.version>0&&p.__version!==T.version){Q0(p,T,B);return}Q.bindTexture($.TEXTURE_3D,p.__webglTexture,$.TEXTURE0+B)}function g(T,B){let p=Z.get(T);if(T.version>0&&p.__version!==T.version){k0(p,T,B);return}Q.bindTexture($.TEXTURE_CUBE_MAP,p.__webglTexture,$.TEXTURE0+B)}let Y0={[1000]:$.REPEAT,[1001]:$.CLAMP_TO_EDGE,[1002]:$.MIRRORED_REPEAT},t={[1003]:$.NEAREST,[1004]:$.NEAREST_MIPMAP_NEAREST,[1005]:$.NEAREST_MIPMAP_LINEAR,[1006]:$.LINEAR,[1007]:$.LINEAR_MIPMAP_NEAREST,[1008]:$.LINEAR_MIPMAP_LINEAR},G0={[512]:$.NEVER,[519]:$.ALWAYS,[513]:$.LESS,[515]:$.LEQUAL,[514]:$.EQUAL,[518]:$.GEQUAL,[516]:$.GREATER,[517]:$.NOTEQUAL};function B0(T,B){if(B.type===1015&&J.has("OES_texture_float_linear")===!1&&(B.magFilter===1006||B.magFilter===1007||B.magFilter===1005||B.magFilter===1008||B.minFilter===1006||B.minFilter===1007||B.minFilter===1005||B.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if($.texParameteri(T,$.TEXTURE_WRAP_S,Y0[B.wrapS]),$.texParameteri(T,$.TEXTURE_WRAP_T,Y0[B.wrapT]),T===$.TEXTURE_3D||T===$.TEXTURE_2D_ARRAY)$.texParameteri(T,$.TEXTURE_WRAP_R,Y0[B.wrapR]);if($.texParameteri(T,$.TEXTURE_MAG_FILTER,t[B.magFilter]),$.texParameteri(T,$.TEXTURE_MIN_FILTER,t[B.minFilter]),B.compareFunction)$.texParameteri(T,$.TEXTURE_COMPARE_MODE,$.COMPARE_REF_TO_TEXTURE),$.texParameteri(T,$.TEXTURE_COMPARE_FUNC,G0[B.compareFunction]);if(J.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===1003)return;if(B.minFilter!==1005&&B.minFilter!==1008)return;if(B.type===1015&&J.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||Z.get(B).__currentAnisotropy){let p=J.get("EXT_texture_filter_anisotropic");$.texParameterf(T,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,X.getMaxAnisotropy())),Z.get(B).__currentAnisotropy=B.anisotropy}}}function c(T,B){let p=!1;if(T.__webglInit===void 0)T.__webglInit=!0,B.addEventListener("dispose",A);let i=B.source,$0=V.get(i);if($0===void 0)$0={},V.set(i,$0);let n=h(B);if(n!==T.__cacheKey){if($0[n]===void 0)$0[n]={texture:$.createTexture(),usedTimes:0},W.memory.textures++,p=!0;$0[n].usedTimes++;let x0=$0[T.__cacheKey];if(x0!==void 0){if($0[T.__cacheKey].usedTimes--,x0.usedTimes===0)E(B)}T.__cacheKey=n,T.__webglTexture=$0[n].texture}return p}function Q0(T,B,p){let i=$.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)i=$.TEXTURE_2D_ARRAY;if(B.isData3DTexture)i=$.TEXTURE_3D;let $0=c(T,B),n=B.source;Q.bindTexture(i,T.__webglTexture,$.TEXTURE0+p);let x0=Z.get(n);if(n.version!==x0.__version||$0===!0){Q.activeTexture($.TEXTURE0+p);let F0=a0.getPrimaries(a0.workingColorSpace),z0=B.colorSpace===""?null:a0.getPrimaries(B.colorSpace),p0=B.colorSpace===""||F0===z0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,B.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,B.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,p0);let H0=M(B.image,!1,X.maxTextureSize);H0=R0(B,H0);let _0=K.convert(B.format,B.colorSpace),i0=K.convert(B.type),v0=R(B.internalFormat,_0,i0,B.colorSpace,B.isVideoTexture);B0(i,B);let L0,m0=B.mipmaps,n0=B.isVideoTexture!==!0,N1=x0.__version===void 0||$0===!0,b=n.dataReady,W0=P(B,H0);if(B.isDepthTexture){if(v0=L(B.format===1027,B.type),N1)if(n0)Q.texStorage2D($.TEXTURE_2D,1,v0,H0.width,H0.height);else Q.texImage2D($.TEXTURE_2D,0,v0,H0.width,H0.height,0,_0,i0,null)}else if(B.isDataTexture)if(m0.length>0){if(n0&&N1)Q.texStorage2D($.TEXTURE_2D,W0,v0,m0[0].width,m0[0].height);for(let s=0,e=m0.length;s<e;s++)if(L0=m0[s],n0){if(b)Q.texSubImage2D($.TEXTURE_2D,s,0,0,L0.width,L0.height,_0,i0,L0.data)}else Q.texImage2D($.TEXTURE_2D,s,v0,L0.width,L0.height,0,_0,i0,L0.data);B.generateMipmaps=!1}else if(n0){if(N1)Q.texStorage2D($.TEXTURE_2D,W0,v0,H0.width,H0.height);if(b)Q.texSubImage2D($.TEXTURE_2D,0,0,0,H0.width,H0.height,_0,i0,H0.data)}else Q.texImage2D($.TEXTURE_2D,0,v0,H0.width,H0.height,0,_0,i0,H0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(n0&&N1)Q.texStorage3D($.TEXTURE_2D_ARRAY,W0,v0,m0[0].width,m0[0].height,H0.depth);for(let s=0,e=m0.length;s<e;s++)if(L0=m0[s],B.format!==1023)if(_0!==null)if(n0){if(b)if(B.layerUpdates.size>0){let O0=ZJ(L0.width,L0.height,B.format,B.type);for(let D0 of B.layerUpdates){let d0=L0.data.subarray(D0*O0/L0.data.BYTES_PER_ELEMENT,(D0+1)*O0/L0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,D0,L0.width,L0.height,1,_0,d0)}B.clearLayerUpdates()}else Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,0,L0.width,L0.height,H0.depth,_0,L0.data)}else Q.compressedTexImage3D($.TEXTURE_2D_ARRAY,s,v0,L0.width,L0.height,H0.depth,0,L0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(b)Q.texSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,0,L0.width,L0.height,H0.depth,_0,i0,L0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,s,v0,L0.width,L0.height,H0.depth,0,_0,i0,L0.data)}else{if(n0&&N1)Q.texStorage2D($.TEXTURE_2D,W0,v0,m0[0].width,m0[0].height);for(let s=0,e=m0.length;s<e;s++)if(L0=m0[s],B.format!==1023)if(_0!==null)if(n0){if(b)Q.compressedTexSubImage2D($.TEXTURE_2D,s,0,0,L0.width,L0.height,_0,L0.data)}else Q.compressedTexImage2D($.TEXTURE_2D,s,v0,L0.width,L0.height,0,L0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(b)Q.texSubImage2D($.TEXTURE_2D,s,0,0,L0.width,L0.height,_0,i0,L0.data)}else Q.texImage2D($.TEXTURE_2D,s,v0,L0.width,L0.height,0,_0,i0,L0.data)}else if(B.isDataArrayTexture)if(n0){if(N1)Q.texStorage3D($.TEXTURE_2D_ARRAY,W0,v0,H0.width,H0.height,H0.depth);if(b)if(B.layerUpdates.size>0){let s=ZJ(H0.width,H0.height,B.format,B.type);for(let e of B.layerUpdates){let O0=H0.data.subarray(e*s/H0.data.BYTES_PER_ELEMENT,(e+1)*s/H0.data.BYTES_PER_ELEMENT);Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,e,H0.width,H0.height,1,_0,i0,O0)}B.clearLayerUpdates()}else Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,0,H0.width,H0.height,H0.depth,_0,i0,H0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,0,v0,H0.width,H0.height,H0.depth,0,_0,i0,H0.data);else if(B.isData3DTexture)if(n0){if(N1)Q.texStorage3D($.TEXTURE_3D,W0,v0,H0.width,H0.height,H0.depth);if(b)Q.texSubImage3D($.TEXTURE_3D,0,0,0,0,H0.width,H0.height,H0.depth,_0,i0,H0.data)}else Q.texImage3D($.TEXTURE_3D,0,v0,H0.width,H0.height,H0.depth,0,_0,i0,H0.data);else if(B.isFramebufferTexture){if(N1)if(n0)Q.texStorage2D($.TEXTURE_2D,W0,v0,H0.width,H0.height);else{let{width:s,height:e}=H0;for(let O0=0;O0<W0;O0++)Q.texImage2D($.TEXTURE_2D,O0,v0,s,e,0,_0,i0,null),s>>=1,e>>=1}}else if(m0.length>0){if(n0&&N1){let s=w0(m0[0]);Q.texStorage2D($.TEXTURE_2D,W0,v0,s.width,s.height)}for(let s=0,e=m0.length;s<e;s++)if(L0=m0[s],n0){if(b)Q.texSubImage2D($.TEXTURE_2D,s,0,0,_0,i0,L0)}else Q.texImage2D($.TEXTURE_2D,s,v0,_0,i0,L0);B.generateMipmaps=!1}else if(n0){if(N1){let s=w0(H0);Q.texStorage2D($.TEXTURE_2D,W0,v0,s.width,s.height)}if(b)Q.texSubImage2D($.TEXTURE_2D,0,0,0,_0,i0,H0)}else Q.texImage2D($.TEXTURE_2D,0,v0,_0,i0,H0);if(N(B))z(i);if(x0.__version=n.version,B.onUpdate)B.onUpdate(B)}T.__version=B.version}function k0(T,B,p){if(B.image.length!==6)return;let i=c(T,B),$0=B.source;Q.bindTexture($.TEXTURE_CUBE_MAP,T.__webglTexture,$.TEXTURE0+p);let n=Z.get($0);if($0.version!==n.__version||i===!0){Q.activeTexture($.TEXTURE0+p);let x0=a0.getPrimaries(a0.workingColorSpace),F0=B.colorSpace===""?null:a0.getPrimaries(B.colorSpace),z0=B.colorSpace===""||x0===F0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,B.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,B.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,z0);let p0=B.isCompressedTexture||B.image[0].isCompressedTexture,H0=B.image[0]&&B.image[0].isDataTexture,_0=[];for(let e=0;e<6;e++){if(!p0&&!H0)_0[e]=M(B.image[e],!0,X.maxCubemapSize);else _0[e]=H0?B.image[e].image:B.image[e];_0[e]=R0(B,_0[e])}let i0=_0[0],v0=K.convert(B.format,B.colorSpace),L0=K.convert(B.type),m0=R(B.internalFormat,v0,L0,B.colorSpace),n0=B.isVideoTexture!==!0,N1=n.__version===void 0||i===!0,b=$0.dataReady,W0=P(B,i0);B0($.TEXTURE_CUBE_MAP,B);let s;if(p0){if(n0&&N1)Q.texStorage2D($.TEXTURE_CUBE_MAP,W0,m0,i0.width,i0.height);for(let e=0;e<6;e++){s=_0[e].mipmaps;for(let O0=0;O0<s.length;O0++){let D0=s[O0];if(B.format!==1023)if(v0!==null)if(n0){if(b)Q.compressedTexSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,0,0,D0.width,D0.height,v0,D0.data)}else Q.compressedTexImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,m0,D0.width,D0.height,0,D0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(n0){if(b)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,0,0,D0.width,D0.height,v0,L0,D0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,m0,D0.width,D0.height,0,v0,L0,D0.data)}}}else{if(s=B.mipmaps,n0&&N1){if(s.length>0)W0++;let e=w0(_0[0]);Q.texStorage2D($.TEXTURE_CUBE_MAP,W0,m0,e.width,e.height)}for(let e=0;e<6;e++)if(H0){if(n0){if(b)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_0[e].width,_0[e].height,v0,L0,_0[e].data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,m0,_0[e].width,_0[e].height,0,v0,L0,_0[e].data);for(let O0=0;O0<s.length;O0++){let d0=s[O0].image[e].image;if(n0){if(b)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,0,0,d0.width,d0.height,v0,L0,d0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,m0,d0.width,d0.height,0,v0,L0,d0.data)}}else{if(n0){if(b)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,v0,L0,_0[e])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,m0,v0,L0,_0[e]);for(let O0=0;O0<s.length;O0++){let D0=s[O0];if(n0){if(b)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,0,0,v0,L0,D0.image[e])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,m0,v0,L0,D0.image[e])}}}if(N(B))z($.TEXTURE_CUBE_MAP);if(n.__version=$0.version,B.onUpdate)B.onUpdate(B)}T.__version=B.version}function E0(T,B,p,i,$0,n){let x0=K.convert(p.format,p.colorSpace),F0=K.convert(p.type),z0=R(p.internalFormat,x0,F0,p.colorSpace),p0=Z.get(B),H0=Z.get(p);if(H0.__renderTarget=B,!p0.__hasExternalTextures){let _0=Math.max(1,B.width>>n),i0=Math.max(1,B.height>>n);if($0===$.TEXTURE_3D||$0===$.TEXTURE_2D_ARRAY)Q.texImage3D($0,n,z0,_0,i0,B.depth,0,x0,F0,null);else Q.texImage2D($0,n,z0,_0,i0,0,x0,F0,null)}if(Q.bindFramebuffer($.FRAMEBUFFER,T),Z0(B))Y.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,i,$0,H0.__webglTexture,0,A0(B));else if($0===$.TEXTURE_2D||$0>=$.TEXTURE_CUBE_MAP_POSITIVE_X&&$0<=$.TEXTURE_CUBE_MAP_NEGATIVE_Z)$.framebufferTexture2D($.FRAMEBUFFER,i,$0,H0.__webglTexture,n);Q.bindFramebuffer($.FRAMEBUFFER,null)}function q0(T,B,p){if($.bindRenderbuffer($.RENDERBUFFER,T),B.depthBuffer){let i=B.depthTexture,$0=i&&i.isDepthTexture?i.type:null,n=L(B.stencilBuffer,$0),x0=B.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,F0=A0(B);if(Z0(B))Y.renderbufferStorageMultisampleEXT($.RENDERBUFFER,F0,n,B.width,B.height);else if(p)$.renderbufferStorageMultisample($.RENDERBUFFER,F0,n,B.width,B.height);else $.renderbufferStorage($.RENDERBUFFER,n,B.width,B.height);$.framebufferRenderbuffer($.FRAMEBUFFER,x0,$.RENDERBUFFER,T)}else{let i=B.textures;for(let $0=0;$0<i.length;$0++){let n=i[$0],x0=K.convert(n.format,n.colorSpace),F0=K.convert(n.type),z0=R(n.internalFormat,x0,F0,n.colorSpace),p0=A0(B);if(p&&Z0(B)===!1)$.renderbufferStorageMultisample($.RENDERBUFFER,p0,z0,B.width,B.height);else if(Z0(B))Y.renderbufferStorageMultisampleEXT($.RENDERBUFFER,p0,z0,B.width,B.height);else $.renderbufferStorage($.RENDERBUFFER,z0,B.width,B.height)}}$.bindRenderbuffer($.RENDERBUFFER,null)}function j0(T,B){if(B&&B.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer($.FRAMEBUFFER,T),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let i=Z.get(B.depthTexture);if(i.__renderTarget=B,!i.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;m(B.depthTexture,0);let $0=i.__webglTexture,n=A0(B);if(B.depthTexture.format===1026)if(Z0(B))Y.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,$0,0,n);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,$0,0);else if(B.depthTexture.format===1027)if(Z0(B))Y.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,$0,0,n);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,$0,0);else throw Error("Unknown depthTexture format")}function h0(T){let B=Z.get(T),p=T.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==T.depthTexture){let i=T.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(i){let $0=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,i.removeEventListener("dispose",$0)};i.addEventListener("dispose",$0),B.__depthDisposeCallback=$0}B.__boundDepthTexture=i}if(T.depthTexture&&!B.__autoAllocateDepthBuffer){if(p)throw Error("target.depthTexture not supported in Cube render targets");j0(B.__webglFramebuffer,T)}else if(p){B.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(Q.bindFramebuffer($.FRAMEBUFFER,B.__webglFramebuffer[i]),B.__webglDepthbuffer[i]===void 0)B.__webglDepthbuffer[i]=$.createRenderbuffer(),q0(B.__webglDepthbuffer[i],T,!1);else{let $0=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,n=B.__webglDepthbuffer[i];$.bindRenderbuffer($.RENDERBUFFER,n),$.framebufferRenderbuffer($.FRAMEBUFFER,$0,$.RENDERBUFFER,n)}}else if(Q.bindFramebuffer($.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=$.createRenderbuffer(),q0(B.__webglDepthbuffer,T,!1);else{let i=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,$0=B.__webglDepthbuffer;$.bindRenderbuffer($.RENDERBUFFER,$0),$.framebufferRenderbuffer($.FRAMEBUFFER,i,$.RENDERBUFFER,$0)}Q.bindFramebuffer($.FRAMEBUFFER,null)}function y0(T,B,p){let i=Z.get(T);if(B!==void 0)E0(i.__webglFramebuffer,T,T.texture,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,0);if(p!==void 0)h0(T)}function r(T){let B=T.texture,p=Z.get(T),i=Z.get(B);T.addEventListener("dispose",k);let $0=T.textures,n=T.isWebGLCubeRenderTarget===!0,x0=$0.length>1;if(!x0){if(i.__webglTexture===void 0)i.__webglTexture=$.createTexture();i.__version=B.version,W.memory.textures++}if(n){p.__webglFramebuffer=[];for(let F0=0;F0<6;F0++)if(B.mipmaps&&B.mipmaps.length>0){p.__webglFramebuffer[F0]=[];for(let z0=0;z0<B.mipmaps.length;z0++)p.__webglFramebuffer[F0][z0]=$.createFramebuffer()}else p.__webglFramebuffer[F0]=$.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){p.__webglFramebuffer=[];for(let F0=0;F0<B.mipmaps.length;F0++)p.__webglFramebuffer[F0]=$.createFramebuffer()}else p.__webglFramebuffer=$.createFramebuffer();if(x0)for(let F0=0,z0=$0.length;F0<z0;F0++){let p0=Z.get($0[F0]);if(p0.__webglTexture===void 0)p0.__webglTexture=$.createTexture(),W.memory.textures++}if(T.samples>0&&Z0(T)===!1){p.__webglMultisampledFramebuffer=$.createFramebuffer(),p.__webglColorRenderbuffer=[],Q.bindFramebuffer($.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let F0=0;F0<$0.length;F0++){let z0=$0[F0];p.__webglColorRenderbuffer[F0]=$.createRenderbuffer(),$.bindRenderbuffer($.RENDERBUFFER,p.__webglColorRenderbuffer[F0]);let p0=K.convert(z0.format,z0.colorSpace),H0=K.convert(z0.type),_0=R(z0.internalFormat,p0,H0,z0.colorSpace,T.isXRRenderTarget===!0),i0=A0(T);$.renderbufferStorageMultisample($.RENDERBUFFER,i0,_0,T.width,T.height),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+F0,$.RENDERBUFFER,p.__webglColorRenderbuffer[F0])}if($.bindRenderbuffer($.RENDERBUFFER,null),T.depthBuffer)p.__webglDepthRenderbuffer=$.createRenderbuffer(),q0(p.__webglDepthRenderbuffer,T,!0);Q.bindFramebuffer($.FRAMEBUFFER,null)}}if(n){Q.bindTexture($.TEXTURE_CUBE_MAP,i.__webglTexture),B0($.TEXTURE_CUBE_MAP,B);for(let F0=0;F0<6;F0++)if(B.mipmaps&&B.mipmaps.length>0)for(let z0=0;z0<B.mipmaps.length;z0++)E0(p.__webglFramebuffer[F0][z0],T,B,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+F0,z0);else E0(p.__webglFramebuffer[F0],T,B,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0);if(N(B))z($.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(x0){for(let F0=0,z0=$0.length;F0<z0;F0++){let p0=$0[F0],H0=Z.get(p0);if(Q.bindTexture($.TEXTURE_2D,H0.__webglTexture),B0($.TEXTURE_2D,p0),E0(p.__webglFramebuffer,T,p0,$.COLOR_ATTACHMENT0+F0,$.TEXTURE_2D,0),N(p0))z($.TEXTURE_2D)}Q.unbindTexture()}else{let F0=$.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)F0=T.isWebGL3DRenderTarget?$.TEXTURE_3D:$.TEXTURE_2D_ARRAY;if(Q.bindTexture(F0,i.__webglTexture),B0(F0,B),B.mipmaps&&B.mipmaps.length>0)for(let z0=0;z0<B.mipmaps.length;z0++)E0(p.__webglFramebuffer[z0],T,B,$.COLOR_ATTACHMENT0,F0,z0);else E0(p.__webglFramebuffer,T,B,$.COLOR_ATTACHMENT0,F0,0);if(N(B))z(F0);Q.unbindTexture()}if(T.depthBuffer)h0(T)}function X0(T){let B=T.textures;for(let p=0,i=B.length;p<i;p++){let $0=B[p];if(N($0)){let n=_(T),x0=Z.get($0).__webglTexture;Q.bindTexture(n,x0),z(n),Q.unbindTexture()}}}let S=[],C0=[];function K0(T){if(T.samples>0){if(Z0(T)===!1){let{textures:B,width:p,height:i}=T,$0=$.COLOR_BUFFER_BIT,n=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,x0=Z.get(T),F0=B.length>1;if(F0)for(let z0=0;z0<B.length;z0++)Q.bindFramebuffer($.FRAMEBUFFER,x0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.RENDERBUFFER,null),Q.bindFramebuffer($.FRAMEBUFFER,x0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.TEXTURE_2D,null,0);Q.bindFramebuffer($.READ_FRAMEBUFFER,x0.__webglMultisampledFramebuffer),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,x0.__webglFramebuffer);for(let z0=0;z0<B.length;z0++){if(T.resolveDepthBuffer){if(T.depthBuffer)$0|=$.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)$0|=$.STENCIL_BUFFER_BIT}if(F0){$.framebufferRenderbuffer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.RENDERBUFFER,x0.__webglColorRenderbuffer[z0]);let p0=Z.get(B[z0]).__webglTexture;$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,p0,0)}if($.blitFramebuffer(0,0,p,i,0,0,p,i,$0,$.NEAREST),G===!0){if(S.length=0,C0.length=0,S.push($.COLOR_ATTACHMENT0+z0),T.depthBuffer&&T.resolveDepthBuffer===!1)S.push(n),C0.push(n),$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,C0);$.invalidateFramebuffer($.READ_FRAMEBUFFER,S)}}if(Q.bindFramebuffer($.READ_FRAMEBUFFER,null),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,null),F0)for(let z0=0;z0<B.length;z0++){Q.bindFramebuffer($.FRAMEBUFFER,x0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.RENDERBUFFER,x0.__webglColorRenderbuffer[z0]);let p0=Z.get(B[z0]).__webglTexture;Q.bindFramebuffer($.FRAMEBUFFER,x0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.TEXTURE_2D,p0,0)}Q.bindFramebuffer($.DRAW_FRAMEBUFFER,x0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&G){let B=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT;$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,[B])}}}function A0(T){return Math.min(X.maxSamples,T.samples)}function Z0(T){let B=Z.get(T);return T.samples>0&&J.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function f0(T){let B=W.render.frame;if(U.get(T)!==B)U.set(T,B),T.update()}function R0(T,B){let{colorSpace:p,format:i,type:$0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return B;if(p!=="srgb-linear"&&p!=="")if(a0.getTransfer(p)==="srgb"){if(i!==1023||$0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",p);return B}function w0(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)H.width=T.naturalWidth||T.width,H.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)H.width=T.displayWidth,H.height=T.displayHeight;else H.width=T.width,H.height=T.height;return H}this.allocateTextureUnit=v,this.resetTextureUnits=j,this.setTexture2D=m,this.setTexture2DArray=d,this.setTexture3D=a,this.setTextureCube=g,this.rebindTextures=y0,this.setupRenderTarget=r,this.updateRenderTargetMipmap=X0,this.updateMultisampleRenderTarget=K0,this.setupDepthRenderbuffer=h0,this.setupFrameBufferTexture=E0,this.useMultisampledRTT=Z0}function E2($,J){function Q(Z,X=""){let K,W=a0.getTransfer(X);if(Z===1009)return $.UNSIGNED_BYTE;if(Z===1017)return $.UNSIGNED_SHORT_4_4_4_4;if(Z===1018)return $.UNSIGNED_SHORT_5_5_5_1;if(Z===35902)return $.UNSIGNED_INT_5_9_9_9_REV;if(Z===1010)return $.BYTE;if(Z===1011)return $.SHORT;if(Z===1012)return $.UNSIGNED_SHORT;if(Z===1013)return $.INT;if(Z===1014)return $.UNSIGNED_INT;if(Z===1015)return $.FLOAT;if(Z===1016)return $.HALF_FLOAT;if(Z===1021)return $.ALPHA;if(Z===1022)return $.RGB;if(Z===1023)return $.RGBA;if(Z===1024)return $.LUMINANCE;if(Z===1025)return $.LUMINANCE_ALPHA;if(Z===1026)return $.DEPTH_COMPONENT;if(Z===1027)return $.DEPTH_STENCIL;if(Z===1028)return $.RED;if(Z===1029)return $.RED_INTEGER;if(Z===1030)return $.RG;if(Z===1031)return $.RG_INTEGER;if(Z===1033)return $.RGBA_INTEGER;if(Z===33776||Z===33777||Z===33778||Z===33779)if(W==="srgb")if(K=J.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Z===33776)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===33777)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===33778)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===33779)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=J.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Z===33776)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===33777)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===33778)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===33779)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===35840||Z===35841||Z===35842||Z===35843)if(K=J.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Z===35840)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===35841)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===35842)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===35843)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===36196||Z===37492||Z===37496)if(K=J.get("WEBGL_compressed_texture_etc"),K!==null){if(Z===36196||Z===37492)return W==="srgb"?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Z===37496)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===37808||Z===37809||Z===37810||Z===37811||Z===37812||Z===37813||Z===37814||Z===37815||Z===37816||Z===37817||Z===37818||Z===37819||Z===37820||Z===37821)if(K=J.get("WEBGL_compressed_texture_astc"),K!==null){if(Z===37808)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===37809)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===37810)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===37811)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===37812)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===37813)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===37814)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===37815)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===37816)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===37817)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===37818)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===37819)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===37820)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===37821)return W==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===36492||Z===36494||Z===36495)if(K=J.get("EXT_texture_compression_bptc"),K!==null){if(Z===36492)return W==="srgb"?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===36494)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===36495)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===36283||Z===36284||Z===36285||Z===36286)if(K=J.get("EXT_texture_compression_rgtc"),K!==null){if(Z===36492)return K.COMPRESSED_RED_RGTC1_EXT;if(Z===36284)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===36285)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===36286)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===1020)return $.UNSIGNED_INT_24_8;return $[Z]!==void 0?$[Z]:null}return{convert:Q}}class $Q extends P1{constructor($=[]){super();this.isArrayCamera=!0,this.cameras=$}}class R1 extends _1{constructor(){super();this.isGroup=!0,this.type="Group"}}var _2={type:"move"};class M4{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new R1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new R1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new R1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C;return this._grip}dispatchEvent($){if(this._targetRay!==null)this._targetRay.dispatchEvent($);if(this._grip!==null)this._grip.dispatchEvent($);if(this._hand!==null)this._hand.dispatchEvent($);return this}connect($){if($&&$.hand){let J=this._hand;if(J)for(let Q of $.hand.values())this._getHandJoint(J,Q)}return this.dispatchEvent({type:"connected",data:$}),this}disconnect($){if(this.dispatchEvent({type:"disconnected",data:$}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update($,J,Q){let Z=null,X=null,K=null,W=this._targetRay,Y=this._grip,G=this._hand;if($&&J.session.visibilityState!=="visible-blurred"){if(G&&$.hand){K=!0;for(let D of $.hand.values()){let M=J.getJointPose(D,Q),N=this._getHandJoint(G,D);if(M!==null)N.matrix.fromArray(M.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,N.jointRadius=M.radius;N.visible=M!==null}let H=G.joints["index-finger-tip"],U=G.joints["thumb-tip"],q=H.position.distanceTo(U.position),V=0.02,F=0.005;if(G.inputState.pinching&&q>V+F)G.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:$.handedness,target:this});else if(!G.inputState.pinching&&q<=V-F)G.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:$.handedness,target:this})}else if(Y!==null&&$.gripSpace){if(X=J.getPose($.gripSpace,Q),X!==null){if(Y.matrix.fromArray(X.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,X.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(X.linearVelocity);else Y.hasLinearVelocity=!1;if(X.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(X.angularVelocity);else Y.hasAngularVelocity=!1}}if(W!==null){if(Z=J.getPose($.targetRaySpace,Q),Z===null&&X!==null)Z=X;if(Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(_2)}}}if(W!==null)W.visible=Z!==null;if(Y!==null)Y.visible=X!==null;if(G!==null)G.visible=K!==null;return this}_getHandJoint($,J){if($.joints[J.jointName]===void 0){let Q=new R1;Q.matrixAutoUpdate=!1,Q.visible=!1,$.joints[J.jointName]=Q,$.add(Q)}return $.joints[J.jointName]}}var C2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class JQ{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init($,J,Q){if(this.texture===null){let Z=new x1,X=$.properties.get(Z);if(X.__webglTexture=J.texture,J.depthNear!=Q.depthNear||J.depthFar!=Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh($){if(this.texture!==null){if(this.mesh===null){let J=$.cameras[0].viewport,Q=new G1({vertexShader:C2,fragmentShader:w2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:J.z},depthHeight:{value:J.w}}});this.mesh=new b0(new o6(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class QQ extends n6{constructor($,J){super();let Q=this,Z=null,X=1,K=null,W="local-floor",Y=1,G=null,H=null,U=null,q=null,V=null,F=null,D=new JQ,M=J.getContextAttributes(),N=null,z=null,_=[],R=[],L=new o,P=null,A=new P1;A.viewport=new t0;let k=new P1;k.viewport=new t0;let x=[A,k],E=new $Q,O=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(c){let Q0=_[c];if(Q0===void 0)Q0=new M4,_[c]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(c){let Q0=_[c];if(Q0===void 0)Q0=new M4,_[c]=Q0;return Q0.getGripSpace()},this.getHand=function(c){let Q0=_[c];if(Q0===void 0)Q0=new M4,_[c]=Q0;return Q0.getHandSpace()};function j(c){let Q0=R.indexOf(c.inputSource);if(Q0===-1)return;let k0=_[Q0];if(k0!==void 0)k0.update(c.inputSource,c.frame,G||K),k0.dispatchEvent({type:c.type,data:c.inputSource})}function v(){Z.removeEventListener("select",j),Z.removeEventListener("selectstart",j),Z.removeEventListener("selectend",j),Z.removeEventListener("squeeze",j),Z.removeEventListener("squeezestart",j),Z.removeEventListener("squeezeend",j),Z.removeEventListener("end",v),Z.removeEventListener("inputsourceschange",h);for(let c=0;c<_.length;c++){let Q0=R[c];if(Q0===null)continue;R[c]=null,_[c].disconnect(Q0)}O=null,I=null,D.reset(),$.setRenderTarget(N),V=null,q=null,U=null,Z=null,z=null,B0.stop(),Q.isPresenting=!1,$.setPixelRatio(P),$.setSize(L.width,L.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(c){if(X=c,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(c){if(W=c,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return G||K},this.setReferenceSpace=function(c){G=c},this.getBaseLayer=function(){return q!==null?q:V},this.getBinding=function(){return U},this.getFrame=function(){return F},this.getSession=function(){return Z},this.setSession=async function(c){if(Z=c,Z!==null){if(N=$.getRenderTarget(),Z.addEventListener("select",j),Z.addEventListener("selectstart",j),Z.addEventListener("selectend",j),Z.addEventListener("squeeze",j),Z.addEventListener("squeezestart",j),Z.addEventListener("squeezeend",j),Z.addEventListener("end",v),Z.addEventListener("inputsourceschange",h),M.xrCompatible!==!0)await J.makeXRCompatible();if(P=$.getPixelRatio(),$.getSize(L),Z.renderState.layers===void 0){let Q0={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:X};V=new XRWebGLLayer(Z,J,Q0),Z.updateRenderState({baseLayer:V}),$.setPixelRatio(1),$.setSize(V.framebufferWidth,V.framebufferHeight,!1),z=new f1(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:$.outputColorSpace,stencilBuffer:M.stencil})}else{let Q0=null,k0=null,E0=null;if(M.depth)E0=M.stencil?J.DEPTH24_STENCIL8:J.DEPTH_COMPONENT24,Q0=M.stencil?1027:1026,k0=M.stencil?1020:1014;let q0={colorFormat:J.RGBA8,depthFormat:E0,scaleFactor:X};U=new XRWebGLBinding(Z,J),q=U.createProjectionLayer(q0),Z.updateRenderState({layers:[q]}),$.setPixelRatio(1),$.setSize(q.textureWidth,q.textureHeight,!1),z=new f1(q.textureWidth,q.textureHeight,{format:1023,type:1009,depthTexture:new c7(q.textureWidth,q.textureHeight,k0,void 0,void 0,void 0,void 0,void 0,void 0,Q0),stencilBuffer:M.stencil,colorSpace:$.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(Y),G=null,K=await Z.requestReferenceSpace(W),B0.setContext(Z),B0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function h(c){for(let Q0=0;Q0<c.removed.length;Q0++){let k0=c.removed[Q0],E0=R.indexOf(k0);if(E0>=0)R[E0]=null,_[E0].disconnect(k0)}for(let Q0=0;Q0<c.added.length;Q0++){let k0=c.added[Q0],E0=R.indexOf(k0);if(E0===-1){for(let j0=0;j0<_.length;j0++)if(j0>=R.length){R.push(k0),E0=j0;break}else if(R[j0]===null){R[j0]=k0,E0=j0;break}if(E0===-1)break}let q0=_[E0];if(q0)q0.connect(k0)}}let m=new C,d=new C;function a(c,Q0,k0){m.setFromMatrixPosition(Q0.matrixWorld),d.setFromMatrixPosition(k0.matrixWorld);let E0=m.distanceTo(d),q0=Q0.projectionMatrix.elements,j0=k0.projectionMatrix.elements,h0=q0[14]/(q0[10]-1),y0=q0[14]/(q0[10]+1),r=(q0[9]+1)/q0[5],X0=(q0[9]-1)/q0[5],S=(q0[8]-1)/q0[0],C0=(j0[8]+1)/j0[0],K0=h0*S,A0=h0*C0,Z0=E0/(-S+C0),f0=Z0*-S;if(Q0.matrixWorld.decompose(c.position,c.quaternion,c.scale),c.translateX(f0),c.translateZ(Z0),c.matrixWorld.compose(c.position,c.quaternion,c.scale),c.matrixWorldInverse.copy(c.matrixWorld).invert(),q0[10]===-1)c.projectionMatrix.copy(Q0.projectionMatrix),c.projectionMatrixInverse.copy(Q0.projectionMatrixInverse);else{let R0=h0+Z0,w0=y0+Z0,T=K0-f0,B=A0+(E0-f0),p=r*y0/w0*R0,i=X0*y0/w0*R0;c.projectionMatrix.makePerspective(T,B,p,i,R0,w0),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}}function g(c,Q0){if(Q0===null)c.matrixWorld.copy(c.matrix);else c.matrixWorld.multiplyMatrices(Q0.matrixWorld,c.matrix);c.matrixWorldInverse.copy(c.matrixWorld).invert()}this.updateCamera=function(c){if(Z===null)return;let{near:Q0,far:k0}=c;if(D.texture!==null){if(D.depthNear>0)Q0=D.depthNear;if(D.depthFar>0)k0=D.depthFar}if(E.near=k.near=A.near=Q0,E.far=k.far=A.far=k0,O!==E.near||I!==E.far)Z.updateRenderState({depthNear:E.near,depthFar:E.far}),O=E.near,I=E.far;A.layers.mask=c.layers.mask|2,k.layers.mask=c.layers.mask|4,E.layers.mask=A.layers.mask|k.layers.mask;let E0=c.parent,q0=E.cameras;g(E,E0);for(let j0=0;j0<q0.length;j0++)g(q0[j0],E0);if(q0.length===2)a(E,A,k);else E.projectionMatrix.copy(A.projectionMatrix);Y0(c,E,E0)};function Y0(c,Q0,k0){if(k0===null)c.matrix.copy(Q0.matrixWorld);else c.matrix.copy(k0.matrixWorld),c.matrix.invert(),c.matrix.multiply(Q0.matrixWorld);if(c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),c.projectionMatrix.copy(Q0.projectionMatrix),c.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),c.isPerspectiveCamera)c.fov=D5*2*Math.atan(1/c.projectionMatrix.elements[5]),c.zoom=1}this.getCamera=function(){return E},this.getFoveation=function(){if(q===null&&V===null)return;return Y},this.setFoveation=function(c){if(Y=c,q!==null)q.fixedFoveation=c;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=c},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(E)};let t=null;function G0(c,Q0){if(H=Q0.getViewerPose(G||K),F=Q0,H!==null){let k0=H.views;if(V!==null)$.setRenderTargetFramebuffer(z,V.framebuffer),$.setRenderTarget(z);let E0=!1;if(k0.length!==E.cameras.length)E.cameras.length=0,E0=!0;for(let j0=0;j0<k0.length;j0++){let h0=k0[j0],y0=null;if(V!==null)y0=V.getViewport(h0);else{let X0=U.getViewSubImage(q,h0);if(y0=X0.viewport,j0===0)$.setRenderTargetTextures(z,X0.colorTexture,q.ignoreDepthValues?void 0:X0.depthStencilTexture),$.setRenderTarget(z)}let r=x[j0];if(r===void 0)r=new P1,r.layers.enable(j0),r.viewport=new t0,x[j0]=r;if(r.matrix.fromArray(h0.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.projectionMatrix.fromArray(h0.projectionMatrix),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.viewport.set(y0.x,y0.y,y0.width,y0.height),j0===0)E.matrix.copy(r.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale);if(E0===!0)E.cameras.push(r)}let q0=Z.enabledFeatures;if(q0&&q0.includes("depth-sensing")){let j0=U.getDepthInformation(k0[0]);if(j0&&j0.isValid&&j0.texture)D.init($,j0,Z.renderState)}}for(let k0=0;k0<_.length;k0++){let E0=R[k0],q0=_[k0];if(E0!==null&&q0!==void 0)q0.update(E0,Q0,G||K)}if(t)t(c,Q0);if(Q0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:Q0});F=null}let B0=new lJ;B0.setAnimationLoop(G0),this.setAnimationLoop=function(c){t=c},this.dispose=function(){}}}var Z8=new s1,L2=new $1;function A2($,J){function Q(N,z){if(N.matrixAutoUpdate===!0)N.updateMatrix();z.value.copy(N.matrix)}function Z(N,z){if(z.color.getRGB(N.fogColor.value,pJ($)),z.isFog)N.fogNear.value=z.near,N.fogFar.value=z.far;else if(z.isFogExp2)N.fogDensity.value=z.density}function X(N,z,_,R,L){if(z.isMeshBasicMaterial)K(N,z);else if(z.isMeshLambertMaterial)K(N,z);else if(z.isMeshToonMaterial)K(N,z),q(N,z);else if(z.isMeshPhongMaterial)K(N,z),U(N,z);else if(z.isMeshStandardMaterial){if(K(N,z),V(N,z),z.isMeshPhysicalMaterial)F(N,z,L)}else if(z.isMeshMatcapMaterial)K(N,z),D(N,z);else if(z.isMeshDepthMaterial)K(N,z);else if(z.isMeshDistanceMaterial)K(N,z),M(N,z);else if(z.isMeshNormalMaterial)K(N,z);else if(z.isLineBasicMaterial){if(W(N,z),z.isLineDashedMaterial)Y(N,z)}else if(z.isPointsMaterial)G(N,z,_,R);else if(z.isSpriteMaterial)H(N,z);else if(z.isShadowMaterial)N.color.value.copy(z.color),N.opacity.value=z.opacity;else if(z.isShaderMaterial)z.uniformsNeedUpdate=!1}function K(N,z){if(N.opacity.value=z.opacity,z.color)N.diffuse.value.copy(z.color);if(z.emissive)N.emissive.value.copy(z.emissive).multiplyScalar(z.emissiveIntensity);if(z.map)N.map.value=z.map,Q(z.map,N.mapTransform);if(z.alphaMap)N.alphaMap.value=z.alphaMap,Q(z.alphaMap,N.alphaMapTransform);if(z.bumpMap){if(N.bumpMap.value=z.bumpMap,Q(z.bumpMap,N.bumpMapTransform),N.bumpScale.value=z.bumpScale,z.side===1)N.bumpScale.value*=-1}if(z.normalMap){if(N.normalMap.value=z.normalMap,Q(z.normalMap,N.normalMapTransform),N.normalScale.value.copy(z.normalScale),z.side===1)N.normalScale.value.negate()}if(z.displacementMap)N.displacementMap.value=z.displacementMap,Q(z.displacementMap,N.displacementMapTransform),N.displacementScale.value=z.displacementScale,N.displacementBias.value=z.displacementBias;if(z.emissiveMap)N.emissiveMap.value=z.emissiveMap,Q(z.emissiveMap,N.emissiveMapTransform);if(z.specularMap)N.specularMap.value=z.specularMap,Q(z.specularMap,N.specularMapTransform);if(z.alphaTest>0)N.alphaTest.value=z.alphaTest;let _=J.get(z),R=_.envMap,L=_.envMapRotation;if(R){if(N.envMap.value=R,Z8.copy(L),Z8.x*=-1,Z8.y*=-1,Z8.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)Z8.y*=-1,Z8.z*=-1;N.envMapRotation.value.setFromMatrix4(L2.makeRotationFromEuler(Z8)),N.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,N.reflectivity.value=z.reflectivity,N.ior.value=z.ior,N.refractionRatio.value=z.refractionRatio}if(z.lightMap)N.lightMap.value=z.lightMap,N.lightMapIntensity.value=z.lightMapIntensity,Q(z.lightMap,N.lightMapTransform);if(z.aoMap)N.aoMap.value=z.aoMap,N.aoMapIntensity.value=z.aoMapIntensity,Q(z.aoMap,N.aoMapTransform)}function W(N,z){if(N.diffuse.value.copy(z.color),N.opacity.value=z.opacity,z.map)N.map.value=z.map,Q(z.map,N.mapTransform)}function Y(N,z){N.dashSize.value=z.dashSize,N.totalSize.value=z.dashSize+z.gapSize,N.scale.value=z.scale}function G(N,z,_,R){if(N.diffuse.value.copy(z.color),N.opacity.value=z.opacity,N.size.value=z.size*_,N.scale.value=R*0.5,z.map)N.map.value=z.map,Q(z.map,N.uvTransform);if(z.alphaMap)N.alphaMap.value=z.alphaMap,Q(z.alphaMap,N.alphaMapTransform);if(z.alphaTest>0)N.alphaTest.value=z.alphaTest}function H(N,z){if(N.diffuse.value.copy(z.color),N.opacity.value=z.opacity,N.rotation.value=z.rotation,z.map)N.map.value=z.map,Q(z.map,N.mapTransform);if(z.alphaMap)N.alphaMap.value=z.alphaMap,Q(z.alphaMap,N.alphaMapTransform);if(z.alphaTest>0)N.alphaTest.value=z.alphaTest}function U(N,z){N.specular.value.copy(z.specular),N.shininess.value=Math.max(z.shininess,0.0001)}function q(N,z){if(z.gradientMap)N.gradientMap.value=z.gradientMap}function V(N,z){if(N.metalness.value=z.metalness,z.metalnessMap)N.metalnessMap.value=z.metalnessMap,Q(z.metalnessMap,N.metalnessMapTransform);if(N.roughness.value=z.roughness,z.roughnessMap)N.roughnessMap.value=z.roughnessMap,Q(z.roughnessMap,N.roughnessMapTransform);if(z.envMap)N.envMapIntensity.value=z.envMapIntensity}function F(N,z,_){if(N.ior.value=z.ior,z.sheen>0){if(N.sheenColor.value.copy(z.sheenColor).multiplyScalar(z.sheen),N.sheenRoughness.value=z.sheenRoughness,z.sheenColorMap)N.sheenColorMap.value=z.sheenColorMap,Q(z.sheenColorMap,N.sheenColorMapTransform);if(z.sheenRoughnessMap)N.sheenRoughnessMap.value=z.sheenRoughnessMap,Q(z.sheenRoughnessMap,N.sheenRoughnessMapTransform)}if(z.clearcoat>0){if(N.clearcoat.value=z.clearcoat,N.clearcoatRoughness.value=z.clearcoatRoughness,z.clearcoatMap)N.clearcoatMap.value=z.clearcoatMap,Q(z.clearcoatMap,N.clearcoatMapTransform);if(z.clearcoatRoughnessMap)N.clearcoatRoughnessMap.value=z.clearcoatRoughnessMap,Q(z.clearcoatRoughnessMap,N.clearcoatRoughnessMapTransform);if(z.clearcoatNormalMap){if(N.clearcoatNormalMap.value=z.clearcoatNormalMap,Q(z.clearcoatNormalMap,N.clearcoatNormalMapTransform),N.clearcoatNormalScale.value.copy(z.clearcoatNormalScale),z.side===1)N.clearcoatNormalScale.value.negate()}}if(z.dispersion>0)N.dispersion.value=z.dispersion;if(z.iridescence>0){if(N.iridescence.value=z.iridescence,N.iridescenceIOR.value=z.iridescenceIOR,N.iridescenceThicknessMinimum.value=z.iridescenceThicknessRange[0],N.iridescenceThicknessMaximum.value=z.iridescenceThicknessRange[1],z.iridescenceMap)N.iridescenceMap.value=z.iridescenceMap,Q(z.iridescenceMap,N.iridescenceMapTransform);if(z.iridescenceThicknessMap)N.iridescenceThicknessMap.value=z.iridescenceThicknessMap,Q(z.iridescenceThicknessMap,N.iridescenceThicknessMapTransform)}if(z.transmission>0){if(N.transmission.value=z.transmission,N.transmissionSamplerMap.value=_.texture,N.transmissionSamplerSize.value.set(_.width,_.height),z.transmissionMap)N.transmissionMap.value=z.transmissionMap,Q(z.transmissionMap,N.transmissionMapTransform);if(N.thickness.value=z.thickness,z.thicknessMap)N.thicknessMap.value=z.thicknessMap,Q(z.thicknessMap,N.thicknessMapTransform);N.attenuationDistance.value=z.attenuationDistance,N.attenuationColor.value.copy(z.attenuationColor)}if(z.anisotropy>0){if(N.anisotropyVector.value.set(z.anisotropy*Math.cos(z.anisotropyRotation),z.anisotropy*Math.sin(z.anisotropyRotation)),z.anisotropyMap)N.anisotropyMap.value=z.anisotropyMap,Q(z.anisotropyMap,N.anisotropyMapTransform)}if(N.specularIntensity.value=z.specularIntensity,N.specularColor.value.copy(z.specularColor),z.specularColorMap)N.specularColorMap.value=z.specularColorMap,Q(z.specularColorMap,N.specularColorMapTransform);if(z.specularIntensityMap)N.specularIntensityMap.value=z.specularIntensityMap,Q(z.specularIntensityMap,N.specularIntensityMapTransform)}function D(N,z){if(z.matcap)N.matcap.value=z.matcap}function M(N,z){let _=J.get(z).light;N.referencePosition.value.setFromMatrixPosition(_.matrixWorld),N.nearDistance.value=_.shadow.camera.near,N.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:X}}function k2($,J,Q,Z){let X={},K={},W=[],Y=$.getParameter($.MAX_UNIFORM_BUFFER_BINDINGS);function G(_,R){let L=R.program;Z.uniformBlockBinding(_,L)}function H(_,R){let L=X[_.id];if(L===void 0)D(_),L=U(_),X[_.id]=L,_.addEventListener("dispose",N);let P=R.program;Z.updateUBOMapping(_,P);let A=J.render.frame;if(K[_.id]!==A)V(_),K[_.id]=A}function U(_){let R=q();_.__bindingPointIndex=R;let L=$.createBuffer(),P=_.__size,A=_.usage;return $.bindBuffer($.UNIFORM_BUFFER,L),$.bufferData($.UNIFORM_BUFFER,P,A),$.bindBuffer($.UNIFORM_BUFFER,null),$.bindBufferBase($.UNIFORM_BUFFER,R,L),L}function q(){for(let _=0;_<Y;_++)if(W.indexOf(_)===-1)return W.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(_){let R=X[_.id],L=_.uniforms,P=_.__cache;$.bindBuffer($.UNIFORM_BUFFER,R);for(let A=0,k=L.length;A<k;A++){let x=Array.isArray(L[A])?L[A]:[L[A]];for(let E=0,O=x.length;E<O;E++){let I=x[E];if(F(I,A,E,P)===!0){let j=I.__offset,v=Array.isArray(I.value)?I.value:[I.value],h=0;for(let m=0;m<v.length;m++){let d=v[m],a=M(d);if(typeof d==="number"||typeof d==="boolean")I.__data[0]=d,$.bufferSubData($.UNIFORM_BUFFER,j+h,I.__data);else if(d.isMatrix3)I.__data[0]=d.elements[0],I.__data[1]=d.elements[1],I.__data[2]=d.elements[2],I.__data[3]=0,I.__data[4]=d.elements[3],I.__data[5]=d.elements[4],I.__data[6]=d.elements[5],I.__data[7]=0,I.__data[8]=d.elements[6],I.__data[9]=d.elements[7],I.__data[10]=d.elements[8],I.__data[11]=0;else d.toArray(I.__data,h),h+=a.storage/Float32Array.BYTES_PER_ELEMENT}$.bufferSubData($.UNIFORM_BUFFER,j,I.__data)}}}$.bindBuffer($.UNIFORM_BUFFER,null)}function F(_,R,L,P){let A=_.value,k=R+"_"+L;if(P[k]===void 0){if(typeof A==="number"||typeof A==="boolean")P[k]=A;else P[k]=A.clone();return!0}else{let x=P[k];if(typeof A==="number"||typeof A==="boolean"){if(x!==A)return P[k]=A,!0}else if(x.equals(A)===!1)return x.copy(A),!0}return!1}function D(_){let R=_.uniforms,L=0,P=16;for(let k=0,x=R.length;k<x;k++){let E=Array.isArray(R[k])?R[k]:[R[k]];for(let O=0,I=E.length;O<I;O++){let j=E[O],v=Array.isArray(j.value)?j.value:[j.value];for(let h=0,m=v.length;h<m;h++){let d=v[h],a=M(d),g=L%P,Y0=g%a.boundary,t=g+Y0;if(L+=Y0,t!==0&&P-t<a.storage)L+=P-t;j.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=L,L+=a.storage}}}let A=L%P;if(A>0)L+=P-A;return _.__size=L,_.__cache={},this}function M(_){let R={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")R.boundary=4,R.storage=4;else if(_.isVector2)R.boundary=8,R.storage=8;else if(_.isVector3||_.isColor)R.boundary=16,R.storage=12;else if(_.isVector4)R.boundary=16,R.storage=16;else if(_.isMatrix3)R.boundary=48,R.storage=48;else if(_.isMatrix4)R.boundary=64,R.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return R}function N(_){let R=_.target;R.removeEventListener("dispose",N);let L=W.indexOf(R.__bindingPointIndex);W.splice(L,1),$.deleteBuffer(X[R.id]),delete X[R.id],delete K[R.id]}function z(){for(let _ in X)$.deleteBuffer(X[_]);W=[],X={},K={}}return{bind:G,update:H,dispose:z}}class n7{constructor($={}){let{canvas:J=xZ(),context:Q=null,depth:Z=!0,stencil:X=!1,alpha:K=!1,antialias:W=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:G=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:U=!1,reverseDepthBuffer:q=!1}=$;this.isWebGLRenderer=!0;let V;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");V=Q.getContextAttributes().alpha}else V=K;let F=new Uint32Array(4),D=new Int32Array(4),M=null,N=null,z=[],_=[];this.domElement=J,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let R=this,L=!1,P=0,A=0,k=null,x=-1,E=null,O=new t0,I=new t0,j=null,v=new N0(0),h=0,m=J.width,d=J.height,a=1,g=null,Y0=null,t=new t0(0,0,m,d),G0=new t0(0,0,m,d),B0=!1,c=new C4,Q0=!1,k0=!1,E0=new $1,q0=new $1,j0=new C,h0=new t0,y0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},r=!1;function X0(){return k===null?a:1}let S=Q;function C0(w,f){return J.getContext(w,f)}try{let w={alpha:!0,depth:Z,stencil:X,antialias:W,premultipliedAlpha:Y,preserveDrawingBuffer:G,powerPreference:H,failIfMajorPerformanceCaveat:U};if("setAttribute"in J)J.setAttribute("data-engine","three.js r170");if(J.addEventListener("webglcontextlost",s,!1),J.addEventListener("webglcontextrestored",e,!1),J.addEventListener("webglcontextcreationerror",O0,!1),S===null){if(S=C0("webgl2",w),S===null)if(C0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let K0,A0,Z0,f0,R0,w0,T,B,p,i,$0,n,x0,F0,z0,p0,H0,_0,i0,v0,L0,m0,n0,N1;function b(){if(K0=new uW(S),K0.init(),m0=new E2(S,K0),A0=new vW(S,K0,$,m0),Z0=new R2(S,K0),A0.reverseDepthBuffer&&q)Z0.buffers.depth.setReversed(!0);f0=new nW(S),R0=new K2,w0=new B2(S,K0,Z0,R0,A0,m0,f0),T=new pW(R),B=new lW(R),p=new eZ(S),n0=new yW(S,p),i=new dW(S,p,f0,n0),$0=new oW(S,i,p,f0),i0=new iW(S,A0,w0),p0=new hW(R0),n=new X2(R,T,B,K0,A0,n0,p0),x0=new A2(R,R0),F0=new Y2,z0=new F2(K0),_0=new jW(R,T,B,Z0,$0,V,Y),H0=new D2(R,$0,A0),N1=new k2(S,f0,A0,Z0),v0=new fW(S,K0,f0),L0=new cW(S,K0,f0),f0.programs=n.programs,R.capabilities=A0,R.extensions=K0,R.properties=R0,R.renderLists=F0,R.shadowMap=H0,R.state=Z0,R.info=f0}b();let W0=new QQ(R,S);this.xr=W0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let w=K0.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=K0.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(w){if(w===void 0)return;a=w,this.setSize(m,d,!1)},this.getSize=function(w){return w.set(m,d)},this.setSize=function(w,f,l=!0){if(W0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(m=w,d=f,J.width=Math.floor(w*a),J.height=Math.floor(f*a),l===!0)J.style.width=w+"px",J.style.height=f+"px";this.setViewport(0,0,w,f)},this.getDrawingBufferSize=function(w){return w.set(m*a,d*a).floor()},this.setDrawingBufferSize=function(w,f,l){m=w,d=f,a=l,J.width=Math.floor(w*l),J.height=Math.floor(f*l),this.setViewport(0,0,w,f)},this.getCurrentViewport=function(w){return w.copy(O)},this.getViewport=function(w){return w.copy(t)},this.setViewport=function(w,f,l,u){if(w.isVector4)t.set(w.x,w.y,w.z,w.w);else t.set(w,f,l,u);Z0.viewport(O.copy(t).multiplyScalar(a).round())},this.getScissor=function(w){return w.copy(G0)},this.setScissor=function(w,f,l,u){if(w.isVector4)G0.set(w.x,w.y,w.z,w.w);else G0.set(w,f,l,u);Z0.scissor(I.copy(G0).multiplyScalar(a).round())},this.getScissorTest=function(){return B0},this.setScissorTest=function(w){Z0.setScissorTest(B0=w)},this.setOpaqueSort=function(w){g=w},this.setTransparentSort=function(w){Y0=w},this.getClearColor=function(w){return w.copy(_0.getClearColor())},this.setClearColor=function(){_0.setClearColor.apply(_0,arguments)},this.getClearAlpha=function(){return _0.getClearAlpha()},this.setClearAlpha=function(){_0.setClearAlpha.apply(_0,arguments)},this.clear=function(w=!0,f=!0,l=!0){let u=0;if(w){let y=!1;if(k!==null){let U0=k.texture.format;y=U0===1033||U0===1031||U0===1029}if(y){let U0=k.texture.type,M0=U0===1009||U0===1014||U0===1012||U0===1020||U0===1017||U0===1018,I0=_0.getClearColor(),T0=_0.getClearAlpha(),g0=I0.r,l0=I0.g,S0=I0.b;if(M0)F[0]=g0,F[1]=l0,F[2]=S0,F[3]=T0,S.clearBufferuiv(S.COLOR,0,F);else D[0]=g0,D[1]=l0,D[2]=S0,D[3]=T0,S.clearBufferiv(S.COLOR,0,D)}else u|=S.COLOR_BUFFER_BIT}if(f)u|=S.DEPTH_BUFFER_BIT;if(l)u|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);S.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){J.removeEventListener("webglcontextlost",s,!1),J.removeEventListener("webglcontextrestored",e,!1),J.removeEventListener("webglcontextcreationerror",O0,!1),F0.dispose(),z0.dispose(),R0.dispose(),T.dispose(),B.dispose(),$0.dispose(),n0.dispose(),N1.dispose(),n.dispose(),W0.dispose(),W0.removeEventListener("sessionstart",N6),W0.removeEventListener("sessionend",i9),r6.stop()};function s(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function e(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=f0.autoReset,f=H0.enabled,l=H0.autoUpdate,u=H0.needsUpdate,y=H0.type;b(),f0.autoReset=w,H0.enabled=f,H0.autoUpdate=l,H0.needsUpdate=u,H0.type=y}function O0(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function D0(w){let f=w.target;f.removeEventListener("dispose",D0),d0(f)}function d0(w){M1(w),R0.remove(w)}function M1(w){let f=R0.get(w).programs;if(f!==void 0){if(f.forEach(function(l){n.releaseProgram(l)}),w.isShaderMaterial)n.releaseShaderCache(w)}}this.renderBufferDirect=function(w,f,l,u,y,U0){if(f===null)f=y0;let M0=y.isMesh&&y.matrixWorld.determinant()<0,I0=HZ(w,f,l,u,y);Z0.setMaterial(u,M0);let T0=l.index,g0=1;if(u.wireframe===!0){if(T0=i.getWireframeAttribute(l),T0===void 0)return;g0=2}let l0=l.drawRange,S0=l.attributes.position,e0=l0.start*g0,U1=(l0.start+l0.count)*g0;if(U0!==null)e0=Math.max(e0,U0.start*g0),U1=Math.min(U1,(U0.start+U0.count)*g0);if(T0!==null)e0=Math.max(e0,0),U1=Math.min(U1,T0.count);else if(S0!==void 0&&S0!==null)e0=Math.max(e0,0),U1=Math.min(U1,S0.count);let V1=U1-e0;if(V1<0||V1===1/0)return;n0.setup(y,u,I0,l,T0);let u1,X1=v0;if(T0!==null)u1=p.get(T0),X1=L0,X1.setIndex(u1);if(y.isMesh)if(u.wireframe===!0)Z0.setLineWidth(u.wireframeLinewidth*X0()),X1.setMode(S.LINES);else X1.setMode(S.TRIANGLES);else if(y.isLine){let P0=u.linewidth;if(P0===void 0)P0=1;if(Z0.setLineWidth(P0*X0()),y.isLineSegments)X1.setMode(S.LINES);else if(y.isLineLoop)X1.setMode(S.LINE_LOOP);else X1.setMode(S.LINE_STRIP)}else if(y.isPoints)X1.setMode(S.POINTS);else if(y.isSprite)X1.setMode(S.TRIANGLES);if(y.isBatchedMesh)if(y._multiDrawInstances!==null)X1.renderMultiDrawInstances(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount,y._multiDrawInstances);else if(!K0.get("WEBGL_multi_draw")){let{_multiDrawStarts:P0,_multiDrawCounts:C6,_multiDrawCount:K1}=y,K6=T0?p.get(T0).bytesPerElement:1,D8=R0.get(u).currentProgram.getUniforms();for(let n1=0;n1<K1;n1++)D8.setValue(S,"_gl_DrawID",n1),X1.render(P0[n1]/K6,C6[n1])}else X1.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else if(y.isInstancedMesh)X1.renderInstances(e0,V1,y.count);else if(l.isInstancedBufferGeometry){let P0=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,C6=Math.min(l.instanceCount,P0);X1.renderInstances(e0,V1,C6)}else X1.render(e0,V1)};function T1(w,f,l){if(w.transparent===!0&&w.side===2&&w.forceSinglePass===!1)w.side=1,w.needsUpdate=!0,j5(w,f,l),w.side=0,w.needsUpdate=!0,j5(w,f,l),w.side=2;else j5(w,f,l)}this.compile=function(w,f,l=null){if(l===null)l=w;if(N=z0.get(l),N.init(f),_.push(N),l.traverseVisible(function(y){if(y.isLight&&y.layers.test(f.layers)){if(N.pushLight(y),y.castShadow)N.pushShadow(y)}}),w!==l)w.traverseVisible(function(y){if(y.isLight&&y.layers.test(f.layers)){if(N.pushLight(y),y.castShadow)N.pushShadow(y)}});N.setupLights();let u=new Set;return w.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;let U0=y.material;if(U0)if(Array.isArray(U0))for(let M0=0;M0<U0.length;M0++){let I0=U0[M0];T1(I0,l,y),u.add(I0)}else T1(U0,l,y),u.add(U0)}),_.pop(),N=null,u},this.compileAsync=function(w,f,l=null){let u=this.compile(w,f,l);return new Promise((y)=>{function U0(){if(u.forEach(function(M0){if(R0.get(M0).currentProgram.isReady())u.delete(M0)}),u.size===0){y(w);return}setTimeout(U0,10)}if(K0.get("KHR_parallel_shader_compile")!==null)U0();else setTimeout(U0,10)})};let Z1=null;function _6(w){if(Z1)Z1(w)}function N6(){r6.stop()}function i9(){r6.start()}let r6=new lJ;if(r6.setAnimationLoop(_6),typeof self<"u")r6.setContext(self);this.setAnimationLoop=function(w){Z1=w,W0.setAnimationLoop(w),w===null?r6.stop():r6.start()},W0.addEventListener("sessionstart",N6),W0.addEventListener("sessionend",i9),this.render=function(w,f){if(f!==void 0&&f.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(W0.enabled===!0&&W0.isPresenting===!0){if(W0.cameraAutoUpdate===!0)W0.updateCamera(f);f=W0.getCamera()}if(w.isScene===!0)w.onBeforeRender(R,w,f,k);if(N=z0.get(w,_.length),N.init(f),_.push(N),q0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),c.setFromProjectionMatrix(q0),k0=this.localClippingEnabled,Q0=p0.init(this.clippingPlanes,k0),M=F0.get(w,z.length),M.init(),z.push(M),W0.enabled===!0&&W0.isPresenting===!0){let U0=R.xr.getDepthSensingMesh();if(U0!==null)c4(U0,f,-1/0,R.sortObjects)}if(c4(w,f,0,R.sortObjects),M.finish(),R.sortObjects===!0)M.sort(g,Y0);if(r=W0.enabled===!1||W0.isPresenting===!1||W0.hasDepthSensing()===!1,r)_0.addToRenderList(M,w);if(this.info.render.frame++,Q0===!0)p0.beginShadows();let l=N.state.shadowsArray;if(H0.render(l,w,f),Q0===!0)p0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:u,transmissive:y}=M;if(N.setupLights(),f.isArrayCamera){let U0=f.cameras;if(y.length>0)for(let M0=0,I0=U0.length;M0<I0;M0++){let T0=U0[M0];s9(u,y,w,T0)}if(r)_0.render(w);for(let M0=0,I0=U0.length;M0<I0;M0++){let T0=U0[M0];o9(M,w,T0,T0.viewport)}}else{if(y.length>0)s9(u,y,w,f);if(r)_0.render(w);o9(M,w,f)}if(k!==null)w0.updateMultisampleRenderTarget(k),w0.updateRenderTargetMipmap(k);if(w.isScene===!0)w.onAfterRender(R,w,f);if(n0.resetDefaultState(),x=-1,E=null,_.pop(),_.length>0){if(N=_[_.length-1],Q0===!0)p0.setGlobalState(R.clippingPlanes,N.state.camera)}else N=null;if(z.pop(),z.length>0)M=z[z.length-1];else M=null};function c4(w,f,l,u){if(w.visible===!1)return;if(w.layers.test(f.layers)){if(w.isGroup)l=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(f)}else if(w.isLight){if(N.pushLight(w),w.castShadow)N.pushShadow(w)}else if(w.isSprite){if(!w.frustumCulled||c.intersectsSprite(w)){if(u)h0.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q0);let M0=$0.update(w),I0=w.material;if(I0.visible)M.push(w,M0,I0,l,h0.z,null)}}else if(w.isMesh||w.isLine||w.isPoints){if(!w.frustumCulled||c.intersectsObject(w)){let M0=$0.update(w),I0=w.material;if(u){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();h0.copy(w.boundingSphere.center)}else{if(M0.boundingSphere===null)M0.computeBoundingSphere();h0.copy(M0.boundingSphere.center)}h0.applyMatrix4(w.matrixWorld).applyMatrix4(q0)}if(Array.isArray(I0)){let T0=M0.groups;for(let g0=0,l0=T0.length;g0<l0;g0++){let S0=T0[g0],e0=I0[S0.materialIndex];if(e0&&e0.visible)M.push(w,M0,e0,l,h0.z,S0)}}else if(I0.visible)M.push(w,M0,I0,l,h0.z,null)}}}let U0=w.children;for(let M0=0,I0=U0.length;M0<I0;M0++)c4(U0[M0],f,l,u)}function o9(w,f,l,u){let{opaque:y,transmissive:U0,transparent:M0}=w;if(N.setupLightsView(l),Q0===!0)p0.setGlobalState(R.clippingPlanes,l);if(u)Z0.viewport(O.copy(u));if(y.length>0)b5(y,f,l);if(U0.length>0)b5(U0,f,l);if(M0.length>0)b5(M0,f,l);Z0.buffers.depth.setTest(!0),Z0.buffers.depth.setMask(!0),Z0.buffers.color.setMask(!0),Z0.setPolygonOffset(!1)}function s9(w,f,l,u){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[u.id]===void 0)N.state.transmissionRenderTarget[u.id]=new f1(1,1,{generateMipmaps:!0,type:K0.has("EXT_color_buffer_half_float")||K0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:X,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:a0.workingColorSpace});let U0=N.state.transmissionRenderTarget[u.id],M0=u.viewport||O;U0.setSize(M0.z,M0.w);let I0=R.getRenderTarget();if(R.setRenderTarget(U0),R.getClearColor(v),h=R.getClearAlpha(),h<1)R.setClearColor(16777215,0.5);if(R.clear(),r)_0.render(l);let T0=R.toneMapping;R.toneMapping=0;let g0=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(N.setupLightsView(u),Q0===!0)p0.setGlobalState(R.clippingPlanes,u);if(b5(w,l,u),w0.updateMultisampleRenderTarget(U0),w0.updateRenderTargetMipmap(U0),K0.has("WEBGL_multisampled_render_to_texture")===!1){let l0=!1;for(let S0=0,e0=f.length;S0<e0;S0++){let U1=f[S0],V1=U1.object,u1=U1.geometry,X1=U1.material,P0=U1.group;if(X1.side===2&&V1.layers.test(u.layers)){let C6=X1.side;X1.side=1,X1.needsUpdate=!0,a9(V1,l,u,u1,X1,P0),X1.side=C6,X1.needsUpdate=!0,l0=!0}}if(l0===!0)w0.updateMultisampleRenderTarget(U0),w0.updateRenderTargetMipmap(U0)}if(R.setRenderTarget(I0),R.setClearColor(v,h),g0!==void 0)u.viewport=g0;R.toneMapping=T0}function b5(w,f,l){let u=f.isScene===!0?f.overrideMaterial:null;for(let y=0,U0=w.length;y<U0;y++){let M0=w[y],I0=M0.object,T0=M0.geometry,g0=u===null?M0.material:u,l0=M0.group;if(I0.layers.test(l.layers))a9(I0,f,l,T0,g0,l0)}}function a9(w,f,l,u,y,U0){if(w.onBeforeRender(R,f,l,u,y,U0),w.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),y.onBeforeRender(R,f,l,u,w,U0),y.transparent===!0&&y.side===2&&y.forceSinglePass===!1)y.side=1,y.needsUpdate=!0,R.renderBufferDirect(l,f,u,y,w,U0),y.side=0,y.needsUpdate=!0,R.renderBufferDirect(l,f,u,y,w,U0),y.side=2;else R.renderBufferDirect(l,f,u,y,w,U0);w.onAfterRender(R,f,l,u,y,U0)}function j5(w,f,l){if(f.isScene!==!0)f=y0;let u=R0.get(w),y=N.state.lights,U0=N.state.shadowsArray,M0=y.state.version,I0=n.getParameters(w,y.state,U0,f,l),T0=n.getProgramCacheKey(I0),g0=u.programs;if(u.environment=w.isMeshStandardMaterial?f.environment:null,u.fog=f.fog,u.envMap=(w.isMeshStandardMaterial?B:T).get(w.envMap||u.environment),u.envMapRotation=u.environment!==null&&w.envMap===null?f.environmentRotation:w.envMapRotation,g0===void 0)w.addEventListener("dispose",D0),g0=new Map,u.programs=g0;let l0=g0.get(T0);if(l0!==void 0){if(u.currentProgram===l0&&u.lightsStateVersion===M0)return t9(w,I0),l0}else I0.uniforms=n.getUniforms(w),w.onBeforeCompile(I0,R),l0=n.acquireProgram(I0,T0),g0.set(T0,l0),u.uniforms=I0.uniforms;let S0=u.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)S0.clippingPlanes=p0.uniform;if(t9(w,I0),u.needsLights=qZ(w),u.lightsStateVersion=M0,u.needsLights)S0.ambientLightColor.value=y.state.ambient,S0.lightProbe.value=y.state.probe,S0.directionalLights.value=y.state.directional,S0.directionalLightShadows.value=y.state.directionalShadow,S0.spotLights.value=y.state.spot,S0.spotLightShadows.value=y.state.spotShadow,S0.rectAreaLights.value=y.state.rectArea,S0.ltc_1.value=y.state.rectAreaLTC1,S0.ltc_2.value=y.state.rectAreaLTC2,S0.pointLights.value=y.state.point,S0.pointLightShadows.value=y.state.pointShadow,S0.hemisphereLights.value=y.state.hemi,S0.directionalShadowMap.value=y.state.directionalShadowMap,S0.directionalShadowMatrix.value=y.state.directionalShadowMatrix,S0.spotShadowMap.value=y.state.spotShadowMap,S0.spotLightMatrix.value=y.state.spotLightMatrix,S0.spotLightMap.value=y.state.spotLightMap,S0.pointShadowMap.value=y.state.pointShadowMap,S0.pointShadowMatrix.value=y.state.pointShadowMatrix;return u.currentProgram=l0,u.uniformsList=null,l0}function r9(w){if(w.uniformsList===null){let f=w.currentProgram.getUniforms();w.uniformsList=V5.seqWithValue(f.seq,w.uniforms)}return w.uniformsList}function t9(w,f){let l=R0.get(w);l.outputColorSpace=f.outputColorSpace,l.batching=f.batching,l.batchingColor=f.batchingColor,l.instancing=f.instancing,l.instancingColor=f.instancingColor,l.instancingMorph=f.instancingMorph,l.skinning=f.skinning,l.morphTargets=f.morphTargets,l.morphNormals=f.morphNormals,l.morphColors=f.morphColors,l.morphTargetsCount=f.morphTargetsCount,l.numClippingPlanes=f.numClippingPlanes,l.numIntersection=f.numClipIntersection,l.vertexAlphas=f.vertexAlphas,l.vertexTangents=f.vertexTangents,l.toneMapping=f.toneMapping}function HZ(w,f,l,u,y){if(f.isScene!==!0)f=y0;w0.resetTextureUnits();let U0=f.fog,M0=u.isMeshStandardMaterial?f.environment:null,I0=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:"srgb-linear",T0=(u.isMeshStandardMaterial?B:T).get(u.envMap||M0),g0=u.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,l0=!!l.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),S0=!!l.morphAttributes.position,e0=!!l.morphAttributes.normal,U1=!!l.morphAttributes.color,V1=0;if(u.toneMapped){if(k===null||k.isXRRenderTarget===!0)V1=R.toneMapping}let u1=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,X1=u1!==void 0?u1.length:0,P0=R0.get(u),C6=N.state.lights;if(Q0===!0){if(k0===!0||w!==E){let t1=w===E&&u.id===x;p0.setState(u,w,t1)}}let K1=!1;if(u.version===P0.__version){if(P0.needsLights&&P0.lightsStateVersion!==C6.state.version)K1=!0;else if(P0.outputColorSpace!==I0)K1=!0;else if(y.isBatchedMesh&&P0.batching===!1)K1=!0;else if(!y.isBatchedMesh&&P0.batching===!0)K1=!0;else if(y.isBatchedMesh&&P0.batchingColor===!0&&y.colorTexture===null)K1=!0;else if(y.isBatchedMesh&&P0.batchingColor===!1&&y.colorTexture!==null)K1=!0;else if(y.isInstancedMesh&&P0.instancing===!1)K1=!0;else if(!y.isInstancedMesh&&P0.instancing===!0)K1=!0;else if(y.isSkinnedMesh&&P0.skinning===!1)K1=!0;else if(!y.isSkinnedMesh&&P0.skinning===!0)K1=!0;else if(y.isInstancedMesh&&P0.instancingColor===!0&&y.instanceColor===null)K1=!0;else if(y.isInstancedMesh&&P0.instancingColor===!1&&y.instanceColor!==null)K1=!0;else if(y.isInstancedMesh&&P0.instancingMorph===!0&&y.morphTexture===null)K1=!0;else if(y.isInstancedMesh&&P0.instancingMorph===!1&&y.morphTexture!==null)K1=!0;else if(P0.envMap!==T0)K1=!0;else if(u.fog===!0&&P0.fog!==U0)K1=!0;else if(P0.numClippingPlanes!==void 0&&(P0.numClippingPlanes!==p0.numPlanes||P0.numIntersection!==p0.numIntersection))K1=!0;else if(P0.vertexAlphas!==g0)K1=!0;else if(P0.vertexTangents!==l0)K1=!0;else if(P0.morphTargets!==S0)K1=!0;else if(P0.morphNormals!==e0)K1=!0;else if(P0.morphColors!==U1)K1=!0;else if(P0.toneMapping!==V1)K1=!0;else if(P0.morphTargetsCount!==X1)K1=!0}else K1=!0,P0.__version=u.version;let K6=P0.currentProgram;if(K1===!0)K6=j5(u,f,y);let D8=!1,n1=!1,t8=!1,F1=K6.getUniforms(),z6=P0.uniforms;if(Z0.useProgram(K6.program))D8=!0,n1=!0,t8=!0;if(u.id!==x)x=u.id,n1=!0;if(D8||E!==w){if(Z0.buffers.depth.getReversed())E0.copy(w.projectionMatrix),jZ(E0),yZ(E0),F1.setValue(S,"projectionMatrix",E0);else F1.setValue(S,"projectionMatrix",w.projectionMatrix);F1.setValue(S,"viewMatrix",w.matrixWorldInverse);let y6=F1.map.cameraPosition;if(y6!==void 0)y6.setValue(S,j0.setFromMatrixPosition(w.matrixWorld));if(A0.logarithmicDepthBuffer)F1.setValue(S,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)F1.setValue(S,"isOrthographic",w.isOrthographicCamera===!0);if(E!==w)E=w,n1=!0,t8=!0}if(y.isSkinnedMesh){F1.setOptional(S,y,"bindMatrix"),F1.setOptional(S,y,"bindMatrixInverse");let t1=y.skeleton;if(t1){if(t1.boneTexture===null)t1.computeBoneTexture();F1.setValue(S,"boneTexture",t1.boneTexture,w0)}}if(y.isBatchedMesh){if(F1.setOptional(S,y,"batchingTexture"),F1.setValue(S,"batchingTexture",y._matricesTexture,w0),F1.setOptional(S,y,"batchingIdTexture"),F1.setValue(S,"batchingIdTexture",y._indirectTexture,w0),F1.setOptional(S,y,"batchingColorTexture"),y._colorsTexture!==null)F1.setValue(S,"batchingColorTexture",y._colorsTexture,w0)}let e8=l.morphAttributes;if(e8.position!==void 0||e8.normal!==void 0||e8.color!==void 0)i0.update(y,l,K6);if(n1||P0.receiveShadow!==y.receiveShadow)P0.receiveShadow=y.receiveShadow,F1.setValue(S,"receiveShadow",y.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)z6.envMap.value=T0,z6.flipEnvMap.value=T0.isCubeTexture&&T0.isRenderTargetTexture===!1?-1:1;if(u.isMeshStandardMaterial&&u.envMap===null&&f.environment!==null)z6.envMapIntensity.value=f.environmentIntensity;if(n1){if(F1.setValue(S,"toneMappingExposure",R.toneMappingExposure),P0.needsLights)UZ(z6,t8);if(U0&&u.fog===!0)x0.refreshFogUniforms(z6,U0);x0.refreshMaterialUniforms(z6,u,a,d,N.state.transmissionRenderTarget[w.id]),V5.upload(S,r9(P0),z6,w0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)V5.upload(S,r9(P0),z6,w0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)F1.setValue(S,"center",y.center);if(F1.setValue(S,"modelViewMatrix",y.modelViewMatrix),F1.setValue(S,"normalMatrix",y.normalMatrix),F1.setValue(S,"modelMatrix",y.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let t1=u.uniformsGroups;for(let y6=0,f6=t1.length;y6<f6;y6++){let e9=t1[y6];N1.update(e9,K6),N1.bind(e9,K6)}}return K6}function UZ(w,f){w.ambientLightColor.needsUpdate=f,w.lightProbe.needsUpdate=f,w.directionalLights.needsUpdate=f,w.directionalLightShadows.needsUpdate=f,w.pointLights.needsUpdate=f,w.pointLightShadows.needsUpdate=f,w.spotLights.needsUpdate=f,w.spotLightShadows.needsUpdate=f,w.rectAreaLights.needsUpdate=f,w.hemisphereLights.needsUpdate=f}function qZ(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}if(this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,f,l){R0.get(w.texture).__webglTexture=f,R0.get(w.depthTexture).__webglTexture=l;let u=R0.get(w);if(u.__hasExternalTextures=!0,u.__autoAllocateDepthBuffer=l===void 0,!u.__autoAllocateDepthBuffer){if(K0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(w,f){let l=R0.get(w);l.__webglFramebuffer=f,l.__useDefaultFramebuffer=f===void 0},this.setRenderTarget=function(w,f=0,l=0){k=w,P=f,A=l;let u=!0,y=null,U0=!1,M0=!1;if(w){let T0=R0.get(w);if(T0.__useDefaultFramebuffer!==void 0)Z0.bindFramebuffer(S.FRAMEBUFFER,null),u=!1;else if(T0.__webglFramebuffer===void 0)w0.setupRenderTarget(w);else if(T0.__hasExternalTextures)w0.rebindTextures(w,R0.get(w.texture).__webglTexture,R0.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let S0=w.depthTexture;if(T0.__boundDepthTexture!==S0){if(S0!==null&&R0.has(S0)&&(w.width!==S0.image.width||w.height!==S0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w0.setupDepthRenderbuffer(w)}}let g0=w.texture;if(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)M0=!0;let l0=R0.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(l0[f]))y=l0[f][l];else y=l0[f];U0=!0}else if(w.samples>0&&w0.useMultisampledRTT(w)===!1)y=R0.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(l0))y=l0[l];else y=l0;O.copy(w.viewport),I.copy(w.scissor),j=w.scissorTest}else O.copy(t).multiplyScalar(a).floor(),I.copy(G0).multiplyScalar(a).floor(),j=B0;if(Z0.bindFramebuffer(S.FRAMEBUFFER,y)&&u)Z0.drawBuffers(w,y);if(Z0.viewport(O),Z0.scissor(I),Z0.setScissorTest(j),U0){let T0=R0.get(w.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+f,T0.__webglTexture,l)}else if(M0){let T0=R0.get(w.texture),g0=f||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,T0.__webglTexture,l||0,g0)}x=-1},this.readRenderTargetPixels=function(w,f,l,u,y,U0,M0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I0=R0.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&M0!==void 0)I0=I0[M0];if(I0){Z0.bindFramebuffer(S.FRAMEBUFFER,I0);try{let T0=w.texture,g0=T0.format,l0=T0.type;if(!A0.textureFormatReadable(g0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A0.textureTypeReadable(l0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=w.width-u&&(l>=0&&l<=w.height-y))S.readPixels(f,l,u,y,m0.convert(g0),m0.convert(l0),U0)}finally{let T0=k!==null?R0.get(k).__webglFramebuffer:null;Z0.bindFramebuffer(S.FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(w,f,l,u,y,U0,M0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I0=R0.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&M0!==void 0)I0=I0[M0];if(I0){let T0=w.texture,g0=T0.format,l0=T0.type;if(!A0.textureFormatReadable(g0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A0.textureTypeReadable(l0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(f>=0&&f<=w.width-u&&(l>=0&&l<=w.height-y)){Z0.bindFramebuffer(S.FRAMEBUFFER,I0);let S0=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,S0),S.bufferData(S.PIXEL_PACK_BUFFER,U0.byteLength,S.STREAM_READ),S.readPixels(f,l,u,y,m0.convert(g0),m0.convert(l0),0);let e0=k!==null?R0.get(k).__webglFramebuffer:null;Z0.bindFramebuffer(S.FRAMEBUFFER,e0);let U1=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await bZ(S,U1,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,S0),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,U0),S.deleteBuffer(S0),S.deleteSync(U1),U0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,f=null,l=0){if(w.isTexture!==!0)G5("WebGLRenderer: copyFramebufferToTexture function signature has changed."),f=arguments[0]||null,w=arguments[1];let u=Math.pow(2,-l),y=Math.floor(w.image.width*u),U0=Math.floor(w.image.height*u),M0=f!==null?f.x:0,I0=f!==null?f.y:0;w0.setTexture2D(w,0),S.copyTexSubImage2D(S.TEXTURE_2D,l,0,0,M0,I0,y,U0),Z0.unbindTexture()},this.copyTextureToTexture=function(w,f,l=null,u=null,y=0){if(w.isTexture!==!0)G5("WebGLRenderer: copyTextureToTexture function signature has changed."),u=arguments[0]||null,w=arguments[1],f=arguments[2],y=arguments[3]||0,l=null;let U0,M0,I0,T0,g0,l0,S0,e0,U1,V1=w.isCompressedTexture?w.mipmaps[y]:w.image;if(l!==null)U0=l.max.x-l.min.x,M0=l.max.y-l.min.y,I0=l.isBox3?l.max.z-l.min.z:1,T0=l.min.x,g0=l.min.y,l0=l.isBox3?l.min.z:0;else U0=V1.width,M0=V1.height,I0=V1.depth||1,T0=0,g0=0,l0=0;if(u!==null)S0=u.x,e0=u.y,U1=u.z;else S0=0,e0=0,U1=0;let u1=m0.convert(f.format),X1=m0.convert(f.type),P0;if(f.isData3DTexture)w0.setTexture3D(f,0),P0=S.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)w0.setTexture2DArray(f,0),P0=S.TEXTURE_2D_ARRAY;else w0.setTexture2D(f,0),P0=S.TEXTURE_2D;S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,f.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,f.unpackAlignment);let C6=S.getParameter(S.UNPACK_ROW_LENGTH),K1=S.getParameter(S.UNPACK_IMAGE_HEIGHT),K6=S.getParameter(S.UNPACK_SKIP_PIXELS),D8=S.getParameter(S.UNPACK_SKIP_ROWS),n1=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,V1.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,V1.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,T0),S.pixelStorei(S.UNPACK_SKIP_ROWS,g0),S.pixelStorei(S.UNPACK_SKIP_IMAGES,l0);let t8=w.isDataArrayTexture||w.isData3DTexture,F1=f.isDataArrayTexture||f.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let z6=R0.get(w),e8=R0.get(f),t1=R0.get(z6.__renderTarget),y6=R0.get(e8.__renderTarget);Z0.bindFramebuffer(S.READ_FRAMEBUFFER,t1.__webglFramebuffer),Z0.bindFramebuffer(S.DRAW_FRAMEBUFFER,y6.__webglFramebuffer);for(let f6=0;f6<I0;f6++){if(t8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,R0.get(w).__webglTexture,y,l0+f6);if(w.isDepthTexture){if(F1)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,R0.get(f).__webglTexture,y,U1+f6);S.blitFramebuffer(T0,g0,U0,M0,S0,e0,U0,M0,S.DEPTH_BUFFER_BIT,S.NEAREST)}else if(F1)S.copyTexSubImage3D(P0,y,S0,e0,U1+f6,T0,g0,U0,M0);else S.copyTexSubImage2D(P0,y,S0,e0,U1+f6,T0,g0,U0,M0)}Z0.bindFramebuffer(S.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(F1)if(w.isDataTexture||w.isData3DTexture)S.texSubImage3D(P0,y,S0,e0,U1,U0,M0,I0,u1,X1,V1.data);else if(f.isCompressedArrayTexture)S.compressedTexSubImage3D(P0,y,S0,e0,U1,U0,M0,I0,u1,V1.data);else S.texSubImage3D(P0,y,S0,e0,U1,U0,M0,I0,u1,X1,V1);else if(w.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,y,S0,e0,U0,M0,u1,X1,V1.data);else if(w.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,y,S0,e0,V1.width,V1.height,u1,V1.data);else S.texSubImage2D(S.TEXTURE_2D,y,S0,e0,U0,M0,u1,X1,V1);if(S.pixelStorei(S.UNPACK_ROW_LENGTH,C6),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,K1),S.pixelStorei(S.UNPACK_SKIP_PIXELS,K6),S.pixelStorei(S.UNPACK_SKIP_ROWS,D8),S.pixelStorei(S.UNPACK_SKIP_IMAGES,n1),y===0&&f.generateMipmaps)S.generateMipmap(P0);Z0.unbindTexture()},this.copyTextureToTexture3D=function(w,f,l=null,u=null,y=0){if(w.isTexture!==!0)G5("WebGLRenderer: copyTextureToTexture3D function signature has changed."),l=arguments[0]||null,u=arguments[1]||null,w=arguments[2],f=arguments[3],y=arguments[4]||0;return G5('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,f,l,u,y)},this.initRenderTarget=function(w){if(R0.get(w).__webglFramebuffer===void 0)w0.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)w0.setTextureCube(w,0);else if(w.isData3DTexture)w0.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)w0.setTexture2DArray(w,0);else w0.setTexture2D(w,0);Z0.unbindTexture()},this.resetState=function(){P=0,A=0,k=null,Z0.reset(),n0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace($){this._outputColorSpace=$;let J=this.getContext();J.drawingBufferColorspace=a0._getDrawingBufferColorSpace($),J.unpackColorSpace=a0._getUnpackColorSpace()}}class L4{constructor($,J=0.00025){this.isFogExp2=!0,this.name="",this.color=new N0($),this.density=J}clone(){return new L4(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class w5 extends _1{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new s1,this.environmentIntensity=1,this.environmentRotation=new s1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy($,J){if(super.copy($,J),$.background!==null)this.background=$.background.clone();if($.environment!==null)this.environment=$.environment.clone();if($.fog!==null)this.fog=$.fog.clone();if(this.backgroundBlurriness=$.backgroundBlurriness,this.backgroundIntensity=$.backgroundIntensity,this.backgroundRotation.copy($.backgroundRotation),this.environmentIntensity=$.environmentIntensity,this.environmentRotation.copy($.environmentRotation),$.overrideMaterial!==null)this.overrideMaterial=$.overrideMaterial.clone();return this.matrixAutoUpdate=$.matrixAutoUpdate,this}toJSON($){let J=super.toJSON($);if(this.fog!==null)J.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)J.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)J.object.backgroundIntensity=this.backgroundIntensity;if(J.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)J.object.environmentIntensity=this.environmentIntensity;return J.object.environmentRotation=this.environmentRotation.toArray(),J}}class i7 extends x1{constructor($=null,J=1,Q=1,Z,X,K,W,Y,G=1003,H=1003,U,q){super(null,K,W,Y,G,H,Z,X,U,q);this.isDataTexture=!0,this.image={data:$,width:J,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class A4 extends I1{constructor($,J,Q,Z=1){super($,J,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy($){return super.copy($),this.meshPerAttribute=$.meshPerAttribute,this}toJSON(){let $=super.toJSON();return $.meshPerAttribute=this.meshPerAttribute,$.isInstancedBufferAttribute=!0,$}}class l8 extends i6{static get type(){return"LineBasicMaterial"}constructor($){super();this.isLineBasicMaterial=!0,this.color=new N0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.linewidth=$.linewidth,this.linecap=$.linecap,this.linejoin=$.linejoin,this.fog=$.fog,this}}var R4=new C,O4=new C,XJ=new $1,W5=new g8,H4=new p8,w7=new C,KJ=new C;class ZQ extends _1{constructor($=new q1,J=new l8){super();this.isLine=!0,this.type="Line",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[0];for(let Z=1,X=J.count;Z<X;Z++)R4.fromBufferAttribute(J,Z-1),O4.fromBufferAttribute(J,Z),Q[Z]=Q[Z-1],Q[Z]+=R4.distanceTo(O4);$.setAttribute("lineDistance",new o0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,X=$.params.Line.threshold,K=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(H4.copy(Q.boundingSphere),H4.applyMatrix4(Z),H4.radius+=X,$.ray.intersectsSphere(H4)===!1)return;XJ.copy(Z).invert(),W5.copy($.ray).applyMatrix4(XJ);let W=X/((this.scale.x+this.scale.y+this.scale.z)/3),Y=W*W,G=this.isLineSegments?2:1,H=Q.index,q=Q.attributes.position;if(H!==null){let V=Math.max(0,K.start),F=Math.min(H.count,K.start+K.count);for(let D=V,M=F-1;D<M;D+=G){let N=H.getX(D),z=H.getX(D+1),_=U4(this,$,W5,Y,N,z);if(_)J.push(_)}if(this.isLineLoop){let D=H.getX(F-1),M=H.getX(V),N=U4(this,$,W5,Y,D,M);if(N)J.push(N)}}else{let V=Math.max(0,K.start),F=Math.min(q.count,K.start+K.count);for(let D=V,M=F-1;D<M;D+=G){let N=U4(this,$,W5,Y,D,D+1);if(N)J.push(N)}if(this.isLineLoop){let D=U4(this,$,W5,Y,F-1,V);if(D)J.push(D)}}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Z.length;X<K;X++){let W=Z[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=X}}}}}function U4($,J,Q,Z,X,K){let W=$.geometry.attributes.position;if(R4.fromBufferAttribute(W,X),O4.fromBufferAttribute(W,K),Q.distanceSqToSegment(R4,O4,w7,KJ)>Z)return;w7.applyMatrix4($.matrixWorld);let G=J.ray.origin.distanceTo(w7);if(G<J.near||G>J.far)return;return{distance:G,point:KJ.clone().applyMatrix4($.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:$}}var WJ=new C,YJ=new C;class L5 extends ZQ{constructor($,J){super($,J);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[];for(let Z=0,X=J.count;Z<X;Z+=2)WJ.fromBufferAttribute(J,Z),YJ.fromBufferAttribute(J,Z+1),Q[Z]=Z===0?0:Q[Z-1],Q[Z+1]=Q[Z]+WJ.distanceTo(YJ);$.setAttribute("lineDistance",new o0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class XQ extends i6{static get type(){return"PointsMaterial"}constructor($){super();this.isPointsMaterial=!0,this.color=new N0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.alphaMap=$.alphaMap,this.size=$.size,this.sizeAttenuation=$.sizeAttenuation,this.fog=$.fog,this}}var GJ=new $1,P7=new g8,q4=new p8,V4=new C;class o7 extends _1{constructor($=new q1,J=new XQ){super();this.isPoints=!0,this.type="Points",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,X=$.params.Points.threshold,K=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(q4.copy(Q.boundingSphere),q4.applyMatrix4(Z),q4.radius+=X,$.ray.intersectsSphere(q4)===!1)return;GJ.copy(Z).invert(),P7.copy($.ray).applyMatrix4(GJ);let W=X/((this.scale.x+this.scale.y+this.scale.z)/3),Y=W*W,G=Q.index,U=Q.attributes.position;if(G!==null){let q=Math.max(0,K.start),V=Math.min(G.count,K.start+K.count);for(let F=q,D=V;F<D;F++){let M=G.getX(F);V4.fromBufferAttribute(U,M),HJ(V4,M,Y,Z,$,J,this)}}else{let q=Math.max(0,K.start),V=Math.min(U.count,K.start+K.count);for(let F=q,D=V;F<D;F++)V4.fromBufferAttribute(U,F),HJ(V4,F,Y,Z,$,J,this)}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Z.length;X<K;X++){let W=Z[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=X}}}}}function HJ($,J,Q,Z,X,K,W){let Y=P7.distanceSqToPoint($);if(Y<Q){let G=new C;P7.closestPointToPoint($,G),G.applyMatrix4(Z);let H=X.ray.origin.distanceTo(G);if(H<X.near||H>X.far)return;K.push({distance:H,distanceToRay:Math.sqrt(Y),point:G,index:J,face:null,faceIndex:null,barycoord:null,object:W})}}class u8 extends x1{constructor($,J,Q,Z,X,K,W,Y,G){super($,J,Q,Z,X,K,W,Y,G);this.isCanvasTexture=!0,this.needsUpdate=!0}}class V6{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt($,J){let Q=this.getUtoTmapping($);return this.getPoint(Q,J)}getPoints($=5){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPoint(Q/$));return J}getSpacedPoints($=5){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPointAt(Q/$));return J}getLength(){let $=this.getLengths();return $[$.length-1]}getLengths($=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===$+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let J=[],Q,Z=this.getPoint(0),X=0;J.push(0);for(let K=1;K<=$;K++)Q=this.getPoint(K/$),X+=Q.distanceTo(Z),J.push(X),Z=Q;return this.cacheArcLengths=J,J}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping($,J){let Q=this.getLengths(),Z=0,X=Q.length,K;if(J)K=J;else K=$*Q[X-1];let W=0,Y=X-1,G;while(W<=Y)if(Z=Math.floor(W+(Y-W)/2),G=Q[Z]-K,G<0)W=Z+1;else if(G>0)Y=Z-1;else{Y=Z;break}if(Z=Y,Q[Z]===K)return Z/(X-1);let H=Q[Z],q=Q[Z+1]-H,V=(K-H)/q;return(Z+V)/(X-1)}getTangent($,J){let Z=$-0.0001,X=$+0.0001;if(Z<0)Z=0;if(X>1)X=1;let K=this.getPoint(Z),W=this.getPoint(X),Y=J||(K.isVector2?new o:new C);return Y.copy(W).sub(K).normalize(),Y}getTangentAt($,J){let Q=this.getUtoTmapping($);return this.getTangent(Q,J)}computeFrenetFrames($,J){let Q=new C,Z=[],X=[],K=[],W=new C,Y=new $1;for(let V=0;V<=$;V++){let F=V/$;Z[V]=this.getTangentAt(F,new C)}X[0]=new C,K[0]=new C;let G=Number.MAX_VALUE,H=Math.abs(Z[0].x),U=Math.abs(Z[0].y),q=Math.abs(Z[0].z);if(H<=G)G=H,Q.set(1,0,0);if(U<=G)G=U,Q.set(0,1,0);if(q<=G)Q.set(0,0,1);W.crossVectors(Z[0],Q).normalize(),X[0].crossVectors(Z[0],W),K[0].crossVectors(Z[0],X[0]);for(let V=1;V<=$;V++){if(X[V]=X[V-1].clone(),K[V]=K[V-1].clone(),W.crossVectors(Z[V-1],Z[V]),W.length()>Number.EPSILON){W.normalize();let F=Math.acos(E1(Z[V-1].dot(Z[V]),-1,1));X[V].applyMatrix4(Y.makeRotationAxis(W,F))}K[V].crossVectors(Z[V],X[V])}if(J===!0){let V=Math.acos(E1(X[0].dot(X[$]),-1,1));if(V/=$,Z[0].dot(W.crossVectors(X[0],X[$]))>0)V=-V;for(let F=1;F<=$;F++)X[F].applyMatrix4(Y.makeRotationAxis(Z[F],V*F)),K[F].crossVectors(Z[F],X[F])}return{tangents:Z,normals:X,binormals:K}}clone(){return new this.constructor().copy(this)}copy($){return this.arcLengthDivisions=$.arcLengthDivisions,this}toJSON(){let $={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return $.arcLengthDivisions=this.arcLengthDivisions,$.type=this.type,$}fromJSON($){return this.arcLengthDivisions=$.arcLengthDivisions,this}}class k4 extends V6{constructor($=0,J=0,Q=1,Z=1,X=0,K=Math.PI*2,W=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=$,this.aY=J,this.xRadius=Q,this.yRadius=Z,this.aStartAngle=X,this.aEndAngle=K,this.aClockwise=W,this.aRotation=Y}getPoint($,J=new o){let Q=J,Z=Math.PI*2,X=this.aEndAngle-this.aStartAngle,K=Math.abs(X)<Number.EPSILON;while(X<0)X+=Z;while(X>Z)X-=Z;if(X<Number.EPSILON)if(K)X=0;else X=Z;if(this.aClockwise===!0&&!K)if(X===Z)X=-Z;else X=X-Z;let W=this.aStartAngle+$*X,Y=this.aX+this.xRadius*Math.cos(W),G=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let H=Math.cos(this.aRotation),U=Math.sin(this.aRotation),q=Y-this.aX,V=G-this.aY;Y=q*H-V*U+this.aX,G=q*U+V*H+this.aY}return Q.set(Y,G)}copy($){return super.copy($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}toJSON(){let $=super.toJSON();return $.aX=this.aX,$.aY=this.aY,$.xRadius=this.xRadius,$.yRadius=this.yRadius,$.aStartAngle=this.aStartAngle,$.aEndAngle=this.aEndAngle,$.aClockwise=this.aClockwise,$.aRotation=this.aRotation,$}fromJSON($){return super.fromJSON($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}}class KQ extends k4{constructor($,J,Q,Z,X,K){super($,J,Q,Q,Z,X,K);this.isArcCurve=!0,this.type="ArcCurve"}}function s7(){let $=0,J=0,Q=0,Z=0;function X(K,W,Y,G){$=K,J=Y,Q=-3*K+3*W-2*Y-G,Z=2*K-2*W+Y+G}return{initCatmullRom:function(K,W,Y,G,H){X(W,Y,H*(Y-K),H*(G-W))},initNonuniformCatmullRom:function(K,W,Y,G,H,U,q){let V=(W-K)/H-(Y-K)/(H+U)+(Y-W)/U,F=(Y-W)/U-(G-W)/(U+q)+(G-Y)/q;V*=U,F*=U,X(W,Y,V,F)},calc:function(K){let W=K*K,Y=W*K;return $+J*K+Q*W+Z*Y}}}var F4=new C,L7=new s7,A7=new s7,k7=new s7;class WQ extends V6{constructor($=[],J=!1,Q="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=$,this.closed=J,this.curveType=Q,this.tension=Z}getPoint($,J=new C){let Q=J,Z=this.points,X=Z.length,K=(X-(this.closed?0:1))*$,W=Math.floor(K),Y=K-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/X)+1)*X;else if(Y===0&&W===X-1)W=X-2,Y=1;let G,H;if(this.closed||W>0)G=Z[(W-1)%X];else F4.subVectors(Z[0],Z[1]).add(Z[0]),G=F4;let U=Z[W%X],q=Z[(W+1)%X];if(this.closed||W+2<X)H=Z[(W+2)%X];else F4.subVectors(Z[X-1],Z[X-2]).add(Z[X-1]),H=F4;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,F=Math.pow(G.distanceToSquared(U),V),D=Math.pow(U.distanceToSquared(q),V),M=Math.pow(q.distanceToSquared(H),V);if(D<0.0001)D=1;if(F<0.0001)F=D;if(M<0.0001)M=D;L7.initNonuniformCatmullRom(G.x,U.x,q.x,H.x,F,D,M),A7.initNonuniformCatmullRom(G.y,U.y,q.y,H.y,F,D,M),k7.initNonuniformCatmullRom(G.z,U.z,q.z,H.z,F,D,M)}else if(this.curveType==="catmullrom")L7.initCatmullRom(G.x,U.x,q.x,H.x,this.tension),A7.initCatmullRom(G.y,U.y,q.y,H.y,this.tension),k7.initCatmullRom(G.z,U.z,q.z,H.z,this.tension);return Q.set(L7.calc(Y),A7.calc(Y),k7.calc(Y)),Q}copy($){super.copy($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(Z.clone())}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Q=this.points.length;J<Q;J++){let Z=this.points[J];$.points.push(Z.toArray())}return $.closed=this.closed,$.curveType=this.curveType,$.tension=this.tension,$}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(new C().fromArray(Z))}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}}function UJ($,J,Q,Z,X){let K=(Z-J)*0.5,W=(X-Q)*0.5,Y=$*$,G=$*Y;return(2*Q-2*Z+K+W)*G+(-3*Q+3*Z-2*K-W)*Y+K*$+Q}function I2($,J){let Q=1-$;return Q*Q*J}function T2($,J){return 2*(1-$)*$*J}function S2($,J){return $*$*J}function F5($,J,Q,Z){return I2($,J)+T2($,Q)+S2($,Z)}function P2($,J){let Q=1-$;return Q*Q*Q*J}function x2($,J){let Q=1-$;return 3*Q*Q*$*J}function b2($,J){return 3*(1-$)*$*$*J}function j2($,J){return $*$*$*J}function N5($,J,Q,Z,X){return P2($,J)+x2($,Q)+b2($,Z)+j2($,X)}class a7 extends V6{constructor($=new o,J=new o,Q=new o,Z=new o){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=$,this.v1=J,this.v2=Q,this.v3=Z}getPoint($,J=new o){let Q=J,Z=this.v0,X=this.v1,K=this.v2,W=this.v3;return Q.set(N5($,Z.x,X.x,K.x,W.x),N5($,Z.y,X.y,K.y,W.y)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class YQ extends V6{constructor($=new C,J=new C,Q=new C,Z=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=$,this.v1=J,this.v2=Q,this.v3=Z}getPoint($,J=new C){let Q=J,Z=this.v0,X=this.v1,K=this.v2,W=this.v3;return Q.set(N5($,Z.x,X.x,K.x,W.x),N5($,Z.y,X.y,K.y,W.y),N5($,Z.z,X.z,K.z,W.z)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class r7 extends V6{constructor($=new o,J=new o){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=$,this.v2=J}getPoint($,J=new o){let Q=J;if($===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar($).add(this.v1);return Q}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new o){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class GQ extends V6{constructor($=new C,J=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=$,this.v2=J}getPoint($,J=new C){let Q=J;if($===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar($).add(this.v1);return Q}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new C){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class t7 extends V6{constructor($=new o,J=new o,Q=new o){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=$,this.v1=J,this.v2=Q}getPoint($,J=new o){let Q=J,Z=this.v0,X=this.v1,K=this.v2;return Q.set(F5($,Z.x,X.x,K.x),F5($,Z.y,X.y,K.y)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class HQ extends V6{constructor($=new C,J=new C,Q=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=$,this.v1=J,this.v2=Q}getPoint($,J=new C){let Q=J,Z=this.v0,X=this.v1,K=this.v2;return Q.set(F5($,Z.x,X.x,K.x),F5($,Z.y,X.y,K.y),F5($,Z.z,X.z,K.z)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class e7 extends V6{constructor($=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=$}getPoint($,J=new o){let Q=J,Z=this.points,X=(Z.length-1)*$,K=Math.floor(X),W=X-K,Y=Z[K===0?K:K-1],G=Z[K],H=Z[K>Z.length-2?Z.length-1:K+1],U=Z[K>Z.length-3?Z.length-1:K+2];return Q.set(UJ(W,Y.x,G.x,H.x,U.x),UJ(W,Y.y,G.y,H.y,U.y)),Q}copy($){super.copy($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(Z.clone())}return this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Q=this.points.length;J<Q;J++){let Z=this.points[J];$.points.push(Z.toArray())}return $}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(new o().fromArray(Z))}return this}}var x7=Object.freeze({__proto__:null,ArcCurve:KQ,CatmullRomCurve3:WQ,CubicBezierCurve:a7,CubicBezierCurve3:YQ,EllipseCurve:k4,LineCurve:r7,LineCurve3:GQ,QuadraticBezierCurve:t7,QuadraticBezierCurve3:HQ,SplineCurve:e7});class UQ extends V6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add($){this.curves.push($)}closePath(){let $=this.curves[0].getPoint(0),J=this.curves[this.curves.length-1].getPoint(1);if(!$.equals(J)){let Q=$.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new x7[Q](J,$))}return this}getPoint($,J){let Q=$*this.getLength(),Z=this.getCurveLengths(),X=0;while(X<Z.length){if(Z[X]>=Q){let K=Z[X]-Q,W=this.curves[X],Y=W.getLength(),G=Y===0?0:1-K/Y;return W.getPointAt(G,J)}X++}return null}getLength(){let $=this.getCurveLengths();return $[$.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let $=[],J=0;for(let Q=0,Z=this.curves.length;Q<Z;Q++)J+=this.curves[Q].getLength(),$.push(J);return this.cacheLengths=$,$}getSpacedPoints($=40){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPoint(Q/$));if(this.autoClose)J.push(J[0]);return J}getPoints($=12){let J=[],Q;for(let Z=0,X=this.curves;Z<X.length;Z++){let K=X[Z],W=K.isEllipseCurve?$*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?$*K.points.length:$,Y=K.getPoints(W);for(let G=0;G<Y.length;G++){let H=Y[G];if(Q&&Q.equals(H))continue;J.push(H),Q=H}}if(this.autoClose&&J.length>1&&!J[J.length-1].equals(J[0]))J.push(J[0]);return J}copy($){super.copy($),this.curves=[];for(let J=0,Q=$.curves.length;J<Q;J++){let Z=$.curves[J];this.curves.push(Z.clone())}return this.autoClose=$.autoClose,this}toJSON(){let $=super.toJSON();$.autoClose=this.autoClose,$.curves=[];for(let J=0,Q=this.curves.length;J<Q;J++){let Z=this.curves[J];$.curves.push(Z.toJSON())}return $}fromJSON($){super.fromJSON($),this.autoClose=$.autoClose,this.curves=[];for(let J=0,Q=$.curves.length;J<Q;J++){let Z=$.curves[J];this.curves.push(new x7[Z.type]().fromJSON(Z))}return this}}class b7 extends UQ{constructor($){super();if(this.type="Path",this.currentPoint=new o,$)this.setFromPoints($)}setFromPoints($){this.moveTo($[0].x,$[0].y);for(let J=1,Q=$.length;J<Q;J++)this.lineTo($[J].x,$[J].y);return this}moveTo($,J){return this.currentPoint.set($,J),this}lineTo($,J){let Q=new r7(this.currentPoint.clone(),new o($,J));return this.curves.push(Q),this.currentPoint.set($,J),this}quadraticCurveTo($,J,Q,Z){let X=new t7(this.currentPoint.clone(),new o($,J),new o(Q,Z));return this.curves.push(X),this.currentPoint.set(Q,Z),this}bezierCurveTo($,J,Q,Z,X,K){let W=new a7(this.currentPoint.clone(),new o($,J),new o(Q,Z),new o(X,K));return this.curves.push(W),this.currentPoint.set(X,K),this}splineThru($){let J=[this.currentPoint.clone()].concat($),Q=new e7(J);return this.curves.push(Q),this.currentPoint.copy($[$.length-1]),this}arc($,J,Q,Z,X,K){let W=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc($+W,J+Y,Q,Z,X,K),this}absarc($,J,Q,Z,X,K){return this.absellipse($,J,Q,Q,Z,X,K),this}ellipse($,J,Q,Z,X,K,W,Y){let G=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse($+G,J+H,Q,Z,X,K,W,Y),this}absellipse($,J,Q,Z,X,K,W,Y){let G=new k4($,J,Q,Z,X,K,W,Y);if(this.curves.length>0){let U=G.getPoint(0);if(!U.equals(this.currentPoint))this.lineTo(U.x,U.y)}this.curves.push(G);let H=G.getPoint(1);return this.currentPoint.copy(H),this}copy($){return super.copy($),this.currentPoint.copy($.currentPoint),this}toJSON(){let $=super.toJSON();return $.currentPoint=this.currentPoint.toArray(),$}fromJSON($){return super.fromJSON($),this.currentPoint.fromArray($.currentPoint),this}}class d8 extends q1{constructor($=[new o(0,-0.5),new o(0.5,0),new o(0,0.5)],J=12,Q=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:$,segments:J,phiStart:Q,phiLength:Z},J=Math.floor(J),Z=E1(Z,0,Math.PI*2);let X=[],K=[],W=[],Y=[],G=[],H=1/J,U=new C,q=new o,V=new C,F=new C,D=new C,M=0,N=0;for(let z=0;z<=$.length-1;z++)switch(z){case 0:M=$[z+1].x-$[z].x,N=$[z+1].y-$[z].y,V.x=N*1,V.y=-M,V.z=N*0,D.copy(V),V.normalize(),Y.push(V.x,V.y,V.z);break;case $.length-1:Y.push(D.x,D.y,D.z);break;default:M=$[z+1].x-$[z].x,N=$[z+1].y-$[z].y,V.x=N*1,V.y=-M,V.z=N*0,F.copy(V),V.x+=D.x,V.y+=D.y,V.z+=D.z,V.normalize(),Y.push(V.x,V.y,V.z),D.copy(F)}for(let z=0;z<=J;z++){let _=Q+z*H*Z,R=Math.sin(_),L=Math.cos(_);for(let P=0;P<=$.length-1;P++){U.x=$[P].x*R,U.y=$[P].y,U.z=$[P].x*L,K.push(U.x,U.y,U.z),q.x=z/J,q.y=P/($.length-1),W.push(q.x,q.y);let A=Y[3*P+0]*R,k=Y[3*P+1],x=Y[3*P+0]*L;G.push(A,k,x)}}for(let z=0;z<J;z++)for(let _=0;_<$.length-1;_++){let R=_+z*$.length,L=R,P=R+$.length,A=R+$.length+1,k=R+1;X.push(L,P,k),X.push(A,k,P)}this.setIndex(X),this.setAttribute("position",new o0(K,3)),this.setAttribute("uv",new o0(W,2)),this.setAttribute("normal",new o0(G,3))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new d8($.points,$.segments,$.phiStart,$.phiLength)}}class A5 extends q1{constructor($=1,J=32,Q=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:$,segments:J,thetaStart:Q,thetaLength:Z},J=Math.max(3,J);let X=[],K=[],W=[],Y=[],G=new C,H=new o;K.push(0,0,0),W.push(0,0,1),Y.push(0.5,0.5);for(let U=0,q=3;U<=J;U++,q+=3){let V=Q+U/J*Z;G.x=$*Math.cos(V),G.y=$*Math.sin(V),K.push(G.x,G.y,G.z),W.push(0,0,1),H.x=(K[q]/$+1)/2,H.y=(K[q+1]/$+1)/2,Y.push(H.x,H.y)}for(let U=1;U<=J;U++)X.push(U,U+1,0);this.setIndex(X),this.setAttribute("position",new o0(K,3)),this.setAttribute("normal",new o0(W,3)),this.setAttribute("uv",new o0(Y,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new A5($.radius,$.segments,$.thetaStart,$.thetaLength)}}class a1 extends q1{constructor($=1,J=1,Q=1,Z=32,X=1,K=!1,W=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:$,radiusBottom:J,height:Q,radialSegments:Z,heightSegments:X,openEnded:K,thetaStart:W,thetaLength:Y};let G=this;Z=Math.floor(Z),X=Math.floor(X);let H=[],U=[],q=[],V=[],F=0,D=[],M=Q/2,N=0;if(z(),K===!1){if($>0)_(!0);if(J>0)_(!1)}this.setIndex(H),this.setAttribute("position",new o0(U,3)),this.setAttribute("normal",new o0(q,3)),this.setAttribute("uv",new o0(V,2));function z(){let R=new C,L=new C,P=0,A=(J-$)/Q;for(let k=0;k<=X;k++){let x=[],E=k/X,O=E*(J-$)+$;for(let I=0;I<=Z;I++){let j=I/Z,v=j*Y+W,h=Math.sin(v),m=Math.cos(v);L.x=O*h,L.y=-E*Q+M,L.z=O*m,U.push(L.x,L.y,L.z),R.set(h,A,m).normalize(),q.push(R.x,R.y,R.z),V.push(j,1-E),x.push(F++)}D.push(x)}for(let k=0;k<Z;k++)for(let x=0;x<X;x++){let E=D[x][k],O=D[x+1][k],I=D[x+1][k+1],j=D[x][k+1];if($>0||x!==0)H.push(E,O,j),P+=3;if(J>0||x!==X-1)H.push(O,I,j),P+=3}G.addGroup(N,P,0),N+=P}function _(R){let L=F,P=new o,A=new C,k=0,x=R===!0?$:J,E=R===!0?1:-1;for(let I=1;I<=Z;I++)U.push(0,M*E,0),q.push(0,E,0),V.push(0.5,0.5),F++;let O=F;for(let I=0;I<=Z;I++){let v=I/Z*Y+W,h=Math.cos(v),m=Math.sin(v);A.x=x*m,A.y=M*E,A.z=x*h,U.push(A.x,A.y,A.z),q.push(0,E,0),P.x=h*0.5+0.5,P.y=m*0.5*E+0.5,V.push(P.x,P.y),F++}for(let I=0;I<Z;I++){let j=L+I,v=O+I;if(R===!0)H.push(v,v+1,j);else H.push(v+1,v,j);k+=3}G.addGroup(N,k,R===!0?1:2),N+=k}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new a1($.radiusTop,$.radiusBottom,$.height,$.radialSegments,$.heightSegments,$.openEnded,$.thetaStart,$.thetaLength)}}class I4 extends b7{constructor($){super($);this.uuid=H8(),this.type="Shape",this.holes=[]}getPointsHoles($){let J=[];for(let Q=0,Z=this.holes.length;Q<Z;Q++)J[Q]=this.holes[Q].getPoints($);return J}extractPoints($){return{shape:this.getPoints($),holes:this.getPointsHoles($)}}copy($){super.copy($),this.holes=[];for(let J=0,Q=$.holes.length;J<Q;J++){let Z=$.holes[J];this.holes.push(Z.clone())}return this}toJSON(){let $=super.toJSON();$.uuid=this.uuid,$.holes=[];for(let J=0,Q=this.holes.length;J<Q;J++){let Z=this.holes[J];$.holes.push(Z.toJSON())}return $}fromJSON($){super.fromJSON($),this.uuid=$.uuid,this.holes=[];for(let J=0,Q=$.holes.length;J<Q;J++){let Z=$.holes[J];this.holes.push(new b7().fromJSON(Z))}return this}}var y2={triangulate:function($,J,Q=2){let Z=J&&J.length,X=Z?J[0]*Q:$.length,K=qQ($,0,X,Q,!0),W=[];if(!K||K.next===K.prev)return W;let Y,G,H,U,q,V,F;if(Z)K=g2($,J,K,Q);if($.length>80*Q){Y=H=$[0],G=U=$[1];for(let D=Q;D<X;D+=Q){if(q=$[D],V=$[D+1],q<Y)Y=q;if(V<G)G=V;if(q>H)H=q;if(V>U)U=V}F=Math.max(H-Y,U-G),F=F!==0?32767/F:0}return O5(K,W,Q,Y,G,F,0),W}};function qQ($,J,Q,Z,X){let K,W;if(X===r2($,J,Q,Z)>0)for(K=J;K<Q;K+=Z)W=qJ(K,$[K],$[K+1],W);else for(K=Q-Z;K>=J;K-=Z)W=qJ(K,$[K],$[K+1],W);if(W&&T4(W,W.next))E5(W),W=W.next;return W}function W8($,J){if(!$)return $;if(!J)J=$;let Q=$,Z;do if(Z=!1,!Q.steiner&&(T4(Q,Q.next)||D1(Q.prev,Q,Q.next)===0)){if(E5(Q),Q=J=Q.prev,Q===Q.next)break;Z=!0}else Q=Q.next;while(Z||Q!==J);return J}function O5($,J,Q,Z,X,K,W){if(!$)return;if(!W&&K)c2($,Z,X,K);let Y=$,G,H;while($.prev!==$.next){if(G=$.prev,H=$.next,K?v2($,Z,X,K):f2($)){J.push(G.i/Q|0),J.push($.i/Q|0),J.push(H.i/Q|0),E5($),$=H.next,Y=H.next;continue}if($=H,$===Y){if(!W)O5(W8($),J,Q,Z,X,K,1);else if(W===1)$=h2(W8($),J,Q),O5($,J,Q,Z,X,K,2);else if(W===2)p2($,J,Q,Z,X,K);break}}}function f2($){let J=$.prev,Q=$,Z=$.next;if(D1(J,Q,Z)>=0)return!1;let X=J.x,K=Q.x,W=Z.x,Y=J.y,G=Q.y,H=Z.y,U=X<K?X<W?X:W:K<W?K:W,q=Y<G?Y<H?Y:H:G<H?G:H,V=X>K?X>W?X:W:K>W?K:W,F=Y>G?Y>H?Y:H:G>H?G:H,D=Z.next;while(D!==J){if(D.x>=U&&D.x<=V&&D.y>=q&&D.y<=F&&x8(X,Y,K,G,W,H,D.x,D.y)&&D1(D.prev,D,D.next)>=0)return!1;D=D.next}return!0}function v2($,J,Q,Z){let X=$.prev,K=$,W=$.next;if(D1(X,K,W)>=0)return!1;let Y=X.x,G=K.x,H=W.x,U=X.y,q=K.y,V=W.y,F=Y<G?Y<H?Y:H:G<H?G:H,D=U<q?U<V?U:V:q<V?q:V,M=Y>G?Y>H?Y:H:G>H?G:H,N=U>q?U>V?U:V:q>V?q:V,z=j7(F,D,J,Q,Z),_=j7(M,N,J,Q,Z),R=$.prevZ,L=$.nextZ;while(R&&R.z>=z&&L&&L.z<=_){if(R.x>=F&&R.x<=M&&R.y>=D&&R.y<=N&&R!==X&&R!==W&&x8(Y,U,G,q,H,V,R.x,R.y)&&D1(R.prev,R,R.next)>=0)return!1;if(R=R.prevZ,L.x>=F&&L.x<=M&&L.y>=D&&L.y<=N&&L!==X&&L!==W&&x8(Y,U,G,q,H,V,L.x,L.y)&&D1(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(R&&R.z>=z){if(R.x>=F&&R.x<=M&&R.y>=D&&R.y<=N&&R!==X&&R!==W&&x8(Y,U,G,q,H,V,R.x,R.y)&&D1(R.prev,R,R.next)>=0)return!1;R=R.prevZ}while(L&&L.z<=_){if(L.x>=F&&L.x<=M&&L.y>=D&&L.y<=N&&L!==X&&L!==W&&x8(Y,U,G,q,H,V,L.x,L.y)&&D1(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function h2($,J,Q){let Z=$;do{let X=Z.prev,K=Z.next.next;if(!T4(X,K)&&VQ(X,Z,Z.next,K)&&B5(X,K)&&B5(K,X))J.push(X.i/Q|0),J.push(Z.i/Q|0),J.push(K.i/Q|0),E5(Z),E5(Z.next),Z=$=K;Z=Z.next}while(Z!==$);return W8(Z)}function p2($,J,Q,Z,X,K){let W=$;do{let Y=W.next.next;while(Y!==W.prev){if(W.i!==Y.i&&o2(W,Y)){let G=FQ(W,Y);W=W8(W,W.next),G=W8(G,G.next),O5(W,J,Q,Z,X,K,0),O5(G,J,Q,Z,X,K,0);return}Y=Y.next}W=W.next}while(W!==$)}function g2($,J,Q,Z){let X=[],K,W,Y,G,H;for(K=0,W=J.length;K<W;K++){if(Y=J[K]*Z,G=K<W-1?J[K+1]*Z:$.length,H=qQ($,Y,G,Z,!1),H===H.next)H.steiner=!0;X.push(i2(H))}X.sort(m2);for(K=0;K<X.length;K++)Q=l2(X[K],Q);return Q}function m2($,J){return $.x-J.x}function l2($,J){let Q=u2($,J);if(!Q)return J;let Z=FQ(Q,$);return W8(Z,Z.next),W8(Q,Q.next)}function u2($,J){let Q=J,Z=-1/0,X,K=$.x,W=$.y;do{if(W<=Q.y&&W>=Q.next.y&&Q.next.y!==Q.y){let V=Q.x+(W-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(V<=K&&V>Z){if(Z=V,X=Q.x<Q.next.x?Q:Q.next,V===K)return X}}Q=Q.next}while(Q!==J);if(!X)return null;let Y=X,G=X.x,H=X.y,U=1/0,q;Q=X;do{if(K>=Q.x&&Q.x>=G&&K!==Q.x&&x8(W<H?K:Z,W,G,H,W<H?Z:K,W,Q.x,Q.y)){if(q=Math.abs(W-Q.y)/(K-Q.x),B5(Q,$)&&(q<U||q===U&&(Q.x>X.x||Q.x===X.x&&d2(X,Q))))X=Q,U=q}Q=Q.next}while(Q!==Y);return X}function d2($,J){return D1($.prev,$,J.prev)<0&&D1(J.next,$,$.next)<0}function c2($,J,Q,Z){let X=$;do{if(X.z===0)X.z=j7(X.x,X.y,J,Q,Z);X.prevZ=X.prev,X.nextZ=X.next,X=X.next}while(X!==$);X.prevZ.nextZ=null,X.prevZ=null,n2(X)}function n2($){let J,Q,Z,X,K,W,Y,G,H=1;do{Q=$,$=null,K=null,W=0;while(Q){W++,Z=Q,Y=0;for(J=0;J<H;J++)if(Y++,Z=Z.nextZ,!Z)break;G=H;while(Y>0||G>0&&Z){if(Y!==0&&(G===0||!Z||Q.z<=Z.z))X=Q,Q=Q.nextZ,Y--;else X=Z,Z=Z.nextZ,G--;if(K)K.nextZ=X;else $=X;X.prevZ=K,K=X}Q=Z}K.nextZ=null,H*=2}while(W>1);return $}function j7($,J,Q,Z,X){return $=($-Q)*X|0,J=(J-Z)*X|0,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,$|J<<1}function i2($){let J=$,Q=$;do{if(J.x<Q.x||J.x===Q.x&&J.y<Q.y)Q=J;J=J.next}while(J!==$);return Q}function x8($,J,Q,Z,X,K,W,Y){return(X-W)*(J-Y)>=($-W)*(K-Y)&&($-W)*(Z-Y)>=(Q-W)*(J-Y)&&(Q-W)*(K-Y)>=(X-W)*(Z-Y)}function o2($,J){return $.next.i!==J.i&&$.prev.i!==J.i&&!s2($,J)&&(B5($,J)&&B5(J,$)&&a2($,J)&&(D1($.prev,$,J.prev)||D1($,J.prev,J))||T4($,J)&&D1($.prev,$,$.next)>0&&D1(J.prev,J,J.next)>0)}function D1($,J,Q){return(J.y-$.y)*(Q.x-J.x)-(J.x-$.x)*(Q.y-J.y)}function T4($,J){return $.x===J.x&&$.y===J.y}function VQ($,J,Q,Z){let X=z4(D1($,J,Q)),K=z4(D1($,J,Z)),W=z4(D1(Q,Z,$)),Y=z4(D1(Q,Z,J));if(X!==K&&W!==Y)return!0;if(X===0&&N4($,Q,J))return!0;if(K===0&&N4($,Z,J))return!0;if(W===0&&N4(Q,$,Z))return!0;if(Y===0&&N4(Q,J,Z))return!0;return!1}function N4($,J,Q){return J.x<=Math.max($.x,Q.x)&&J.x>=Math.min($.x,Q.x)&&J.y<=Math.max($.y,Q.y)&&J.y>=Math.min($.y,Q.y)}function z4($){return $>0?1:$<0?-1:0}function s2($,J){let Q=$;do{if(Q.i!==$.i&&Q.next.i!==$.i&&Q.i!==J.i&&Q.next.i!==J.i&&VQ(Q,Q.next,$,J))return!0;Q=Q.next}while(Q!==$);return!1}function B5($,J){return D1($.prev,$,$.next)<0?D1($,J,$.next)>=0&&D1($,$.prev,J)>=0:D1($,J,$.prev)<0||D1($,$.next,J)<0}function a2($,J){let Q=$,Z=!1,X=($.x+J.x)/2,K=($.y+J.y)/2;do{if(Q.y>K!==Q.next.y>K&&Q.next.y!==Q.y&&X<(Q.next.x-Q.x)*(K-Q.y)/(Q.next.y-Q.y)+Q.x)Z=!Z;Q=Q.next}while(Q!==$);return Z}function FQ($,J){let Q=new y7($.i,$.x,$.y),Z=new y7(J.i,J.x,J.y),X=$.next,K=J.prev;return $.next=J,J.prev=$,Q.next=X,X.prev=Q,Z.next=Q,Q.prev=Z,K.next=Z,Z.prev=K,Z}function qJ($,J,Q,Z){let X=new y7($,J,Q);if(!Z)X.prev=X,X.next=X;else X.next=Z.next,X.prev=Z,Z.next.prev=X,Z.next=X;return X}function E5($){if($.next.prev=$.prev,$.prev.next=$.next,$.prevZ)$.prevZ.nextZ=$.nextZ;if($.nextZ)$.nextZ.prevZ=$.prevZ}function y7($,J,Q){this.i=$,this.x=J,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r2($,J,Q,Z){let X=0;for(let K=J,W=Q-Z;K<Q;K+=Z)X+=($[W]-$[K])*($[K+1]+$[W+1]),W=K;return X}class z5{static area($){let J=$.length,Q=0;for(let Z=J-1,X=0;X<J;Z=X++)Q+=$[Z].x*$[X].y-$[X].x*$[Z].y;return Q*0.5}static isClockWise($){return z5.area($)<0}static triangulateShape($,J){let Q=[],Z=[],X=[];VJ($),FJ(Q,$);let K=$.length;J.forEach(VJ);for(let Y=0;Y<J.length;Y++)Z.push(K),K+=J[Y].length,FJ(Q,J[Y]);let W=y2.triangulate(Q,Z);for(let Y=0;Y<W.length;Y+=3)X.push(W.slice(Y,Y+3));return X}}function VJ($){let J=$.length;if(J>2&&$[J-1].equals($[0]))$.pop()}function FJ($,J){for(let Q=0;Q<J.length;Q++)$.push(J[Q].x),$.push(J[Q].y)}class S4 extends q1{constructor($=new I4([new o(0.5,0.5),new o(-0.5,0.5),new o(-0.5,-0.5),new o(0.5,-0.5)]),J={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:$,options:J},$=Array.isArray($)?$:[$];let Q=this,Z=[],X=[];for(let W=0,Y=$.length;W<Y;W++){let G=$[W];K(G)}this.setAttribute("position",new o0(Z,3)),this.setAttribute("uv",new o0(X,2)),this.computeVertexNormals();function K(W){let Y=[],G=J.curveSegments!==void 0?J.curveSegments:12,H=J.steps!==void 0?J.steps:1,U=J.depth!==void 0?J.depth:1,q=J.bevelEnabled!==void 0?J.bevelEnabled:!0,V=J.bevelThickness!==void 0?J.bevelThickness:0.2,F=J.bevelSize!==void 0?J.bevelSize:V-0.1,D=J.bevelOffset!==void 0?J.bevelOffset:0,M=J.bevelSegments!==void 0?J.bevelSegments:3,N=J.extrudePath,z=J.UVGenerator!==void 0?J.UVGenerator:t2,_,R=!1,L,P,A,k;if(N)_=N.getSpacedPoints(H),R=!0,q=!1,L=N.computeFrenetFrames(H,!1),P=new C,A=new C,k=new C;if(!q)M=0,V=0,F=0,D=0;let x=W.extractPoints(G),E=x.shape,O=x.holes;if(!z5.isClockWise(E)){E=E.reverse();for(let r=0,X0=O.length;r<X0;r++){let S=O[r];if(z5.isClockWise(S))O[r]=S.reverse()}}let j=z5.triangulateShape(E,O),v=E;for(let r=0,X0=O.length;r<X0;r++){let S=O[r];E=E.concat(S)}function h(r,X0,S){if(!X0)console.error("THREE.ExtrudeGeometry: vec does not exist");return r.clone().addScaledVector(X0,S)}let m=E.length,d=j.length;function a(r,X0,S){let C0,K0,A0,Z0=r.x-X0.x,f0=r.y-X0.y,R0=S.x-r.x,w0=S.y-r.y,T=Z0*Z0+f0*f0,B=Z0*w0-f0*R0;if(Math.abs(B)>Number.EPSILON){let p=Math.sqrt(T),i=Math.sqrt(R0*R0+w0*w0),$0=X0.x-f0/p,n=X0.y+Z0/p,x0=S.x-w0/i,F0=S.y+R0/i,z0=((x0-$0)*w0-(F0-n)*R0)/(Z0*w0-f0*R0);C0=$0+Z0*z0-r.x,K0=n+f0*z0-r.y;let p0=C0*C0+K0*K0;if(p0<=2)return new o(C0,K0);else A0=Math.sqrt(p0/2)}else{let p=!1;if(Z0>Number.EPSILON){if(R0>Number.EPSILON)p=!0}else if(Z0<-Number.EPSILON){if(R0<-Number.EPSILON)p=!0}else if(Math.sign(f0)===Math.sign(w0))p=!0;if(p)C0=-f0,K0=Z0,A0=Math.sqrt(T);else C0=Z0,K0=f0,A0=Math.sqrt(T/2)}return new o(C0/A0,K0/A0)}let g=[];for(let r=0,X0=v.length,S=X0-1,C0=r+1;r<X0;r++,S++,C0++){if(S===X0)S=0;if(C0===X0)C0=0;g[r]=a(v[r],v[S],v[C0])}let Y0=[],t,G0=g.concat();for(let r=0,X0=O.length;r<X0;r++){let S=O[r];t=[];for(let C0=0,K0=S.length,A0=K0-1,Z0=C0+1;C0<K0;C0++,A0++,Z0++){if(A0===K0)A0=0;if(Z0===K0)Z0=0;t[C0]=a(S[C0],S[A0],S[Z0])}Y0.push(t),G0=G0.concat(t)}for(let r=0;r<M;r++){let X0=r/M,S=V*Math.cos(X0*Math.PI/2),C0=F*Math.sin(X0*Math.PI/2)+D;for(let K0=0,A0=v.length;K0<A0;K0++){let Z0=h(v[K0],g[K0],C0);E0(Z0.x,Z0.y,-S)}for(let K0=0,A0=O.length;K0<A0;K0++){let Z0=O[K0];t=Y0[K0];for(let f0=0,R0=Z0.length;f0<R0;f0++){let w0=h(Z0[f0],t[f0],C0);E0(w0.x,w0.y,-S)}}}let B0=F+D;for(let r=0;r<m;r++){let X0=q?h(E[r],G0[r],B0):E[r];if(!R)E0(X0.x,X0.y,0);else A.copy(L.normals[0]).multiplyScalar(X0.x),P.copy(L.binormals[0]).multiplyScalar(X0.y),k.copy(_[0]).add(A).add(P),E0(k.x,k.y,k.z)}for(let r=1;r<=H;r++)for(let X0=0;X0<m;X0++){let S=q?h(E[X0],G0[X0],B0):E[X0];if(!R)E0(S.x,S.y,U/H*r);else A.copy(L.normals[r]).multiplyScalar(S.x),P.copy(L.binormals[r]).multiplyScalar(S.y),k.copy(_[r]).add(A).add(P),E0(k.x,k.y,k.z)}for(let r=M-1;r>=0;r--){let X0=r/M,S=V*Math.cos(X0*Math.PI/2),C0=F*Math.sin(X0*Math.PI/2)+D;for(let K0=0,A0=v.length;K0<A0;K0++){let Z0=h(v[K0],g[K0],C0);E0(Z0.x,Z0.y,U+S)}for(let K0=0,A0=O.length;K0<A0;K0++){let Z0=O[K0];t=Y0[K0];for(let f0=0,R0=Z0.length;f0<R0;f0++){let w0=h(Z0[f0],t[f0],C0);if(!R)E0(w0.x,w0.y,U+S);else E0(w0.x,w0.y+_[H-1].y,_[H-1].x+S)}}}c(),Q0();function c(){let r=Z.length/3;if(q){let X0=0,S=m*X0;for(let C0=0;C0<d;C0++){let K0=j[C0];q0(K0[2]+S,K0[1]+S,K0[0]+S)}X0=H+M*2,S=m*X0;for(let C0=0;C0<d;C0++){let K0=j[C0];q0(K0[0]+S,K0[1]+S,K0[2]+S)}}else{for(let X0=0;X0<d;X0++){let S=j[X0];q0(S[2],S[1],S[0])}for(let X0=0;X0<d;X0++){let S=j[X0];q0(S[0]+m*H,S[1]+m*H,S[2]+m*H)}}Q.addGroup(r,Z.length/3-r,0)}function Q0(){let r=Z.length/3,X0=0;k0(v,X0),X0+=v.length;for(let S=0,C0=O.length;S<C0;S++){let K0=O[S];k0(K0,X0),X0+=K0.length}Q.addGroup(r,Z.length/3-r,1)}function k0(r,X0){let S=r.length;while(--S>=0){let C0=S,K0=S-1;if(K0<0)K0=r.length-1;for(let A0=0,Z0=H+M*2;A0<Z0;A0++){let f0=m*A0,R0=m*(A0+1),w0=X0+C0+f0,T=X0+K0+f0,B=X0+K0+R0,p=X0+C0+R0;j0(w0,T,B,p)}}}function E0(r,X0,S){Y.push(r),Y.push(X0),Y.push(S)}function q0(r,X0,S){h0(r),h0(X0),h0(S);let C0=Z.length/3,K0=z.generateTopUV(Q,Z,C0-3,C0-2,C0-1);y0(K0[0]),y0(K0[1]),y0(K0[2])}function j0(r,X0,S,C0){h0(r),h0(X0),h0(C0),h0(X0),h0(S),h0(C0);let K0=Z.length/3,A0=z.generateSideWallUV(Q,Z,K0-6,K0-3,K0-2,K0-1);y0(A0[0]),y0(A0[1]),y0(A0[3]),y0(A0[1]),y0(A0[2]),y0(A0[3])}function h0(r){Z.push(Y[r*3+0]),Z.push(Y[r*3+1]),Z.push(Y[r*3+2])}function y0(r){X.push(r.x),X.push(r.y)}}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}toJSON(){let $=super.toJSON(),J=this.parameters.shapes,Q=this.parameters.options;return e2(J,Q,$)}static fromJSON($,J){let Q=[];for(let X=0,K=$.shapes.length;X<K;X++){let W=J[$.shapes[X]];Q.push(W)}let Z=$.options.extrudePath;if(Z!==void 0)$.options.extrudePath=new x7[Z.type]().fromJSON(Z);return new S4(Q,$.options)}}var t2={generateTopUV:function($,J,Q,Z,X){let K=J[Q*3],W=J[Q*3+1],Y=J[Z*3],G=J[Z*3+1],H=J[X*3],U=J[X*3+1];return[new o(K,W),new o(Y,G),new o(H,U)]},generateSideWallUV:function($,J,Q,Z,X,K){let W=J[Q*3],Y=J[Q*3+1],G=J[Q*3+2],H=J[Z*3],U=J[Z*3+1],q=J[Z*3+2],V=J[X*3],F=J[X*3+1],D=J[X*3+2],M=J[K*3],N=J[K*3+1],z=J[K*3+2];if(Math.abs(Y-U)<Math.abs(W-H))return[new o(W,1-G),new o(H,1-q),new o(V,1-D),new o(M,1-z)];else return[new o(Y,1-G),new o(U,1-q),new o(F,1-D),new o(N,1-z)]}};function e2($,J,Q){if(Q.shapes=[],Array.isArray($))for(let Z=0,X=$.length;Z<X;Z++){let K=$[Z];Q.shapes.push(K.uuid)}else Q.shapes.push($.uuid);if(Q.options=Object.assign({},J),J.extrudePath!==void 0)Q.options.extrudePath=J.extrudePath.toJSON();return Q}class k5 extends q1{constructor($=1,J=0.4,Q=12,Z=48,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:$,tube:J,radialSegments:Q,tubularSegments:Z,arc:X},Q=Math.floor(Q),Z=Math.floor(Z);let K=[],W=[],Y=[],G=[],H=new C,U=new C,q=new C;for(let V=0;V<=Q;V++)for(let F=0;F<=Z;F++){let D=F/Z*X,M=V/Q*Math.PI*2;U.x=($+J*Math.cos(M))*Math.cos(D),U.y=($+J*Math.cos(M))*Math.sin(D),U.z=J*Math.sin(M),W.push(U.x,U.y,U.z),H.x=$*Math.cos(D),H.y=$*Math.sin(D),q.subVectors(U,H).normalize(),Y.push(q.x,q.y,q.z),G.push(F/Z),G.push(V/Q)}for(let V=1;V<=Q;V++)for(let F=1;F<=Z;F++){let D=(Z+1)*V+F-1,M=(Z+1)*(V-1)+F-1,N=(Z+1)*(V-1)+F,z=(Z+1)*V+F;K.push(D,M,z),K.push(M,N,z)}this.setIndex(K),this.setAttribute("position",new o0(W,3)),this.setAttribute("normal",new o0(Y,3)),this.setAttribute("uv",new o0(G,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new k5($.radius,$.tube,$.radialSegments,$.tubularSegments,$.arc)}}class $9 extends G1{static get type(){return"RawShaderMaterial"}constructor($){super($);this.isRawShaderMaterial=!0}}class L1 extends i6{static get type(){return"MeshStandardMaterial"}constructor($){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new N0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s1,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.defines={STANDARD:""},this.color.copy($.color),this.roughness=$.roughness,this.metalness=$.metalness,this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.emissive.copy($.emissive),this.emissiveMap=$.emissiveMap,this.emissiveIntensity=$.emissiveIntensity,this.bumpMap=$.bumpMap,this.bumpScale=$.bumpScale,this.normalMap=$.normalMap,this.normalMapType=$.normalMapType,this.normalScale.copy($.normalScale),this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.roughnessMap=$.roughnessMap,this.metalnessMap=$.metalnessMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.envMapIntensity=$.envMapIntensity,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.flatShading=$.flatShading,this.fog=$.fog,this}}function D4($,J,Q){if(!$||!Q&&$.constructor===J)return $;if(typeof J.BYTES_PER_ELEMENT==="number")return new J($);return Array.prototype.slice.call($)}function $G($){return ArrayBuffer.isView($)&&!($ instanceof DataView)}class I5{constructor($,J,Q,Z){this.parameterPositions=$,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new J.constructor(Q),this.sampleValues=J,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate($){let J=this.parameterPositions,Q=this._cachedIndex,Z=J[Q],X=J[Q-1];Q:{$:{let K;J:{Z:if(!($<Z)){for(let W=Q+2;;){if(Z===void 0){if($<X)break Z;return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===W)break;if(X=Z,Z=J[++Q],$<Z)break $}K=J.length;break J}if(!($>=X)){let W=J[1];if($<W)Q=2,X=W;for(let Y=Q-2;;){if(X===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===Y)break;if(Z=X,X=J[--Q-1],$>=X)break $}K=Q,Q=0;break J}break Q}while(Q<K){let W=Q+K>>>1;if($<J[W])K=W;else Q=W+1}if(Z=J[Q],X=J[Q-1],X===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,X,Z)}return this.interpolate_(Q,X,$,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_($){let J=this.resultBuffer,Q=this.sampleValues,Z=this.valueSize,X=$*Z;for(let K=0;K!==Z;++K)J[K]=Q[X+K];return J}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class NQ extends I5{constructor($,J,Q,Z){super($,J,Q,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_($,J,Q){let Z=this.parameterPositions,X=$-2,K=$+1,W=Z[X],Y=Z[K];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:X=$,W=2*J-Q;break;case 2402:X=Z.length-2,W=J+Z[X]-Z[X+1];break;default:X=$,W=Q}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=$,Y=2*Q-J;break;case 2402:K=1,Y=Q+Z[1]-Z[0];break;default:K=$-1,Y=J}let G=(Q-J)*0.5,H=this.valueSize;this._weightPrev=G/(J-W),this._weightNext=G/(Y-Q),this._offsetPrev=X*H,this._offsetNext=K*H}interpolate_($,J,Q,Z){let X=this.resultBuffer,K=this.sampleValues,W=this.valueSize,Y=$*W,G=Y-W,H=this._offsetPrev,U=this._offsetNext,q=this._weightPrev,V=this._weightNext,F=(Q-J)/(Z-J),D=F*F,M=D*F,N=-q*M+2*q*D-q*F,z=(1+q)*M+(-1.5-2*q)*D+(-0.5+q)*F+1,_=(-1-V)*M+(1.5+V)*D+0.5*F,R=V*M-V*D;for(let L=0;L!==W;++L)X[L]=N*K[H+L]+z*K[G+L]+_*K[Y+L]+R*K[U+L];return X}}class zQ extends I5{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let X=this.resultBuffer,K=this.sampleValues,W=this.valueSize,Y=$*W,G=Y-W,H=(Q-J)/(Z-J),U=1-H;for(let q=0;q!==W;++q)X[q]=K[G+q]*U+K[Y+q]*H;return X}}class DQ extends I5{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($){return this.copySampleValue_($-1)}}class B6{constructor($,J,Q,Z){if($===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(J===void 0||J.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+$);this.name=$,this.times=D4(J,this.TimeBufferType),this.values=D4(Q,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON($){let J=$.constructor,Q;if(J.toJSON!==this.toJSON)Q=J.toJSON($);else{Q={name:$.name,times:D4($.times,Array),values:D4($.values,Array)};let Z=$.getInterpolation();if(Z!==$.DefaultInterpolation)Q.interpolation=Z}return Q.type=$.ValueTypeName,Q}InterpolantFactoryMethodDiscrete($){return new DQ(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodLinear($){return new zQ(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodSmooth($){return new NQ(this.times,this.values,this.getValueSize(),$)}setInterpolation($){let J;switch($){case 2300:J=this.InterpolantFactoryMethodDiscrete;break;case 2301:J=this.InterpolantFactoryMethodLinear;break;case 2302:J=this.InterpolantFactoryMethodSmooth;break}if(J===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if($!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=J,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift($){if($!==0){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]+=$}return this}scale($){if($!==1){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]*=$}return this}trim($,J){let Q=this.times,Z=Q.length,X=0,K=Z-1;while(X!==Z&&Q[X]<$)++X;while(K!==-1&&Q[K]>J)--K;if(++K,X!==0||K!==Z){if(X>=K)K=Math.max(K,1),X=K-1;let W=this.getValueSize();this.times=Q.slice(X,K),this.values=this.values.slice(X*W,K*W)}return this}validate(){let $=!0,J=this.getValueSize();if(J-Math.floor(J)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),$=!1;let Q=this.times,Z=this.values,X=Q.length;if(X===0)console.error("THREE.KeyframeTrack: Track is empty.",this),$=!1;let K=null;for(let W=0;W!==X;W++){let Y=Q[W];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,W,Y),$=!1;break}if(K!==null&&K>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,W,Y,K),$=!1;break}K=Y}if(Z!==void 0){if($G(Z))for(let W=0,Y=Z.length;W!==Y;++W){let G=Z[W];if(isNaN(G)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,W,G),$=!1;break}}}return $}optimize(){let $=this.times.slice(),J=this.values.slice(),Q=this.getValueSize(),Z=this.getInterpolation()===2302,X=$.length-1,K=1;for(let W=1;W<X;++W){let Y=!1,G=$[W],H=$[W+1];if(G!==H&&(W!==1||G!==$[0]))if(!Z){let U=W*Q,q=U-Q,V=U+Q;for(let F=0;F!==Q;++F){let D=J[U+F];if(D!==J[q+F]||D!==J[V+F]){Y=!0;break}}}else Y=!0;if(Y){if(W!==K){$[K]=$[W];let U=W*Q,q=K*Q;for(let V=0;V!==Q;++V)J[q+V]=J[U+V]}++K}}if(X>0){$[K]=$[X];for(let W=X*Q,Y=K*Q,G=0;G!==Q;++G)J[Y+G]=J[W+G];++K}if(K!==$.length)this.times=$.slice(0,K),this.values=J.slice(0,K*Q);else this.times=$,this.values=J;return this}clone(){let $=this.times.slice(),J=this.values.slice(),Z=new this.constructor(this.name,$,J);return Z.createInterpolant=this.createInterpolant,Z}}B6.prototype.TimeBufferType=Float32Array;B6.prototype.ValueBufferType=Float32Array;B6.prototype.DefaultInterpolation=2301;class c8 extends B6{constructor($,J,Q){super($,J,Q)}}c8.prototype.ValueTypeName="bool";c8.prototype.ValueBufferType=Array;c8.prototype.DefaultInterpolation=2300;c8.prototype.InterpolantFactoryMethodLinear=void 0;c8.prototype.InterpolantFactoryMethodSmooth=void 0;class MQ extends B6{}MQ.prototype.ValueTypeName="color";class RQ extends B6{}RQ.prototype.ValueTypeName="number";class OQ extends I5{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let X=this.resultBuffer,K=this.sampleValues,W=this.valueSize,Y=(Q-J)/(Z-J),G=$*W;for(let H=G+W;G!==H;G+=4)O6.slerpFlat(X,0,K,G-W,K,G,Y);return X}}class J9 extends B6{InterpolantFactoryMethodLinear($){return new OQ(this.times,this.values,this.getValueSize(),$)}}J9.prototype.ValueTypeName="quaternion";J9.prototype.InterpolantFactoryMethodSmooth=void 0;class n8 extends B6{constructor($,J,Q){super($,J,Q)}}n8.prototype.ValueTypeName="string";n8.prototype.ValueBufferType=Array;n8.prototype.DefaultInterpolation=2300;n8.prototype.InterpolantFactoryMethodLinear=void 0;n8.prototype.InterpolantFactoryMethodSmooth=void 0;class BQ extends B6{}BQ.prototype.ValueTypeName="vector";var NJ={enabled:!1,files:{},add:function($,J){if(this.enabled===!1)return;this.files[$]=J},get:function($){if(this.enabled===!1)return;return this.files[$]},remove:function($){delete this.files[$]},clear:function(){this.files={}}};class EQ{constructor($,J,Q){let Z=this,X=!1,K=0,W=0,Y=void 0,G=[];this.onStart=void 0,this.onLoad=$,this.onProgress=J,this.onError=Q,this.itemStart=function(H){if(W++,X===!1){if(Z.onStart!==void 0)Z.onStart(H,K,W)}X=!0},this.itemEnd=function(H){if(K++,Z.onProgress!==void 0)Z.onProgress(H,K,W);if(K===W){if(X=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(H){if(Z.onError!==void 0)Z.onError(H)},this.resolveURL=function(H){if(Y)return Y(H);return H},this.setURLModifier=function(H){return Y=H,this},this.addHandler=function(H,U){return G.push(H,U),this},this.removeHandler=function(H){let U=G.indexOf(H);if(U!==-1)G.splice(U,2);return this},this.getHandler=function(H){for(let U=0,q=G.length;U<q;U+=2){let V=G[U],F=G[U+1];if(V.global)V.lastIndex=0;if(V.test(H))return F}return null}}}var JG=new EQ;class P4{constructor($){this.manager=$!==void 0?$:JG,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync($,J){let Q=this;return new Promise(function(Z,X){Q.load($,Z,J,X)})}parse(){}setCrossOrigin($){return this.crossOrigin=$,this}setWithCredentials($){return this.withCredentials=$,this}setPath($){return this.path=$,this}setResourcePath($){return this.resourcePath=$,this}setRequestHeader($){return this.requestHeader=$,this}}P4.DEFAULT_MATERIAL_NAME="__DEFAULT";class _Q extends P4{constructor($){super($)}load($,J,Q,Z){if(this.path!==void 0)$=this.path+$;$=this.manager.resolveURL($);let X=this,K=NJ.get($);if(K!==void 0)return X.manager.itemStart($),setTimeout(function(){if(J)J(K);X.manager.itemEnd($)},0),K;let W=M5("img");function Y(){if(H(),NJ.add($,this),J)J(this);X.manager.itemEnd($)}function G(U){if(H(),Z)Z(U);X.manager.itemError($),X.manager.itemEnd($)}function H(){W.removeEventListener("load",Y,!1),W.removeEventListener("error",G,!1)}if(W.addEventListener("load",Y,!1),W.addEventListener("error",G,!1),$.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)W.crossOrigin=this.crossOrigin}return X.manager.itemStart($),W.src=$,W}}class Q9 extends P4{constructor($){super($)}load($,J,Q,Z){let X=new x1,K=new _Q(this.manager);return K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load($,function(W){if(X.image=W,X.needsUpdate=!0,J!==void 0)J(X)},Q,Z),X}}class x4 extends _1{constructor($,J=1){super();this.isLight=!0,this.type="Light",this.color=new N0($),this.intensity=J}dispose(){}copy($,J){return super.copy($,J),this.color.copy($.color),this.intensity=$.intensity,this}toJSON($){let J=super.toJSON($);if(J.object.color=this.color.getHex(),J.object.intensity=this.intensity,this.groundColor!==void 0)J.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)J.object.distance=this.distance;if(this.angle!==void 0)J.object.angle=this.angle;if(this.decay!==void 0)J.object.decay=this.decay;if(this.penumbra!==void 0)J.object.penumbra=this.penumbra;if(this.shadow!==void 0)J.object.shadow=this.shadow.toJSON();if(this.target!==void 0)J.object.target=this.target.uuid;return J}}class Z9 extends x4{constructor($,J,Q){super($,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new N0(J)}copy($,J){return super.copy($,J),this.groundColor.copy($.groundColor),this}}var I7=new $1,zJ=new C,DJ=new C;class X9{constructor($){this.camera=$,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.map=null,this.mapPass=null,this.matrix=new $1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new C4,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new t0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices($){let J=this.camera,Q=this.matrix;zJ.setFromMatrixPosition($.matrixWorld),J.position.copy(zJ),DJ.setFromMatrixPosition($.target.matrixWorld),J.lookAt(DJ),J.updateMatrixWorld(),I7.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),this._frustum.setFromProjectionMatrix(I7),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(I7)}getViewport($){return this._viewports[$]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy($){return this.camera=$.camera.clone(),this.intensity=$.intensity,this.bias=$.bias,this.radius=$.radius,this.mapSize.copy($.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let $={};if(this.intensity!==1)$.intensity=this.intensity;if(this.bias!==0)$.bias=this.bias;if(this.normalBias!==0)$.normalBias=this.normalBias;if(this.radius!==1)$.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)$.mapSize=this.mapSize.toArray();return $.camera=this.camera.toJSON(!1).object,delete $.camera.matrix,$}}var MJ=new $1,Y5=new C,T7=new C;class CQ extends X9{constructor(){super(new P1(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new o(4,2),this._viewportCount=6,this._viewports=[new t0(2,1,1,1),new t0(0,1,1,1),new t0(3,1,1,1),new t0(1,1,1,1),new t0(3,0,1,1),new t0(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices($,J=0){let Q=this.camera,Z=this.matrix,X=$.distance||Q.far;if(X!==Q.far)Q.far=X,Q.updateProjectionMatrix();Y5.setFromMatrixPosition($.matrixWorld),Q.position.copy(Y5),T7.copy(Q.position),T7.add(this._cubeDirections[J]),Q.up.copy(this._cubeUps[J]),Q.lookAt(T7),Q.updateMatrixWorld(),Z.makeTranslation(-Y5.x,-Y5.y,-Y5.z),MJ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(MJ)}}class U8 extends x4{constructor($,J,Q=0,Z=2){super($,J);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=Z,this.shadow=new CQ}get power(){return this.intensity*4*Math.PI}set power($){this.intensity=$/(4*Math.PI)}dispose(){this.shadow.dispose()}copy($,J){return super.copy($,J),this.distance=$.distance,this.decay=$.decay,this.shadow=$.shadow.clone(),this}}class wQ extends X9{constructor(){super(new C5(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class K9 extends x4{constructor($,J){super($,J);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_1.DEFAULT_UP),this.updateMatrix(),this.target=new _1,this.shadow=new wQ}dispose(){this.shadow.dispose()}copy($){return super.copy($),this.target=$.target.clone(),this.shadow=$.shadow.clone(),this}}class W9 extends q1{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy($){return super.copy($),this.instanceCount=$.instanceCount,this}toJSON(){let $=super.toJSON();return $.instanceCount=this.instanceCount,$.isInstancedBufferGeometry=!0,$}}class T5{constructor($=!0){this.autoStart=$,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=RJ(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let $=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let J=RJ();$=(J-this.oldTime)/1000,this.oldTime=J,this.elapsedTime+=$}return $}}function RJ(){return performance.now()}var Y9="\\[\\]\\.:\\/",QG=new RegExp("["+Y9+"]","g"),G9="[^"+Y9+"]",ZG="[^"+Y9.replace("\\.","")+"]",XG=/((?:WC+[\/:])*)/.source.replace("WC",G9),KG=/(WCOD+)?/.source.replace("WCOD",ZG),WG=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",G9),YG=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",G9),GG=new RegExp("^"+XG+KG+WG+YG+"$"),HG=["material","materials","bones","map"];class LQ{constructor($,J,Q){let Z=Q||Y1.parseTrackName(J);this._targetGroup=$,this._bindings=$.subscribe_(J,Z)}getValue($,J){this.bind();let Q=this._targetGroup.nCachedObjects_,Z=this._bindings[Q];if(Z!==void 0)Z.getValue($,J)}setValue($,J){let Q=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,X=Q.length;Z!==X;++Z)Q[Z].setValue($,J)}bind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].bind()}unbind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].unbind()}}class Y1{constructor($,J,Q){this.path=J,this.parsedPath=Q||Y1.parseTrackName(J),this.node=Y1.findNode($,this.parsedPath.nodeName),this.rootNode=$,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create($,J,Q){if(!($&&$.isAnimationObjectGroup))return new Y1($,J,Q);else return new Y1.Composite($,J,Q)}static sanitizeNodeName($){return $.replace(/\s/g,"_").replace(QG,"")}static parseTrackName($){let J=GG.exec($);if(J===null)throw Error("PropertyBinding: Cannot parse trackName: "+$);let Q={nodeName:J[2],objectName:J[3],objectIndex:J[4],propertyName:J[5],propertyIndex:J[6]},Z=Q.nodeName&&Q.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let X=Q.nodeName.substring(Z+1);if(HG.indexOf(X)!==-1)Q.nodeName=Q.nodeName.substring(0,Z),Q.objectName=X}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+$);return Q}static findNode($,J){if(J===void 0||J===""||J==="."||J===-1||J===$.name||J===$.uuid)return $;if($.skeleton){let Q=$.skeleton.getBoneByName(J);if(Q!==void 0)return Q}if($.children){let Q=function(X){for(let K=0;K<X.length;K++){let W=X[K];if(W.name===J||W.uuid===J)return W;let Y=Q(W.children);if(Y)return Y}return null},Z=Q($.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct($,J){$[J]=this.targetObject[this.propertyName]}_getValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)$[J++]=Q[Z]}_getValue_arrayElement($,J){$[J]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray($,J){this.resolvedProperty.toArray($,J)}_setValue_direct($,J){this.targetObject[this.propertyName]=$[J]}_setValue_direct_setNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)Q[Z]=$[J++]}_setValue_array_setNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)Q[Z]=$[J++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)Q[Z]=$[J++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement($,J){this.resolvedProperty[this.propertyIndex]=$[J]}_setValue_arrayElement_setNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray($,J){this.resolvedProperty.fromArray($,J)}_setValue_fromArray_setNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound($,J){this.bind(),this.getValue($,J)}_setValue_unbound($,J){this.bind(),this.setValue($,J)}bind(){let $=this.node,J=this.parsedPath,Q=J.objectName,Z=J.propertyName,X=J.propertyIndex;if(!$)$=Y1.findNode(this.rootNode,J.nodeName),this.node=$;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!$){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let G=J.objectIndex;switch(Q){case"materials":if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}$=$.material.materials;break;case"bones":if(!$.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}$=$.skeleton.bones;for(let H=0;H<$.length;H++)if($[H].name===G){G=H;break}break;case"map":if("map"in $){$=$.map;break}if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}$=$.material.map;break;default:if($[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}$=$[Q]}if(G!==void 0){if($[G]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,$);return}$=$[G]}}let K=$[Z];if(K===void 0){let G=J.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+G+"."+Z+" but it wasn't found.",$);return}let W=this.Versioning.None;if(this.targetObject=$,$.needsUpdate!==void 0)W=this.Versioning.NeedsUpdate;else if($.matrixWorldNeedsUpdate!==void 0)W=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(X!==void 0){if(Z==="morphTargetInfluences"){if(!$.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!$.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if($.morphTargetDictionary[X]!==void 0)X=$.morphTargetDictionary[X]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=X}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Y1.Composite=LQ;Y1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Y1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Y1.prototype.GetterByBindingType=[Y1.prototype._getValue_direct,Y1.prototype._getValue_array,Y1.prototype._getValue_arrayElement,Y1.prototype._getValue_toArray];Y1.prototype.SetterByBindingTypeAndVersioning=[[Y1.prototype._setValue_direct,Y1.prototype._setValue_direct_setNeedsUpdate,Y1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Y1.prototype._setValue_array,Y1.prototype._setValue_array_setNeedsUpdate,Y1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Y1.prototype._setValue_arrayElement,Y1.prototype._setValue_arrayElement_setNeedsUpdate,Y1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Y1.prototype._setValue_fromArray,Y1.prototype._setValue_fromArray_setNeedsUpdate,Y1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K3=new Float32Array(1);class s6{constructor($=1,J=0,Q=0){return this.radius=$,this.phi=J,this.theta=Q,this}set($,J,Q){return this.radius=$,this.phi=J,this.theta=Q,this}copy($){return this.radius=$.radius,this.phi=$.phi,this.theta=$.theta,this}makeSafe(){return this.phi=Math.max(0.000001,Math.min(Math.PI-0.000001,this.phi)),this}setFromVector3($){return this.setFromCartesianCoords($.x,$.y,$.z)}setFromCartesianCoords($,J,Q){if(this.radius=Math.sqrt($*$+J*J+Q*Q),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2($,Q),this.phi=Math.acos(E1(J/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class H9 extends n6{constructor($,J=null){super();this.object=$,this.domElement=J,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var AQ={type:"change"},q9={type:"start"},IQ={type:"end"},b4=new g8,kQ=new Q6,UG=Math.cos(70*s0.DEG2RAD),A1=new C,c1=2*Math.PI,H1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},U9=0.000001;class V9 extends H9{constructor($,J=null){super($,J);if(this.state=H1.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Y8.ROTATE,MIDDLE:Y8.DOLLY,RIGHT:Y8.PAN},this.touches={ONE:G8.ROTATE,TWO:G8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new O6,this._lastTargetPosition=new C,this._quat=new O6().setFromUnitVectors($.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new s6,this._sphericalDelta=new s6,this._scale=1,this._panOffset=new C,this._rotateStart=new o,this._rotateEnd=new o,this._rotateDelta=new o,this._panStart=new o,this._panEnd=new o,this._panDelta=new o,this._dollyStart=new o,this._dollyEnd=new o,this._dollyDelta=new o,this._dollyDirection=new C,this._mouse=new o,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VG.bind(this),this._onPointerDown=qG.bind(this),this._onPointerUp=FG.bind(this),this._onContextMenu=BG.bind(this),this._onMouseWheel=DG.bind(this),this._onKeyDown=MG.bind(this),this._onTouchStart=RG.bind(this),this._onTouchMove=OG.bind(this),this._onMouseDown=NG.bind(this),this._onMouseMove=zG.bind(this),this._interceptControlDown=EG.bind(this),this._interceptControlUp=_G.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(AQ),this.update(),this.state=H1.NONE}update($=null){let J=this.object.position;if(A1.copy(J).sub(this.target),A1.applyQuaternion(this._quat),this._spherical.setFromVector3(A1),this.autoRotate&&this.state===H1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(Z)){if(Q<-Math.PI)Q+=c1;else if(Q>Math.PI)Q-=c1;if(Z<-Math.PI)Z+=c1;else if(Z>Math.PI)Z-=c1;if(Q<=Z)this._spherical.theta=Math.max(Q,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+Z)/2?Math.max(Q,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let X=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),X=K!=this._spherical.radius}if(A1.setFromSpherical(this._spherical),A1.applyQuaternion(this._quatInverse),J.copy(this.target).add(A1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let W=A1.length();K=this._clampDistance(W*this._scale);let Y=W-K;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),X=!!Y}else if(this.object.isOrthographicCamera){let W=new C(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),X=Y!==this.object.zoom;let G=new C(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(W),this.object.updateMatrixWorld(),K=A1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(b4.origin.copy(this.object.position),b4.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(b4.direction))<UG)this.object.lookAt(this.target);else kQ.setFromNormalAndCoplanarPoint(this.object.up,this.target),b4.intersectPlane(kQ,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),X=!0}if(this._scale=1,this._performCursorZoom=!1,X||this._lastPosition.distanceToSquared(this.object.position)>U9||8*(1-this._lastQuaternion.dot(this.object.quaternion))>U9||this._lastTargetPosition.distanceToSquared(this.target)>U9)return this.dispatchEvent(AQ),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return c1/60*this.autoRotateSpeed*$;else return c1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){A1.setFromMatrixColumn(J,0),A1.multiplyScalar(-$),this._panOffset.add(A1)}_panUp($,J){if(this.screenSpacePanning===!0)A1.setFromMatrixColumn(J,1);else A1.setFromMatrixColumn(J,0),A1.crossVectors(this.object.up,A1);A1.multiplyScalar($),this._panOffset.add(A1)}_pan($,J){let Q=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;A1.copy(Z).sub(this.target);let X=A1.length();X*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*X/Q.clientHeight,this.object.matrix),this._panUp(2*J*X/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),Z=$-Q.left,X=J-Q.top,K=Q.width,W=Q.height;this._mouse.x=Z/K*2-1,this._mouse.y=-(X/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(c1*this._rotateDelta.x/J.clientHeight),this._rotateUp(c1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._rotateStart.set(Q,Z)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panStart.set(Q,Z)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,X=Math.sqrt(Q*Q+Z*Z);this._dollyStart.set(0,X)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),Z=0.5*($.pageX+Q.x),X=0.5*($.pageY+Q.y);this._rotateEnd.set(Z,X)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(c1*this._rotateDelta.x/J.clientHeight),this._rotateUp(c1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panEnd.set(Q,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,X=Math.sqrt(Q*Q+Z*Z);this._dollyEnd.set(0,X),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+J.x)*0.5,W=($.pageY+J.y)*0.5;this._updateZoomParameters(K,W)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new o,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function qG($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function VG($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function FG($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(IQ),this.state=H1.NONE;break;case 1:let J=this._pointers[0],Q=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Q.x,pageY:Q.y});break}}function NG($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case Y8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=H1.DOLLY;break;case Y8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}break;case Y8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(q9)}function zG($){switch(this.state){case H1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case H1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case H1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function DG($){if(this.enabled===!1||this.enableZoom===!1||this.state!==H1.NONE)return;$.preventDefault(),this.dispatchEvent(q9),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(IQ)}function MG($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function RG($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case G8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=H1.TOUCH_ROTATE;break;case G8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=H1.TOUCH_PAN;break;default:this.state=H1.NONE}break;case 2:switch(this.touches.TWO){case G8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=H1.TOUCH_DOLLY_PAN;break;case G8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=H1.TOUCH_DOLLY_ROTATE;break;default:this.state=H1.NONE}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(q9)}function OG($){switch(this._trackPointer($),this.state){case H1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case H1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case H1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case H1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=H1.NONE}}function BG($){if(this.enabled===!1)return;$.preventDefault()}function EG($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function _G($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var y4=["drone","free","site","far","bird"],CG={site:{label:"Site",offset:[40,9,-22],frame:150},far:{label:"Far",offset:[-320,4,260],frame:120}},wG=new s6(110,s0.degToRad(97),Math.PI/4),j4={theta:Math.atan2(-380,300),distance:484,height:22,zoom:1};function TQ($){let J=$.deltaY*($.deltaMode===1?16:$.deltaMode===2?400:1);return Math.exp(s0.clamp(J,-150,150)*0.0013)}var SQ=($,J,Q)=>$+(J-$)*(1-Math.exp(-Q*12));class F9{camera;canvas;keys;subject;help;siteCameras;mode="drone";swarmShot=!1;controls;orbitOffset=new C().setFromSpherical(wG);orbitLast=new C;lastUserMove=0;fly={yaw:0,pitch:0,velocity:new C,speed:60,drag:null};swarm={...j4,drag:null};swarmZoom=j4.zoom;swarmTarget=new C;swarmSpread=200;tmp=new C;buttons;aim=new C;birdSpot=new C;zoom={site:1,far:1,bird:1};zoomGoal={site:1,far:1,bird:1};auto=null;lastVehicle=new C;push=1;aerialBearing=0;constructor($,J,Q,Z,X,K=CG){this.camera=$;this.canvas=J;this.keys=Q;this.subject=Z;this.help=X;this.siteCameras=K;let W=new V9($,J);W.enabled=!1,W.enableDamping=!0,W.dampingFactor=0.08,W.enablePan=!1,W.rotateSpeed=0.45,W.zoomSpeed=0.7,W.minDistance=25,W.maxDistance=1500,W.minPolarAngle=s0.degToRad(68),W.maxPolarAngle=s0.degToRad(104),W.addEventListener("start",()=>{this.lastUserMove=performance.now()}),W.addEventListener("end",()=>{this.lastUserMove=performance.now()}),this.controls=W,this.buttons=Array.from(document.querySelectorAll("[data-cam]"));for(let Y of this.buttons){Y.onclick=()=>this.set(Y.dataset.cam??"drone");let G=y4.indexOf(Y.dataset.cam)+1;if(G>0&&!Y.querySelector(".key"))Y.insertAdjacentHTML("afterbegin",`<span class="key">${G}</span>`)}this.wireFly(),this.wireSwarm(),this.wireSite()}setAutoCut($){if($)this.auto={shot:"swarm",since:performance.now(),phase:"falling",landedAt:0,still:0,turn:0,saved:{swarmShot:this.swarmShot,orbit:this.orbitOffset.clone()}},this.subject.vehicle(this.lastVehicle),this.cut("swarm");else if(this.auto){let{saved:J}=this.auto;this.auto=null,this.push=1,this.swarmShot=J.swarmShot,this.orbitOffset.copy(J.orbit),this.set(this.mode==="free"?"free":"drone",!0)}}cut($){let J=this.auto;if(!J)return;if(J.shot=$,J.since=performance.now(),J.turn+=1,$==="swarm"||$==="chase"){if(this.swarmShot=$==="swarm",$==="chase"){let Q=J.phase==="landed";this.orbitOffset.setFromSpherical(new s6(Q?120:160,s0.degToRad(Q?78:97),Math.PI/4+J.turn*1.9)),this.lastUserMove=0}this.set("drone",!0)}else{if($==="aerial")this.aerialBearing=Math.atan2(260,-320)+(J.turn%2?0.9:-0.6);this.set($==="wide"?"far":$==="aerial"?"bird":$==="deck"?"site":$)}}updateAutoCut($){let J=this.auto;if(!J)return;let Q=performance.now(),Z=Q-J.since,X=this.subject.vehicle(this.tmp),K=$>0?X.distanceTo(this.lastVehicle)/$:0;this.lastVehicle.copy(X);let W=X.y-this.subject.site(new C).y;if(this.push=1.1-0.18*Math.min(Z/7000,1),J.still=K<0.8&&W<120?J.still+$:0,J.phase!=="landed"&&J.still>0.6)J.phase="landed",J.landedAt=Q;if(J.phase==="falling"){if(W<260)return J.phase="final",this.cut("aerial");if(J.shot==="swarm"&&(W<1150&&Z>2500||Z>6000))return this.cut("chase");if(J.shot==="chase"&&Z>3800&&W<700)this.cut("wide");return}if(J.phase==="final"){if(Z>14000)J.phase="landed";return}if(J.landedAt&&Q-J.landedAt<3500)return;let Y=["deck","chase","wide","aerial","bird"];if(J.shot==="aerial"&&J.turn<=5)return this.cut("deck");if(Z>(J.shot==="deck"||J.shot==="chase"?4500:5500)){let G=Y.indexOf(J.shot);this.cut(Y[(G+1)%Y.length]??"wide")}}label($){if($==="site"||$==="far")return this.siteCameras[$].label;return{drone:"Drone",free:"Free",bird:"Bird's-eye",fixed:"Fixed"}[$]}setSwarmShot($){this.swarmShot=$,this.set(this.mode,!0)}set($,J=!1){let Q=!J&&this.mode==="drone";this.mode=$;let Z=$==="drone"&&!this.swarmShot;if(this.controls.enabled=Z,$==="free")this.enterFly();if($==="site"||$==="far"||$==="bird")this.subject.vehicle(this.aim),this.birdSpot.copy(this.aim);let X=$==="drone"&&this.swarmShot?"swarm":$==="fixed"?"drone":$;if(this.help.show(X,this.label($),y4.map((K)=>this.label(K))),Z&&(!Q||J)){let K=this.subject.vehicle(new C);this.orbitLast.copy(K),this.controls.target.copy(K),this.camera.position.copy(K).add(this.orbitOffset),this.controls.update()}for(let K of this.buttons)K.classList.toggle("on",K.dataset.cam===$)}pose($,J,Q=50){this.mode="fixed",this.camera.position.set(...$),this.camera.lookAt(new C(...J)),this.camera.fov=Q}headingDegrees(){let $=this.camera.getWorldDirection(this.tmp);if(Math.hypot($.x,$.z)<=0.05)return null;return s0.radToDeg(Math.atan2(-$.z,$.x))}distanceToVehicle(){return this.camera.position.distanceTo(this.subject.vehicle(this.tmp))}enterFly(){let $=new s1().setFromQuaternion(this.camera.quaternion,"YXZ");this.fly.yaw=$.y,this.fly.pitch=$.x,this.fly.velocity.set(0,0,0)}faceVehicle(){let $=this.subject.vehicle(new C).sub(this.camera.position).normalize();this.fly.yaw=Math.atan2(-$.x,-$.z),this.fly.pitch=Math.asin(s0.clamp($.y,-1,1))}wireFly(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(this.mode!=="free"||J.button!==0)return;this.fly.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.fly.drag;if(!Q)return;this.fly.yaw-=(J.clientX-Q.x)*0.0028,this.fly.pitch=s0.clamp(this.fly.pitch-(J.clientY-Q.y)*0.0028,-1.5,1.5),this.fly.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{this.fly.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(this.mode!=="free")return;J.preventDefault(),this.fly.speed=s0.clamp(this.fly.speed*(J.deltaY<0?1.25:0.8),5,1500),this.help.note(`Flying speed ${Math.round(this.fly.speed)} m/s`)},{passive:!1})}updateFly($){let{camera:J,keys:Q,fly:Z}=this;J.quaternion.setFromEuler(new s1(Z.pitch,Z.yaw,0,"YXZ"));let X=new C(0,0,-1).applyQuaternion(J.quaternion),K=new C(1,0,0).applyQuaternion(J.quaternion),W=new C().addScaledVector(X,Q.pair("KeyW","KeyS")).addScaledVector(K,Q.pair("KeyD","KeyA")).addScaledVector(new C(0,1,0),Q.pair("KeyE","KeyQ"));if(W.lengthSq()>0)W.normalize().multiplyScalar(Z.speed*(Q.shift()?4:1));if(Z.velocity.lerp(W,1-Math.exp(-$*6)),J.position.addScaledVector(Z.velocity,$),J.position.y<2)J.position.y=2;J.fov=50}get swarmActive(){return this.swarmShot&&this.mode==="drone"}clampSwarm(){let $=this.swarm;$.distance=s0.clamp($.distance,140,1600),$.height=s0.clamp($.height,4,600),$.zoom=s0.clamp($.zoom,0.45,2.5)}wireSwarm(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(!this.swarmActive||J.button!==0)return;this.swarm.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.swarm.drag;if(!Q)return;this.swarm.theta-=(J.clientX-Q.x)*0.004,this.swarm.height*=Math.exp((J.clientY-Q.y)*0.006),this.clampSwarm(),this.swarm.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{if(!this.swarm.drag)return;this.swarm.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(!this.swarmActive)return;J.preventDefault(),this.swarmZoom=s0.clamp(this.swarmZoom*TQ(J),0.45,2.5)},{passive:!1}),$.addEventListener("dblclick",()=>{if(!this.swarmActive)return;Object.assign(this.swarm,j4),this.swarmZoom=j4.zoom,this.help.note("Camera back to the default shot")})}updateSwarm($){let{camera:J,keys:Q,swarm:Z}=this,X=[this.subject.vehicle(new C),...this.subject.swarm()],K=X.reduce((U,q)=>U.add(q),new C).multiplyScalar(1/X.length),W=Math.max(...X.map((U)=>U.distanceTo(K)),40);this.swarmTarget.lerp(K,1-Math.exp(-$*3)),this.swarmSpread+=(W-this.swarmSpread)*(1-Math.exp(-$*2)),Z.theta+=Q.pair("KeyA","KeyD")*0.6*$,Z.height*=Math.exp(Q.pair("KeyE","KeyQ")*1.2*$),Z.distance*=Math.exp(Q.pair("KeyS","KeyW")*1*$),this.clampSwarm();let G=this.subject.site(new C).add(new C(Math.sin(Z.theta)*Z.distance,Z.height,Math.cos(Z.theta)*Z.distance));J.position.copy(G),J.lookAt(this.swarmTarget),J.fov=s0.clamp(s0.radToDeg(2*Math.atan((this.swarmSpread+70)*Z.zoom/G.distanceTo(this.swarmTarget))),3,70);let H=this.subject.shake();if(H>0.01)J.position.add(new C((Math.random()-0.5)*H,(Math.random()-0.5)*H,0))}wireSite(){this.canvas.addEventListener("wheel",($)=>{let J=this.mode;if(J!=="site"&&J!=="far"&&J!=="bird")return;$.preventDefault(),this.zoomGoal[J]=s0.clamp(this.zoomGoal[J]*TQ($),0.25,4)},{passive:!1})}updateSite($,J,Q){let{camera:Z}=this;Z.position.copy(this.subject.site(this.tmp)).add(new C(...J.offset));let X=this.auto?.shot==="wide",K=this.subject.vehicle(new C),W=this.subject.site(new C),Y=X?K.clone().lerp(W,0.35):K;this.aim.lerp(Y,1-Math.exp(-$*2.5)),Z.lookAt(this.aim);let G=Math.max(Z.position.distanceTo(this.aim),1),H=(X?Math.max(K.distanceTo(W)*1.5+160,280):J.frame)*Q*this.push;Z.fov=s0.clamp(s0.radToDeg(2*Math.atan(H/2/G)),4,70),this.addShake()}updateBird($){if(this.auto?.shot==="aerial")return this.updateAerial($);let{camera:J}=this,Q=this.subject.site(new C),Z=this.subject.vehicle(this.tmp),X=new C(Q.x+0.35*(Z.x-Q.x),Q.y,Q.z+0.35*(Z.z-Q.z));this.aim.lerp(X,1-Math.exp(-$*2));let K=Math.max(Z.y-Q.y+250,420)*this.zoom.bird,W=new C(this.aim.x,Q.y+K,this.aim.z+0.12*K);this.birdSpot.lerp(W,1-Math.exp(-$*1.5)),J.position.copy(this.birdSpot),J.lookAt(this.aim);let Y=Math.hypot(Z.x-Q.x,Z.z-Q.z),G=(Math.max(Y,70)+60)*this.push*(this.auto?1.8:1);J.fov=s0.clamp(s0.radToDeg(2*Math.atan(G/J.position.distanceTo(this.aim))),10,75),this.addShake()}updateAerial($){let{camera:J}=this,Q=this.subject.site(new C),Z=this.subject.vehicle(new C);this.aerialBearing+=0.025*$;let X=Q.clone().lerp(Z,0.4);this.aim.lerp(X,1-Math.exp(-$*2)),J.position.set(Q.x+Math.cos(this.aerialBearing)*760,Q.y+430,Q.z+Math.sin(this.aerialBearing)*760),J.lookAt(this.aim);let K=Math.max(Z.distanceTo(Q)*1.3,240)*this.push;J.fov=s0.clamp(s0.radToDeg(2*Math.atan(K/J.position.distanceTo(this.aim))),8,60)}addShake(){let $=this.subject.shake();if($>0.01)this.camera.position.add(new C((Math.random()-0.5)*$,(Math.random()-0.5)*$,0))}updateDrone($){let{camera:J,keys:Q,controls:Z}=this,X=this.subject.vehicle(this.tmp);J.position.add(X.clone().sub(this.orbitLast)),this.orbitLast.copy(X);let K=Q.pair("KeyA","KeyD")*1.1*$,W=Q.pair("KeyE","KeyQ")*0.7*$,Y=Q.pair("KeyS","KeyW")*1.3*$;if(K||W||Y){let H=new s6().setFromVector3(J.position.clone().sub(X));H.theta+=K,H.phi=s0.clamp(H.phi-W,Z.minPolarAngle,Z.maxPolarAngle),H.radius=s0.clamp(H.radius*Math.exp(Y),Z.minDistance,Z.maxDistance),J.position.copy(X).add(new C().setFromSpherical(H)),this.lastUserMove=performance.now()}Z.target.copy(X),Z.autoRotate=performance.now()-this.lastUserMove>6000,Z.autoRotateSpeed=0.5,Z.update($);let G=this.subject.floor();if(J.position.y<G)J.position.y=G;this.orbitOffset.copy(J.position).sub(X),J.fov=45}update($){this.updateAutoCut($);for(let Q of["site","far","bird"])this.zoom[Q]=SQ(this.zoom[Q],this.zoomGoal[Q],$);if(this.swarm.zoom=SQ(this.swarm.zoom,this.swarmZoom,$),this.mode==="drone"&&this.swarmShot)this.updateSwarm($);else if(this.mode==="free")this.updateFly($);else if(this.mode==="drone")this.updateDrone($);else if(this.mode==="site"||this.mode==="far")this.updateSite($,this.siteCameras[this.mode],this.zoom[this.mode]);else if(this.mode==="bird")this.updateBird($);let J=this.camera;if(this.mode==="drone"&&!this.swarmShot)J.setViewOffset(J.aspect,1,0,0.19,J.aspect,1);else if(J.view?.enabled)J.clearViewOffset();J.up.set(0,1,0),J.updateProjectionMatrix()}}function J0($,J){let Q=document.getElementById($);if(!Q)throw Error(`The page has no #${$}`);if(J&&!(Q instanceof J))throw Error(`#${$} is not a ${J.name}`);return Q}function S5($,J=document){return Array.from(J.querySelectorAll($))}function i8($){let J=$.target;return J instanceof HTMLInputElement||J instanceof HTMLSelectElement||J instanceof HTMLTextAreaElement}var x6={get($){try{return localStorage.getItem($)}catch{return null}},set($,J){try{localStorage.setItem($,J)}catch{}}};var LG=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  attribute float aSeed;
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSeed;
  void main() {
    vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    // Puffs the camera is about to fly through fade away instead of filling the screen.
    gl_PointSize = min(aSize * 900.0 / max(dist, 0.1), 360.0);
    vAlpha = aAlpha * smoothstep(1.5 * aSize, 5.0 * aSize, dist);
    vColor = aColor;
    gl_Position = projectionMatrix * mv;
  }
`,AG=`
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSeed;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d) * 2.0;
    // A ragged puff rather than a disc: noise, different for each particle, eats into its outline.
    vec2 q = d * 3.0 + vSeed * 37.0;
    float n = noise(q) * 0.65 + noise(q * 2.3) * 0.35;
    float a = (1.0 - smoothstep(0.2, 1.0, r + (n - 0.5) * 0.7)) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;class q8{count;points;pos;vel;life;maxLife;size0;size1;alpha0;color;color1;drag;buoy;fadeIn;cooling;sizeAttr;alphaAttr;colorAttr;posAttr;seedAttr;next=0;constructor($,J,Q){this.count=J;this.pos=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J).fill(1),this.size0=new Float32Array(J),this.size1=new Float32Array(J),this.alpha0=new Float32Array(J),this.color=new Float32Array(J*3),this.color1=new Float32Array(J*3),this.drag=new Float32Array(J),this.buoy=new Float32Array(J),this.fadeIn=new Float32Array(J).fill(8),this.cooling=new Float32Array(J).fill(3);let Z=new q1;this.posAttr=new I1(this.pos,3),this.sizeAttr=new I1(new Float32Array(J),1),this.alphaAttr=new I1(new Float32Array(J),1),this.colorAttr=new I1(new Float32Array(J*3),3),Z.setAttribute("position",this.posAttr),Z.setAttribute("aSize",this.sizeAttr),Z.setAttribute("aAlpha",this.alphaAttr),Z.setAttribute("aColor",this.colorAttr),this.seedAttr=new I1(new Float32Array(J),1),Z.setAttribute("aSeed",this.seedAttr),this.points=new o7(Z,new G1({vertexShader:LG,fragmentShader:AG,transparent:!0,depthWrite:!1,blending:Q?B4:_J})),this.points.frustumCulled=!1,$.add(this.points)}emit($,J,Q={}){let{life:Z=3,size0:X=2,size1:K=12,alpha:W=0.5,color:Y=[0.8,0.8,0.8],color1:G=null,drag:H=0.6,buoy:U=1,instant:q=!1,cooling:V=0.3333333333333333}=Q,F=this.next;this.next=(this.next+1)%this.count,this.pos.set([$.x,$.y,$.z],F*3),this.vel.set([J.x,J.y,J.z],F*3),this.life[F]=Z,this.maxLife[F]=Z,this.size0[F]=X,this.size1[F]=K,this.alpha0[F]=W,this.color.set(Y,F*3),this.color1.set(G??Y,F*3),this.drag[F]=H,this.buoy[F]=U,this.fadeIn[F]=q?1000:8,this.cooling[F]=1/V,this.seedAttr.array[F]=Math.random(),this.seedAttr.needsUpdate=!0}clear(){this.life.fill(0)}update($,J){let Q=this.sizeAttr.array,Z=this.alphaAttr.array,X=this.colorAttr.array,K=this.life,W=this.pos,Y=this.vel;for(let G=0;G<this.count;G++){if((K[G]??0)<=0){Z[G]=0;continue}K[G]=(K[G]??0)-$;let H=1-(K[G]??0)/(this.maxLife[G]??1),U=Math.exp(-(this.drag[G]??0)*$);for(let q=0;q<3;q++){let V=q===0?J.x:q===2?J.z:0;Y[G*3+q]=V+((Y[G*3+q]??0)-V)*U}if(Y[G*3+1]=(Y[G*3+1]??0)+(this.buoy[G]??0)*$,W[G*3]=(W[G*3]??0)+(Y[G*3]??0)*$,W[G*3+1]=Math.max((W[G*3+1]??0)+(Y[G*3+1]??0)*$,0.5),(this.buoy[G]??0)<-5&&(W[G*3+1]??0)<=0.5)K[G]=0;W[G*3+2]=(W[G*3+2]??0)+(Y[G*3+2]??0)*$,Q[G]=(this.size0[G]??0)+((this.size1[G]??0)-(this.size0[G]??0))*Math.sqrt(H),Z[G]=(this.alpha0[G]??0)*Math.min(H*(this.fadeIn[G]??8),1)*(1-H)*(1-H);for(let q=0;q<3;q++){let V=this.color[G*3+q]??0;X[G*3+q]=V+((this.color1[G*3+q]??0)-V)*Math.min(H*(this.cooling[G]??3),1)}}this.posAttr.needsUpdate=this.sizeAttr.needsUpdate=this.alphaAttr.needsUpdate=this.colorAttr.needsUpdate=!0}}var kG=()=>({deck:!1,y:0});class N9{scene;surface;fire;smoke;shake=0;debris=[];light=new U8(16742960,0,2000,1.5);constructor($,J=kG){this.scene=$;this.surface=J;this.fire=new q8($,1600,!0),this.smoke=new q8($,6000,!1),$.add(this.light)}setSurface($){this.surface=$}explode($,J,Q=1,Z=Q){let X=()=>new C(Math.random()-0.5,Math.random()-0.3,Math.random()-0.5).normalize();for(let W=0;W<700*Q;W++){let Y=X().multiplyScalar((10+Math.random()*45)*Math.sqrt(Q));this.fire.emit($.clone().addScaledVector(X(),Math.random()*6),Y.add(J.clone().multiplyScalar(0.2)),{life:0.8+Math.random()*1.6,size0:6,size1:22+Math.random()*18,alpha:0.9,color:[1,0.85,0.5],color1:[0.9,0.25,0.05],drag:2.5,buoy:8})}for(let W=0;W<500*Q;W++)this.smoke.emit($.clone().addScaledVector(X(),Math.random()*10),X().multiplyScalar(5+Math.random()*20),{life:6+Math.random()*8,size0:8,size1:45+Math.random()*40,alpha:0.55,color:[0.12,0.1,0.09],color1:[0.32,0.31,0.3],drag:0.6,buoy:3});let K=new L1({color:2763306,roughness:0.8,metalness:0.4,emissive:4198400});for(let W=0;W<40*Q;W++){let Y=new b0(new O1(0.4+Math.random()*2,0.2+Math.random(),0.4+Math.random()*3),K);Y.position.copy($),Y.castShadow=!0,this.scene.add(Y),this.debris.push({mesh:Y,v:X().multiplyScalar(15+Math.random()*40).add(new C(0,10,0)),w:X().multiplyScalar(6),state:"flying",age:0})}this.light.position.copy($),this.light.intensity=Math.max(this.light.intensity,3000000*Z),this.shake=Math.max(this.shake,1.6*Q)}splash($,J=1){for(let Q=0;Q<900*J;Q++){let Z=Math.random()*Math.PI*2,X=5+Math.random()*25;this.smoke.emit($.clone(),new C(Math.cos(Z)*X,15+Math.random()*45,Math.sin(Z)*X),{life:2+Math.random()*3,size0:2,size1:14,alpha:0.7,color:[0.92,0.95,0.97],drag:0.4,buoy:-12})}this.shake=Math.max(this.shake,0.6*J)}plop($,J){for(let Q=0;Q<30+30*J;Q++){let Z=Math.random()*Math.PI*2,X=1+Math.random()*3;this.smoke.emit($.clone(),new C(Math.cos(Z)*X,6+Math.random()*10*(0.6+J*0.4),Math.sin(Z)*X),{life:1.1+Math.random()*1,size0:0.6,size1:4+2*J,alpha:0.7,color:[0.93,0.96,0.98],drag:0.5,buoy:-9.8})}for(let Q=0;Q<16+12*J;Q++){let Z=Math.random()*Math.PI*2,X=4+Math.random()*5;this.smoke.emit($.clone(),new C(Math.cos(Z)*X,1+Math.random()*2,Math.sin(Z)*X),{life:1.2+Math.random()*0.8,size0:1,size1:5+2*J,alpha:0.45,color:[0.9,0.94,0.96],drag:1.2,buoy:-3})}}removeDebris($){this.scene.remove($.mesh),$.mesh.geometry.dispose()}clear(){this.fire.clear(),this.smoke.clear();for(let $ of this.debris)this.removeDebris($);this.debris=[],this.light.intensity=0}update($,J){this.fire.update($,J),this.smoke.update($,J),this.light.intensity*=Math.exp(-$*3),this.shake*=Math.exp(-$*2.5);let Q=[];for(let Z of this.debris){Z.age+=$;let X=Z.mesh.position;if(Z.state==="flying"){if(Z.v.y-=9.81*$,X.addScaledVector(Z.v,$),Z.mesh.rotation.x+=Z.w.x*$,Z.mesh.rotation.y+=Z.w.y*$,Math.random()<0.3)this.smoke.emit(X,new C,{life:2.5,size0:1.5,size1:7,alpha:0.35,color:[0.15,0.13,0.12],color1:[0.4,0.4,0.4],drag:1,buoy:2});let K=this.surface(X);if(Z.v.y<0&&X.y<=K.y)if(Z.age=0,K.deck)X.y=K.y+0.15,Z.state="resting";else this.plop(new C(X.x,K.y+0.2,X.z),Math.min(Z.mesh.geometry.parameters.depth,2)),Z.state="sinking",Z.v.set(Z.v.x*0.1,-1.2,Z.v.z*0.1)}else if(Z.state==="sinking"){if(X.addScaledVector(Z.v,$),Z.mesh.scale.setScalar(Math.max(1-Z.age/1.5,0.01)),Z.age>1.5)Q.push(Z)}else if(Z.age>6){if(Z.mesh.scale.setScalar(Math.max(1-(Z.age-6)/1.5,0.01)),Z.age>7.5)Q.push(Z)}}if(Q.length){for(let Z of Q)this.removeDebris(Z);this.debris=this.debris.filter((Z)=>!Q.includes(Z))}}}class o8 extends b0{constructor(){let $=o8.SkyShader,J=new G1({name:$.name,uniforms:l1.clone($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:y8,depthWrite:!1});super(new O1(1,1,1),J);this.isSky=!0}}o8.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:0.005},mieDirectionalG:{value:0.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var IG=`
  attribute vec4 aPuff;   // centre (m, in the cloud), radius (m)
  attribute vec2 aSeed;   // noise offset, how high up the heap (0 base .. 1 top)
  varying vec2 vUv;
  varying vec2 vSeed;
  varying float vHeight;  // metres above the cloud's base
  varying float vFade;
  #include <fog_pars_vertex>
  void main() {
    vec4 centre = modelViewMatrix * vec4(aPuff.xyz, 1.0);
    vUv = position.xy;
    vSeed = aSeed;
    vec4 mvPosition = centre + vec4(position.xy * aPuff.w, 0.0, 0.0);
    // Height above the base along the world's up, for the darker underside.
    vec3 upView = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    vHeight = aPuff.y + dot(position.xy * aPuff.w, upView.xy);
    // Puffs the camera flies through fade out rather than filling the screen.
    float dist = length(centre.xyz);
    vFade = smoothstep(0.35 * aPuff.w, 1.4 * aPuff.w, dist);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,TG=`
  uniform sampler2D uNoise;
  uniform vec3 uSun;        // towards the sun, world
  uniform vec3 uLit;        // sunlight on vapour (HDR)
  uniform vec3 uSky;        // skylight on vapour
  uniform float uOpacity;
  uniform float uTime;
  uniform float uThickness; // metres from base to top of a heap
  varying vec2 vUv;
  varying vec2 vSeed;
  varying float vHeight;
  varying float vFade;
  #include <fog_pars_fragment>
  void main() {
    float r = length(vUv);
    if (r > 1.0) discard;
    vec2 q = vUv * 0.38 + vSeed.x;
    float drift = uTime * 0.004;
    float n = texture2D(uNoise, q + drift).r * 0.6
            + texture2D(uNoise, q * 2.1 - drift).r * 0.28
            + texture2D(uNoise, q * 4.3 + drift * 2.0).r * 0.12;
    // A ragged ball of vapour: noise eats into the outline, the core stays dense.
    float density = (1.0 - smoothstep(0.4, 0.95, r + (n - 0.5) * 0.6)) * (1.0 - smoothstep(0.7, 1.0, r));
    density *= smoothstep(0.15, 0.55, n + 0.35 * (1.0 - r));
    // Cumulus sit on a flat base where the rising air reaches its dew point.
    density *= smoothstep(-25.0, 40.0, vHeight + (n - 0.5) * 30.0);
    if (density < 0.004) discard;
    // A lumpy sphere's normal, turned from the view into the world.
    vec3 nView = normalize(vec3(vUv * 1.15 + (n - 0.5) * 0.6, sqrt(max(1.0 - r * r, 0.0)) + 0.15));
    vec3 normal = normalize((vec4(nView, 0.0) * viewMatrix).xyz);
    vec3 toCam = normalize((vec4(0.0, 0.0, 1.0, 0.0) * viewMatrix).xyz);
    // Sunlight on the sides facing the sun and on the heads; skylight everywhere, least under the flat bases.
    float up = smoothstep(0.0, uThickness, vHeight);
    float lumps = 0.75 + 0.5 * n;
    float direct = clamp(dot(normal, uSun) * 0.65 + 0.35, 0.0, 1.0) * mix(0.25, 1.0, pow(up, 0.7)) * lumps;
    float sky = (0.6 + 0.4 * up) * (0.8 + 0.2 * max(normal.y, 0.0)) * mix(1.0, 0.8, density * (1.0 - up)) * lumps;
    // Thin edges glow when the sun is behind them (forward scattering): the silver lining.
    float behind = pow(max(dot(-toCam, uSun), 0.0), 6.0);
    direct += behind * (1.0 - density) * 1.2;
    vec3 colour = uLit * direct + uSky * sky;
    gl_FragColor = vec4(colour, density * uOpacity * vFade);
    #ifdef USE_FOG
      // Far clouds fade into the haze over the horizon, which is brighter than the scene's fog colour.
      #ifdef FOG_EXP2
        float haze = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
      #else
        float haze = smoothstep(fogNear, fogFar, vFogDepth);
      #endif
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * 2.4, haze);
      gl_FragColor.a *= 1.0 - 0.5 * haze;
    #endif
  }
`;function SG($=128){let Q=12345,X=Array.from({length:256},()=>(Q=Q*16807%2147483647)/2147483647),K=(G,H)=>X[(H+16)%16*16+(G+16)%16]??0,W=new Uint8Array($*$*4);for(let G=0;G<$;G++)for(let H=0;H<$;H++){let U=H/$*16,q=G/$*16,V=Math.floor(U),F=Math.floor(q),D=(U-V)*(U-V)*(3-2*(U-V)),M=(q-F)*(q-F)*(3-2*(q-F)),N=K(V,F)+(K(V+1,F)-K(V,F))*D,z=K(V,F+1)+(K(V+1,F+1)-K(V,F+1))*D,_=Math.round((N+(z-N)*M)*255);W.set([_,_,_,255],(G*$+H)*4)}let Y=new i7(W,$,$);return Y.wrapS=Y.wrapT=f8,Y.magFilter=PJ,Y.minFilter=xJ,Y.generateMipmaps=!0,Y.needsUpdate=!0,Y}var f4=420,PG=500;class z9{group=new R1;clouds=[];uniforms={uNoise:{value:SG()},uSun:{value:new C(0,1,0)},uLit:{value:new N0(2.6,2.6,2.6)},uSky:{value:new N0(1,1,1)},uOpacity:{value:0.9},uTime:{value:0},uThickness:{value:f4}};material;tmp=new C;order=[];dist=[];constructor(){this.material=new G1({uniforms:l1.merge([V0.fog,{}]),vertexShader:IG,fragmentShader:TG,transparent:!0,depthWrite:!1,fog:!0}),Object.assign(this.material.uniforms,this.uniforms);let $=new W9;$.setAttribute("position",new o0([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),$.setIndex([0,1,2,0,2,3]);let J=7,Q=()=>(J=J*16807%2147483647)/2147483647;for(let Z=0;Z<120;Z++){let X=Q()*Math.PI*2,K=Z<8?Q()*900:600+Math.sqrt(Q())*17000,W=500+Q()*1100,Y=0.4+Q()*0.6,G=Math.round(14+W/55),H=new Float32Array(G*4),U=new Float32Array(G*2),q=Q()*Math.PI;for(let N=0;N<G;N++){let z=Q()*2-1,_=(Q()*2-1)*0.5,R=Math.pow(Q(),1.6)*f4*Y*(1-0.8*z*z),L=(90+Q()*120)*(1-0.4*(R/f4))*(0.6+W/1600),P=z*W/2,A=_*W/2,k=Math.cos(q)*P-Math.sin(q)*A,x=Math.sin(q)*P+Math.cos(q)*A;H.set([k,R+L*0.35,x,L],N*4),U.set([Q()*10,R/f4],N*2)}let V=$.clone();V.instanceCount=G,V.setAttribute("aPuff",new A4(new Float32Array(H),4)),V.setAttribute("aSeed",new A4(new Float32Array(U),2));let F=new b0(V,this.material);F.frustumCulled=!1,this.group.add(F);let D=PG+W/2+250,M=K<D?D+0.6*K:K;this.clouds.push({mesh:F,offset:new C(Math.cos(X)*K,0,Math.sin(X)*K),clear:new C(Math.cos(X)*M,0,Math.sin(X)*M),puffs:H,seeds:U,rank:Q()})}}configure($){this.uniforms.uSun.value.copy($.sun).normalize(),this.uniforms.uLit.value.copy($.lit),this.uniforms.uSky.value.copy($.sky),this.uniforms.uOpacity.value=$.opacity;let J=Math.min(Math.max($.stretch,0),1);for(let Q of this.clouds)Q.mesh.visible=Q.rank<$.coverage,Q.mesh.position.lerpVectors(Q.clear,Q.offset,J).setY($.base),Q.mesh.scale.set(1+0.4*$.stretch,1+$.stretch,1+0.4*$.stretch)}update($,J){this.uniforms.uTime.value=$;for(let Q of this.clouds){if(!Q.mesh.visible)continue;let Z=Q.mesh.geometry.instanceCount,X=Q.mesh.worldToLocal(this.tmp.copy(J));this.order.length=this.dist.length=Z;for(let H=0;H<Z;H++){let U=(Q.puffs[H*4]??0)-X.x,q=(Q.puffs[H*4+1]??0)-X.y,V=(Q.puffs[H*4+2]??0)-X.z;this.dist[H]=U*U+q*q+V*V,this.order[H]=H}this.order.sort((H,U)=>(this.dist[U]??0)-(this.dist[H]??0));let K=Q.mesh.geometry.getAttribute("aPuff"),W=Q.mesh.geometry.getAttribute("aSeed"),Y=K.array,G=W.array;for(let H=0;H<Z;H++){let U=this.order[H]??0;Y.set(Q.puffs.subarray(U*4,U*4+4),H*4),G.set(Q.seeds.subarray(U*2,U*2+2),H*2)}K.needsUpdate=W.needsUpdate=!0}}}class D9 extends b0{constructor($,J={}){super($);this.isWater=!0;let Q=this,Z=J.textureWidth!==void 0?J.textureWidth:512,X=J.textureHeight!==void 0?J.textureHeight:512,K=J.clipBias!==void 0?J.clipBias:0,W=J.alpha!==void 0?J.alpha:1,Y=J.time!==void 0?J.time:0,G=J.waterNormals!==void 0?J.waterNormals:null,H=J.sunDirection!==void 0?J.sunDirection:new C(0.70707,0.70707,0),U=new N0(J.sunColor!==void 0?J.sunColor:16777215),q=new N0(J.waterColor!==void 0?J.waterColor:8355711),V=J.eye!==void 0?J.eye:new C(0,0,0),F=J.distortionScale!==void 0?J.distortionScale:20,D=J.side!==void 0?J.side:BJ,M=J.fog!==void 0?J.fog:!1,N=new Q6,z=new C,_=new C,R=new C,L=new $1,P=new C(0,0,-1),A=new t0,k=new C,x=new C,E=new t0,O=new $1,I=new P1,j=new f1(Z,X),v={name:"MirrorShader",uniforms:l1.merge([V0.fog,V0.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new $1},sunColor:{value:new N0(8355711)},sunDirection:{value:new C(0.70707,0.70707,0)},eye:{value:new C},waterColor:{value:new N0(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},h=new G1({name:v.name,uniforms:l1.clone(v.uniforms),vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,lights:!0,side:D,fog:M});h.uniforms.mirrorSampler.value=j.texture,h.uniforms.textureMatrix.value=O,h.uniforms.alpha.value=W,h.uniforms.time.value=Y,h.uniforms.normalSampler.value=G,h.uniforms.sunColor.value=U,h.uniforms.waterColor.value=q,h.uniforms.sunDirection.value=H,h.uniforms.distortionScale.value=F,h.uniforms.eye.value=V,Q.material=h,Q.onBeforeRender=function(m,d,a){if(_.setFromMatrixPosition(Q.matrixWorld),R.setFromMatrixPosition(a.matrixWorld),L.extractRotation(Q.matrixWorld),z.set(0,0,1),z.applyMatrix4(L),k.subVectors(_,R),k.dot(z)>0)return;k.reflect(z).negate(),k.add(_),L.extractRotation(a.matrixWorld),P.set(0,0,-1),P.applyMatrix4(L),P.add(R),x.subVectors(_,P),x.reflect(z).negate(),x.add(_),I.position.copy(k),I.up.set(0,1,0),I.up.applyMatrix4(L),I.up.reflect(z),I.lookAt(x),I.far=a.far,I.updateMatrixWorld(),I.projectionMatrix.copy(a.projectionMatrix),O.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),O.multiply(I.projectionMatrix),O.multiply(I.matrixWorldInverse),N.setFromNormalAndCoplanarPoint(z,_),N.applyMatrix4(I.matrixWorldInverse),A.set(N.normal.x,N.normal.y,N.normal.z,N.constant);let g=I.projectionMatrix;E.x=(Math.sign(A.x)+g.elements[8])/g.elements[0],E.y=(Math.sign(A.y)+g.elements[9])/g.elements[5],E.z=-1,E.w=(1+g.elements[10])/g.elements[14],A.multiplyScalar(2/A.dot(E)),g.elements[2]=A.x,g.elements[6]=A.y,g.elements[10]=A.z+1-K,g.elements[14]=A.w,V.setFromMatrixPosition(a.matrixWorld);let Y0=m.getRenderTarget(),t=m.xr.enabled,G0=m.shadowMap.autoUpdate;if(Q.visible=!1,m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(j),m.state.buffers.depth.setMask(!0),m.autoClear===!1)m.clear();m.render(d,I),Q.visible=!0,m.xr.enabled=t,m.shadowMap.autoUpdate=G0,m.setRenderTarget(Y0);let B0=a.viewport;if(B0!==void 0)m.state.viewport(B0)}}}var xG="https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/waternormals.jpg",s8=6,bG=`
  uniform float uSimTime;
  uniform vec4 uWaves[6];      // dir.x, dir.y, amplitude, wavenumber (simulator frame)
  uniform float uOmega[6];
  uniform float uPhase[6];
  varying float vCrest;
  varying vec2 vSlope;
`,jG=`
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  // Reflections are looked up from the calm water plane, as in three.js's own Water: following the swell up
  // and down made bright reflections (the engine plume) ripple into bands across the sea.
  mirrorCoord = textureMatrix * wp;
  vec2 xy = vec2( wp.x, -wp.z ); // simulator x, y
  // The ocean grid gets coarser away from its centre: waves shorter than ~8 grid cells there would alias
  // into shards, so each train fades out where the grid can no longer draw it.
  float spacing = 0.62 * pow( max( length( xy ), 1.0 ), 0.615 );
  float fades[6];
  float steepness = 0.0;
  for ( int i = 0; i < 6; i++ ) {
    float k = uWaves[i].w;
    fades[i] = smoothstep( 3.0 * spacing, 6.0 * spacing, 6.2831 / max( k, 1e-4 ) );
    steepness += k * uWaves[i].z * fades[i];
  }
  // Gerstner crest sharpening, scaled so the summed steepness stays below 0.6: the surface never folds.
  float sharpen = min( 1.0, 0.6 / max( steepness, 1e-4 ) );
  float height = 0.0;
  vec2 slope = vec2( 0.0 );
  vec2 shift = vec2( 0.0 );
  for ( int i = 0; i < 6; i++ ) {
    vec2 d = uWaves[i].xy;
    float a = uWaves[i].z * fades[i], k = uWaves[i].w;
    float f = k * dot( d, xy ) - uOmega[i] * uSimTime + uPhase[i];
    height += a * cos( f );
    slope += -a * k * d * sin( f );
    shift += -d * a * sharpen * sin( f );
  }
  wp.xyz += vec3( shift.x, height, -shift.y );
  vCrest = height;
  vSlope = slope;
  worldPosition = wp;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
`;function yG($){let J=$.uniforms;J.uSimTime={value:0},J.uWaves={value:Array.from({length:s8},()=>new t0(1,0,0,0.1))},J.uOmega={value:Array(s8).fill(0)},J.uPhase={value:Array.from({length:s8},()=>Math.random()*6.283)},J.uFoam={value:0.3},J.uAmp={value:1},J.uHaze={value:new N0(0.7,0.78,0.85)};let Q=$.vertexShader;Q=Q.replace("varying vec4 worldPosition;","varying vec4 worldPosition;"+bG),Q=Q.replace(/mirrorCoord = modelMatrix \* vec4\( position, 1\.0 \);[\s\S]*?gl_Position = projectionMatrix \* mvPosition;/,jG),$.vertexShader=Q;let Z=$.fragmentShader;return Z=Z.replace("varying vec4 worldPosition;",`varying vec4 worldPosition;
    varying float vCrest;
    varying vec2 vSlope;
    uniform float uFoam;
    uniform float uAmp;
    uniform vec3 uHaze;`),Z=Z.replace("vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );",`vec3 rippleNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );
    vec3 swellNormal = normalize( vec3( -vSlope.x, 1.0, vSlope.y ) );
    vec3 surfaceNormal = normalize( swellNormal + vec3( rippleNormal.x, 0.0, rippleNormal.z ) );`),Z=Z.replace("vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;","vec2 distortion = ( rippleNormal.xz + 0.15 * swellNormal.xz ) * ( 0.001 + 1.0 / distance ) * distortionScale;"),Z=Z.replace("float rf0 = 0.3;","float rf0 = 0.02;"),Z=Z.replace("vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;","vec3 scatter = ( 0.35 + 0.65 * max( 0.0, dot( surfaceNormal, eyeDirection ) ) ) * waterColor;"),Z=Z.replace("vec3 outgoingLight = albedo;",`float crest = clamp( vCrest / max( uAmp, 0.15 ), -1.0, 1.5 );
    float sss = pow( max( dot( eyeDirection, -sunDirection ), 0.0 ), 3.0 ) * max( crest, 0.0 ) * 0.35;
    albedo += waterColor * 4.0 * sss + vec3( 0.0, 0.06, 0.07 ) * max( crest, 0.0 ) * 0.4;
    float steep = length( vSlope );
    // Whitecaps only on steep crests, broken up by the ripple texture.
    float foam = smoothstep( 0.75, 1.1, steep * 4.0 + crest * 0.25 + ( noise.x - 0.5 ) * 0.35 ) * uFoam;
    // Whitecaps come in patches, not unbroken lines along every crest.
    float patches = texture2D( normalSampler, worldPosition.xz * 0.0035 + vec2( time * 0.004, -time * 0.003 ) ).g;
    foam *= smoothstep( 0.5, 0.75, patches );
    albedo = mix( albedo, vec3( 0.85, 0.9, 0.92 ) * ( 0.6 + 0.4 * diffuseLight.r ), foam );
    albedo = mix( albedo, uHaze, smoothstep( 3000.0, 18000.0, distance ) );
    vec3 outgoingLight = albedo;`),$.fragmentShader=Z,$.needsUpdate=!0,J}function fG(){let $=[],J=220,Q=256;for(let K=0;K<=220;K++){let W=K===0?0:Math.pow(K/220,2.6)*30000;for(let Y=0;Y<256;Y++){let G=Y/256*Math.PI*2;$.push(Math.cos(G)*W,Math.sin(G)*W,0)}}let Z=[];for(let K=0;K<220;K++)for(let W=0;W<256;W++){let Y=K*256+W,G=K*256+(W+1)%256,H=(K+1)*256+W,U=(K+1)*256+(W+1)%256;Z.push(Y,H,G,G,H,U)}let X=new q1;return X.setAttribute("position",new o0($,3)),X.setAttribute("normal",new o0(new Float32Array($.length).map((K,W)=>W%3===2?1:0),3)),X.setIndex(Z),X}class M9{mesh;u;constructor($){let J=new Q9().load(xG,(Q)=>{Q.wrapS=Q.wrapT=f8});this.mesh=new D9(fG(),{textureWidth:1024,textureHeight:1024,waterNormals:J,sunDirection:new C(0.7,0.7,0),sunColor:16777215,waterColor:731702,distortionScale:3.7,fog:!0}),this.mesh.rotation.x=-Math.PI/2,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.u=yG(this.mesh.material),$.add(this.mesh)}look($){let J=this.u;J.sunDirection.value.copy($.sun),J.sunColor.value.set($.sunColor).multiplyScalar($.sunDim),J.waterColor.value.copy($.waterColor),J.uHaze.value.copy($.haze),J.distortionScale.value=$.distortion,J.size.value=$.rippleSize,J.uFoam.value=$.foam}setWaves($,J,Q){let Z=this.u;for(let X=0;X<s8;X++){let[K,W,Y]=$[X]??[0,10,0],G=2*Math.PI/W;Z.uWaves.value[X]?.set(Math.cos(J+Y),Math.sin(J+Y),K,G*G/9.81),Z.uOmega.value[X]=G}Z.uAmp.value=Math.max(Q,0.15)}setPhases($){$.forEach((J,Q)=>{if(Q<s8)this.u.uPhase.value[Q]=J})}update($,J){this.u.uSimTime.value=J,this.u.time.value=$*0.6}level($,J){let Q=this.u,Z=Q.uSimTime.value,X=0;for(let K=0;K<s8;K++){let W=Q.uWaves.value[K];if(!W)continue;X+=W.z*Math.cos(W.w*(W.x*$+W.y*J)-(Q.uOmega.value[K]??0)*Z+(Q.uPhase.value[K]??0))}return X}}function xQ($,J,Q){return Math.min(Math.max(($-10)/8,(J-3)/6,(Q-2)/3,0),1)}var vG={storm:0,rain:0,wind:0,waveHeight:0,mars:!1,timeOfDay:0.38,waves:{trains:[],direction:0,crest:0}};function PQ($,J,Q,Z,X,K){let W=J*6;$[W]=Q,$[W+1]=Z,$[W+2]=X,$[W+3]=Q-K.x,$[W+4]=Z-K.y,$[W+5]=X-K.z}class R9{scene;root=new R1;ocean;sun=new C;onLightning=null;look=vG;sky=new o8;envScene=new w5;envSky=new o8;pmrem;envMap=null;sunLight=new K9(16777215,3);hemi=new Z9(12572927,1714746,0.9);hemiBase=0.9;clouds=new z9;rain;drops;streaks;streakItems;bolt;flashLevel=0;restrike=null;lightningTimer=3;constructor($,J){this.scene=J;this.root.rotation.x=-Math.PI/2,J.add(this.root),this.sky.scale.setScalar(45000),J.add(this.sky),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);let Q=this.sunLight.shadow.camera;Q.left=Q.bottom=-90,Q.right=Q.top=90,Q.near=10,Q.far=1200,this.sunLight.shadow.bias=-0.0005,J.add(this.sunLight,this.sunLight.target),J.add(this.hemi),this.bolt=new L5(new q1,new l8({color:new N0(7,7.5,9),transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.bolt.frustumCulled=!1,this.bolt.visible=!1,J.add(this.bolt),this.pmrem=new R5($),this.envSky.scale.setScalar(1000),this.envScene.add(this.envSky),this.ocean=new M9(J),J.add(this.clouds.group),[this.rain,this.drops]=this.buildRain(),J.add(this.rain),[this.streaks,this.streakItems]=this.buildStreaks(),J.add(this.streaks)}buildRain(){let J=new q1;J.setAttribute("position",new o0(new Float32Array(54000),3));let Q=new L5(J,new l8({color:11188424,transparent:!0,opacity:0.35,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:9000},()=>new C((Math.random()-0.5)*240,Math.random()*160,(Math.random()-0.5)*240));return[Q,Z]}buildStreaks(){let J=new q1;J.setAttribute("position",new o0(new Float32Array(3000),3));let Q=new L5(J,new l8({color:16777215,transparent:!0,opacity:0.12,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:500},()=>new C((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600));return[Q,Z]}configure($){this.look=$;let{storm:J,rain:Q,mars:Z}=$,X=6+40*Math.sin(Math.PI*$.timeOfDay),K=285;this.sun.setFromSphericalCoords(1,s0.degToRad(90-X),s0.degToRad(K));for(let q of[this.sky,this.envSky]){let V=q.material.uniforms;if((V.sunPosition?.value).copy(this.sun),V.turbidity)V.turbidity.value=Z?12:2+14*J;if(V.rayleigh)V.rayleigh.value=Z?0.6:1.2+J*1.5;if(V.mieCoefficient)V.mieCoefficient.value=0.005+0.03*J;if(V.mieDirectionalG)V.mieDirectionalG.value=0.85}this.envMap?.dispose(),this.envMap=this.pmrem.fromScene(this.envScene).texture,this.scene.environment=this.envMap;let W=1-0.75*J;this.sunLight.intensity=3.2*W,this.sunLight.color.set(Z?16765608:16773856),this.hemi.intensity=0.5+0.6*W,this.hemiBase=this.hemi.intensity,this.hemi.color.set(Z?15250572:12572927),this.sunLight.position.copy(this.sun).multiplyScalar(600);let Y=Z?new N0(0.78,0.55,0.38):new N0(0.68,0.76,0.84).lerp(new N0(0.28,0.31,0.35),J);this.scene.fog=new L4(Y,0.00006+0.0006*J+0.0002*Q);let G=$.wind;this.ocean.look({sun:this.sun,sunColor:Z?16765608:16773336,sunDim:W,waterColor:new N0(Z?5911584:932685).lerp(new N0(1845806),J*0.7),haze:Y,distortion:Z?0.5:2.5+0.35*G,rippleSize:Z?0.5:1.2+0.08*G,foam:Z?0:Math.min(Math.max(G-6,0)*0.05+0.6*J,1)}),this.ocean.setWaves($.waves.trains,$.waves.direction,$.waves.crest);let H=Z?new N0(2.2,1.7,1.25):new N0(3.6,3.45,3.2).multiplyScalar(1-0.85*J),U=Z?new N0(1.1,0.75,0.55):new N0(1.6,1.75,2.05).lerp(new N0(0.6,0.63,0.68),J);this.clouds.configure({coverage:Z?0.12:0.35+0.65*J,base:Z?3200:1500-900*J,stretch:J,lit:H,sky:U,opacity:Z?0.35:0.92,sun:this.sun}),this.rain.visible=Q>0.05&&!Z,this.rain.material.opacity=0.15+0.35*Q}waterLevel($,J){return this.ocean.level($,J)}update($,J,Q,Z,X,K){if(this.ocean.update(J,Q),this.clouds.update(J,Z),this.sunLight.target.position.copy(K),this.sunLight.position.copy(K).addScaledVector(this.sun,600),this.rain.visible){let W=this.rain.geometry.attributes.position,Y=new C(X.x,-28,X.z),G=Y.clone().multiplyScalar(0.035);this.drops.forEach((H,U)=>{if(H.addScaledVector(Y,$),H.y<-2)H.y+=160,H.x=(Math.random()-0.5)*240,H.z=(Math.random()-0.5)*240;let q=H.x+Z.x,V=H.y+Z.y-60,F=H.z+Z.z;PQ(W.array,U,q,V,F,G)}),W.needsUpdate=!0}{let W=this.streaks.geometry.attributes.position;this.streaks.material.opacity=Math.min(0.02+X.length()*0.006,0.18)*(this.look.mars?2:1);let Y=X.clone().multiplyScalar($),G=X.clone().multiplyScalar(0.25);this.streakItems.forEach((H,U)=>{if(H.add(Y),Math.abs(H.x)>300||Math.abs(H.z)>300)H.set((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600);let q=H.x+Z.x,V=H.y+Z.y-200,F=H.z+Z.z;PQ(W.array,U,q,V,F,G)}),W.needsUpdate=!0}if(this.flashLevel*=Math.exp(-$*9),this.restrike!==null){if(this.restrike-=$,this.restrike<=0)this.flashLevel=Math.max(this.flashLevel,0.7),this.restrike=null}if(this.hemi.intensity=this.hemiBase+1.6*this.flashLevel,this.bolt.material.opacity=this.flashLevel,this.bolt.visible=this.flashLevel>0.03,this.look.storm>0.5){if(this.lightningTimer-=$,this.lightningTimer<0){this.lightningTimer=3+Math.random()*8/this.look.storm;let W=Math.random()*Math.PI*2,Y=2500+Math.random()*4000;this.strike(new C(Z.x+Math.cos(W)*Y,0,Z.z+Math.sin(W)*Y)),this.onLightning?.(Y)}}}strike($){let J=900+Math.random()*500,Q=[],Z=new C($.x+(Math.random()-0.5)*300,J,$.z+(Math.random()-0.5)*300),X=26;for(let K=1;K<=X;K++){let W=K/X,Y=new C(s0.lerp(Z.x,$.x,1/(X-K+1))+(Math.random()-0.5)*90,J*(1-W),s0.lerp(Z.z,$.z,1/(X-K+1))+(Math.random()-0.5)*90);if(Q.push(Z.x,Z.y,Z.z,Y.x,Y.y,Y.z),Math.random()<0.18&&K<X-4){let G=Y.clone(),H=new C(Math.random()-0.5,-0.8,Math.random()-0.5).normalize();for(let U=0;U<4;U++){let q=G.clone().addScaledVector(H,40+Math.random()*40).add(new C((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));Q.push(G.x,G.y,G.z,q.x,q.y,q.z),G=q}}Z=Y}this.bolt.geometry.dispose(),this.bolt.geometry=new q1,this.bolt.geometry.setAttribute("position",new o0(Q,3)),this.flashLevel=1,this.restrike=0.08+Math.random()*0.12}}class O9{fire;smoke;nozzle=new C;dir=new C;side=new C;other=new C;swirl=0;constructor($){this.fire=new q8($,3000,!0),this.smoke=new q8($,9000,!1),this.fire.points.renderOrder=1}clear(){this.fire.clear(),this.smoke.clear()}update($,J){this.fire.update($,J),this.smoke.update($,J)}emit($,J,Q,Z,X){if(Q.thrust<0.01)return;let K=$.nozzle(this.nozzle),W=$.exhaustDir(this.dir),Y=new C(Q.vx,Q.vz,-Q.vy),G=$.plumeLength,H=s0.clamp(G/20,0.4,3),U=$.exhaustRadius??0,q=this.side.set(1,0,0);if(Math.abs(W.x)>0.9)q.set(0,0,1);q.cross(W).normalize();let V=this.other.copy(W).cross(q);this.swirl+=Z*(4+3*Math.sin(this.swirl*0.37));let F=(X?180:450)*(0.4+0.6*Q.thrust),D=Math.floor(F*Z)+(Math.random()<F*Z%1?1:0);for(let O=0;O<D;O++){let I=Math.random()*Math.PI*2,j=U*Math.sqrt(Math.random()),v=K.clone().addScaledVector(W,G*(0.72+0.2*Math.random())).addScaledVector(q,Math.cos(I)*j).addScaledVector(V,Math.sin(I)*j),h=4*(0.8+0.4*Math.random()),m=Y.clone().addScaledVector(W,Math.max(-Y.dot(W),0)+80+50*Math.random()).addScaledVector(q,Math.cos(this.swirl)*h+(Math.random()-0.5)*1.5).addScaledVector(V,Math.sin(this.swirl)*h+(Math.random()-0.5)*1.5);this.smoke.emit(v,m,{life:1+Math.random()*0.7,size0:1.6*H+0.5*U,size1:(11+5*Math.random())*H+U,alpha:X?0.08:0.16,instant:!0,cooling:0.35,color:X?[1.8,1.25,0.9]:[2.8,2.2,1.7],color1:X?[1.4,1,0.72]:[2,2.05,2.2],drag:1.5,buoy:X?0.3:2})}let M=J.surfaceAt(K).y,N=K.y-M,z=K.clone();z.y=M+0.5;let _=G*1.6+2;if(N<_){let O=Math.pow(1-Math.max(N,0)/_,1.2)*Q.thrust,I=Math.round(50*O*Z*60);for(let j=0;j<I;j++){let v=Math.random()*Math.PI*2,h=35+Math.random()*40,m=1+Math.random()*2+U;this.fire.emit(z.clone().add(new C(Math.cos(v)*m,1.5,Math.sin(v)*m)),new C(Math.cos(v)*h,0.5+Math.random()*2,Math.sin(v)*h),{life:0.35+Math.random()*0.3,size0:3*H,size1:(10+6*Math.random())*H,alpha:0.4*O,instant:!0,cooling:0.6,color:[3.2,1.6,0.45],color1:[1.8,0.5,0.08],drag:2,buoy:1.5})}}let R=40;if(N>=R)return;let L=Math.pow(1-Math.max(N,0)/R,1.5)*Q.thrust,P=Math.min(N<_?1-N/_:0,1),A=X?[0.75,0.52,0.36]:[2.2+0.6*P,2.2-0.2*P,2.25-0.8*P],k=X?[0.7,0.5,0.36]:[1.75,1.78,1.85],x=Math.round(45*L*Z*60);for(let O=0;O<x;O++){let I=Math.random()*Math.PI*2,j=30+Math.random()*50;this.smoke.emit(z.clone().add(new C(Math.cos(I)*4,0,Math.sin(I)*4)),new C(Math.cos(I)*j,2+Math.random()*6,Math.sin(I)*j),{life:3+Math.random()*3,size0:5,size1:32+Math.random()*18,alpha:0.5*L,color:A,color1:k,drag:1.4,buoy:3})}let E=Math.round(14*L*Z*60);for(let O=0;O<E;O++){let I=Math.random()*Math.PI*2,j=6+Math.random()*14;this.smoke.emit(z.clone().add(new C(Math.cos(I)*j,2,Math.sin(I)*j)),new C(Math.cos(I)*6,8+Math.random()*14,Math.sin(I)*6),{life:4+Math.random()*3,size0:8,size1:40+Math.random()*20,alpha:0.4*L,color:A,color1:k,drag:1.2,buoy:4})}}puffs($,J){let Q=$.thrusterPuffs(J);for(let{position:Z,direction:X}of Q)this.smoke.emit(Z,X.clone().multiplyScalar(18),{life:0.6,size0:0.6,size1:4,alpha:0.6,color:[0.95,0.97,1],drag:2,buoy:0});return Q.length}}class B9{held=new Set;constructor(){window.addEventListener("keydown",($)=>{if(!i8($))this.held.add($.code)}),window.addEventListener("keyup",($)=>this.held.delete($.code)),window.addEventListener("blur",()=>this.held.clear())}axis($){return this.held.has($)?1:0}pair($,J){return this.axis($)-this.axis(J)}shift(){return this.held.has("ShiftLeft")||this.held.has("ShiftRight")}}class E9{simulator;params;policy=null;state=null;obs=[];acc=0;steps=0;out=null;confidence=[];constructor($,J){this.simulator=$;this.params=J}get active(){return this.state!==null}get confidenceSeries(){return this.confidence}launch(){this.state=this.simulator.reset(this.params),this.obs=this.simulator.firstObservation(this.state),this.acc=0,this.steps=0,this.confidence.length=0,this.out=null}stop(){this.state=null}frame($,J,Q){let Z=this.state;if(!Z)return null;let X=this.simulator;if(J&&X.outcome(Z)===J5&&this.policy){this.acc+=$*Q;while(this.acc>=X.controlDt&&X.outcome(Z)===J5)if(this.acc-=X.controlDt,this.out=this.policy.act(this.obs),this.obs=X.step(Z,this.out.action,this.params),this.steps++,this.steps%2===0)this.confidence.push(this.out.confidence)}return X.frameOf(Z,this.params,this.out?.action??null,this.out?.value??0,this.out?.confidence??0.5)}}var hG=1,bQ=($,J,Q,Z)=>$.outcomeOf(J,Q,Z)===hG;function _9($,J,Q,Z){for(let X=Math.min(Z,J.length-1);X>=0;X--){let K=J[X];if(!K)continue;for(let W=0;W<K.R;W++)if(bQ($,K,Q,W))return{exam:X,attempt:W}}return null}function jQ($,J,Q,Z){let X=$.bestExam,K=_9($,J,Q,X)??{exam:$.exams.length-1,attempt:0,none:!0},W=[],Y=[];for(let V=0;V<K.exam;V++){let F=J[V];if(!F)continue;for(let D=0;D<F.R;D++)(bQ($,F,Q,D)?Y:W).push({exam:V,attempt:D})}let G=Y[0]??null,H=[];if(G){H.push({...G,label:`Checkpoint ${G.exam+1} · first landing ever`});let V=(N)=>{let z=J[N.exam];return z?$.endOf(z,Q,N.attempt):0},F=V(K),D=Y.filter((N)=>V(N)<=F),M=D.length>=2?D:Y;for(let N of[0.3333333333333333,0.6666666666666666]){let z=G.exam+N*(K.exam-G.exam),_=M.filter((R)=>!H.some((L)=>L.exam===R.exam&&L.attempt===R.attempt)).sort((R,L)=>Math.abs(R.exam-z)-Math.abs(L.exam-z))[0];if(_)H.push({..._,label:`Checkpoint ${_.exam+1} lands`})}}let U=Z-H.length,q=W.length<=U?W:[...new Set(Array.from({length:U},(V,F)=>Math.round(F/(U-1)*(W.length-1))))].map((V)=>W[V]).filter((V)=>!!V);return{scenario:Q,hero:K,first:G,others:[...q,...H]}}class C9{specs;brand;count=J0("sc-count");sub=J0("sc-sub");talliesEl=J0("sc-tallies");status=J0("sc-status");tallies={};real=null;ended=0;story={count:0,practice:0,seconds:0,hero:0,landedAt:null};constructor($,J){this.specs=$;this.brand=J}show($,J,Q,Z,X=null){let K=$.exam(J.hero.exam);this.real=X,this.story={count:J.others.length+1,practice:Q,seconds:K.seconds,hero:J.hero.exam,landedAt:null},this.count.textContent=`${this.story.count} attempts`,this.sub.innerHTML=J.hero.none?`No landing yet in ${$.scenario(J.scenario).title.toLowerCase()}`:`Filmed out of <b>~${D6(Q)} practice flights</b> up to the best model<br>`+(J.first?`First landing after ~${D6(Z)} flights (${e1($.exam(J.first.exam).seconds)}) · `:"")+`best model after ${e1(K.seconds)} of training`}reset(){this.tallies=Object.fromEntries(this.specs.map(($)=>[$.key,0])),this.ended=0,this.story.landedAt=null,this.render()}add($){if(this.ended+=1,$)this.tallies[$]=(this.tallies[$]??0)+1;this.render()}heroLanded($){this.story.landedAt=$,this.render()}tally($){if(!this.real)return String(this.tallies[$]??0);let J=this.story.landedAt!==null?1:Math.min(this.ended/Math.max(this.story.count,1),1);return D6((this.real[$]??0)*J)}heroDetail(){return`Best model · checkpoint ${this.story.hero+1} · after ~${D6(this.story.practice)} practice flights · ${e1(this.story.seconds)} of training`}render(){this.talliesEl.innerHTML=this.specs.map(($)=>`<span class="${$.tone}"><b>${this.tally($.key)}</b>${$.label}</span>`).join("")}overlay=($,J,Q)=>{let Z=Math.min(J,Q)/1080,X=44*Z,{landedAt:K,practice:W,seconds:Y,count:G}=this.story;$.save();let H=$.createLinearGradient(0,0,0,220*Z);H.addColorStop(0,"rgba(16,23,19,0.7)"),H.addColorStop(1,"rgba(16,23,19,0)"),$.fillStyle=H,$.fillRect(0,0,J,220*Z),$.fillStyle="#a3aca4",$.font=`500 ${18*Z}px "Geist Mono", monospace`,$.fillText(`✳ ${this.brand}`,X,X+14*Z),$.fillStyle="#f1f2e9",$.font=`400 ${40*Z}px Geist, sans-serif`,$.fillText(K!==null?"Best model lands.":"From the first try to the best model",X,X+62*Z),$.fillStyle="#b5d7b4",$.font=`400 ${24*Z}px Geist, sans-serif`,$.fillText(K!==null?`After ~${D6(W)} practice flights · ${e1(Y)} of training`:`${G} of ~${D6(W)} practice flights · one AI pilot learning`,X,X+100*Z);let U=$.createLinearGradient(0,Q-160*Z,0,Q);U.addColorStop(0,"rgba(16,23,19,0)"),U.addColorStop(1,"rgba(16,23,19,0.75)"),$.fillStyle=U,$.fillRect(0,Q-160*Z,J,160*Z);let q=Math.min(190*Z,(J-2*X)/Math.max(this.specs.length,1));this.specs.forEach((V,F)=>{let D=X+F*q;$.fillStyle=V.color,$.font=`400 ${44*Z}px Geist, sans-serif`,$.fillText(this.tally(V.key),D,Q-X-28*Z),$.fillStyle="#a3aca4",$.font=`500 ${16*Z}px "Geist Mono", monospace`,$.fillText(V.label.toUpperCase(),D,Q-X)}),$.restore()}}var v4={speed:8,hold:1.1,total:45};function yQ($,J,Q,Z=v4){let X=$.length-1;if(X<=0)return[0];let K=(G)=>G.reduce((H,U)=>H+($[U]??0)/Z.speed+Z.hold,0),W=(G)=>{let H=X/(G-1),U=new Set(J.filter((q)=>q>=0&&q<=X).concat(0,X));for(let q=1;q<G-1;q++){let V=q*H;if([...U].some((D)=>Math.abs(D-V)<H/2))continue;let F=Q.filter((D)=>!U.has(D)&&Math.abs(D-V)<H/2).sort((D,M)=>Math.abs(D-V)-Math.abs(M-V))[0];U.add(F??Math.round(V))}return[...U].sort((q,V)=>q-V)},Y=W(2);for(let G=3;G<=X+1;G++){let H=W(G);if(K(H)>Z.total)break;Y=H}return Y}var fQ=["#b5d7b4","#8fb8d8","#c3a6dd","#e9d29a","#e58f7c","#d9a066","#d7a3b8","#7fc8c0","#f1f2e9","#a3aca4"],w9=($)=>fQ[$%fQ.length]??"#ffffff",pG=($)=>({skill:`How often it ${$.itDoes}, in every exam scenario, with the training curriculum behind it`,outcomes:`How each exam attempt ends: watch the ways of failing give way to ${$.nouns}`,strategy:$===w6?"How it flies the scenario: when it lights the engine, how hard it lands, how much fuel it saves":"How it flies the scenario: when it lights the engines, how it arrives, how much propellant it saves"}),vQ=($)=>$==="skill"||$==="outcomes"||$==="strategy",P5='"Geist Mono", ui-monospace, monospace',h4="Geist, system-ui, sans-serif",r1=($)=>`${Math.round(100*$)}%`,E6={get($,J){let Q=x6.get(`hoverslam.lc.${$}`);try{return Q===null?J:JSON.parse(Q)}catch{return J}},set($,J){x6.set(`hoverslam.lc.${$}`,JSON.stringify(J))}};function L9($,J,Q=2){if(!J)return[...$];return $.map((Z,X)=>{if(Z===null)return null;let K=0,W=0;for(let Y=Math.max(0,X-Q);Y<=Math.min($.length-1,X+Q);Y++){let G=$[Y];if(G!==null&&G!==void 0)K+=G,W++}return K/W})}class A9{config;onSeek;canvas=J0("chart-canvas",HTMLCanvasElement);tip=J0("lc-tip");legend=J0("lc-legend");kpis=J0("lc-kpis");caption=J0("lc-caption");smoothBox=J0("lc-smooth",HTMLInputElement);view;hidden;curriculum;smooth;hover=null;highlight=null;cells=[];badges=[];maxSteps=1;run=null;exam=0;milestones=[];focus=0;viewerScenario=-1;words;constructor($,J){this.config=$;this.onSeek=J;this.words=$.success??w6;let Q=E6.get("view","skill");this.view=vQ(Q)?Q:"skill",this.hidden={skill:new Set(E6.get("hidden.skill",[])),outcomes:new Set(E6.get("hidden.outcomes",[])),strategy:new Set(E6.get("hidden.strategy",[]))},this.curriculum=E6.get("curriculum",!0),this.smooth=E6.get("smooth",!0);for(let Z of document.querySelectorAll("[data-view]"))Z.onclick=()=>{if(vQ(Z.dataset.view))this.view=Z.dataset.view;E6.set("view",this.view),Z.blur(),this.render()};this.smoothBox.checked=this.smooth,this.smoothBox.onchange=()=>{this.smooth=this.smoothBox.checked,E6.set("smooth",this.smooth),this.smoothBox.blur(),this.draw()},this.canvas.addEventListener("mousemove",(Z)=>this.onMove(Z)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.classList.remove("show"),this.draw()}),this.canvas.addEventListener("click",()=>{if(this.hover!==null)this.onSeek(this.hover)})}kindColor($){return this.config.kinds[$]?.color??"#e9d29a"}update($,J,Q,Z){if($!==this.run||Q!==this.viewerScenario)this.focus=Q;this.run=$,this.exam=J,this.milestones=Z,this.viewerScenario=Q,this.render()}render(){if(!this.run)return;for(let $ of document.querySelectorAll("[data-view]"))$.classList.toggle("on",$.dataset.view===this.view);this.caption.textContent=pG(this.words)[this.view],this.renderKpis(this.run),this.renderLegend(this.run),this.draw()}save($){E6.set(`hidden.${$}`,[...this.hidden[$]])}focusStats($,J){return $.exams[J]?.stats[$.scenario(this.focus).key]??{}}renderKpis($){let J=this.exam,Q=$.scenario(this.focus),Z=$.exam(J),X=(V)=>$.exams[V]?.stats[Q.key]?.[this.words.stat]??0,K=X(J),W=J>0?K-X(J-1):0,Y=0,G=0;for(let V=0;V<=J;V++)if(X(V)>Y)Y=X(V),G=V;let H=$.scenarios.filter((V)=>V.in_training),U=H.reduce((V,F)=>V+(Z.stats[F.key]?.[this.words.stat]??0),0)/Math.max(H.length,1),q=Math.abs(W)<0.005?"":`<i class="${W>0?"up":"down"}">${W>0?"▲":"▼"} ${Math.round(100*Math.abs(W))}</i>`;this.kpis.innerHTML=[[`${r1(K)}${q}`,`${Q.title} ${this.words.scenarioDoes}`],[r1(Y),Y>0?`best so far · ckpt ${G+1}`:"best so far"],[r1(U),"all trained scenarios"],[r1(Z.difficulty),"curriculum level"],[M6(Z.steps),`steps · ${e1(Z.seconds)}`]].map(([V,F])=>`<div class="kpi"><b>${V}</b><span>${F}</span></div>`).join("")}renderLegend($){let J=$.exam(this.exam),Q=this.hidden[this.view],Z=(U,q,V,F,D=!1)=>`<button class="chip${Q.has(U)?" off":""}" data-key="${U}" title="Click to show or hide · double-click to show only this">`+`<em style="${D?`border-top:2px dashed ${q}`:`background:${q}`}"></em><span>${V}</span><b>${F}</b></button>`,X=()=>`<label class="lc-pick">Scenario<select id="lc-scenario">${$.scenarios.map((U,q)=>`<option value="${q}"${q===this.focus?" selected":""}>${U.title}</option>`).join("")}</select></label>`,K="";if(this.view==="skill")K+='<div class="lc-quick"><button data-quick="all">All</button><button data-quick="trained">Trained</button><button data-quick="none">None</button></div>',K+=$.scenarios.map((U,q)=>Z(U.key,w9(q),U.title,r1(J.stats[U.key]?.[this.words.stat]??0),!U.in_training)).join(""),K+=`<button class="chip${this.curriculum?"":" off"}" data-curriculum title="The difficulty the self-paced curriculum trains at"><em class="area"></em><span>Curriculum</span><b>${r1(J.difficulty)}</b></button>`;else if(this.view==="outcomes"){let U=this.focusStats($,this.exam);K+=X()+this.config.outcomes.map((q)=>Z(q.key,q.color,q.title,r1(U[`rate_${q.key}`]??0))).join("")}else{let U=this.focusStats($,this.exam);K+=X()+this.config.metrics.map((q)=>Z(q.key,q.color,q.title,U[q.key]!==void 0?q.format(U[q.key]??0):"–")).join("")}this.legend.innerHTML=K;let W=Array.from(this.legend.querySelectorAll(".chip[data-key]")),Y=W.map((U)=>U.dataset.key??"");for(let U of W){let q=U.dataset.key??"";U.onclick=()=>{if(Q.has(q))Q.delete(q);else Q.add(q);this.save(this.view),this.render()},U.ondblclick=()=>{Q.clear();for(let V of Y)if(V!==q)Q.add(V);this.save(this.view),this.render()},U.onmouseenter=()=>{this.highlight=q,this.draw()},U.onmouseleave=()=>{this.highlight=null,this.draw()}}for(let U of this.legend.querySelectorAll("[data-quick]"))U.onclick=()=>{if(Q.clear(),U.dataset.quick==="none")for(let q of Y)Q.add(q);if(U.dataset.quick==="trained"){for(let q of $.scenarios)if(!q.in_training)Q.add(q.key)}this.save(this.view),this.render()};let G=this.legend.querySelector("[data-curriculum]");if(G)G.onclick=()=>{this.curriculum=!this.curriculum,E6.set("curriculum",this.curriculum),this.render()};let H=this.legend.querySelector("#lc-scenario");if(H)H.onchange=()=>{this.focus=Number(H.value),H.blur(),this.render()}}draw(){let $=this.run,J=this.canvas,Q=J.clientWidth,Z=J.clientHeight;if(!$||!Q||!Z)return;let X=window.devicePixelRatio||1;if(J.width!==Math.round(Q*X)||J.height!==Math.round(Z*X))J.width=Math.round(Q*X),J.height=Math.round(Z*X);let K=J.getContext("2d");if(!K)return;if(K.setTransform(X,0,0,X,0,0),K.clearRect(0,0,Q,Z),this.maxSteps=Math.max($.exams.at(-1)?.steps??1,1),this.cells=[],this.view==="skill")this.drawSkill(K,$,Q,Z);else if(this.view==="outcomes")this.drawOutcomes(K,$,Q,Z);else this.drawStrategy(K,$,Q,Z)}xOf($,J){return $.x+Math.sqrt(J/this.maxSteps)*$.w}grid($,J,Q,Z){$.font=`10px ${P5}`,$.lineWidth=1;for(let X of Q){let K=J.y+J.h-X*J.h;if($.strokeStyle=X===0?"rgba(255,255,255,0.22)":"rgba(255,255,255,0.07)",$.beginPath(),$.moveTo(J.x,K),$.lineTo(J.x+J.w,K),$.stroke(),Z)$.fillStyle="rgba(255,255,255,0.45)",$.textAlign="right",$.fillText(Z(X),J.x-6,K+3)}$.textAlign="left"}stepAxis($,J){$.font=`10px ${P5}`,$.fillStyle="rgba(255,255,255,0.4)";let Q=[1e6,1e7,50000000,1e8,250000000,500000000,1e9,2000000000,4000000000,8000000000,16000000000].filter((X)=>X<this.maxSteps*0.97),Z=-1e9;$.textAlign="center";for(let X of Q){let K=this.xOf(J,X);if(K-Z<52||K<J.x+16||K>J.x+J.w-100)continue;$.fillText(M6(X),K,J.y+J.h+14),Z=K}$.textAlign="right",$.fillText(`${M6(this.maxSteps)} steps`,J.x+J.w,J.y+J.h+14),$.textAlign="left"}markers($,J,Q,Z=[]){let X=J.exams;if(!Q.lane){for(let W of this.milestones){let Y=this.xOf(Q,X[W.exam]?.steps??0);$.globalAlpha=W.exam<=this.exam?0.95:0.35,$.fillStyle=this.kindColor(W.kind),$.beginPath(),$.moveTo(Y,Q.y+Q.h+1),$.lineTo(Y+4,Q.y+Q.h+7),$.lineTo(Y-4,Q.y+Q.h+7),$.fill()}$.globalAlpha=1}let K=(W,Y,G)=>{let H=this.xOf(Q,X[W]?.steps??0);$.strokeStyle=Y,$.setLineDash(G),$.beginPath(),$.moveTo(H,Q.y),$.lineTo(H,Q.y+Q.h),$.stroke(),$.setLineDash([]);for(let[U,q]of Z){let V=U[W];if(V===null||V===void 0)continue;$.fillStyle=q,$.beginPath(),$.arc(H,Q.y+Q.h-V*Q.h,3,0,Math.PI*2),$.fill(),$.strokeStyle="#101713",$.lineWidth=1.5,$.stroke(),$.lineWidth=1}};if($.lineWidth=1,K(this.exam,"rgba(255,255,255,0.85)",[3,3]),this.hover!==null&&this.hover!==this.exam)K(this.hover,"rgba(181,215,180,0.6)",[])}path($,J,Q,Z,{color:X,width:K=1.6,alpha:W=1,dash:Y=[],fill:G=null}){let H=[];Z.forEach((V,F)=>{if(V!==null)H.push([this.xOf(Q,J.exams[F]?.steps??0),Q.y+Q.h-Math.min(Math.max(V,0),1)*Q.h])});let U=H[0],q=H.at(-1);if(!U||!q)return;if($.globalAlpha=W,G){$.fillStyle=G,$.beginPath(),$.moveTo(U[0],Q.y+Q.h);for(let[V,F]of H)$.lineTo(V,F);$.lineTo(q[0],Q.y+Q.h),$.closePath(),$.fill()}$.strokeStyle=X,$.lineWidth=K,$.setLineDash(Y),$.lineJoin="round",$.beginPath(),H.forEach(([V,F],D)=>D?$.lineTo(V,F):$.moveTo(V,F)),$.stroke(),$.setLineDash([]),$.globalAlpha=1}lane($,J,Q){let Z=[-1e9,-1e9];this.badges=[],this.milestones.forEach((X,K)=>{let W=this.xOf(Q,J.exams[X.exam]?.steps??0),Y=Z.findIndex((q)=>W-q>=19);if(Y<0)Y=(Z[0]??0)<=(Z[1]??0)?0:1;Z[Y]=W;let G=Q.y-13-Y*19,H=this.kindColor(X.kind),U=X.exam<=this.exam||X.exam===this.hover;$.globalAlpha=U?0.6:0.2,$.strokeStyle=H,$.beginPath(),$.moveTo(W,G+8),$.lineTo(W,Q.y),$.stroke(),$.globalAlpha=U?1:0.32,$.fillStyle=H,$.beginPath(),$.arc(W,G,X.exam===this.hover?9.5:8,0,Math.PI*2),$.fill(),$.fillStyle="#101713",$.font=`600 9px ${P5}`,$.textAlign="center",$.fillText(String(K+1),W,G+3),$.textAlign="left",$.globalAlpha=1,this.badges.push({x:W,y:G,exam:X.exam})})}drawSkill($,J,Q,Z){let X={x:40,y:48,w:Q-52,h:Z-72,lane:!0};if(this.cells.push(X),this.lane($,J,X),this.grid($,X,[0,0.25,0.5,0.75,1],(W)=>W===0.25||W===0.75?"":r1(W)),this.curriculum)this.path($,J,X,J.exams.map((W)=>W.difficulty),{color:"rgba(181,215,180,0.35)",width:1,dash:[2,3],fill:"rgba(181,215,180,0.06)"});let K=[];J.scenarios.forEach((W,Y)=>{if(this.hidden.skill.has(W.key))return;let G=w9(Y),H=L9(J.exams.map((q)=>q.stats[W.key]?.[this.words.stat]??0),this.smooth),U=this.highlight?this.highlight===W.key:Y===this.focus;this.path($,J,X,H,{color:G,width:U?2.6:1.4,alpha:this.highlight&&!U?0.25:U?1:0.7,dash:W.in_training?[]:[4,3]}),K.push([H,G])}),this.stepAxis($,X),this.markers($,J,X,K)}drawOutcomes($,J,Q,Z){let X=J.scenario(this.focus).key,K={x:40,y:48,w:Q-52,h:Z-72,lane:!0};this.cells.push(K),this.lane($,J,K);let W=this.config.outcomes.filter((U)=>!this.hidden.outcomes.has(U.key)),Y=W.map((U)=>L9(J.exams.map((q)=>q.stats[X]?.[`rate_${U.key}`]??0),this.smooth)),G=J.exams,H=G.map(()=>0);W.forEach((U,q)=>{let V=Y[q]??[],F=H.map((N,z)=>N+(V[z]??0));$.globalAlpha=this.highlight&&this.highlight!==U.key?0.25:0.88,$.fillStyle=U.color,$.beginPath(),G.forEach((N,z)=>{let _=this.xOf(K,N.steps),R=K.y+K.h-Math.min(F[z]??0,1)*K.h;if(z)$.lineTo(_,R);else $.moveTo(_,R)});for(let N=G.length-1;N>=0;N--)$.lineTo(this.xOf(K,G[N]?.steps??0),K.y+K.h-Math.min(H[N]??0,1)*K.h);$.closePath(),$.fill(),$.globalAlpha=1;let D=-1,M=0;if(G.forEach((N,z)=>{let _=V[z]??0,R=this.xOf(K,N.steps);if(_>D&&R>K.x+30&&R<K.x+K.w-90)D=_,M=z}),D*K.h>16)$.fillStyle="rgba(16,23,19,0.85)",$.font=`500 11px ${h4}`,$.fillText(U.title,this.xOf(K,G[M]?.steps??0)-20,K.y+K.h-((H[M]??0)+D/2)*K.h+4);H=F}),this.grid($,K,[0,0.25,0.5,0.75,1],(U)=>U===0.25||U===0.75?"":r1(U)),this.stepAxis($,K),this.markers($,J,K)}drawStrategy($,J,Q,Z){let X=J.scenario(this.focus).key,K=this.config.metrics.filter((V)=>!this.hidden.strategy.has(V.key));if(!K.length){$.fillStyle="rgba(255,255,255,0.5)",$.font=`12px ${h4}`,$.fillText("Switch a measure on in the legend.",20,30);return}let W=Math.min(K.length,3),Y=Math.ceil(K.length/W),G=26,H=18,U=(Q-12-G*(W-1))/W,q=(Z-6-H*(Y-1))/Y;K.forEach((V,F)=>{let D={x:F%W*(U+G)+6,y:Math.floor(F/W)*(q+H)+30,w:U-6,h:q-44};this.cells.push(D);let M=J.exams.map((R)=>R.stats[X]?.[V.key]??null),N=Math.max(...M.filter((R)=>R!==null),0.000001)*1.12,z=L9(M,this.smooth).map((R)=>R===null?null:R/N);$.globalAlpha=this.highlight&&this.highlight!==V.key?0.3:1,$.font=`500 12px ${h4}`,$.fillStyle="rgba(255,255,255,0.88)",$.fillText(V.title,D.x,D.y-16);let _=M[this.hover??this.exam];if($.font=`500 12px ${P5}`,$.fillStyle=V.color,$.textAlign="right",$.fillText(_!==null&&_!==void 0?V.format(_):"–",D.x+D.w,D.y-16),$.textAlign="left",V.better)$.font=`10px ${h4}`,$.fillStyle="rgba(255,255,255,0.38)",$.fillText(V.better,D.x,D.y-4);this.grid($,D,[0,0.5,1]),this.path($,J,D,z,{color:V.color,width:1.8,fill:`${V.color}1f`}),$.font=`10px ${P5}`,$.fillStyle="rgba(255,255,255,0.35)",$.fillText(V.format(N/1.12),D.x+2,D.y+10),$.globalAlpha=1,this.markers($,J,D,[[z,V.color]])})}onMove($){let J=this.run;if(!J)return;let Q=this.canvas.getBoundingClientRect(),Z=$.clientX-Q.left,X=$.clientY-Q.top,K=this.cells.find((U)=>Z>=U.x-8&&Z<=U.x+U.w+8&&X>=U.y-30&&X<=U.y+U.h+20)??this.cells[0];if(!K)return;let W=Math.min(Math.max((Z-K.x)/K.w,0),1),Y=W*W*this.maxSteps,G=0;J.exams.forEach((U,q)=>{if(Math.abs(U.steps-Y)<Math.abs((J.exams[G]?.steps??0)-Y))G=q});let H=K.lane?this.badges.find((U)=>Math.hypot(U.x-Z,U.y-X)<10):void 0;if(H)G=H.exam;if(G!==this.hover)this.hover=G,this.draw();this.showTip(J,G,Z,X,Q.width)}showTip($,J,Q,Z,X){let K=$.exam(J),W=(U,q,V)=>`<div class="tr"><em style="background:${U}"></em><span>${q}</span><b>${V}</b></div>`,Y="";if(this.view==="skill"){if(Y=$.scenarios.map((U,q)=>({s:U,k:q,v:K.stats[U.key]?.[this.words.stat]??0})).filter(({s:U})=>!this.hidden.skill.has(U.key)).sort((U,q)=>q.v-U.v).map(({s:U,k:q,v:V})=>W(w9(q),U.title,r1(V))).join(""),this.curriculum)Y+=W("rgba(181,215,180,0.4)","Curriculum",r1(K.difficulty))}else if(this.view==="outcomes"){let U=this.focusStats($,J);Y=this.config.outcomes.filter((q)=>!this.hidden.outcomes.has(q.key)).map((q)=>W(q.color,q.title,r1(U[`rate_${q.key}`]??0))).join("")}else{let U=this.focusStats($,J);Y=this.config.metrics.filter((q)=>!this.hidden.strategy.has(q.key)).map((q)=>W(q.color,q.title,U[q.key]!==void 0?q.format(U[q.key]??0):"–")).join(""),Y+=W("#b5d7b4",this.words.title,r1(U[this.words.stat]??0))}let G=this.milestones.map((U,q)=>({m:U,n:q})).filter(({m:U})=>U.exam===J).map(({m:U,n:q})=>`<div class="tm" style="--c:${this.kindColor(U.kind)}"><b>${q+1}</b><span>${U.title}<i>${U.detail}</i></span></div>`).join("");this.tip.innerHTML=`<div class="th"><b>Checkpoint ${J+1}</b><span>${M6(K.steps)} steps · ${e1(K.seconds)}</span></div>`+G+Y+`<div class="tf">${J===this.exam?"Shown in 3D now":"Click to watch this checkpoint"}</div>`,this.tip.classList.add("show");let H=this.tip.offsetWidth;this.tip.style.left=`${Q+16+H>X?Q-H-16:Q+16}px`,this.tip.style.top=`${Math.max(4,Z-40)}px`}}class k9{kinds;onSeek;words;slider=J0("exam",HTMLInputElement);marks=J0("marks");list=J0("milestone-list");count=J0("ms-count");checkpoint=J0("checkpoint");score=J0("exam-score");constructor($,J,Q=w6){this.kinds=$;this.onSeek=J;this.words=Q;this.slider.oninput=()=>J(Number(this.slider.value))}color($){return this.kinds[$.kind]?.color??"var(--warn)"}load($,J){this.slider.max=String($.exams.length-1);let Q=$.exams.length;this.marks.innerHTML=J.map((Z,X)=>`<button class="mark" style="left:${100*Z.exam/Math.max(Q-1,1)}%;background:${this.color(Z)}" data-exam="${Z.exam}" title="${X+1}. ${Z.title}: ${Z.detail}"></button>`).join(""),this.list.innerHTML=J.length?J.map((Z,X)=>`<li data-exam="${Z.exam}" style="--c:${this.color(Z)}"><span><em>${X+1}</em>${M6($.exams[Z.exam]?.steps??0)}</span><b>${Z.title}</b><i>${Z.detail}</i></li>`).join(""):"<li><i>No milestones yet: the model is still learning.</i></li>";for(let Z of document.querySelectorAll("#marks [data-exam], #milestone-list [data-exam]"))Z.onclick=()=>this.onSeek(Number(Z.dataset.exam))}show($,J,Q,Z){this.slider.value=String(J);let X=$.exam(J);this.checkpoint.innerHTML=`<b>Checkpoint ${J+1}</b> / ${$.exams.length} · ${M6(X.steps)} steps · `+`${e1(X.seconds)} of training · curriculum ${(100*X.difficulty).toFixed(0)}%`;let K=X.stats[$.scenario(Q).key]??{};this.score.textContent=`${Math.round(100*(K[this.words.stat]??0))}% of ${$.index.seeds} exam attempts ${this.words.attemptsDo}`;let W=Z.filter((G)=>G.exam<=J),Y=W.at(-1);for(let G of this.list.querySelectorAll("li[data-exam]"))G.classList.toggle("ahead",Number(G.dataset.exam)>J),G.classList.toggle("now",Y!==void 0&&Number(G.dataset.exam)===Y.exam);for(let G of this.marks.querySelectorAll(".mark"))G.classList.toggle("ahead",Number(G.dataset.exam)>J);this.count.textContent=Z.length?`${W.length} / ${Z.length} reached`:""}}var a8=($)=>{let J=Math.abs($);return J>=100?$.toFixed(0):J>=10?$.toFixed(1):$.toFixed(2)};function hQ($,J){return $.find(([Q])=>J<Q)?.[1]??$.at(-1)?.[1]??""}function gG($){if($.unit==="deg"&&$.hi>=360)return[0,360];let J=Math.min($.lo,$.nominal,$.easy),Q=Math.max($.hi,$.nominal,$.easy);if(J===Q)return[J*0.5,Q*1.5||1];let Z=Q-J;if(J<0&&Q>0){let X=Math.max(-J,Q)*1.25;return[-X,X]}return[J>=0?Math.max(0,J-Z*0.25):J-Z*0.25,Q+Z*0.5]}var mG=($)=>`
  <svg class="dial" data-dial="${$}" viewBox="-32 -32 64 64" aria-label="Drag to set the direction">
    <circle r="29" class="ring" />
    ${[0,90,180,270].map((J)=>`<line class="tick" x1="0" y1="-29" x2="0" y2="-25" transform="rotate(${J})" />`).join("")}
    <g class="ship"><path d="M -4 7 L -4 -5 L 0 -9 L 4 -5 L 4 7 Z" /></g>
    <g class="arrow"><line x1="0" y1="10" x2="0" y2="-20" /><path d="M -5 -15 L 0 -23 L 5 -15 Z" /></g>
  </svg>`;class I9{root;table;values;vocabulary;hooks;byName;paired;view=0;constructor($,J,Q,Z,X){this.root=$;this.table=J;this.values=Q;this.vocabulary=Z;this.hooks=X;this.byName=new Map(J.map((K)=>[K.name,K])),this.paired=new Set(Object.values(Z.compasses).map((K)=>K.magnitude)),this.render()}value($){return this.values[$]??0}formatParam($,J){let Q=this.vocabulary,Z=Q.words[$.name];if(Z)return`${hQ(Z,J)}${$.unit==="0-1"?"":` · ${a8(J)} ${$.unit}`}`;if(Q.percent.has($.name))return`${Math.round(J*100)}%`;let X=Q.formats?.[$.name];if(X)return X(J);if($.unit==="kg")return`${(J/1000).toFixed(1)} t`;if($.unit==="N")return`${(J/1000).toFixed(J>=1e5?0:1)} kN`;if($.unit==="N/m")return`${(J/1000).toFixed(0)} kN/m`;if($.unit==="N·s/m")return`${(J/1000).toFixed(0)} kN·s/m`;if($.unit==="x")return`×${J.toFixed(2)}`;if($.unit==="-")return a8(J);return`${a8(J)} ${$.unit}`}render(){let $=new Map;for(let Q of this.table)$.set(Q.group,[...$.get(Q.group)??[],Q]);let J=this.root.querySelector("details")?new Set(Array.from(this.root.querySelectorAll("details[open]")).map((Q)=>Q.dataset.group)):new Set(this.vocabulary.openGroups);if(this.root.innerHTML=this.vocabulary.groups.filter((Q)=>$.has(Q)).map((Q)=>{let Z=this.vocabulary.compasses,X=[...$.get(Q)??[]].sort((W,Y)=>Number(!!Z[Y.name])-Number(!!Z[W.name])),K=Q==="planet"&&this.vocabulary.planets?this.planetRow():X.map((W)=>this.row(W)).join("");return`<details data-group="${Q}" ${J.has(Q)?"open":""}><summary>${Q}</summary>${K}</details>`}).join(""),this.table.some((Q)=>Q.train))this.root.insertAdjacentHTML("afterbegin",`<div class="trained-legend">
          <span title="Conditions real boosters fly in"><span class="swatch"></span>Realistic</span>
          <span title="No real mission would try this"><span class="swatch beyond"></span>Beyond real limits</span>
        </div>`);this.wire(),this.refresh()}head($,J){let Q=this.hooks.nextLaunch(J)?'<i title="Applies at the next launch">⟲</i>':"";return`<div class="ctl-head"><span class="name">${$}${Q}</span><span class="val" data-val="${J}"></span></div>`}slider($){let[J,Q]=gG($),Z=J<0&&Q>0?"bipolar":"",X=(G)=>Math.min(Math.max((G-J)/(Q-J),0),1),[K=J,W=Q]=$.train??[],Y=$.train?` style="--t0:${X(K).toFixed(4)};--t1:${X(W).toFixed(4)}"`:"";return`<input type="range" class="${Z}${$.train?" zoned":""}"${Y} min="${J}" max="${Q}" step="${(Q-J)/400}" value="${this.value($.name)}" data-param="${$.name}" />`}untrained($,J){if(!$.train)return!1;let[Q=$.lo,Z=$.hi]=$.train,X=Math.max(Math.abs(Z-Q),Math.abs($.hi-$.lo),0.000000001)*0.005;return J<Q-X||J>Z+X}row($){let J=this.vocabulary;if(this.paired.has($.name)||$.name==="gravity"&&J.planets)return"";let Q=J.compasses[$.name];if(Q){let X=this.byName.get(Q.magnitude);if(!X)return"";return`<div class="ctl compass-row" title="${$.help}. Drag the compass; it turns with the camera, so the arrow points the real way on screen.">
        ${mG($.name)}
        <div class="compass-side">${this.head(Q.title,Q.magnitude)}${this.slider(X)}<div class="sub" data-sub="${$.name}"></div></div>
      </div>`}let Z=J.titles[$.name]??$.name.replaceAll("_"," ");if($.unit==="count"){let X=[];for(let W=Math.min($.lo,$.nominal);W<=Math.max($.hi,$.nominal);W++)X.push(W);let K=J.notes?.[$.name];return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}
        <div class="segmented" data-param="${$.name}">${X.map((W)=>`<button data-value="${W}">${W}</button>`).join("")}</div>${K?`<div class="sub">${K}</div>`:""}</div>`}return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}${this.slider($)}</div>`}planetRow(){let $=this.vocabulary.planets??{},J=["air_density","scale_height"].map((Q)=>this.byName.get(Q)).filter((Q)=>!!Q);return`<div class="ctl" title="Gravity and air of the world it lands on">${this.head("Planet","gravity")}
      <div class="segmented" data-planet>${Object.keys($).map((Q)=>`<button data-value="${Q}">${Q}</button>`).join("")}</div></div>
      ${J.map((Q)=>this.row(Q)).join("")}`}wire(){for(let $ of this.root.querySelectorAll("input[type=range]"))$.oninput=()=>this.set($.dataset.param??"",Number($.value));for(let $ of this.root.querySelectorAll(".segmented[data-param] button"))$.onclick=()=>{this.set($.parentElement?.dataset.param??"",Number($.dataset.value)),$.blur()};for(let $ of this.root.querySelectorAll("[data-planet] button"))$.onclick=()=>{for(let[J,Q]of Object.entries(this.vocabulary.planets?.[$.dataset.value??""]??{}))this.set(J,Q);this.render(),$.blur()};for(let $ of this.root.querySelectorAll("svg.dial")){let J=$.dataset.dial??"",Q=(Z)=>{let X=$.getBoundingClientRect(),K=Z.clientX-(X.left+X.width/2),W=Z.clientY-(X.top+X.height/2);if(Math.hypot(K,W)<3)return;let Y=Math.atan2(-K,-W)*180/Math.PI;this.set(J,(Math.round(Y+this.view)%360+360)%360)};$.onpointerdown=(Z)=>{$.setPointerCapture(Z.pointerId),$.classList.add("dragging"),Q(Z),$.onpointermove=Q},$.onpointerup=()=>{$.onpointermove=null,$.classList.remove("dragging")}}}set($,J){if(!$)return;this.values[$]=J,this.refresh(),this.hooks.onChange($)}refresh(){let $=this.vocabulary;for(let Q of this.root.querySelectorAll("[data-val]")){let Z=this.byName.get(Q.dataset.val??"");if(!Z)continue;Q.textContent=Z.name==="gravity"?`${this.value("gravity").toFixed(2)} m/s²`:this.paired.has(Z.name)?`${a8(this.value(Z.name))} ${Z.unit}`:this.formatParam(Z,this.value(Z.name));let X=this.untrained(Z,this.value(Z.name));Q.classList.toggle("untrained",X),Q.title=X&&Z.train?`Beyond real limits (realistic: ${a8(Z.train[0]??Z.lo)} to ${a8(Z.train[1]??Z.hi)} ${Z.unit})`:""}for(let Q of this.root.querySelectorAll("input[type=range]")){let Z=this.byName.get(Q.dataset.param??"");if(document.activeElement!==Q)Q.value=String(this.value(Q.dataset.param??""));Q.classList.toggle("beyond",!!Z&&this.untrained(Z,this.value(Z.name)))}for(let Q of this.root.querySelectorAll(".segmented[data-param]")){let Z=this.byName.get(Q.dataset.param??"");for(let X of Q.querySelectorAll("button"))X.classList.toggle("on",Number(X.dataset.value)===this.value(Q.dataset.param??"")),X.classList.toggle("untrained",!!Z&&this.untrained(Z,Number(X.dataset.value)))}let J=Object.entries($.planets??{}).find(([,Q])=>Math.abs((Q.gravity??0)-this.value("gravity"))<0.05)?.[0];for(let Q of this.root.querySelectorAll("[data-planet] button"))Q.classList.toggle("on",Q.dataset.value===J);for(let[Q,Z]of Object.entries($.compasses)){let X=this.root.querySelector(`[data-sub="${Q}"]`);if(!X)continue;let K=this.value(Q)+180,W=hQ($.words[Z.magnitude]??[],this.value(Z.magnitude)),Y=this.value(Z.magnitude)<0.05;X.textContent=Y?W:Z.from?`${W} from ${$.sideOf(K)}`:`${W}, rolling in from ${$.sideOf(K)}`}this.turn(this.view,!0)}turn($,J=!1){if(!J&&Math.abs($-this.view)<0.2)return;this.view=$;for(let Q of this.root.querySelectorAll("svg.dial")){let Z=Q.dataset.dial??"",X=this.vocabulary.compasses[Z],K=X?this.byName.get(X.magnitude):void 0;if(!X||!K)continue;let W=Math.min(this.value(X.magnitude)/Math.max(K.hi,0.000001),1);Q.querySelector(".ship")?.setAttribute("transform",`rotate(${$})`),Q.querySelector(".arrow")?.setAttribute("transform",`rotate(${$-this.value(Z)}) scale(${0.55+0.45*W})`),Q.classList.toggle("still",W<0.02)}}}var T9=["supercut","test","watch"],lG=99,pQ=0.75;class S9{mission;params;services;cameras;landing;model;learning;timeline;supercutView;live;controls=null;mode="watch";run=null;exam=0;scenario=0;attempt=0;t=0;playing=!0;speed=1;flight=null;milestones=[];ghostsOn=!1;ghosts=[];frame={};ghostFrame={};prev=null;lastIndex=-1;happened=new Set;endHold=0;fired=!1;autoRestart=!1;confidence=null;lapse=null;lapseAt=0;lapseWanted=!0;advancing=!1;plan=null;lastBoom=0;labelLandedAt=0;elapsed=0;clock=new T5;worldTimer=null;success;constructor($,J,Q){this.mission=$;this.params=J;this.services=Q;let{stage:Z,environment:X,effects:K,sound:W,keyboard:Y,help:G}=Q;this.success=$.success??w6,this.landing=$.createSite(X),this.model=$.createVehicle(X.root),K.setSurface((U)=>this.landing.surfaceAt(U)),X.onLightning=(U)=>W.thunder(U);let H={vehicle:(U)=>this.model.group.getWorldPosition(U),swarm:()=>this.ghosts.filter((U)=>U.model.group.visible).map((U)=>U.model.group.getWorldPosition(new C)),site:(U)=>this.landing.anchor(U),floor:()=>this.landing.floor(),shake:()=>K.shake};this.cameras=new F9(Z.camera,Z.canvas,Y,H,G,$.siteCameras),this.learning=new A9({...$.learning,kinds:$.milestones.kinds,success:this.success},(U)=>void this.seek(U)),this.timeline=new k9($.milestones.kinds,(U)=>void this.seek(U),this.success),this.supercutView=new C9($.tallies,$.brand),this.live=new E9($.simulator,J.values()),Z.onResize(()=>this.learning.draw()),this.wire(),this.cameras.set("drone",!0)}async start(){let $=J0("loading"),J=new URLSearchParams(location.search),Q=await this.services.runs.list(),Z=Q.find((G)=>G.name===J.get("run")),X=J.has("runs")?Q:[Z??Q.find((G)=>G.best)??Q[0]].filter((G)=>G!==void 0),K=J0("run",HTMLSelectElement);K.innerHTML=X.map((G)=>`<option value="${G.name}">${G.name} · ${G.exams} exams</option>`).join(""),K.style.display=X.length>1?"":"none";let W=X[0];if(!W){$.textContent="No runs yet. Fetch one with `bun run fetch NAME`, then reload.";return}K.value=W.name,K.onchange=()=>{this.loadRun(K.value),K.blur()},this.animate(),await this.loadRun(W.name);let Y=J.get("mode");await this.setMode(T9.find((G)=>G===Y)??T9.find((G)=>document.body.classList.contains(G))??"watch")}pickable($){return $.scenarios.map((J,Q)=>[Q,J.title]).filter(([J])=>!this.mission.hiddenScenarios.has($.scenario(J).key))}async loadRun($){let J=J0("loading");J.style.display="flex",J.textContent=`Loading ${$}…`;let Q=await this.services.runs.open($);this.run=Q,J0("scenario",HTMLSelectElement).innerHTML=this.pickable(Q).map(([X,K])=>`<option value="${X}">${K}</option>`).join(""),this.milestones=J$(Q,this.mission.milestones.book,Object.keys(this.mission.milestones.kinds),this.success.stat);let Z=Q.bestExam;J0("model-facts").textContent=`${D6($5.pilotParameters(Q.index.policy_layout))}-parameter neural pilot · `+`~${D6(l5(Q,Z,this.mission.simulator.controlDt))} practice flights · ${e1(Q.exam(Z).seconds)} on one GPU`,this.timeline.load(Q,this.milestones),this.scenario=0,await Q.loadScenario(0),await this.setExam(0),await this.setScenario(0),J.style.display="none",Q.warmUp()}async setExam($){let J=this.run;if(!J)return;if(this.exam=Math.max(0,Math.min(J.exams.length-1,$)),this.flight=await J.flightsOf(this.exam),this.restart(),this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.mode==="watch"){let Q=this.milestones.map((Z,X)=>({milestone:Z,number:X+1})).filter(({milestone:Z})=>Z.exam===this.exam);this.services.announcer.milestones(Q,this.milestones.length,this.mission.milestones.kinds)}if(this.ghostsOn)await this.buildGhosts();if(this.mode==="test")await this.loadPolicy()}async seek($){if(this.lapse)this.lapseWanted=!1,this.stopLapse();await this.setExam($)}scenarioParams(){return this.run?.scenario(this.scenario).params??{}}async setScenario($){let J=this.run;if(!J)return;await J.loadScenario($),this.scenario=$,J0("scenario",HTMLSelectElement).value=String($);let Q=J.scenario($);this.configureWorld(Q.params);let Z=this.mission.comHeight(null,Q.params);this.model.setComHeight(Z);for(let X of this.ghosts)X.model.setComHeight(Z);J0("scenario-tag").textContent=Q.in_training?"":"NEVER TRAINED ON",this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.restart()}configureWorld($){this.services.environment.configure(this.mission.look($)),this.landing.configure($)}restart(){if(this.mode==="test"){this.launch();return}this.restartVisuals()}restartVisuals(){let{effects:$,exhaust:J,announcer:Q}=this.services;if(this.t=0,this.landing.resetEffects(),this.endHold=0,this.fired=!1,this.lastIndex=-1,this.happened=new Set,$.clear(),J.clear(),this.model.group.visible=!0,this.model.reset(),Q.clear(),this.prev=null,this.flight&&this.run&&this.mode!=="test")this.confidence=this.run.series(this.flight,this.scenario,this.attempt,"confidence");if(this.plan)this.resetSupercut()}async setMode($){let J=this.mode==="supercut";this.mode=$;for(let Q of T9)document.body.classList.toggle(Q,Q===$);for(let Q of S5("[data-mode]"))Q.classList.toggle("on",Q.dataset.mode===$);if(J0("charts").classList.remove("open"),J0("charts-toggle").classList.remove("on"),$!=="test")this.live.stop();if(this.lapse)this.stopLapse();if(J0("watch-next").classList.remove("show"),$==="supercut"){await this.buildSupercut();return}if(J)this.plan=null,this.cameras.setSwarmShot(!1),await this.setExam(this.exam),await this.buildGhosts();if($==="test")this.fillPilots(!0),this.applyPreset(this.scenario),await this.loadPolicy(),this.launch();else if(await this.setScenario(this.scenario),this.lapseWanted)await this.startLapse()}async startLapse(){let $=this.run;if(!$)return;let J=$.bestExam,Q=await Promise.all($.exams.slice(0,J+1).map((K,W)=>$.flightsOf(W))),Z=(K)=>this.outcome($.outcomeOf(K,this.scenario,this.attempt))?.name===this.success.outcome,X=Q.findIndex(Z);this.lapse=yQ(Q.map((K)=>$.endOf(K,this.scenario,this.attempt)/$.hz),X>=0?[X]:[],this.milestones.map((K)=>K.exam)),this.lapseAt=0,this.setSpeed(v4.speed),this.playing=!0,J0("play").textContent="❚❚",J0("lapse").classList.add("on"),J0("watch-next").classList.remove("show"),await this.setExam(this.lapse[0]??0)}stopLapse(){this.lapse=null,this.setSpeed(1),J0("lapse").classList.remove("on")}async advanceLapse(){let $=this.lapse?.[this.lapseAt+1];if($===void 0){this.stopLapse(),J0("watch-next").classList.add("show");return}this.advancing=!0,this.lapseAt+=1,this.autoRestart=!0,await this.setExam($),this.advancing=!1}setSpeed($){this.speed=$,J0("speed",HTMLSelectElement).value=String($)}fillPilots($){let J=this.run;if(!J)return;let Q=J.exams.length-1,Z=J.bestExam,X=(Y)=>Y===Z?"Best model":Y===Q?"Final checkpoint":`Checkpoint ${Y+1}`,K=J0("pilot",HTMLSelectElement);if(K.innerHTML=J.exams.map((Y,G)=>({e:Y,i:G})).filter(({i:Y})=>!J.packed||Y===Z).reverse().map(({e:Y,i:G})=>`<option value="${G}">${X(G)} · ${M6(Y.steps)} steps</option>`).join(""),$)this.exam=Z;let W=K.closest("label");if(W)W.style.display=J.packed?"none":"";K.value=String(this.exam)}async loadPolicy(){let $=this.run;if(!$)return;let J=await fetch($.policyUrl(this.exam));if(!J.ok)throw Error(`Cannot load the model: ${J.status}`);this.live.policy=$5.fromBuffer(await J.arrayBuffer(),$.index.policy_layout),J0("pilot",HTMLSelectElement).value=String(this.exam)}applyPreset($){let J=this.run;if(!J)return;this.live.params=this.params.values(J.scenario($).params),this.controls=new I9(J0("sandbox-sliders"),this.params.specs,this.live.params,this.mission.controls,{nextLaunch:(Z)=>this.mission.startOnly.has(Z)||this.params.spec(Z)?.group==="start",onChange:(Z)=>{let X=this.params.spec(Z)?.group??"";if(this.mission.worldGroups.has(X)||Z.startsWith("wind"))this.scheduleWorldUpdate()}});let Q=J0("sandbox-preset",HTMLSelectElement);Q.innerHTML=this.pickable(J).map(([Z,X])=>`<option value="${Z}">${X}</option>`).join(""),Q.value=String($),this.configureWorld(this.live.params)}scheduleWorldUpdate(){if(this.worldTimer)clearTimeout(this.worldTimer);this.worldTimer=setTimeout(()=>this.configureWorld(this.live.params),150)}launch(){this.live.launch(),this.model.setComHeight(this.mission.comHeight(null,this.live.params)),this.restartVisuals()}clearGhosts(){for(let $ of this.ghosts)$.model.dispose();this.ghosts=[]}async buildGhosts(){this.clearGhosts();let $=this.run;if(!this.ghostsOn||!$)return;let J=Math.min(10,this.exam+1),Q=[...new Set(Array.from({length:J},(X,K)=>Math.round(K/Math.max(J-1,1)*this.exam)))],Z=this.mission.comHeight(null,this.scenarioParams());for(let X of Q){if(X===this.exam)continue;let K=this.exam?X/this.exam:0,W=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:new N0().setHSL(0.33*K,0.9,0.55)});W.setComHeight(Z),this.ghosts.push({exam:X,attempt:null,label:null,model:W,flight:await $.flightsOf(X),ended:!1})}}async buildSupercut($=null){let J=this.run;if(!J)return;let Q=J0("loading");Q.style.display="flex",Q.textContent="Gathering every attempt…";let Z=await Promise.all(J.exams.map((V,F)=>J.flightsOf(F)));Q.style.display="none";let X=J.bestExam,K=(V)=>_9(J,Z,V,X)!==null,W=$??J.scenarios.findIndex((V)=>V.key===this.mission.supercutScenario);if(W<0||!K(W))W=this.pickable(J).find(([V])=>K(V))?.[0]??Math.max(W,0);let Y=J0("supercut-scenario",HTMLSelectElement);Y.innerHTML=this.pickable(J).map(([V,F])=>`<option value="${V}" ${K(V)?"":"disabled"}>${F}${K(V)?"":" · no landing yet"}</option>`).join(""),Y.value=String(W);let G=jQ(J,Z,W,lG);await J.loadScenario(W),this.scenario=W,this.attempt=G.hero.attempt,this.exam=G.hero.exam,this.flight=Z[G.hero.exam]??null;let H=J.scenario(W).params;this.configureWorld(H);let U=this.mission.comHeight(null,H);this.model.setComHeight(U),this.clearGhosts();for(let V of G.others){let F=G.hero.exam>1?V.exam/(G.hero.exam-1):0,D=V.label?new N0().setHSL(0.33,0.55,0.62):new N0().setHSL(0.11*F,0.85,0.55),M=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:D,opacity:V.label?0.8:0.55});M.setComHeight(U);let N=Z[V.exam];if(N)this.ghosts.push({exam:V.exam,attempt:V.attempt,label:V.label??null,model:M,flight:N,ended:!1})}this.plan=G;let q=this.mission.simulator.controlDt;this.supercutView.show(J,G,l5(J,G.hero.exam,q),G.first?l5(J,G.first.exam,q):0,this.trainingTallies(J.exams[G.hero.exam]?.totals)),this.setSpeed(1),this.playing=!0,this.cameras.setSwarmShot(!0),this.restart()}trainingTallies($){if(!$)return null;let J={};for(let Q of this.mission.outcomes)if(Q.tally)J[Q.tally]=(J[Q.tally]??0)+($[Q.name]??0);return J}resetSupercut(){this.supercutView.reset();for(let $ of this.ghosts)$.ended=!1,$.model.group.visible=!0}outcome($){return this.mission.outcomes[Math.round($)]}ghostEnded($,J){let Q=this.outcome(J.outcome);if(!Q)return;this.supercutView.add(Q.tally);let{effects:Z,sound:X}=this.services,K=$.model.group.getWorldPosition(new C),W=performance.now(),Y=this.services.stage.camera.position.distanceTo(K);if(Q.effect==="splash"){if(Z.splash(new C(K.x,0.5,K.z),0.35),W-this.lastBoom>220)X.splash(Y*1.5,pQ)}else if(Q.effect!=="none"){if(Z.explode(K,new C(J.vx,J.vz,-J.vy),0.3,0.03),W-this.lastBoom>220)X.explosion(Y*1.5,pQ)}if(this.lastBoom=W,$.label&&Q.name===this.success.outcome)this.services.announcer.callout($.label,"good"),this.labelLandedAt=W}async startRecording($){let{recorder:J,sound:Q}=this.services;if(J.active||!this.run)return;let Z=this.recordOptions();if(Z.sound&&!Q.enabled)J0("sound").click();if(await new Promise((X)=>setTimeout(X,300)),document.body.classList.add("recording"),this.supercutView.status.textContent="Recording… it stops by itself after the landing",J.start($,{audio:Z.sound?Q.recordingStream():null,overlay:Z.titles?this.supercutView.overlay:()=>{return},filename:`${this.mission.brand.split("/").pop()?.trim().toLowerCase()??"video"}-${this.run.name}-${this.run.scenario(this.scenario).key}`,scale:Z.scale}),Z.camera==="auto")this.cameras.setAutoCut(!0);else this.cameras.set(Z.camera);this.playing=!0,this.restart()}recordOptions(){return{camera:J0("rec-camera",HTMLSelectElement).value,scale:J0("rec-quality",HTMLSelectElement).value==="2"?2:1,titles:J0("rec-titles",HTMLInputElement).checked,sound:J0("rec-sound",HTMLInputElement).checked}}wireRecordOptions(){J0("rec-landscape").insertAdjacentHTML("afterend",'<button id="rec-square" title="1080×1080 for Instagram and X feeds">● Record 1:1</button>');let $=["drone","site","far","bird"].map((Z)=>`<option value="${Z}">${Z==="drone"?"Wide, every attempt":this.cameras.label(Z)}</option>`);this.supercutView.status.insertAdjacentHTML("beforebegin",`<div id="rec-options">
        <label title="Cut between the cameras by itself like a broadcast, or keep one camera throughout">Camera<select id="rec-camera"><option value="auto">Auto-cut</option>${$.join("")}</select></label>
        <label title="1080p, or 4K (each side doubled; larger files)">Quality<select id="rec-quality"><option value="1">1080p</option><option value="2">4K</option></select></label>
        <label><input type="checkbox" id="rec-titles" />Titles</label>
        <label><input type="checkbox" id="rec-sound" />Sound</label>
      </div>`);let J=[["rec-camera","value","auto"],["rec-quality","value","1"],["rec-titles","checked","1"],["rec-sound","checked","1"]],Q=()=>{let Z=this.recordOptions(),X=[Z.sound?"sound":"",Z.titles?"titles":""].filter(Boolean).join(" and ");this.supercutView.status.textContent=`Records from the start to the landing${X?`, with ${X}`:""}.`};for(let[Z,X,K]of J){let W=J0(Z),Y=x6.get(`hoverslam.${Z}`)??K;if(X==="checked")W.checked=Y==="1";else if([...W.options].some((G)=>G.value===Y))W.value=Y;W.onchange=()=>{x6.set(`hoverslam.${Z}`,X==="checked"?W.checked?"1":"0":W.value),Q(),W.blur()}}Q(),J0("rec-square").onclick=()=>void this.startRecording("square")}async finishRecording(){let $=await this.services.recorder.stop();if(this.cameras.setAutoCut(!1),document.body.classList.remove("recording"),$)this.supercutView.status.textContent=`Saved ${$.name} · ${$.seconds.toFixed(0)} s · ${($.blob.size/1e6).toFixed(1)} MB`}wire(){let{sound:$}=this.services,J=J0("play"),Q=()=>{this.playing=!this.playing,J.textContent=this.playing?"❚❚":"▶"};J.onclick=Q,J0("restart").onclick=()=>this.restart();for(let[z,_]of[["top","--top-h"],["timeline","--bottom-h"],["telemetry","--telemetry-h"]]){let R=J0(z);new ResizeObserver(()=>document.body.style.setProperty(_,`${R.offsetHeight}px`)).observe(R)}let Z=J0("scenario",HTMLSelectElement);Z.onchange=()=>{this.setScenario(Number(Z.value)),Z.blur()};let X=J0("attempt",HTMLSelectElement);X.onchange=()=>{this.attempt=Number(X.value),this.restart()};let K=J0("speed",HTMLSelectElement);K.onchange=()=>{this.speed=Number(K.value),K.blur()};let W=J0("lapse");W.onclick=()=>{if(this.lapseWanted=!this.lapse,this.lapse)this.stopLapse();else this.startLapse();W.blur()};for(let z of S5("[data-goto]"))z.onclick=()=>void this.setMode(z.dataset.goto??"test");let Y=J0("rec-toggle");Y.onclick=()=>{Y.classList.toggle("on",J0("supercut-panel").classList.toggle("open")),Y.blur()};let G=J0("ghosts",HTMLInputElement);this.ghostsOn=G.checked,G.onchange=async()=>{this.ghostsOn=G.checked,await this.buildGhosts(),this.restart()};let H=J0("charts"),U=J0("charts-toggle");U.onclick=()=>{H.classList.toggle("open"),U.classList.toggle("on",H.classList.contains("open")),setTimeout(()=>this.learning.draw(),380)};for(let z of S5("[data-mode]"))z.onclick=()=>void this.setMode(z.dataset.mode??"watch");let q=J0("supercut-scenario",HTMLSelectElement);q.onchange=()=>{this.buildSupercut(Number(q.value)),q.blur()},J0("rec-vertical").onclick=()=>void this.startRecording("vertical"),J0("rec-landscape").onclick=()=>void this.startRecording("landscape"),this.wireRecordOptions();let V=J0("pilot",HTMLSelectElement);V.onchange=async()=>{await this.setExam(Number(V.value)),this.launch(),V.blur()},J0("sandbox-launch").onclick=()=>this.launch();let F=J0("sandbox"),D=J0("sandbox-fold");D.onclick=()=>D.classList.toggle("on",!F.classList.toggle("folded"));let M=J0("sandbox-preset",HTMLSelectElement);M.onchange=()=>{this.applyPreset(Number(M.value)),M.blur()},window.addEventListener("keydown",(z)=>{if(i8(z))return;let _=y4[Number(z.key)-1];if(/^[1-9]$/.test(z.key)&&_)this.cameras.set(_);if(z.code==="KeyF"&&this.cameras.mode==="free")this.cameras.faceVehicle();if(z.key===" ")z.preventDefault(),Q();if(z.key==="ArrowRight"&&this.mode==="watch")this.seek(this.exam+1);if(z.key==="ArrowLeft"&&this.mode==="watch")this.seek(this.exam-1);if(z.key==="r")this.restart();if(z.key==="t"&&this.mode==="watch")W.click();if(z.key==="g")G.checked=!G.checked,G.dispatchEvent(new Event("change"))});let N=J0("sound");N.onclick=()=>{if($.enabled)$.stop(),N.textContent="\uD83D\uDD07 Sound";else $.start(),N.textContent="\uD83D\uDD0A Sound";N.classList.toggle("on",$.enabled)},J0("mix").onclick=()=>J0("mixer").classList.toggle("open");for(let z of S5("#mixer input"))z.oninput=()=>{$.setVolume(z.dataset.bus,Number(z.value));let _=z.nextElementSibling;if(_)_.textContent=`${Math.round(Number(z.value)*100)}%`}}debug(){return{viewer:this,pose:($,J,Q)=>this.cameras.pose($,J,Q),camera:($)=>this.cameras.set($)}}detectEvents($,J,Q){let{announcer:Z,sound:X}=this.services,K=this.cameras.distanceToVehicle();if(!$){let Y=this.mission.attemptStart;if(Z.callout(Y.callout),!this.autoRestart)Y.sound?.(X,K);this.autoRestart=!1;return}let W={height:Q,happened:(Y)=>this.happened.has(Y)};for(let Y of this.mission.events){if(Y.once&&this.happened.has(Y.key))continue;if(!Y.happens($,J,W))continue;if(this.happened.add(Y.key),Y.callout)Z.callout(Y.callout,Y.tone??"");Y.sound?.(X,K,$,J)}}attemptEnded($){let{effects:J,sound:Q,announcer:Z}=this.services,X=this.outcome($.outcome);if(!X)return;if(this.plan){if(this.supercutView.add(X.tally),X.name===this.success.outcome)this.supercutView.heroLanded(this.t);J0("sc-next").classList.add("show")}Z.showBanner(X.banner,X.tone,this.plan&&X.name===this.success.outcome?this.supercutView.heroDetail():void 0);let K=this.model.group.getWorldPosition(new C),W=new C($.vx,$.vz,-$.vy),Y=this.services.stage.camera.position.distanceTo(K);if(X.effect==="none")return;if(this.model.group.visible=!1,X.effect==="splash")J.splash(new C(K.x,0.5,K.z)),Q.splash(Y);else J.explode(X.effect==="explode-low"?K.add(new C(0,-8,0)):K,W),Q.explosion(Y)}animate=()=>{requestAnimationFrame(this.animate);let{stage:$,environment:J,effects:Q,exhaust:Z,sound:X,recorder:K,hud:W}=this.services,Y=Math.min(this.clock.getDelta(),0.05);this.elapsed+=Y;let G=this.run;if(!G||!this.flight){$.render();return}if(this.playing)this.t+=Y*this.speed;let H=this.mode==="test"&&this.live.active,U=H?this.live.frame(Y,this.playing,this.speed):G.frame(this.flight,this.scenario,this.attempt,this.t,this.frame);if(!U){$.render();return}let q=H?this.live.params:this.scenarioParams();if(H)this.confidence=this.live.confidenceSeries;this.model.setComHeight(this.mission.comHeight(U,q));let V=this.mission.readout(U,q);this.landing.update(U,this.elapsed);let F=new C(U.wind_x,U.wind_z,-U.wind_y);J.update(Y,this.elapsed,U.t+this.endHold,$.camera.position,F,this.landing.anchor(new C));let D=this.mission.airDensity(U,q);if(this.model.update(U,Y,this.elapsed,D,q),J.root.updateMatrixWorld(!0),U.index!==this.lastIndex)this.detectEvents(this.prev,U,V.altitude),this.prev={...U},this.lastIndex=U.index;let M=J.look;if(!U.ended&&this.playing){if(Z.emit(this.model,this.landing,U,Y*this.speed,M.mars),Z.puffs(this.model,U)&&Math.random()<0.08)X.rcs(this.cameras.distanceToVehicle())}if(U.ended&&!this.fired)this.fired=!0,this.attemptEnded(U);if(U.ended){this.endHold+=Y;let N=this.plan!==null&&this.endHold<25&&(this.ghosts.some((z)=>z.label&&!z.ended)||performance.now()-this.labelLandedAt<4000);if(K.active&&this.endHold>4.5&&!N)this.finishRecording();if(this.lapse&&!this.plan){if(this.endHold>v4.hold&&!this.advancing)this.advanceLapse()}else if(this.endHold>(this.plan?7:5)&&!N)this.autoRestart=!0,this.restart()}if(!H)for(let N of this.ghosts){let z=G.frame(N.flight,this.scenario,N.attempt??this.attempt,this.t,this.ghostFrame);if(!z)continue;N.model.update(z,Y,this.elapsed,D,q);let _=this.outcome(z.outcome);if(z.ended&&!N.ended){if(N.ended=!0,this.plan)this.ghostEnded(N,z)}N.model.group.visible=!z.ended||_?.name===this.success.outcome}if(this.playing)this.landing.emitEffects(Y*this.speed,Z.smoke);if(Z.update(this.playing?Y*this.speed:0,F),Q.update(Y,F),this.cameras.update(Y),H&&this.controls){let N=this.cameras.headingDegrees();if(N!==null)this.controls.turn(N)}W.update(U,V,this.confidence),X.update({time:this.elapsed,thrust:U.ended?0:U.thrust,distance:this.cameras.distanceToVehicle(),airspeed:U.ended?0:Math.hypot(U.vx-U.wind_x,U.vy-U.wind_y,U.vz-U.wind_z),windSpeed:Math.hypot(U.wind_x,U.wind_y),rain:M.rain,waveHeight:M.waveHeight,sea:M.sea,storm:M.storm,timeScale:this.playing?this.speed:0}),$.render(),K.capture()}}var uG=`
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  void main() {
    vLocal = position;
    // The camera actually rendering this pass (the main view or the water's mirror), in unit space.
    vCamLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,dG=`
  uniform vec3 uScale;      // (max radius, max radius, length of the volume) in metres
  uniform float uFlame;     // length of the flame itself, m
  uniform float uTime;
  uniform float uThrottle;  // brightness: throttle, thin air and dimming
  uniform float uThin;      // 0 at sea level .. 1 in near vacuum
  uniform float uSpread;    // radius growth per metre once the air is thin
  uniform float uPress;     // widening by the oncoming air at high dynamic pressure
  uniform float uDiamonds;  // 0..1 shock-diamond strength
  uniform float uTrail;     // 1: draw the pale trail below the flame here (ghosts), 0: particles do it
  uniform int uSteps;
  uniform vec3 uTint;
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  const float EXIT = 0.46;  // nozzle exit radius, m
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float noise1(float x) {
    float i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(fract(sin(i * 91.3) * 43758.5453), fract(sin((i + 1.0) * 91.3) * 43758.5453), f);
  }
  vec3 flame(float t) {
    // Kerosene flame by temperature: red-orange, orange, yellow, white-hot.
    vec3 c = mix(vec3(1.0, 0.25, 0.03), vec3(1.0, 0.45, 0.08), smoothstep(0.0, 0.3, t));
    c = mix(c, vec3(1.0, 0.66, 0.22), smoothstep(0.3, 0.7, t));
    return mix(c, vec3(1.0, 0.9, 0.68), smoothstep(0.8, 1.0, t));
  }
  void main() {
    vec3 o = vLocal;                       // back-face point
    vec3 toCam = vCamLocal - o;
    float camDist = length(toCam);
    vec3 d = toCam / camDist;
    // Where the ray (from the back face towards the camera) leaves the unit cylinder r <= 1, -1 <= z <= 0.
    float a = dot(d.xy, d.xy), b = 2.0 * dot(o.xy, d.xy), c = dot(o.xy, o.xy) - 1.0;
    float tSide = a > 1e-6 ? (-b + sqrt(max(b * b - 4.0 * a * c, 0.0))) / (2.0 * a) : 1e6;
    float tCap = d.z > 1e-6 ? (0.0 - o.z) / d.z : (d.z < -1e-6 ? (-1.0 - o.z) / d.z : 1e6);
    float tEnd = min(min(tSide, tCap), camDist);
    float dt = tEnd / float(uSteps);
    float ds = length(d * uScale) * dt;    // step length in metres
    float L = uScale.z;
    // The flame never holds still: its length jumps and its brightness pulses many times a second.
    float flick = noise1(uTime * 13.0) * 0.6 + noise1(uTime * 29.0 + 5.0) * 0.4;
    float F = uFlame * (0.85 + 0.3 * flick);
    float pulse = 0.85 + 0.3 * noise1(uTime * 19.0 + 11.0);
    // Marched back to front: each step glows, then is dimmed by everything nearer the camera.
    vec3 light = vec3(0.0);
    float clear = 1.0;
    for (int i = 0; i < 64; i++) {
      if (i >= uSteps) break;
      vec3 p = o + d * (float(i) + 0.5) * dt;
      float z = -p.z * L;                  // metres downstream of the nozzle exit
      float s = z / F;                     // 0 at the nozzle, 1 at the flame's tip
      // The supersonic jet itself is straight and steady; only its tip sways a little. (Its trail, drawn in
      // the world, is what drifts with the airflow.)
      vec3 drift = vec3(z * 0.22 - uTime * 30.0, 0.0, uTime * 1.7);
      vec2 sway = vec2(noise(drift), noise(drift + vec3(0.0, 17.0, 0.0))) * 2.0 - 1.0;
      vec2 xy = p.xy * uScale.xy - (sway * 0.03 * F * smoothstep(0.6, 1.0, s));
      float r = length(xy);
      // Big lumps bulge out and travel down it; small eddies boil through them, changing as they go.
      float lumps = noise(vec3(xy * 0.5 + 3.0, z * 0.3 - uTime * 45.0));
      vec3 eddy = vec3(xy * 1.3, z * 0.6 - uTime * 80.0) + vec3(0.0, 0.0, uTime * 4.0);
      float turb = noise(eddy) * 0.6 + noise(eddy * 2.4 + 7.0) * 0.4;
      // At sea level the flame swells to about three times the bell's width within a few metres of the
      // nozzle, then tapers to its tip; in thin air it opens into a widening cone.
      float candle = EXIT * (1.0 + 3.0 * (1.0 - exp(-6.0 * s))) * pow(max(1.0 - s * s, 0.0), 0.7) * (1.0 + uPress);
      float cone = (EXIT + z * uSpread) * (1.0 - smoothstep(0.7, 1.0, s));
      float R = mix(candle, cone, uThin) * mix(1.0, 0.55 + 0.9 * lumps, smoothstep(0.05, 0.4, s));
      float u = r / max(R * (0.8 + 0.4 * turb), 1e-3);
      float inside = (1.0 - smoothstep(mix(0.6, 0.35, uThin), 1.0, u)) * smoothstep(0.0, 0.2, z);
      // Near the tip it tears into separate tongues.
      inside *= mix(1.0, smoothstep(0.35, 0.65, lumps), smoothstep(0.55, 1.0, s));
      // White-yellow inside, orange where it burns into the air, cooling along its length.
      float temp = (1.0 - 0.45 * s) * (1.0 - smoothstep(0.45, 1.0, u)) * mix(1.0, 0.6, uThin);
      vec3 glow = flame(temp) * inside * (2.6 + 9.0 * pow(max(temp, 0.0), 3.0)) * pulse;
      // Faint Mach disks in the first few metres at sea level.
      float disks = pow(max(0.5 + 0.5 * cos(6.2831 * (z - 0.6) / 1.9), 0.0), 10.0) * uDiamonds * exp(-z / 3.5) * (1.0 - smoothstep(0.2, 0.6, u));
      glow += vec3(1.0, 0.97, 0.9) * disks * 5.0;
      // The air around the upper flame glows with its light.
      float halo = exp(-pow(r / (R * 2.4 + 0.8), 2.0)) * (1.0 - smoothstep(0.1, 1.1, s)) * smoothstep(0.0, 1.0, z);
      glow += vec3(1.0, 0.42, 0.12) * halo * 0.22 * pulse;
      float sigma = inside * 0.5;
      // Below the tip (ghosts only): the cooled exhaust, a pale, ragged, wavy trail lit by the sky.
      float trailR = EXIT * 1.6 + max(z - 0.8 * F, 0.0) * 0.12;
      float trail = uTrail * (1.0 - uThin) * smoothstep(0.75 * F, 1.0 * F, z) * (1.0 - smoothstep(F, L, z))
        * (1.0 - smoothstep(0.4, 1.0, r / trailR)) * smoothstep(0.3, 0.7, turb);
      glow += vec3(0.85, 0.85, 0.88) * trail * 0.3;
      sigma += trail * 0.2;
      float t = exp(-sigma * ds);
      light = light * t + glow * ds;
      clear *= t;
    }
    gl_FragColor = vec4(light * uTint * uThrottle, (1.0 - clear) * min(uThrottle, 1.0));
  }
`;class P9{exitZ;followed;pivot=new R1;length=0;mesh;uniforms={uScale:{value:new C(1,1,10)},uFlame:{value:10},uTime:{value:0},uThrottle:{value:0},uThin:{value:0},uSpread:{value:0.1},uPress:{value:0},uDiamonds:{value:0},uTrail:{value:1},uSteps:{value:40},uTint:{value:new N0(1,1,1)}};constructor($,J,Q=!1){this.exitZ=$;this.followed=Q;if(J)this.uniforms.uTint.value.lerp(J,0.2),this.uniforms.uSteps.value=28;this.uniforms.uTrail.value=Q?0:1;let Z=new a1(1,1,1,24,1,!1);Z.rotateX(Math.PI/2),Z.translate(0,0,-0.5),this.mesh=new b0(Z,new G1({uniforms:this.uniforms,vertexShader:uG,fragmentShader:dG,transparent:!0,depthWrite:!1,blending:CJ,blendSrc:wJ,blendDst:LJ,side:y8})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.pivot.add(this.mesh)}update({thrust:$,airDensity:J,airspeed:Q,time:Z,dim:X=1}){let K=Math.min(Math.max(1-J/1.225,0),1),W=0.5*J*Q*Q,Y=$>0.01?(6+20*$)*(1+1.5*K)/(1+W/20000):0,G=0.07+0.55*K+0.05*Math.min(W/20000,2),H=0.3*Math.min(W/20000,2);if(this.length=Y,this.mesh.visible=Y>0,Y>0){let U=Y*(this.followed?1.15:1+0.6*(1-K)),V=(Math.max(1.6560000000000001*(1+H)*1.45,K*(0.46+Y*G))*2.4+0.8)*1.2+0.07*Y;this.mesh.scale.set(V,V,U),this.mesh.position.set(0,0,this.exitZ),this.uniforms.uScale.value.set(V,V,U),this.uniforms.uFlame.value=Y,this.uniforms.uThin.value=K,this.uniforms.uSpread.value=G,this.uniforms.uPress.value=H,this.uniforms.uDiamonds.value=(1-K)*$*(J>0.5?1:0)}this.uniforms.uThrottle.value=(0.4+0.6*$)*(1-0.5*K)*X,this.uniforms.uTime.value=Z}direction($=new C){return $.set(0,0,-1).transformDirection(this.pivot.matrixWorld)}}var p4={vertical:{width:1080,height:1920,label:"9:16"},landscape:{width:1920,height:1080,label:"16:9"},square:{width:1080,height:1080,label:"1:1"}};function cG(){return["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find((J)=>typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(J))??"video/webm"}class x9{stage;session=null;constructor($){this.stage=$;$.onResize(()=>{if(this.session)this.fitPreview(this.session.format)})}get active(){return this.session!==null}start($,{audio:J=null,overlay:Q=()=>{return},filename:Z="recording",scale:X=1}={}){let K=p4[$].width*X,W=p4[$].height*X,Y=document.createElement("canvas");Y.width=K,Y.height=W;let G=Y.getContext("2d");if(!G)throw Error("No 2D canvas for recording");let{renderer:H,composer:U,camera:q}=this.stage;H.setPixelRatio(1),H.setSize(K,W,!1),U.setPixelRatio(1),U.setSize(K,W),q.aspect=K/W,q.updateProjectionMatrix(),this.fitPreview($);let V=Y.captureStream(30);if(J)for(let N of J.getAudioTracks())V.addTrack(N);let F=cG(),D=[],M=new MediaRecorder(V,{mimeType:F,videoBitsPerSecond:X===2?45000000:14000000,audioBitsPerSecond:192000});M.ondataavailable=(N)=>{if(N.data.size)D.push(N.data)},M.start(250),this.session={format:$,scale:X,canvas:Y,ctx:G,overlay:Q,filename:Z,media:M,mime:F,chunks:D,startedAt:performance.now()}}fitPreview($){let{width:J,height:Q}=p4[$],Z=Math.min(window.innerWidth/J,window.innerHeight/Q),X=this.stage.canvas;X.style.width=`${J*Z}px`,X.style.height=`${Q*Z}px`,X.style.left=`${(window.innerWidth-J*Z)/2}px`,X.style.top=`${(window.innerHeight-Q*Z)/2}px`,X.style.right=X.style.bottom="auto"}capture(){let $=this.session;if(!$)return;$.ctx.drawImage(this.stage.canvas,0,0,$.canvas.width,$.canvas.height),$.overlay($.ctx,$.canvas.width,$.canvas.height,(performance.now()-$.startedAt)/1000)}async stop(){let $=this.session;if(!$)return null;this.session=null;let J=new Promise((Y)=>{$.media.onstop=()=>Y()});$.media.stop(),await J;let Q=new Blob($.chunks,{type:$.mime.split(";")[0]}),Z=$.mime.startsWith("video/mp4")?"mp4":"webm",X=URL.createObjectURL(Q),K=document.createElement("a");K.href=X,K.download=`${$.filename}-${p4[$.format].label.replace(":","x")}${$.scale===2?"-4k":""}.${Z}`,document.body.appendChild(K),K.click(),K.remove(),setTimeout(()=>URL.revokeObjectURL(X),60000);let W=this.stage.canvas;return W.style.width=W.style.height=W.style.left=W.style.top=W.style.right=W.style.bottom="",this.stage.fitWindow(),{blob:Q,name:K.download,seconds:(performance.now()-$.startedAt)/1000}}}var g4={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class X6{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var nG=new C5(-1,1,1,-1,0,1);class gQ extends q1{constructor(){super();this.setAttribute("position",new o0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new o0([0,2,0,0,2,0],2))}}var iG=new gQ;class V8{constructor($){this._mesh=new b0(iG,$)}dispose(){this._mesh.geometry.dispose()}render($){$.render(this._mesh,nG)}get material(){return this._mesh.material}set material($){this._mesh.material=$}}class b9 extends X6{constructor($,J){super();if(this.textureID=J!==void 0?J:"tDiffuse",$ instanceof G1)this.uniforms=$.uniforms,this.material=$;else if($)this.uniforms=l1.clone($.uniforms),this.material=new G1({name:$.name!==void 0?$.name:"unspecified",defines:Object.assign({},$.defines),uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader});this.fsQuad=new V8(this.material)}render($,J,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class m4 extends X6{constructor($,J){super();this.scene=$,this.camera=J,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render($,J,Q){let Z=$.getContext(),X=$.state;X.buffers.color.setMask(!1),X.buffers.depth.setMask(!1),X.buffers.color.setLocked(!0),X.buffers.depth.setLocked(!0);let K,W;if(this.inverse)K=0,W=1;else K=1,W=0;if(X.buffers.stencil.setTest(!0),X.buffers.stencil.setOp(Z.REPLACE,Z.REPLACE,Z.REPLACE),X.buffers.stencil.setFunc(Z.ALWAYS,K,4294967295),X.buffers.stencil.setClear(W),X.buffers.stencil.setLocked(!0),$.setRenderTarget(Q),this.clear)$.clear();if($.render(this.scene,this.camera),$.setRenderTarget(J),this.clear)$.clear();$.render(this.scene,this.camera),X.buffers.color.setLocked(!1),X.buffers.depth.setLocked(!1),X.buffers.color.setMask(!0),X.buffers.depth.setMask(!0),X.buffers.stencil.setLocked(!1),X.buffers.stencil.setFunc(Z.EQUAL,1,4294967295),X.buffers.stencil.setOp(Z.KEEP,Z.KEEP,Z.KEEP),X.buffers.stencil.setLocked(!0)}}class j9 extends X6{constructor(){super();this.needsSwap=!1}render($){$.state.buffers.stencil.setLocked(!1),$.state.buffers.stencil.setTest(!1)}}class y9{constructor($,J){if(this.renderer=$,this._pixelRatio=$.getPixelRatio(),J===void 0){let Q=$.getSize(new o);this._width=Q.width,this._height=Q.height,J=new f1(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:v8}),J.texture.name="EffectComposer.rt1"}else this._width=J.width,this._height=J.height;this.renderTarget1=J,this.renderTarget2=J.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b9(g4),this.copyPass.material.blending=EJ,this.clock=new T5}swapBuffers(){let $=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=$}addPass($){this.passes.push($),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass($,J){this.passes.splice(J,0,$),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass($){let J=this.passes.indexOf($);if(J!==-1)this.passes.splice(J,1)}isLastEnabledPass($){for(let J=$+1;J<this.passes.length;J++)if(this.passes[J].enabled)return!1;return!0}render($){if($===void 0)$=this.clock.getDelta();let J=this.renderer.getRenderTarget(),Q=!1;for(let Z=0,X=this.passes.length;Z<X;Z++){let K=this.passes[Z];if(K.enabled===!1)continue;if(K.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(Z),K.render(this.renderer,this.writeBuffer,this.readBuffer,$,Q),K.needsSwap){if(Q){let W=this.renderer.getContext(),Y=this.renderer.state.buffers.stencil;Y.setFunc(W.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,$),Y.setFunc(W.EQUAL,1,4294967295)}this.swapBuffers()}if(m4!==void 0){if(K instanceof m4)Q=!0;else if(K instanceof j9)Q=!1}}this.renderer.setRenderTarget(J)}reset($){if($===void 0){let J=this.renderer.getSize(new o);this._pixelRatio=this.renderer.getPixelRatio(),this._width=J.width,this._height=J.height,$=this.renderTarget1.clone(),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=$,this.renderTarget2=$.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize($,J){this._width=$,this._height=J;let Q=this._width*this._pixelRatio,Z=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,Z),this.renderTarget2.setSize(Q,Z);for(let X=0;X<this.passes.length;X++)this.passes[X].setSize(Q,Z)}setPixelRatio($){this._pixelRatio=$,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var mQ={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class f9 extends X6{constructor(){super();let $=mQ;this.uniforms=l1.clone($.uniforms),this.material=new $9({name:$.name,uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader}),this.fsQuad=new V8(this.material),this._outputColorSpace=null,this._toneMapping=null}render($,J,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=$.toneMappingExposure,this._outputColorSpace!==$.outputColorSpace||this._toneMapping!==$.toneMapping){if(this._outputColorSpace=$.outputColorSpace,this._toneMapping=$.toneMapping,this.material.defines={},a0.getTransfer(this._outputColorSpace)===bJ)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===AJ)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===kJ)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===IJ)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===E4)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===TJ)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===SJ)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class v9 extends X6{constructor($,J,Q=null,Z=null,X=null){super();this.scene=$,this.camera=J,this.overrideMaterial=Q,this.clearColor=Z,this.clearAlpha=X,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N0}render($,J,Q){let Z=$.autoClear;$.autoClear=!1;let X,K;if(this.overrideMaterial!==null)K=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)$.getClearColor(this._oldClearColor),$.setClearColor(this.clearColor,$.getClearAlpha());if(this.clearAlpha!==null)X=$.getClearAlpha(),$.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)$.clearDepth();if($.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);if($.render(this.scene,this.camera),this.clearColor!==null)$.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)$.setClearAlpha(X);if(this.overrideMaterial!==null)this.scene.overrideMaterial=K;$.autoClear=Z}}var lQ={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N0(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class F8 extends X6{constructor($,J,Q,Z){super();this.strength=J!==void 0?J:1,this.radius=Q,this.threshold=Z,this.resolution=$!==void 0?new o($.x,$.y):new o(256,256),this.clearColor=new N0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let X=Math.round(this.resolution.x/2),K=Math.round(this.resolution.y/2);this.renderTargetBright=new f1(X,K,{type:v8}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let U=0;U<this.nMips;U++){let q=new f1(X,K,{type:v8});q.texture.name="UnrealBloomPass.h"+U,q.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(q);let V=new f1(X,K,{type:v8});V.texture.name="UnrealBloomPass.v"+U,V.texture.generateMipmaps=!1,this.renderTargetsVertical.push(V),X=Math.round(X/2),K=Math.round(K/2)}let W=lQ;this.highPassUniforms=l1.clone(W.uniforms),this.highPassUniforms.luminosityThreshold.value=Z,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new G1({uniforms:this.highPassUniforms,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this.separableBlurMaterials=[];let Y=[3,5,7,9,11];X=Math.round(this.resolution.x/2),K=Math.round(this.resolution.y/2);for(let U=0;U<this.nMips;U++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(Y[U])),this.separableBlurMaterials[U].uniforms.invSize.value=new o(1/X,1/K),X=Math.round(X/2),K=Math.round(K/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=J,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let G=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=G,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let H=g4;this.copyUniforms=l1.clone(H.uniforms),this.blendMaterial=new G1({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,blending:B4,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N0,this.oldClearAlpha=1,this.basic=new P6,this.fsQuad=new V8(null)}dispose(){for(let $=0;$<this.renderTargetsHorizontal.length;$++)this.renderTargetsHorizontal[$].dispose();for(let $=0;$<this.renderTargetsVertical.length;$++)this.renderTargetsVertical[$].dispose();this.renderTargetBright.dispose();for(let $=0;$<this.separableBlurMaterials.length;$++)this.separableBlurMaterials[$].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize($,J){let Q=Math.round($/2),Z=Math.round(J/2);this.renderTargetBright.setSize(Q,Z);for(let X=0;X<this.nMips;X++)this.renderTargetsHorizontal[X].setSize(Q,Z),this.renderTargetsVertical[X].setSize(Q,Z),this.separableBlurMaterials[X].uniforms.invSize.value=new o(1/Q,1/Z),Q=Math.round(Q/2),Z=Math.round(Z/2)}render($,J,Q,Z,X){$.getClearColor(this._oldClearColor),this.oldClearAlpha=$.getClearAlpha();let K=$.autoClear;if($.autoClear=!1,$.setClearColor(this.clearColor,0),X)$.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,$.setRenderTarget(null),$.clear(),this.fsQuad.render($);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,$.setRenderTarget(this.renderTargetBright),$.clear(),this.fsQuad.render($);let W=this.renderTargetBright;for(let Y=0;Y<this.nMips;Y++)this.fsQuad.material=this.separableBlurMaterials[Y],this.separableBlurMaterials[Y].uniforms.colorTexture.value=W.texture,this.separableBlurMaterials[Y].uniforms.direction.value=F8.BlurDirectionX,$.setRenderTarget(this.renderTargetsHorizontal[Y]),$.clear(),this.fsQuad.render($),this.separableBlurMaterials[Y].uniforms.colorTexture.value=this.renderTargetsHorizontal[Y].texture,this.separableBlurMaterials[Y].uniforms.direction.value=F8.BlurDirectionY,$.setRenderTarget(this.renderTargetsVertical[Y]),$.clear(),this.fsQuad.render($),W=this.renderTargetsVertical[Y];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,$.setRenderTarget(this.renderTargetsHorizontal[0]),$.clear(),this.fsQuad.render($),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,X)$.state.buffers.stencil.setTest(!0);if(this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else $.setRenderTarget(Q),this.fsQuad.render($);$.setClearColor(this._oldClearColor,this.oldClearAlpha),$.autoClear=K}getSeperableBlurMaterial($){let J=[];for(let Q=0;Q<$;Q++)J.push(0.39894*Math.exp(-0.5*Q*Q/($*$))/$);return new G1({defines:{KERNEL_RADIUS:$},uniforms:{colorTexture:{value:null},invSize:{value:new o(0.5,0.5)},direction:{value:new o(0.5,0.5)},gaussianCoefficients:{value:J}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial($){return new G1({defines:{NUM_MIPS:$},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}F8.BlurDirectionX=new o(1,0);F8.BlurDirectionY=new o(0,1);class h9{renderer;scene=new w5;camera;composer;bloom;resizeListeners=[];constructor($){let J=new n7({antialias:!0,powerPreference:"high-performance"});J.setPixelRatio(Math.min(window.devicePixelRatio,2)),J.setSize(window.innerWidth,window.innerHeight),J.toneMapping=E4,J.toneMappingExposure=0.42,J.shadowMap.enabled=!0,J.shadowMap.type=OJ,$.appendChild(J.domElement),this.renderer=J,this.camera=new P1(40,window.innerWidth/window.innerHeight,0.8,60000),this.composer=new y9(J),this.composer.addPass(new v9(this.scene,this.camera)),this.bloom=new F8(new o(window.innerWidth,window.innerHeight),0.5,0.35,2.5),this.composer.addPass(this.bloom),this.composer.addPass(new f9),window.addEventListener("resize",()=>this.fitWindow())}get canvas(){return this.renderer.domElement}onResize($){this.resizeListeners.push($)}fitWindow(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(window.innerWidth,window.innerHeight);for(let $ of this.resizeListeners)$()}render(){this.composer.render()}}class p9{callouts=J0("callouts");banner=J0("banner");card=J0("milestone-card");cardTimer=null;callout($,J=""){let Q=document.createElement("div");Q.className=`callout ${J}`,Q.textContent=$,this.callouts.prepend(Q),setTimeout(()=>Q.classList.add("fade"),3500),setTimeout(()=>Q.remove(),4500)}showBanner($,J,Q){if(this.banner.textContent=$,Q){let Z=document.createElement("small");Z.textContent=Q,this.banner.append(Z)}this.banner.className=`show ${J}`}clear(){this.banner.className="",this.callouts.innerHTML=""}milestones($,J,Q){if(!$.length)return;let Z=0;if(this.cardTimer)clearTimeout(this.cardTimer);let X=()=>{let K=$[Z++];if(!K){this.card.classList.remove("show");return}let{milestone:W,number:Y}=K,G=Q[W.kind]??{label:"Milestone",color:"var(--warn)"};this.card.style.setProperty("--c",G.color),this.card.innerHTML=`<div class="num">${Y}</div><div class="kind">Milestone ${Y} of ${J} · ${G.label}</div><div class="title">${W.title}</div><div class="detail">${W.detail}</div>`,this.card.classList.add("show"),this.cardTimer=setTimeout(X,4200)};X()}}var oG={drone:["Drone camera",[["Drag","orbit the booster"],["Scroll","zoom"],["A D","circle around"],["W S","closer / farther"],["Q E","lower / higher"]],"Left alone, it slowly circles."],swarm:["Supercut camera",[["Drag","move around the ship"],["Scroll","zoom in / out"],["A D","circle the ship"],["W S","closer / farther"],["Q E","lower / higher"],["Double-click","default shot"]],"Your shot is what gets recorded."],free:["Free camera",[["W A S D","fly"],["Q E","down / up"],["Shift","fly faster"],["Drag","look around"],["Scroll","flying speed"],["F","face the booster"]],""],site:["Site camera",[["Scroll","zoom in / out"]],"Stands at the landing site and turns to follow the booster."],far:["Far camera",[["Scroll","zoom in / out"]],"A long lens far off, following the booster."],bird:["Bird's-eye view",[["Scroll","higher / lower"]],"From above, coming down with the booster."]},sG=($)=>($.includes(" ")&&$.length<9?$.split(" "):[$]).map((J)=>`<kbd>${J}</kbd>`).join("");class g9{card=J0("cam-help");title=J0("cam-help-title");list=J0("cam-help-list");fold=J0("cam-help-fold");hint=J0("cam-hint");hintTimer=null;constructor(){this.setFolded(x6.get("hoverslam.camHelpFolded")!=="");let $=J0("cam-help-head");$.onclick=()=>{this.toggle(),$.blur()},window.addEventListener("keydown",(J)=>{if(J.code==="KeyH"&&!i8(J))this.toggle()})}show($,J,Q=["Drone","Free"]){let[Z,X,K]=oG[$];this.title.textContent=J&&$!=="swarm"&&$!=="drone"&&$!=="free"?`${J} camera`:Z;let W=Q.map((Y,G)=>`<kbd>${G+1}</kbd>`).join("");this.list.innerHTML=X.map(([Y,G])=>`<dt>${sG(Y)}</dt><dd>${G}</dd>`).join("")+`<dt>${W}</dt><dd>${Q.join(" / ")}</dd>`+(K?`<div class="note">${K}</div>`:"")}note($){if(this.hint.textContent=$,this.hint.classList.add("show"),this.hintTimer)clearTimeout(this.hintTimer);this.hintTimer=setTimeout(()=>this.hint.classList.remove("show"),2500)}toggle(){this.setFolded(!this.card.classList.contains("folded"))}setFolded($){this.card.classList.toggle("folded",$),this.fold.textContent=$?"Show":"Hide",x6.set("hoverslam.camHelpFolded",$?"1":"")}}class m9{time=J0("t-time");speed=J0("t-speed");alt=J0("t-alt");altUnit=J0("t-alt-unit");vs=J0("t-vs");dist=J0("t-dist");throttleBar=J0("bar-throttle");fuelBar=J0("bar-fuel");throttle=J0("v-throttle");fuel=J0("v-fuel");gimbalDot=J0("gimbal-dot");gimbalDeg=J0("gimbal-deg");wind=J0("wind");windArrow=J0("wind-arrow");confFill=J0("conf-fill");confValue=J0("conf-value");spark=J0("spark",HTMLCanvasElement);update($,J,Q){let{altitude:Z}=J;this.time.textContent=`T+ ${String(Math.floor($.t/60)).padStart(2,"0")}:${String(Math.floor($.t%60)).padStart(2,"0")}`,this.speed.textContent=Math.round(Math.hypot($.vx,$.vy,$.vz)*3.6).toLocaleString(),this.alt.textContent=Z>1000?(Z/1000).toFixed(2):String(Math.round(Z)),this.altUnit.textContent=Z>1000?"KM":"M",this.vs.textContent=`${$.vz>=0?"▲":"▼"} ${Math.abs($.vz).toFixed(1)} m/s`,this.dist.textContent=`${J.distanceToTarget.toFixed(1)} m from target`,this.throttleBar.style.width=`${100*$.thrust}%`,this.fuelBar.style.width=`${100*$.fuel}%`,this.throttle.textContent=$.engine_on>0.5?`${Math.round(100*$.thrust)}%`:$.starting>0.5?"IGN":"OFF",this.fuel.textContent=`${Math.round(100*$.fuel)}%`,this.gimbalDot.style.transform=`translate(${$.gimbal_x*26}px, ${-$.gimbal_y*26}px)`,this.gimbalDeg.textContent=`${($.gimbal_x*J.gimbalRange).toFixed(1)}° ${($.gimbal_y*J.gimbalRange).toFixed(1)}°`,this.wind.textContent=`${Math.hypot($.wind_x,$.wind_y).toFixed(0)} m/s`,this.windArrow.style.transform=`rotate(${-Math.atan2($.wind_y,$.wind_x)}rad)`;let X=Math.max(0,Math.min(1,$.confidence));this.confFill.style.height=`${100*X}%`,this.confFill.style.background=X>0.6?"#b5d7b4":X>0.3?"#e9d29a":"#e58f7c",this.confValue.textContent=`${Math.round(100*X)}%`,this.drawSpark(Q,$.index)}drawSpark($,J){let Q=this.spark,Z=Q.getContext("2d");if(!Z)return;let{width:X,height:K}=Q;if(Z.clearRect(0,0,X,K),!$||$.length<2)return;Z.strokeStyle="rgba(255,255,255,0.15)",Z.beginPath(),Z.moveTo(0,K/2),Z.lineTo(X,K/2),Z.stroke(),Z.lineWidth=2,Z.strokeStyle="#b5d7b4",Z.beginPath();let W=Math.min(J+1,$.length);for(let Y=0;Y<W;Y++){let G=Y/($.length-1)*X,H=K-($[Y]??0)*(K-4)-2;if(Y)Z.lineTo(G,H);else Z.moveTo(G,H)}Z.stroke()}}var uQ={control:{label:"Control",color:"#c3a6dd"},aim:{label:"Aim",color:"#8fb8d8"},landing:{label:"Landing",color:"#b5d7b4"},weather:{label:"Weather",color:"#7fc8c0"},finesse:{label:"Finesse",color:"#e9d29a"},curriculum:{label:"Curriculum",color:"#a3aca4"}},l4=($)=>($.rate_landed??0)+($.rate_crashed??0)+($.rate_tipped??0),dQ=($)=>{let J=[],Q=(W,Y,G,H,U)=>J.push({kind:W,key:Y,title:G,detail:H,reached:U}),Z=(W)=>$.stats(W,"calm"),X=(W,Y)=>$.stats(W,Y).landing_rate??0;Q("control","engine","Discovers the engine","Lights the engine on purpose in calm conditions",(W)=>(Z(W).ignitions??0)>=0.9),Q("control","upright","Stays upright","Nine of ten calm attempts end without losing control",(W)=>(Z(W).rate_lost??1)<0.1&&(Z(W).rate_splashed??1)<0.5),Q("control","oneburn","One burn, no relights","Lights the engine once and keeps it lit to the end",(W)=>Math.abs((Z(W).ignitions??0)-1)<0.08&&(Z(W).rate_lost??1)<0.2),Q("control","notimeout","Commits to the descent","Stops hovering until the clock runs out",(W)=>(Z(W).ignitions??0)>=0.9&&(Z(W).rate_timeout??1)===0&&(Z(W).rate_lost??1)<0.2),Q("aim","firsthit","Hits the droneship","An attempt reaches the deck for the first time, landed or not",(W)=>l4(Z(W))>0),Q("aim","deck","Finds the droneship","Most calm attempts reach the deck",(W)=>(Z(W).rate_splashed??1)<0.25&&(Z(W).rate_lost??1)<0.25),Q("aim","aim20","Aims within 20 m","Half of calm attempts reach the deck, within 20 m of the target on average",(W)=>l4(Z(W))>=0.5&&(Z(W).miss_distance??1e9)<20),Q("aim","aim10","Aims within 10 m","Most calm attempts reach the deck, within 10 m of the target on average",(W)=>l4(Z(W))>=0.6&&(Z(W).miss_distance??1e9)<10),Q("aim","bullseye","Bullseye","Calm attempts end within 4 m of the centre of the deck",(W)=>l4(Z(W))>=0.7&&(Z(W).miss_distance??1e9)<4),Q("landing","first","First landing","A landing in any exam scenario",(W)=>Object.values(W.stats).some((Y)=>(Y.landing_rate??0)>0)),Q("landing","calm10","Lands one in ten","10% of calm attempts land",(W)=>X(W,"calm")>=0.1),Q("landing","calm25","Lands one in four","25% of calm attempts land",(W)=>X(W,"calm")>=0.25),Q("landing","calm50","Lands half the time","50% of calm attempts land",(W)=>X(W,"calm")>=0.5),Q("landing","calm75","Lands three in four","75% of calm attempts land",(W)=>X(W,"calm")>=0.75),Q("landing","calm90","Reliable in calm weather","90% of calm attempts land",(W)=>X(W,"calm")>=0.9),Q("landing","nocrash","Stops crashing","Fewer than one calm attempt in ten hits the deck too hard",(W)=>X(W,"calm")>=0.3&&(Z(W).rate_crashed??1)<0.1),Q("landing","notip","Stops tipping over","Almost no calm landing topples after touchdown",(W)=>X(W,"calm")>=0.3&&(Z(W).rate_tipped??1)<0.05),Q("landing","three","Lands in three conditions","Landings in three different trained scenarios",(W)=>$.landedIn(W)>=3),Q("landing","every","Lands in every condition","At least one landing in every trained scenario",(W)=>$.landedIn(W)===$.trained.length);let K=[["breezy","First landing in a breeze"],["shear","First landing through wind shear"],["rough_sea","First landing on a rough sea"],["storm","First landing in a storm"],["microburst","Survives a microburst"],["low_fuel","Lands on fumes"],["hot_approach","Saves a hot approach"],["degraded","Lands half-blind"]];for(let[W,Y]of K)if($.has(W))Q("weather",`first_${W}`,Y,`A landing in the ${$.title(W).toLowerCase()} exam`,(G)=>$.lands(G,W));if(Q("weather","waves","Times the waves","80% landings on a rough sea",(W)=>X(W,"rough_sea")>=0.8),Q("weather","storm","Masters the storm","Half of the storm attempts land",(W)=>X(W,"storm")>=0.5),Q("weather","burst","Rides out microbursts","Half of the microburst attempts land",(W)=>X(W,"microburst")>=0.5),Q("weather","blind","Flies half-blind","Half of the degraded-sensor attempts land",(W)=>X(W,"degraded")>=0.5),Q("weather","all","Masters every condition","90% landings averaged over all trained scenarios",(W)=>$.trainedLandingRate(W)>=0.9),$.has("mars"))Q("weather","mars","Lands on Mars","A landing on Mars, which it never trained for",(W)=>$.lands(W,"mars"));Q("finesse","later","Burns later","Lights the landing burn below 2 km and still lands",(W)=>X(W,"calm")>=0.2&&(Z(W).burn_altitude??1e9)<2000),Q("finesse","hoverslam","Learns the hoverslam","Lights the landing burn below 1.2 km and still lands",(W)=>X(W,"calm")>=0.5&&(Z(W).burn_altitude??1e9)<1200),Q("finesse","gentle","Gentle touchdowns","Average touchdown below 5 m/s",(W)=>X(W,"calm")>=0.3&&(Z(W).touchdown_speed??99)<5),Q("finesse","soft","Soft touch","Average touchdown below 3 m/s",(W)=>X(W,"calm")>=0.5&&(Z(W).touchdown_speed??99)<3),Q("finesse","fuel","Saves fuel","Lands with more than a third of the propellant left",(W)=>X(W,"calm")>=0.3&&(Z(W).fuel_left??0)>0.33);for(let W of[0.25,0.5,0.75,1])Q("curriculum",`level${W}`,W<1?`Curriculum at ${W*100}%`:"Full difficulty",W<1?`Earned harder training weather: ${W*100}% of the full range`:"Trains in the full range of weather and faults",(Y)=>(Y.difficulty??0)>=W);return J};var v1=47.7,J1=1.83,z8=9,j6=1.2,tQ=3,r8=1.75,aG=9.80665,u9=13.8,cQ=1,rG=1.2,nQ=0.65,eQ=101325,tG=18,eG=1,l9=0.01,$Z=5,iQ=60,$H=10,JZ=5,QZ=[0,5,10,20],oQ=JZ+Math.max(...QZ),sQ=($,J)=>QZ.flatMap((Q)=>$[J+Q]??[]),b6=l9*$Z,JH=new n4({length:v1,axialArea:12,lateralArea:v1*2*J1,crossflowDrag:1.2,crossflowFactor:0.68,baseArea:Math.PI*J1**2,finArea:6,finDrop:1,finMaxDeflection:z1(20),finStallFalloff:z1(4),finDragArea:3,finInducedDrag:1,legDragArea:4,plumeShield:0.8,plumeThrustScale:0.5}),aQ=[[z8,0],[-z8,0],[0,z8],[0,-z8]],QH=[0,2,1,3],F6={FLYING:J5,LANDED:1,CRASHED:2,TIPPED:3,SPLASHED:4,LOST:5,TIMEOUT:6};var rQ=($)=>$.legsBroken>0?-1:$.legs,x5=($,J)=>(J.dry_mass*J.com_height+$.fuel*u9)/(J.dry_mass+$.fuel),ZH=($,J)=>eQ*p5($,J)/1.225;function XH($,J,Q){let Z=Q.max_thrust+eQ*nQ;return Math.max($*Z-J*nQ,0)}var KH=($,J)=>$*J.max_thrust/(J.isp*aG);function WH($,J){let{dry_mass:Q,com_height:Z}=J,X=x5($,J),K=Q*(v1/2-Z)/(v1/2-cQ),W=Q-K,Y=W*(J1**2/2+v1**2/12+(v1/2-X)**2)+K*(cQ-X)**2+$.fuel*(u9-X)**2,G=W*J1**2+K*rG**2;return[Y,Y,G]}function YH($){let{wave_height:J,swell_height:Q,wave_period:Z}=$,X=[0.35*J,0.2*J,0.15*J,0.4*Q],K=[Z,0.77*Z,1.25*Z,$.swell_period],W=[0,0.4,-0.5,0.6].map((Y)=>z1($.wave_direction)+Y);return X.map((Y,G)=>{let H=2*Math.PI/K[G];return{amp:Y,k:H*H/9.81,omega:H,heading:W[G]}})}function ZZ($,J,Q,Z,X){let K=0;return YH(X).forEach((W,Y)=>{K+=W.amp*Math.cos(W.k*($*Math.cos(W.heading)+J*Math.sin(W.heading))-W.omega*Q+Z.phases[Y])}),K}function XZ($,J,Q){let Z=J.phases[4],X=J.phases[5],K=Q.ship_station_error,W=2*Math.PI/47,Y=2*Math.PI/61,G=[Q.ship_drift*Math.cos(J.driftDir),Q.ship_drift*Math.sin(J.driftDir)];return{xy:[G[0]*$+K*Math.sin(W*$+Z),G[1]*$+K*Math.sin(Y*$+X)],vxy:[G[0]+K*W*Math.cos(W*$+Z),G[1]+K*Y*Math.cos(Y*$+X)]}}function KZ($,J,Q){let{xy:Z}=XZ($,J,Q),X=Q.deck_half_width,K=r8*X,W=(q,V)=>ZZ(Z[0]+q,Z[1]+V,$,J,Q),Y=W(K,0),G=W(-K,0),H=W(0,X),U=W(0,-X);return[(W(0,0)+Y+G+H+U)/5,Math.atan((H-U)/(2*X)),Math.atan((G-Y)/(2*K))]}function GH($,J,Q){let[Z,X,K]=KZ($,J,Q);return[Z,0,X,0,K,0]}function HH($,J,Q){let Z=KZ($.t,$,J),X=J.ship_damping,K=2*Math.PI/J.ship_heave_period,W=2*Math.PI/J.ship_roll_period,Y=[K,W,K*1.1];for(let G=0;G<3;G++){let H=$.ship[2*G],U=$.ship[2*G+1],q=-(Y[G]**2)*(H-Z[G])-2*X*Y[G]*U,V=U+q*Q;$.ship[2*G+1]=V,$.ship[2*G]=H+V*Q}}function N8($,J,Q){let{xy:Z,vxy:X}=XZ($,J,Q),[K,W,Y,G,H,U]=J.ship,q=Math.cos(Y),V=Math.sin(Y),F=Math.cos(H),D=Math.sin(H),M=[[F,D*V,D*q],[0,q,-V],[-D,F*V,F*q]];return{centre:[Z[0],Z[1],tQ+K],velocity:[X[0],X[1],W],rotation:M,angular:[G*F,U,-G*D],roll:Y,pitch:H,halfLength:r8*Q.deck_half_width,halfWidth:Q.deck_half_width}}class d9{rng;controlDt=b6;constructor($=new o4){this.rng=$}reset($){let J=this.rng,Q=J.uniform()*2*Math.PI,Z=($.dry_mass*$.com_height+$.fuel_mass*u9)/($.dry_mass+$.fuel_mass),X=Q+Math.PI+J.gaussian()*0.8,K=[J.gaussian(),J.gaussian(),0],W=d1(K)+0.000000001,Y=z1($.start_tilt),G=[J.gaussian(),J.gaussian(),J.gaussian()],H=d1(G)+0.000000001,U=J.uniform()*6.283,q=J.uniform()*6.283,V=[$.start_offset*Math.cos(Q),$.start_offset*Math.sin(Q),tQ+$.start_altitude+Z+j6],F=[$.start_lateral_speed*Math.cos(X),$.start_lateral_speed*Math.sin(X),-$.start_speed],D=[Math.cos(Y/2),Math.sin(Y/2)*K[0]/W,Math.sin(Y/2)*K[1]/W,0],M=G$($,J),N=[J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283],z=J.uniform()*6.283;return this.place($,{pos:V,vel:F,quat:D,omega:W6(G,z1($.start_spin)/H),...M,phases:N,driftDir:z,misalign:[z1($.thrust_misalignment)*Math.cos(U),z1($.thrust_misalignment)*Math.sin(U)],comXY:[$.com_offset*Math.cos(q),$.com_offset*Math.sin(q)],micro:H$($,J),bias:[J.gaussian()*z1($.gyro_bias),J.gaussian()*z1($.gyro_bias),J.gaussian()*z1($.gyro_bias),J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias]})}place($,J){let Q={t:0,pos:[...J.pos],vel:[...J.vel],quat:[...J.quat],omega:[...J.omega??[0,0,0]],fuel:J.fuel??$.fuel_mass,rcsGas:$.rcs_gas,throttle:0,engineOn:0,igniteTimer:0,ignitionsLeft:Math.round($.max_ignitions),gimbal:[0,0],fins:[0,0],gust:J.gust??[0,0],turb:J.turb??[0,0,0],updraft:J.updraft??0,phases:J.phases??[0,0,0,0,0,0],driftDir:J.driftDir??0,misalign:J.misalign??[0,0],comXY:J.comXY??[0,0],micro:J.micro??[0,0,0],gpsOut:0,gpsHold:[0,0,0],specificForce:[0,0,0],contacts:0,touched:0,impact:0,sideImpact:0,touchTilt:0,settle:0,outcome:F6.FLYING,slosh:[0,0,0,0],ship:[0,0,0,0,0,0],legs:J.legs??0,legsCmd:(J.legs??0)>0?1:0,legsBroken:0,bias:J.bias??[0,0,0,0,0,0],buffer:[]};Q.ship=GH(0,Q,$),Q.gpsHold=p1(Q.pos,N8(0,Q,$).centre);let Z=this.sense(Q,$);return Q.buffer=Array.from({length:oQ},()=>Z.slice()),Q}firstObservation($){return sQ($.buffer,0)}outcome($){return $.outcome}step($,J,Q){let Z=this.decode(J,Q);this.engineLogic($,J,Q,b6),this.legLogic($,J,Q,b6),Y$($,Q,b6,this.rng);for(let K=0;K<$Z;K++)this.physicsStep($,Z,Q);if($.gpsOut>0){if(this.rng.uniform()<0.5*b6)$.gpsOut=0}else if(this.rng.uniform()<Q.gps_dropout*b6)$.gpsOut=1;if(!$.gpsOut)$.gpsHold=p1($.pos,N8($.t,$,Q).centre);$.outcome=this.judge($,Q),$.buffer.unshift(this.sense($,Q).map((K)=>Number.isFinite(K)?K:0)),$.buffer.length=oQ;let X=Q1(Math.round(Q.sensor_latency/b6),0,JZ-1);return sQ($.buffer,X)}frameOf($,J,Q,Z,X){let K=N8($.t,$,J),W=g5($.pos[2],$.t,$,J),Y=Q??[0,0,0,0,0,0,0,0,0],G=$.rcsGas>0?1:0;return{x:$.pos[0],y:$.pos[1],z:$.pos[2],qw:$.quat[0],qx:$.quat[1],qy:$.quat[2],qz:$.quat[3],vx:$.vel[0],vy:$.vel[1],vz:$.vel[2],thrust:$.engineOn*$.throttle,engine_on:$.engineOn,starting:$.igniteTimer>0?1:0,gimbal_x:$.gimbal[0]/z1(J.gimbal_range),gimbal_y:$.gimbal[1]/z1(J.gimbal_range),fin_x:$.fins[0],fin_y:$.fins[1],rcs_x:Q1(Y[6]??0,-1,1)*G,rcs_y:Q1(Y[7]??0,-1,1)*G,rcs_z:Q1(Y[8]??0,-1,1)*G,fuel:$.fuel/Math.max(J.fuel_mass,1),wind_x:W[0],wind_y:W[1],wind_z:W[2],deck_x:K.centre[0],deck_y:K.centre[1],deck_z:K.centre[2],deck_roll:K.roll,deck_pitch:K.pitch,contacts:$.contacts,value:Z,confidence:X,t:$.t,outcome:$.outcome,gps_out:$.gpsOut,com_z:x5($,J),phase0:$.phases[0],phase1:$.phases[1],phase2:$.phases[2],phase3:$.phases[3],slosh_x:$.slosh[0],slosh_y:$.slosh[1],legs:rQ($),ended:$.outcome!==F6.FLYING,index:Math.round($.t/b6)}}decode($,J){let Q=$.map((X)=>Q1(X+J.actuator_noise*this.rng.gaussian(),-1,1)),Z=J.min_throttle;return{throttle:Z+(1-Z)*(Q[1]+1)/2,gimbal:[Q[2]*z1(J.gimbal_range),Q[3]*z1(J.gimbal_range)],fins:[Q[4],Q[5]],rcs:[Q[6],Q[7],Q[8]]}}legLogic($,J,Q,Z){let X=J[9]??(this.legsSafe($,Q)?1:0);$.legsCmd=Math.max($.legsCmd,X>0.3?1:0),$.legs=Math.min($.legs+$.legsCmd*Z/Q.leg_deploy_time,1)}legsSafe($,J){let Q=p1($.vel,g5($.pos[2],$.t,$,J)),Z=0.5*p5($.pos[2],J)*v6(Q,Q);return $.pos[2]-N8($.t,$,J).centre[2]<600&&Z<0.5*J.leg_max_q*1000}engineLogic($,J,Q,Z){let X=$.igniteTimer>0,K=$.engineOn>0,W=J[0]>0.3,Y=J[0]<-0.3,G=W&&!K&&!X&&$.ignitionsLeft>0&&$.fuel>0&&$.contacts===0,H=G?Q.ignition_delay:$.igniteTimer;if(G)$.ignitionsLeft-=1;let U=H>0&&H-Z<=0.0001;if(H=U?0:Math.max(H-Z,0),U)$.engineOn=1,$.throttle=Q.min_throttle;if(K&&Y||$.fuel<=0||$.contacts>0)$.engineOn=0;$.igniteTimer=H}physicsStep($,J,Q){HH($,Q,l9);let Z=l9,K=Q.dry_mass+$.fuel,W=x5($,Q),Y=WH($,Q),G=f5($.quat),H=Q.gravity,[U,q]=$.comXY;$.throttle+=(J.throttle-$.throttle)*(1-Math.exp(-Z/Q.throttle_lag));let V=z1(Q.gimbal_rate)*Z;$.gimbal=[$.gimbal[0]+Q1(J.gimbal[0]-$.gimbal[0],-V,V),$.gimbal[1]+Q1(J.gimbal[1]-$.gimbal[1],-V,V)],$.fins=[$.fins[0]+(J.fins[0]-$.fins[0])*(1-Math.exp(-Z*Q.fin_rate)),$.fins[1]+(J.fins[1]-$.fins[1])*(1-Math.exp(-Z*Q.fin_rate))];let F=[0,0,-K*H],D=[0,0,0],M=$.engineOn*($.fuel>0?1:0)*(1+Q.thrust_noise*this.rng.gaussian()),N=M*XH($.throttle,ZH($.pos[2],Q),Q),z=[Math.tan($.gimbal[0])+$.misalign[0],Math.tan($.gimbal[1])+$.misalign[1],1],_=W6(z,N/d1(z));F=r0(F,$6(G,_)),D=r0(D,S1([-U,-q,-W],_));let R=Math.min(M*KH($.throttle,Q)*Z,$.fuel),L=h6(G,p1($.vel,g5($.pos[2],$.t,$,Q))),P=p5($.pos[2],Q);if($.legs>0&&0.5*P*v6(L,L)>Q.leg_max_q*1000)$.legsBroken=1;let A=$.legs*(1-$.legsBroken),k=JH.loads({vAir:L,omega:$.omega,air:P,sound:W$($.pos[2]),fins:$.fins,legs:A,thrust:N,h:W,comXY:$.comXY},Q);F=r0(F,$6(G,k.drag)),D=r0(D,k.dragTorque),F=r0(F,$6(G,k.fins)),D=r0(D,k.finsTorque);let x=Q.rcs_thrust*($.rcsGas>0?1:0),E=[x*J.rcs[1],x*-J.rcs[0],0];F=r0(F,$6(G,E)),D=r0(D,S1([-U,-q,v1-W-2],E)),D=r0(D,[0,0,x*J.rcs[2]*2*J1]),$.rcsGas=Math.max($.rcsGas-(Math.abs(J.rcs[0])+Math.abs(J.rcs[1])+Math.abs(J.rcs[2]))/3*Z,0);let O=Math.max($.specificForce[2],0.5),I=Math.sqrt(O/eG),j=Q.slosh_damping,v=Q.slosh_fraction*$.fuel,h=[-(I*I)*$.slosh[0]-2*j*I*$.slosh[2]-$.specificForce[0],-(I*I)*$.slosh[1]-2*j*I*$.slosh[3]-$.specificForce[1]],m=[$.slosh[2]+h[0]*Z,$.slosh[3]+h[1]*Z],d=[Q1($.slosh[0]+m[0]*Z,-0.9*J1,0.9*J1),Q1($.slosh[1]+m[1]*Z,-0.9*J1,0.9*J1)],a=[v*(I*I*d[0]+2*j*I*m[0]),v*(I*I*d[1]+2*j*I*m[1]),0];F=r0(F,$6(G,a)),D=r0(D,S1([-U,-q,tG-W],a)),$.slosh=[d[0],d[1],m[0],m[1]];let g=N8($.t,$,Q),Y0=Q.rain,t=Q.deck_friction*(1-0.4*Y0),G0=y5(g.rotation,2),B0=$6(G,[$.omega[0],$.omega[1],0]),c=0,Q0=0,k0=0;for(let[C0,K0]of aQ){let A0=[C0-U,K0-q,-W-j6],Z0=$6(G,A0),f0=r0($.pos,Z0),R0=p1(f0,g.centre),w0=h6(g.rotation,R0),T=Math.abs(w0[0])<g.halfLength&&Math.abs(w0[1])<g.halfWidth,B=-w0[2];if(!(T&&B>0&&B<3&&A>=1))continue;let p=p1(r0($.vel,S1(B0,Z0)),r0(g.velocity,S1(g.angular,R0))),i=v6(p,G0),$0=Math.max(Q.leg_stiffness*B-Q.leg_damping*i,0),n=p1(p,W6(G0,i)),x0=W6(n,-t*$0/(d1(n)+0.3)),F0=r0(W6(G0,$0),x0);F=r0(F,F0);let z0=S1(A0,h6(G,F0));if(D=r0(D,[z0[0],z0[1],0]),c+=1,Q0=Math.max(Q0,Math.max(-i,0)),i<-0.2)k0=Math.max(k0,d1(n))}let E0=h6(G,r0(F,[0,0,K*H])),q0=[E0[0]/(K-v),E0[1]/(K-v),E0[2]/K],j0=r0([0,0,-H],$6(G,q0));$.vel=r0($.vel,W6(j0,Z)),$.pos=r0($.pos,W6($.vel,Z));let h0=[$.omega[0]+D[0]/Y[0]*Z,$.omega[1]+D[1]/Y[1]*Z,$.omega[2]+D[2]/Y[2]*Z],y0=(Y[2]-Y[0])/Y[0]*$.omega[2]*Z;$.omega=[Math.cos(y0)*h0[0]-Math.sin(y0)*h0[1],Math.sin(y0)*h0[0]+Math.cos(y0)*h0[1],h0[2]],$.omega[2]*=Math.exp(-Z*8*t*(c/4));let r=Q$($.quat,[0,$.omega[0],$.omega[1],$.omega[2]]),X0=[$.quat[0]+0.5*r[0]*Z,$.quat[1]+0.5*r[1]*Z,$.quat[2]+0.5*r[2]*Z,$.quat[3]+0.5*r[3]*Z],S=Math.hypot(X0[0],X0[1],X0[2],X0[3]);if($.quat=[X0[0]/S,X0[1]/S,X0[2]/S,X0[3]/S],$.t=Math.round(($.t+Z)/Z)*Z,$.fuel-=R,$.specificForce=q0,$.contacts=c,$.touched===0&&c>0)$.touchTilt=Math.acos(Q1(v6(y5(G,2),G0),-1,1));if(c>0)$.touched=1;$.impact=Math.max($.impact,Q0),$.sideImpact=Math.max($.sideImpact,k0)}sense($,J){let Q=this.rng,Z=J.rain,X=N8($.t,$,J),K=f5($.quat),W=$.gpsOut>0?$.gpsHold:p1($.pos,X.centre),Y=[W[0]+J.gps_noise*(1+2*Z)*Q.gaussian(),W[1]+J.gps_noise*(1+2*Z)*Q.gaussian(),W[2]+J.gps_noise*(1+2*Z)*Q.gaussian()],G=p1($.vel,X.velocity),H=[G[0]+J.velocity_noise*(1+Z)*Q.gaussian(),G[1]+J.velocity_noise*(1+Z)*Q.gaussian(),G[2]+J.velocity_noise*(1+Z)*Q.gaussian()],U=()=>z1(J.attitude_noise)*Q.gaussian(),q=J.dry_mass+$.fuel,V=J.gravity;return[Q1(Y[0]/300,-5,5),Q1(Y[1]/300,-5,5),Q1(Y[2]/1000,-5,5),Q1(Y[0]/20,-3,3),Q1(Y[1]/20,-3,3),Q1(Y[2]/20,-3,3),H[0]/50,H[1]/50,H[2]/150,Q1(H[0]/5,-3,3),Q1(H[1]/5,-3,3),Q1(H[2]/5,-3,3),K[0][2]+U(),K[1][2]+U(),K[2][2]+U(),K[0][0]+U(),K[1][0]+U(),K[2][0]+U(),($.omega[0]+$.bias[0])*2,($.omega[1]+$.bias[1])*2,($.omega[2]+$.bias[2])*2,($.specificForce[0]+$.bias[3])/20,($.specificForce[1]+$.bias[4])/20,($.specificForce[2]+$.bias[5])/20,$.fuel/7000,$.rcsGas/60,$.throttle,$.engineOn,$.igniteTimer>0?1:0,Math.min($.ignitionsLeft,3)/3,$.gimbal[0]/0.1,$.gimbal[1]/0.1,$.fins[0],$.fins[1],X.roll*10,X.pitch*10,X.velocity[2]/2,$.contacts/4,$.t/iQ,J.min_throttle,J.max_thrust/(q*V)/3,V/10,rQ($),X.angular[0]*10,X.angular[1]*10]}judge($,J){let Q=N8($.t,$,J),Z=p1($.pos,Q.centre),X=f5($.quat),K=y5(X,2),W=Math.acos(Q1(K[2],-1,1)),Y=p1($.vel,r0(Q.velocity,S1(Q.angular,Z))),G=p1($6(X,$.omega),Q.angular),H=$.contacts>=3&&d1(Y)<0.5&&d1(G)<0.1&&$.engineOn===0&&$.igniteTimer===0;$.settle=H?$.settle+b6:0;let U=x5($,J),[q,V]=$.comXY,F=QH.map((L)=>{let[P,A]=aQ[L];return h6(Q.rotation,p1(r0($.pos,$6(X,[P-q,A-V,-U-j6])),Q.centre))}),D=h6(Q.rotation,Z),M=F.some((L,P)=>{let A=F[(P+1)%F.length];return(A[0]-L[0])*(D[1]-L[1])-(A[1]-L[1])*(D[0]-L[0])<0}),N=r0($.pos,$6(X,[0,0,-x5($,J)])),z=h6(Q.rotation,p1(N,Q.centre)),_=Math.abs(z[0])<Q.halfLength+5&&Math.abs(z[1])<Q.halfWidth+5,R=F6.FLYING;if($.t>=iQ-0.001)R=F6.TIMEOUT;if(Math.hypot(Z[0],Z[1])>2500||Z[2]>6000||W>1.2||d1($.omega)>$H)R=F6.LOST;if(N[2]<ZZ(N[0],N[1],$.t,$,J)+0.3&&!_)R=F6.SPLASHED;if($.touched>0&&M)R=F6.TIPPED;if($.impact>J.leg_crush_speed||$.sideImpact>J.leg_side_speed||$.touchTilt>z1(J.leg_touch_tilt))R=F6.CRASHED;if(z[2]<0.5&&_&&$.contacts===0)R=F6.CRASHED;if($.settle>=1.5)R=F6.LANDED;if(![...$.pos,...$.vel,...$.quat,...$.omega].every(Number.isFinite))R=F6.LOST;return R}}function UH(){let $=document.createElement("canvas");$.width=$.height=1024;let J=$.getContext("2d");if(!J)throw Error("No 2D canvas");J.fillStyle="#2b2d30",J.fillRect(0,0,1024,1024);for(let X=0;X<9000;X++){let K=30+Math.random()*30;J.fillStyle=`rgba(${K},${K+2},${K+5},${Math.random()*0.35})`,J.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*30,2+Math.random()*6)}J.strokeStyle="rgba(0,0,0,0.35)",J.lineWidth=2;for(let X=0;X<=1024;X+=64)J.beginPath(),J.moveTo(X,0),J.lineTo(X,1024),J.stroke(),J.beginPath(),J.moveTo(0,X),J.lineTo(1024,X),J.stroke();let Q=J.createRadialGradient(512,512,30,512,512,330);Q.addColorStop(0,"rgba(10,8,6,0.85)"),Q.addColorStop(1,"rgba(10,8,6,0)"),J.fillStyle=Q,J.fillRect(0,0,1024,1024),J.strokeStyle="rgba(235,235,230,0.92)",J.lineWidth=22,J.beginPath(),J.arc(512,512,300,0,Math.PI*2),J.stroke(),J.lineWidth=46,J.lineCap="butt",J.beginPath(),J.moveTo(330,330),J.lineTo(694,694),J.moveTo(694,330),J.lineTo(330,694),J.stroke();for(let X=0;X<1024;X+=48)J.fillStyle=X/48%2?"#d6b11a":"#151515",J.fillRect(X,0,48,18),J.fillRect(X,1006,48,18),J.fillRect(0,X,18,48),J.fillRect(1006,X,18,48);let Z=new u8($);return Z.anisotropy=8,Z.colorSpace=_4,Z}function qH(){let $=document.createElement("canvas");$.width=$.height=256;let J=$.getContext("2d");if(!J)throw Error("No 2D canvas");for(let Q=0;Q<2500;Q++){let Z=Math.random()*Math.PI*2,X=0.62+Math.pow(Math.random(),2.2)*0.38;J.fillStyle=`rgba(255,255,255,${0.15+Math.random()*0.35*(1-(X-0.62)/0.38)})`,J.beginPath(),J.arc(128+Math.cos(Z)*X*128,128+Math.sin(Z)*X*128,1+Math.random()*3,0,Math.PI*2),J.fill()}return new u8($)}class c9{environment;ship=new R1;deck;hull;foam;walls=[];stern=new R1;beacon=new U8(16724000,0,60,2);halfWidth=26;mars=!1;hullDepth=[];probe=new C;constructor($){this.environment=$;let J=new L1({color:3816770,roughness:0.85,metalness:0.4}),Q=new L1({color:1908772,roughness:0.9,metalness:0.3}),Z=new L1({map:UH(),roughness:0.92,metalness:0.25});this.deck=new b0(new O1(1,1,0.6),[J,J,J,J,Z,J]),this.deck.position.z=-0.3,this.deck.receiveShadow=!0,this.hull=new b0(new O1(1,1,1),Q),this.hull.receiveShadow=this.hull.castShadow=!0,this.ship.add(this.deck,this.hull),this.foam=new b0(new o6(1,1),new P6({map:qH(),color:14542570,transparent:!0,opacity:0.6,depthWrite:!1})),this.ship.add(this.foam);for(let W of[-1,1]){let Y=new b0(new O1(1,0.8,3.5),J);Y.castShadow=Y.receiveShadow=!0,this.walls.push({mesh:Y,side:W}),this.ship.add(Y)}let X=new L1({color:13607708,roughness:0.7});for(let W=0;W<5;W++){let Y=new b0(new O1(6,3.2,3),W%2?J:X);Y.position.set(0,(W-2)*7,1.5),Y.castShadow=!0,this.stern.add(Y)}let K=new b0(new a1(0.25,0.3,14,8),J);K.rotation.x=Math.PI/2,K.position.set(0,0,7),this.stern.add(K),this.beacon.position.set(0,0,14.5),this.stern.add(this.beacon),this.ship.add(this.stern),this.resize(26),$.root.add(this.ship)}resize($){this.halfWidth=$;let J=$*r8;this.deck.scale.set(J*2,$*2,1),this.hull.scale.set(J*2+4,$*2+2,7),this.hull.position.z=-4.1;for(let{mesh:Q,side:Z}of this.walls)Q.scale.set(J*1.3,1,1),Q.position.set(-J*0.1,Z*($+0.4),1.75);this.stern.position.set(-J-4,0,0),this.foam.scale.set((J+4)*2/0.62,($+3)*2/0.62,1)}configure($){this.mars=($.gravity??9.81)<5,this.resize($.deck_half_width??26)}update($,J){if($.phase0!==void 0&&!Number.isNaN($.phase0))this.environment.ocean.setPhases([$.phase0,$.phase1??0,$.phase2??0,$.phase3??0]);this.ship.position.set($.deck_x,$.deck_y,$.deck_z),this.ship.rotation.set($.deck_roll,$.deck_pitch,0,"YXZ"),this.foam.position.z=-$.deck_z+0.15,this.foam.material.opacity=0.5+0.15*Math.sin(J*1.3),this.beacon.intensity=Math.sin(J*4)>0.6?60:0}anchor($){return this.ship.getWorldPosition($)}floor(){return this.anchor(this.probe).y+10}surfaceAt($){let J=this.ship.worldToLocal(this.probe.copy($)),Q=this.halfWidth,Z=Q*r8;if(Math.abs(J.x)<=Z&&Math.abs(J.y)<=Q&&J.z>-2)return{deck:!0,y:this.ship.localToWorld(this.probe.set(J.x,J.y,0)).y};return{deck:!1,y:this.environment.waterLevel($.x,-$.z)}}resetEffects(){this.hullDepth.length=0}waterline(){let $=this.halfWidth,J=$*r8,Q=[];for(let Z of[-0.6,0,0.6])Q.push([J+1,Z*$],[-J-1,Z*$]);for(let Z of[-0.66,-0.33,0,0.33,0.66])Q.push([Z*J,$+1],[Z*J,-$-1]);return Q.map(([Z,X])=>this.ship.localToWorld(new C(Z,X,-3)))}emitEffects($,J){if(this.mars||$<=0)return;let Q=this.anchor(new C);this.waterline().forEach((Z,X)=>{let K=this.environment.waterLevel(Z.x,-Z.z),W=K-Z.y,Y=this.hullDepth[X];if(this.hullDepth[X]=W,Y===void 0||Math.abs(W-Y)>1)return;let G=Math.min((W-Y)/$,3);if(G<0.5||W<-0.4)return;let H=Math.min(Math.round((G-0.4)*4*$*60),12),U=Z.clone().sub(Q).setY(0).normalize();for(let q=0;q<H;q++){let V=U.clone().multiplyScalar(1+Math.random()*1.5*G).add(new C((Math.random()-0.5)*2,1.5+G*(1+Math.random()*1.5),(Math.random()-0.5)*2));J.emit(new C(Z.x+(Math.random()-0.5)*6,K+0.2,Z.z+(Math.random()-0.5)*6),V,{life:0.8+Math.random()*0.8,size0:0.6,size1:2.5+G,alpha:Math.min(0.12+0.1*G,0.45),color:[0.92,0.95,0.97],drag:0.8,buoy:-9.8})}})}}var a6=41.2,VH=3;function u4($,J,Q){let Z=document.createElement("canvas");Z.width=$,Z.height=J;let X=Z.getContext("2d");if(!X)throw Error("No 2D canvas");Q(X);let K=new u8(Z);return K.colorSpace=_4,K}function FH(){let $=u4(512,2048,(J)=>{J.fillStyle="#e9ebec",J.fillRect(0,0,512,2048);let Q=J.createLinearGradient(0,2048,0,0);Q.addColorStop(0,"rgba(18,15,12,0.98)"),Q.addColorStop(0.3,"rgba(26,22,18,0.92)"),Q.addColorStop(0.42,"rgba(48,42,36,0.55)"),Q.addColorStop(0.65,"rgba(80,72,64,0.2)"),Q.addColorStop(1,"rgba(90,80,70,0.06)"),J.fillStyle=Q,J.fillRect(0,0,512,2048);for(let Z=0;Z<260;Z++){let X=Math.random()*512,K=200+Math.random()*1200,W=J.createLinearGradient(0,2048,0,2048-K);W.addColorStop(0,`rgba(25,20,16,${0.25+Math.random()*0.35})`),W.addColorStop(1,"rgba(25,20,16,0)"),J.fillStyle=W,J.fillRect(X,2048-K,2+Math.random()*7,K)}J.strokeStyle="rgba(0,0,0,0.25)",J.lineWidth=2;for(let Z of[420,760,1100,1450,1780])J.beginPath(),J.moveTo(0,Z),J.lineTo(512,Z),J.stroke();for(let Z=0;Z<512;Z+=128)J.beginPath(),J.moveTo(Z,0),J.lineTo(Z,2048),J.stroke()});return $.anisotropy=8,$}function NH(){return u4(128,128,($)=>{$.clearRect(0,0,128,128),$.strokeStyle="#cfd2d4",$.lineWidth=5;for(let J=-128;J<256;J+=18)$.beginPath(),$.moveTo(J,0),$.lineTo(J+128,128),$.stroke(),$.beginPath(),$.moveTo(J+128,0),$.lineTo(J,128),$.stroke();$.lineWidth=10,$.strokeRect(0,0,128,128)})}function zH(){let $=u4(512,256,(J)=>{let Q=J.createLinearGradient(0,0,0,256);Q.addColorStop(0,"#2a2422"),Q.addColorStop(0.35,"#4a3a30"),Q.addColorStop(0.7,"#6b5a4c"),Q.addColorStop(1,"#8a8478"),J.fillStyle=Q,J.fillRect(0,0,512,256);for(let Z=0;Z<512;Z+=4)J.fillStyle=`rgba(0,0,0,${0.18+Math.random()*0.1})`,J.fillRect(Z,0,1,256),J.fillStyle="rgba(255,240,220,0.06)",J.fillRect(Z+2,0,1,256);for(let Z=0;Z<40;Z++)J.fillStyle=`rgba(10,8,6,${Math.random()*0.25})`,J.fillRect(Math.random()*512,0,3+Math.random()*20,60+Math.random()*190)});return $.wrapS=f8,$}function DH(){let $=[],J=0.13,Q=0.46,Z=0.95;for(let H=0;H<=24;H++){let U=H/24;$.push(new o(0.13+0.33*(1-Math.pow(1-U,1.8)),-U*0.95))}let X=new d8($,48);X.rotateX(Math.PI/2);let K=new d8([new o(0.13,0),new o(0.17,0.1),new o(0.2,0.35),new o(0.2,0.55)],32);K.rotateX(Math.PI/2);let W=[];for(let H=0;H<=10;H++){let U=H/10;W.push(new o(0.44-0.27*U+(H%2?0.02:0),-0.01-0.22*U))}let Y=new d8(W,40);Y.rotateX(Math.PI/2);let G=new a1(0.07,0.08,0.85,14,1,!0);return G.rotateX(Math.PI/2),{bell:X,chamber:K,boot:Y,lip:new k5(0.46,0.022,8,48),pipe:G,length:0.95,bellMat:new L1({map:zH(),roughness:0.55,metalness:0.75,side:_5}),innerMat:new L1({color:1709330,roughness:0.8,metalness:0.4,side:y8}),lipMat:new L1({color:9341571,roughness:0.35,metalness:0.9}),bootMat:new L1({color:12104616,roughness:0.95,metalness:0.05,side:_5}),pipeMat:new L1({color:2828326,roughness:0.6,metalness:0.7})}}function WZ($,J){let Q=new R1,Z=-0.05,X=new b0($.bell,$.bellMat);X.position.z=-0.05;let K=new b0($.bell,$.innerMat);K.position.z=-0.05,K.scale.set(0.985,0.985,1);let W=new b0($.lip,$.lipMat);W.position.z=-0.05-$.length;let Y=new b0($.chamber,$.lipMat);Y.position.z=-0.05;let G=new b0($.boot,$.bootMat);if(Q.add(X,K,W,Y,G),!J){let H=new b0($.pipe,$.pipeMat);H.position.set(0.5,0,-0.45),Q.add(H)}return Q.traverse((H)=>{if(H instanceof b0)H.castShadow=!0}),Q}function MH(){let $=u4(512,512,(J)=>{J.fillStyle="#3a3632",J.fillRect(0,0,512,512);for(let Z=0;Z<6000;Z++){let X=40+Math.random()*40;J.fillStyle=`rgba(${X},${X-3},${X-6},0.35)`,J.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*8,2+Math.random()*8)}J.strokeStyle="rgba(0,0,0,0.5)",J.lineWidth=2;for(let Z=0;Z<16;Z++){let X=Z/16*Math.PI*2;J.beginPath(),J.moveTo(256,256),J.lineTo(256+Math.cos(X)*256,256+Math.sin(X)*256),J.stroke()}let Q=J.createRadialGradient(256,256,20,256,256,256);Q.addColorStop(0,"rgba(10,8,6,0.75)"),Q.addColorStop(1,"rgba(10,8,6,0.2)"),J.fillStyle=Q,J.fillRect(0,0,512,512)});return new b0(new A5(J1*0.99,48),new L1({map:$,roughness:0.95,metalness:0.1,side:_5}))}class n9{group=new R1;model=new R1;plume;fins=[];legs=[];centreBell=null;glow=null;legDeploy=0;comHeight=15;constructor($,{ghost:J=!1,tint:Q=new N0(1,1,1),opacity:Z=0.28}={}){$.add(this.group),this.group.add(this.model);let X=(A)=>J?K:new L1(A),K=J?new P6({color:Q,transparent:!0,opacity:Z,depthWrite:!1}):new L1({map:FH(),roughness:0.55,metalness:0.15}),W=X({color:1776670,roughness:0.6,metalness:0.5}),Y=X({color:1381912,roughness:0.75,metalness:0.2}),G=J?16:64,H=new a1(J1,J1,a6-1.2,G,1,!0);H.rotateX(Math.PI/2);let U=new b0(H,K);U.position.z=(a6+1.2)/2;let q=new a1(J1,J1,v1-a6,G,1,!0);q.rotateX(Math.PI/2);let V=new b0(q,Y);V.position.z=(v1+a6)/2;let F=new b0(new A5(J1,32),X({color:328965,roughness:1}));F.position.z=v1-1.2;let D=new b0(new k5(J1-0.03,0.06,8,G),Y);D.position.z=v1,this.model.add(U,V,F,D);let M=new b0(new a1(J1*0.99,J1*1.01,1.2,32),W);if(M.rotation.x=Math.PI/2,M.position.z=0.6,this.model.add(M),!J){this.model.add(MH());let A=DH();this.centreBell=WZ(A,!0),this.model.add(this.centreBell);for(let O=0;O<8;O++){let I=O/8*Math.PI*2+Math.PI/8,j=WZ(A,!1);j.position.set(Math.cos(I)*1.28,Math.sin(I)*1.28,0),j.rotation.z=I,this.model.add(j)}let k=Math.PI*0.25,x=new b0(new O1(0.42,0.26,a6-3),new L1({color:14277854,roughness:0.6}));x.position.set(Math.cos(k)*(J1+0.1),Math.sin(k)*(J1+0.1),(a6+3)/2),x.rotation.z=k+Math.PI/2;let E=new b0(new O1(0.42,0.26,v1-a6-0.6),Y);E.position.set(x.position.x,x.position.y,(v1+a6)/2-0.3),E.rotation.z=x.rotation.z,this.model.add(x,E);for(let O of[Math.PI*0.75,Math.PI*1.75]){let I=new b0(new O1(0.55,0.45,0.9),Y);I.position.set(Math.cos(O)*(J1+0.15),Math.sin(O)*(J1+0.15),v1-2.4),I.rotation.z=O,this.model.add(I)}}let N=X({color:7302764,roughness:0.5,metalness:0.85}),z=J?K:new L1({map:NH(),color:9078916,transparent:!0,alphaTest:0.4,side:_5,metalness:0.8,roughness:0.45});for(let A=0;A<4;A++){let k=A/4*Math.PI*2,x=new R1;x.position.set(Math.cos(k)*J1,Math.sin(k)*J1,v1-1.1),x.rotation.z=k;let E=new b0(new O1(0.35,0.7,0.6),N);E.position.x=0.15,x.add(E);let O=new R1;if(O.position.x=1.1,O.add(new b0(new o6(1.5,1.2),z)),!J){let I=[[1.5,0.08,0,0.6],[1.5,0.08,0,-0.6],[0.08,1.2,0.75,0],[0.08,1.2,-0.75,0]];for(let[j,v,h,m]of I){let d=new b0(new O1(j,v,0.32),N);d.position.set(h,m,0),O.add(d)}}x.add(O),this.model.add(x),this.fins.push(O)}let _=X({color:1842463,roughness:0.55,metalness:0.3}),R=X({color:4868942,roughness:0.6,metalness:0.7}),L=X({color:10132897,roughness:0.3,metalness:0.95}),P=Math.hypot(z8-J1-0.3,1.6+j6);for(let A=0;A<4;A++){let k=A/4*Math.PI*2+Math.PI/4,x=new R1;x.position.set(Math.cos(k)*(J1+0.3),Math.sin(k)*(J1+0.3),1.6),x.rotation.z=k;let E=new R1,O=new I4;O.moveTo(-0.6,0),O.lineTo(0.6,0),O.lineTo(0.22,P),O.lineTo(-0.22,P),O.closePath();let I=new S4(O,{depth:0.45,bevelEnabled:!0,bevelSize:0.05,bevelThickness:0.05,bevelSegments:1});I.translate(0,0,-0.225),I.applyMatrix4(new $1().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1));let j=new b0(I,_),v=new b0(new a1(0.95,1.05,0.22,24),R);v.rotation.x=Math.PI/2,v.position.z=P+0.1;let h=new b0(new O1(0.5,0.5,0.6),R);h.position.z=P-0.2,E.add(j,v,h),x.add(E),this.model.add(x);let m=null;if(!J)m=new b0(new a1(0.09,0.12,1,10),L),this.model.add(m);this.legs.push({arm:E,legLen:P,strut:m,angle:k})}if(!J)this.model.traverse((A)=>{if(A instanceof b0)A.castShadow=!0});if(this.plume=new P9(-1,J?Q:void 0,!J),this.model.add(this.plume.pivot),!J)this.glow=new U8(16752704,0,300,2),this.glow.position.set(0,0,-14),this.model.add(this.glow)}get plumeLength(){return this.plume.length}setComHeight($){this.comHeight=$,this.model.position.z=-$}reset(){this.legDeploy=0;for(let $ of this.legs)if($.arm.visible=!0,$.strut)$.strut.visible=!0}update($,J,Q,Z,X){if(this.group.position.set($.x,$.y,$.z),this.group.quaternion.set($.qx,$.qy,$.qz,$.qw),$.legs!==void 0&&!Number.isNaN($.legs)){this.legDeploy=Math.max($.legs,0);for(let U of this.legs)if(U.arm.visible=$.legs>=0,U.strut)U.strut.visible=$.legs>=0}else{let q=$.z-$.deck_z-this.comHeight-j6<350||$.contacts>0?1:0;this.legDeploy+=(q-this.legDeploy)*Math.min(J*1.6,1)}let K=Math.atan2(z8-J1-0.3,-(1.6+j6));for(let U of this.legs)if(U.arm.rotation.y=this.legDeploy*K,U.strut){let q=new C(Math.cos(U.angle)*J1,Math.sin(U.angle)*J1,10.5),V=U.arm.rotation.y,F=0.82*U.legLen,D=J1+0.3+Math.sin(V)*F,M=new C(Math.cos(U.angle)*D,Math.sin(U.angle)*D,1.6+Math.cos(V)*F);U.strut.position.copy(q.clone().add(M).multiplyScalar(0.5)),U.strut.scale.set(1,Math.max(q.distanceTo(M),0.1),1),U.strut.quaternion.setFromUnitVectors(new C(0,1,0),M.clone().sub(q).normalize())}this.fins.forEach((U,q)=>{U.rotation.x=(q%2===0?$.fin_x:$.fin_y)*0.35*(q<2?1:-1)});let W=s0.degToRad(X.gimbal_range??5)*VH,Y=$.gimbal_x*W,G=$.gimbal_y*W;this.centreBell?.rotation.set(-G,Y,0),this.plume.pivot.rotation.set(-G,Y,0);let H=Math.hypot($.vx-$.wind_x,$.vy-$.wind_y,$.vz-$.wind_z);if(this.plume.update({thrust:$.thrust,airDensity:Z,airspeed:H,time:Q}),this.glow)this.glow.intensity=$.thrust>0.01?2500*(0.6+0.4*$.thrust)*(0.9+0.1*Math.random()):0}nozzle($){return this.model.localToWorld($.set(0,0,-1))}exhaustDir($){return this.plume.direction($)}thrusterPuffs($){let J=[];for(let[Q,Z]of[["x",$.rcs_x],["y",$.rcs_y],["z",$.rcs_z]]){if(Math.abs(Z)<0.3)continue;let X=new C(Q==="y"?Math.sign(Z)*2.2:0,Q==="x"?-Math.sign(Z)*2.2:0,0);if(Q==="z")X.set(2.2,0,0);let K=this.model.localToWorld(new C(0,0,45.3).add(X)),W=this.model.localToWorld(X.clone().multiplyScalar(3).add(new C(0,0,45.3))).sub(K).normalize();J.push({position:K,direction:W})}return J}dispose(){this.group.parent?.remove(this.group)}}var d4=["gravity","air_density","scale_height","wind_speed","wind_direction","wind_shear","wind_veer","gust_strength","gust_timescale","turbulence","updraft","microburst_chance","microburst_strength","rain","wave_height","wave_period","wave_direction","swell_height","swell_period","ship_roll_period","ship_heave_period","ship_damping","ship_drift","ship_station_error","deck_half_width","deck_friction","dry_mass","fuel_mass","com_height","com_offset","slosh_fraction","slosh_damping","drag_coefficient","leg_stiffness","leg_damping","leg_deploy_time","leg_max_q","leg_crush_speed","leg_side_speed","leg_touch_tilt","max_thrust","min_throttle","throttle_lag","gimbal_range","gimbal_rate","thrust_misalignment","isp","ignition_delay","max_ignitions","thrust_noise","grid_fin_authority","fin_rate","fin_stall_angle","rcs_thrust","rcs_gas","start_altitude","start_speed","start_offset","start_lateral_speed","start_tilt","start_spin","gps_noise","velocity_noise","attitude_noise","sensor_latency","gps_dropout","gyro_bias","accel_bias","actuator_noise"];var RH=[[0.5,"Calm"],[1.6,"Light air"],[3.4,"Light breeze"],[5.5,"Gentle breeze"],[8,"Moderate breeze"],[10.8,"Fresh breeze"],[13.9,"Strong breeze"],[17.2,"Near gale"],[20.8,"Gale"],[24.5,"Strong gale"],[28.5,"Storm"],[1/0,"Violent storm"]],OH=[[0.05,"Glassy"],[0.1,"Rippled"],[0.5,"Smooth"],[1.25,"Slight"],[2.5,"Moderate"],[4,"Rough"],[6,"Very rough"],[9,"High"],[1/0,"Phenomenal"]],BH=["ahead of the ship","the ship's front-left","the ship's left","the ship's back-left","behind the ship","the ship's back-right","the ship's right","the ship's front-right"],YZ={groups:["wind","weather","sea","booster","engine","controls","sensors","start"],openGroups:["wind","weather","sea"],titles:{rain:"Rain",air_density:"Air density",scale_height:"Atmosphere height",wind_shear:"Wind shear",wind_veer:"Wind turning with height",gust_strength:"Gusts",gust_timescale:"Gust length",turbulence:"Turbulence",updraft:"Updrafts",microburst_chance:"Microburst chance",microburst_strength:"Microburst strength",wave_period:"Wave period",swell_height:"Swell",swell_period:"Swell period",ship_roll_period:"Ship roll period",ship_heave_period:"Ship heave period",ship_damping:"Ship damping",ship_drift:"Ship drift",ship_station_error:"Ship wander",deck_half_width:"Deck half-width",deck_friction:"Deck grip",dry_mass:"Empty mass",fuel_mass:"Fuel at start",com_height:"Centre of mass height",com_offset:"Centre of mass offset",slosh_fraction:"Sloshing fuel",slosh_damping:"Slosh baffles",drag_coefficient:"Drag",leg_stiffness:"Leg stiffness",leg_damping:"Leg shock absorbers",leg_deploy_time:"Leg deployment time",leg_max_q:"Legs survive airflow up to",leg_crush_speed:"Legs crush above",leg_side_speed:"Legs survive sliding up to",leg_touch_tilt:"Legs survive leaning up to",max_thrust:"Engine thrust",min_throttle:"Lowest throttle",throttle_lag:"Throttle lag",gimbal_range:"Engine gimbal",gimbal_rate:"Gimbal speed",thrust_misalignment:"Engine misalignment",isp:"Engine efficiency (Isp)",ignition_delay:"Ignition delay",max_ignitions:"Engine ignitions",thrust_noise:"Thrust jitter",grid_fin_authority:"Grid fin power",fin_rate:"Grid fin speed",fin_stall_angle:"Grid fin stall angle",rcs_thrust:"Thruster force",rcs_gas:"Thruster gas",start_altitude:"Start height",start_speed:"Start descent speed",start_offset:"Start distance from ship",start_lateral_speed:"Start sideways speed",start_tilt:"Start tilt",start_spin:"Start tumble",gps_noise:"GPS noise",velocity_noise:"Velocity noise",attitude_noise:"Attitude noise",sensor_latency:"Sensor delay",gps_dropout:"GPS dropouts",gyro_bias:"Gyro bias",accel_bias:"Accelerometer bias",actuator_noise:"Actuator noise"},compasses:{wind_direction:{title:"Wind",magnitude:"wind_speed",from:!0},wave_direction:{title:"Waves",magnitude:"wave_height",from:!1}},words:{wind_speed:RH,wave_height:OH,swell_height:[[0.05,"None"],[1,"Low"],[2,"Moderate"],[1/0,"Heavy"]],rain:[[0.05,"Dry"],[0.3,"Drizzle"],[0.65,"Rain"],[1/0,"Downpour"]],turbulence:[[0.05,"Smooth"],[1,"Light"],[2,"Moderate"],[1/0,"Severe"]],gust_strength:[[0.05,"None"],[3,"Light"],[6,"Strong"],[1/0,"Violent"]]},percent:new Set(["slosh_fraction","microburst_chance","min_throttle","thrust_noise","actuator_noise","deck_friction","ship_damping"]),formats:{max_ignitions:($)=>$===1?"One shot":`${$-1} relight${$>2?"s":""}`,wind_veer:($)=>Math.abs($)<0.5?"Steady":`${$>0?"↺ left":"↻ right"} ${Math.abs($).toFixed(0)}°/km`,gps_dropout:($)=>$<0.0001?"Never":`Every ~${Math.round(1/$)} s`},notes:{max_ignitions:"How many times the centre engine can be lit: igniter fluid is limited. Only the centre engine of nine fires for the landing, as on Falcon 9."},planets:{Earth:{gravity:9.81,air_density:1.225,scale_height:8500},Mars:{gravity:3.71,air_density:0.02,scale_height:11100},Moon:{gravity:1.62,air_density:0,scale_height:8500}},sideOf:($)=>BH[Math.round(($%360+360)%360/45)%8]??""};var h1=($,J,Q)=>$[J]??Q;function EH($,J){let Q=J?0:h1($,"wave_height",0),Z=J?0:h1($,"swell_height",0),X=h1($,"wave_period",8);return{waveHeight:Q,trains:[[0.35*Q,X,0],[0.2*Q,0.77*X,0.4],[0.15*Q,1.25*X,-0.5],[0.4*Z,h1($,"swell_period",14),0.6],[J?0:0.06+0.05*Q,2.3,1.1],[J?0:0.04+0.03*Q,1.6,-1.3]]}}var GZ={brand:"LABQOAT / HOVERSLAM",simulator:new d9,paramNames:d4,outcomes:[{name:"flying",banner:"",tone:"",effect:"none",tally:""},{name:"landed",banner:"TOUCHDOWN CONFIRMED",tone:"good",effect:"none",tally:"landed"},{name:"crashed",banner:"RAPID UNSCHEDULED DISASSEMBLY",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"tipped",banner:"TIPPED OVER",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"splashed",banner:"SPLASHDOWN — MISSED THE SHIP",tone:"bad",effect:"splash",tally:"splashed"},{name:"lost",banner:"LOSS OF CONTROL",tone:"bad",effect:"explode",tally:"lost"},{name:"timeout",banner:"OUT OF TIME",tone:"bad",effect:"none",tally:""}],tallies:[{key:"exploded",label:"Exploded",tone:"bad",color:"#e58f7c"},{key:"splashed",label:"Splashed",tone:"sea",color:"#8fb8d8"},{key:"lost",label:"Lost control",tone:"warn",color:"#e9d29a"},{key:"landed",label:"Landed",tone:"good",color:"#b5d7b4"}],attemptStart:{callout:"LANDING ATTEMPT START",sound:($,J)=>$.sonicBoom(J)},events:[{key:"startup",callout:"LANDING BURN STARTUP",happens:($,J)=>J.starting>0.5&&$.starting<0.5,sound:($,J)=>$.ignition(J)},{key:"relight",callout:"ENGINE RELIGHT",tone:"warn",happens:($,J,Q)=>J.engine_on>0.5&&$.engine_on<0.5&&Q.happened("cutoff")},{key:"cutoff",callout:"ENGINE CUTOFF",tone:"warn",happens:($,J)=>J.engine_on<0.5&&$.engine_on>0.5&&J.contacts<0.5},{key:"legs",once:!0,callout:"LANDING LEGS DEPLOY",sound:($,J)=>$.legs(J),happens:($,J,Q)=>J.legs!==void 0&&!Number.isNaN(J.legs)?J.legs>0&&($.legs??0)<=0:Q.height<350},{key:"legs-torn",once:!0,callout:"LANDING LEGS TORN OFF",tone:"bad",happens:($,J)=>(J.legs??0)<0&&($.legs??0)>=0},{key:"gps",callout:"GPS SIGNAL LOST",tone:"warn",happens:($,J)=>J.gps_out>0.5&&$.gps_out<0.5},{key:"touchdown",once:!0,callout:"TOUCHDOWN",happens:($,J)=>J.contacts>0.5&&$.contacts<0.5,sound:($,J,Q,Z)=>$.touchdown(Math.abs(Z.vz-Q.vz)+Math.abs(Z.vz),J)}],milestones:{kinds:uQ,book:dQ},learning:{outcomes:[{key:"landed",title:"Landed",color:"#b5d7b4"},{key:"crashed",title:"Crashed",color:"#e58f7c"},{key:"tipped",title:"Tipped over",color:"#d9a066"},{key:"splashed",title:"Missed the ship",color:"#8fb8d8"},{key:"lost",title:"Lost control",color:"#c3a6dd"},{key:"timeout",title:"Out of time",color:"#a3aca4"}],metrics:[{key:"burn_altitude",title:"Landing burn starts",format:($)=>`${Math.round($)} m`,color:"#e9d29a",better:""},{key:"touchdown_speed",title:"Touchdown speed",format:($)=>`${$.toFixed(1)} m/s`,color:"#e58f7c",better:"lower is softer"},{key:"miss_distance",title:"Miss distance",format:($)=>`${$.toFixed(1)} m`,color:"#8fb8d8",better:"lower is better"},{key:"fuel_left",title:"Fuel left",format:($)=>`${Math.round(100*$)}%`,color:"#7fc8c0",better:"higher is better"},{key:"flight_time",title:"Flight time",format:($)=>`${$.toFixed(1)} s`,color:"#f1f2e9",better:""},{key:"ignitions",title:"Engine starts",format:($)=>$.toFixed(2),color:"#c3a6dd",better:"1 is a clean hoverslam"}]},controls:YZ,startOnly:new Set(["fuel_mass","max_ignitions","rcs_gas","thrust_misalignment","com_offset","microburst_chance"]),worldGroups:new Set(["weather","sea","planet"]),hiddenScenarios:new Set(["mars"]),supercutScenario:"calm",siteCameras:{site:{label:"Deck",offset:[40,6,-22],frame:150},far:{label:"Boat",offset:[-320,1,260],frame:120}},createVehicle:($,J)=>new n9($,J),createSite:($)=>new c9($),look($){let J=h1($,"gravity",9.81)<5,{trains:Q,waveHeight:Z}=EH($,J);return{storm:J?0:xQ(h1($,"wind_speed",0),h1($,"gust_strength",0),h1($,"wave_height",0)),rain:h1($,"rain",0),wind:h1($,"wind_speed",0),waveHeight:Z,mars:J,timeOfDay:0.38,waves:{trains:Q,direction:h1($,"wave_direction",0)*Math.PI/180,crest:Z/2}}},readout($,J){return{altitude:Math.max($.z-h1(J,"com_height",15)-j6-$.deck_z,0),distanceToTarget:Math.hypot($.x-$.deck_x,$.y-$.deck_y),gimbalRange:h1(J,"gimbal_range",5)}},airDensity:($,J)=>h1(J,"air_density",1.2)*Math.exp(-Math.max($.z,0)/h1(J,"scale_height",8500)),comHeight:($,J)=>$?.com_z!==void 0&&!Number.isNaN($.com_z)?$.com_z:h1(J,"com_height",15)};async function _H(){let $=await fetch("params.json");if(!$.ok)throw Error(`Cannot load params.json: ${$.status}`);let J=new i4(await $.json(),d4),Q=new h9(J0("stage")),Z=new R9(Q.renderer,Q.scene),X=new S9(GZ,J,{stage:Q,environment:Z,effects:new N9(Q.scene),exhaust:new O9(Q.scene),sound:new Y6("sounds/"),recorder:new x9(Q),runs:new s4("runs"),keyboard:new B9,help:new g9,announcer:new p9,hud:new m9});Object.assign(window,{hoverslam:{stage:Q,environment:Z,...X.debug()}}),await X.start()}_H().catch(($)=>{let J=document.getElementById("loading");if(J)J.textContent=`Failed to load: ${$ instanceof Error?$.message:String($)}`;console.error($)});
