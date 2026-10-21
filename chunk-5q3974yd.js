function M6($){if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1e4)return`${Math.round($/1000)}k`;return`${Math.round($)}`}function z6($){if($>=1e9)return`${($/1e9).toFixed(2)}B`;if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1000)return`${($/1000).toFixed(0)}k`;return`${$}`}function e1($){if($<60)return`${$.toFixed(0)}s`;if($<3600)return`${Math.floor($/60)}m ${String(Math.floor($%60)).padStart(2,"0")}s`;return`${Math.floor($/3600)}h ${String(Math.floor($%3600/60)).padStart(2,"0")}m`}var L6={outcome:"landed",stat:"landing_rate",attemptsDo:"land",itDoes:"lands",scenarioDoes:"lands",title:"Lands",nouns:"landings"};class t4{scenarios;stat;trained;constructor($,J=L6.stat){this.scenarios=$;this.stat=J;this.trained=$.filter((Q)=>Q.in_training).map((Q)=>Q.key)}has($){return this.scenarios.some((J)=>J.key===$)}title($){return this.scenarios.find((J)=>J.key===$)?.title??$}stats($,J){return $.stats[J]??{}}lands($,J,Q=0){return this.rate($,J)>Q}rate($,J){return this.stats($,J)[this.stat]??0}landedIn($){return this.trained.filter((J)=>this.lands($,J)).length}trainedLandingRate($){return this.trained.reduce((J,Q)=>J+this.rate($,Q),0)/Math.max(this.trained.length,1)}}function e4($,J,Q,Z=L6.stat){let X=[];for(let K of J(new t4($.scenarios,Z))){let Y=$.exams.findIndex((W)=>{try{return K.reached(W)}catch{return!1}});if(Y>=0)X.push({key:K.key,kind:K.kind,title:K.title,detail:K.detail,exam:Y})}return X.sort((K,Y)=>K.exam-Y.exam||Q.indexOf(K.kind)-Q.indexOf(Y.kind))}var r0=($,J)=>[$[0]+J[0],$[1]+J[1],$[2]+J[2]],p1=($,J)=>[$[0]-J[0],$[1]-J[1],$[2]-J[2]],Y6=($,J)=>[$[0]*J,$[1]*J,$[2]*J],f6=($,J)=>$[0]*J[0]+$[1]*J[1]+$[2]*J[2],P1=($,J)=>[$[1]*J[2]-$[2]*J[1],$[2]*J[0]-$[0]*J[2],$[0]*J[1]-$[1]*J[0]],d1=($)=>Math.hypot($[0],$[1],$[2]),$6=($,J)=>[f6($[0],J),f6($[1],J),f6($[2],J)],h6=($,J)=>[$[0][0]*J[0]+$[1][0]*J[1]+$[2][0]*J[2],$[0][1]*J[0]+$[1][1]*J[1]+$[2][1]*J[2],$[0][2]*J[0]+$[1][2]*J[1]+$[2][2]*J[2]],y8=($,J)=>[$[0][J],$[1][J],$[2][J]],Q1=($,J,Q)=>Math.min(Math.max($,J),Q),D1=($)=>$*Math.PI/180;function b8([$,J,Q,Z]){return[[1-2*(Q*Q+Z*Z),2*(J*Q-$*Z),2*(J*Z+$*Q)],[2*(J*Q+$*Z),1-2*(J*J+Z*Z),2*(Q*Z-$*J)],[2*(J*Z-$*Q),2*(Q*Z+$*J),1-2*(J*J+Q*Q)]]}function $$($,J){let[Q,Z,X,K]=$,[Y,W,G,H]=J;return[Q*Y-Z*W-X*G-K*H,Q*W+Z*Y+X*H-K*G,Q*G-Z*H+X*Y+K*W,Q*H+Z*G-X*W+K*Y]}function f8($){let J=Q1($,0,1);return J*J*(3-2*J)}var v8=($)=>1+0.6*f8(($-0.75)/0.35),Q$=($)=>1-0.5*f8(($-0.75)/0.15)*(1-f8(($-1.1)/0.2));function Z$($,J,Q,Z){let X=1/Q,K=Math.abs($)-J;if(K<=0)return X*$;return Math.sign($)*X*J*(0.6+0.4*Math.exp(-K/Z))*Math.max(Math.cos(K),0)}var J$=8,HZ=($)=>1+0.5*f8(($-0.4)/0.6);class c7{body;constructor($){this.body=$}finLift($,J){return Z$($,J,this.body.finMaxDeflection,this.body.finStallFalloff)}loads($,J){let Q=this.body,{vAir:Z,omega:X,air:K,sound:Y,fins:W,legs:G,thrust:H,h:U}=$,[q,V]=$.comXY,F=d1(Z)+0.000001,M=F/Y,z=0.5*K*F**2,N=Q1(4*-Z[2]/F,0,1),D=(Z[0]**2+Z[1]**2)/(F*F),C=J.drag_coefficient*v8(M),R=H/(z*Q.axialArea+1),A=Q.plumeShield*(1-Math.exp(-R/Q.plumeThrustScale))*N,S=C*Q.axialArea*(1-A)+Q.legDragArea*G*v8(M),k=-0.5*K*S*F*Z[2],w,x;if(Q.sideLoad!=="linear")[w,x]=this.slenderBody($,k);else{let E0=C+(Q.crossflowDrag-C)*D,c=[-0.5*K*E0*Q.lateralArea*F*Z[0],-0.5*K*E0*Q.lateralArea*F*Z[1]],J0=Q.cpFraction??0.6,w0=(J0+((Q.cpBroadside??0.5)-J0)*D)*Q.length;w=[c[0],c[1],k];let B0=((Q.length-U)**3+U**3)/3,q0=-0.5*K*E0*(Q.lateralArea/Q.length)*F*B0;x=r0(P1([-q,-V,w0-U],w),[q0*X[0],q0*X[1],0])}let B=[-q,-V,Q.length-U-Q.finDrop],O=r0(Z,P1(X,B)),I=d1(O)+0.000001,y=I/Y,f=0.5*K*I**2,h=[-O[0],-O[1],-O[2]],m=D1(J.fin_stall_angle),d=(E0)=>E0-Math.PI*Math.floor((E0+Math.PI/2)/Math.PI),a=[this.finLift(d(W[0]*Q.finMaxDeflection+Math.atan2(h[0],h[2])),m)*Math.sign(h[2]),this.finLift(d(W[1]*Q.finMaxDeflection+Math.atan2(h[1],h[2])),m)*Math.sign(h[2])],g=Q1(4*Math.abs(h[2])/I,0,1),W0=J.grid_fin_authority*f*Q.finArea*g*Q$(y),t=f*Q.finDragArea*v8(y)*(1+Q.finInducedDrag*((a[0]*g)**2+(a[1]*g)**2)),G0=r0([a[0]*W0,a[1]*W0,0],Y6(O,-t/I));return{drag:w,dragTorque:x,fins:G0,finsTorque:P1(B,G0)}}slenderBody($,J){let Q=this.body,{vAir:Z,omega:X,air:K,sound:Y,h:W}=$,[G,H]=$.comXY,U=d1(Z)+0.000001,q=Q.lateralArea/Q.length,{crossflowFactor:V,baseArea:F}=Q,M=[0,0,J],z=P1([-G,-H,0],M),N=(k,w)=>{M[0]+=w[0],M[1]+=w[1],z=r0(z,P1(k,w))},D=[-G,-H,(Z[2]<0?0:Q.length)-W],C=r0(Z,P1(X,D)),R=Math.abs(Z[2])/U,A=-K*F*Math.abs(Z[2])*Math.sqrt((1+R)/2);N(D,[A*C[0],A*C[1],0]);let S=Q.length/J$;for(let k=0;k<J$;k++){let w=[-G,-H,(k+0.5)*S-W],x=r0(Z,P1(X,w)),B=Math.hypot(x[0],x[1]),O=-0.5*K*V*Q.crossflowDrag*HZ(B/Y)*q*S*B;N(w,[O*x[0],O*x[1],0])}return[M,z]}}function h8($,J){return J.air_density*Math.exp(-Math.max($,0)/J.scale_height)}function X$($){return Math.sqrt(401.87*(288.15-0.0065*Q1($,0,11000)))}function p8($,J,Q,Z){let X=Z.wind_speed*Math.min(Math.pow(Math.max($,1)/10,Z.wind_shear),3),K=D1(Z.wind_direction+Z.wind_veer*$/1000),[Y,W,G]=Q.micro,H=Q1((J-W)/8,0,1),U=Z.microburst_strength*Y*Math.sin(Math.PI*H)**2;return[X*Math.cos(K)+Q.gust[0]+Q.turb[0]+0.4*U*Math.cos(G),X*Math.sin(K)+Q.gust[1]+Q.turb[1]+0.4*U*Math.sin(G),Q.updraft+Q.turb[2]-U]}function K$($,J,Q,Z){let X=(K,Y,W)=>{let G=Math.exp(-Q/Y);return K*G+W*Math.sqrt(1-G*G)*Z.gaussian()};$.gust=[X($.gust[0],J.gust_timescale,J.gust_strength),X($.gust[1],J.gust_timescale,J.gust_strength)],$.turb=[X($.turb[0],0.4,J.turbulence),X($.turb[1],0.4,J.turbulence),X($.turb[2],0.4,J.turbulence)],$.updraft=X($.updraft,6,J.updraft)}function Y$($,J){let Q=[J.gaussian()*$.gust_strength,J.gaussian()*$.gust_strength],Z=[J.gaussian()*$.turbulence,J.gaussian()*$.turbulence,J.gaussian()*$.turbulence],X=J.gaussian()*$.updraft;return{gust:Q,turb:Z,updraft:X}}function W$($,J){return[J.uniform()<$.microburst_chance?1:0,3+J.uniform()*22,J.uniform()*6.283]}class n7{specs;byName;constructor($,J){this.specs=$,this.byName=new Map($.map((Z)=>[Z.name,Z]));let Q=J.filter((Z)=>!this.byName.has(Z));if(Q.length)throw Error(`Parameter table lacks ${Q.join(", ")}`)}spec($){return this.byName.get($)}values($={}){return Object.fromEntries(this.specs.map((J)=>[J.name,$[J.name]??J.nominal]))}}class $8{tensors=new Map;constructor($,J){for(let Q of J){let Z=Q.shape.reduce((X,K)=>X*K,1);this.tensors.set(Q.name,{data:$.subarray(Q.offset,Q.offset+Z),shape:Q.shape})}}static fromBuffer($,J){return new $8(new Float32Array($),J)}static pilotParameters($){return $.filter((J)=>J.name.startsWith("actor.")).reduce((J,Q)=>J+Q.shape.reduce((Z,X)=>Z*X,1),0)}act($){let J=this.tensor("norm_mean").data,Q=this.tensor("norm_var").data,Z=new Float32Array($.length);for(let G=0;G<$.length;G++)Z[G]=Q1((($[G]??0)-(J[G]??0))/Math.sqrt((Q[G]??1)+0.00000001),-10,10);let X=Array.from(this.mlp("actor",Z)),K=this.mlp("critic",Z),Y=K[0]??0,W=K[1]??0;return{action:X,value:Y,confidence:1/(1+Math.exp(-W))}}tensor($){let J=this.tensors.get($);if(!J)throw Error(`Policy file lacks ${$}`);return J}mlp($,J){let Q=J;for(let Z=0;Z<3;Z++){let X=this.tensor(`${$}.${Z}.w`),K=this.tensor(`${$}.${Z}.b`),Y=X.shape[0]??0,W=X.shape[1]??0,G=new Float32Array(W);for(let H=0;H<W;H++)G[H]=K.data[H]??0;for(let H=0;H<Y;H++){let U=Q[H]??0;if(U===0)continue;let q=H*W;for(let V=0;V<W;V++)G[V]=(G[V]??0)+U*(X.data[q+V]??0)}if(Z<2)for(let H=0;H<W;H++){let U=G[H]??0;G[H]=U/(1+Math.exp(-U))}Q=G}return Q}}class i7{source;spare=null;constructor($=Math.random){this.source=$}reseed($){this.source=$}uniform(){return this.source()}gaussian(){if(this.spare!==null){let Z=this.spare;return this.spare=null,Z}let $=0;while($===0)$=this.source();let J=this.source(),Q=Math.sqrt(-2*Math.log($));return this.spare=Q*Math.sin(2*Math.PI*J),Q*Math.cos(2*Math.PI*J)}}var J8=0,G$=["x","y","z","qw","qx","qy","qz","vx","vy","vz","thrust","engine_on","starting","gimbal_x","gimbal_y","fin_x","fin_y","rcs_x","rcs_y","rcs_z","fuel","wind_x","wind_y","wind_z","contacts","value","confidence","t","outcome","gps_out"];var H$=["qw","qx","qy","qz"],UZ=[["x","vx"],["y","vy"],["z","vz"]],qZ=["deck_x","deck_y","deck_z","deck_roll","deck_pitch","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll"],VZ=["outcome","contacts","engine_on","starting","gps_out"];async function g8($,J){let Q=await fetch($,J);if(!Q.ok)throw Error(`Cannot load ${$}: ${Q.status}`);return Q}class o7{base;constructor($="runs"){this.base=$}async list(){try{return await(await g8(`${this.base}/runs.json`,{cache:"no-store"})).json()}catch{return[]}}async open($){let J=await(await g8(`${this.base}/${$}/index.json`,{cache:"no-store"})).json();return new U$(`${this.base}/${$}`,$,J)}}class U${url;name;index;packed;nf;fields;flights=new Map;pending=new Map;scenarioData=new Map;starts=[];constructor($,J,Q){this.url=$;this.name=J;this.index=Q;this.packed=Q.packed??null,this.nf=this.packed?this.packed.lo.length:Q.exams[0]?.shape[3]??Q.frame_fields.length,this.fields=new Map(Q.frame_fields.slice(0,this.nf).map((X,K)=>[X,K]));let Z=G$.filter((X)=>!this.fields.has(X));if(Z.length)throw Error(`Run ${J} does not record ${Z.join(", ")}`);if(this.packed){let X=this.packed,[K,Y]=Q.exams[0]?.shape??[0,0];for(let W=0;W<K;W++){let G=new Int32Array(Q.exams.length*Y),H=0;for(let U=0;U<Q.exams.length;U++)for(let q=0;q<Y;q++)G[U*Y+q]=H,H+=(X.ends[U]?.[W*Y+q]??0)+1;this.starts.push(G)}}}get exams(){return this.index.exams}get scenarios(){return this.index.scenarios}get hz(){return this.index.frame_hz}get bestExam(){return this.index.best_exam??this.exams.length-1}exam($){let J=this.exams[$];if(!J)throw Error(`Run ${this.name} has no exam ${$}`);return J}scenario($){let J=this.scenarios[$];if(!J)throw Error(`Run ${this.name} has no scenario ${$}`);return J}hasField($){return this.fields.has($)}policyUrl($){return this.packed?`${this.url}/model.bin`:`${this.url}/${this.exam($).name}.policy.bin`}async loadScenario($){if(!this.packed)return;let J=this.scenarioData.get($);if(J){await J;return}let{lo:Q,hi:Z}=this.packed,X=this.nf,K=this.scenario($).key,Y=g8(`${this.url}/training/${K}.bin`).then((W)=>W.arrayBuffer()).then((W)=>{let G=new Uint16Array(W),H=new Float32Array(G.length);for(let U=0;U<G.length;U++){let q=U%X,V=Q[q]??0;H[U]=V+((Z[q]??0)-V)*(G[U]??0)/65535}return this.scenarioData.set($,H),H});this.scenarioData.set($,Y),await Y}async flightsOf($){let J=this.flights.get($);if(J)return J;let Q=this.exam($),[Z,X,K,Y]=Q.shape;if(this.packed){let U={exam:$,S:Z,R:X,F:K,NF:this.nf,ends:Int32Array.from(this.packed.ends[$]??[]),outcomes:Int32Array.from(this.packed.outcomes[$]??[])};return this.flights.set($,U),U}let W=this.pending.get($);if(W)return W;let G=this.field("outcome"),H=g8(`${this.url}/${Q.name}.flights.bin`).then((U)=>U.arrayBuffer()).then((U)=>{let q=new Float32Array(U),V=new Int32Array(Z*X).fill(K-1),F=new Int32Array(Z*X);for(let z=0;z<Z;z++)for(let N=0;N<X;N++)for(let D=0;D<K;D++){let C=q[((z*X+N)*K+D)*Y+G]??0;if(C>0){V[z*X+N]=D,F[z*X+N]=C;break}}let M={exam:$,data:q,S:Z,R:X,F:K,NF:Y,ends:V,outcomes:F};return this.flights.set($,M),this.pending.delete($),M});return this.pending.set($,H),H}warmUp(){if(this.packed)return;for(let $=0;$<this.exams.length;$++)this.flightsOf($).catch(()=>{return})}endOf($,J,Q){return $.ends[J*$.R+Q]??0}outcomeOf($,J,Q){return $.outcomes[J*$.R+Q]??0}frame($,J,Q,Z,X={}){let K=this.locate($,J,Q);if(!K)return null;let[Y,W]=K,{NF:G}=$,H=this.endOf($,J,Q),U=Math.min(Math.max(Z*this.hz,0),H),q=Math.floor(U),V=Math.min(q+1,H),F=U-q,M=W+Math.max(q-1,0)*G,z=W+q*G,N=W+V*G,D=W+Math.min(q+2,H)*G,C=(t,G0)=>Y[t+G0]??0,R=X;for(let[t,G0]of this.fields)R[t]=C(z,G0)+(C(N,G0)-C(z,G0))*F;let{moving:A,splined:S,quat:k}=this.smoothKeys(),w=F*F,x=w*F,B=(V-q)/this.hz,O=2*x-3*w+1,I=(x-2*w+F)*B,y=3*w-2*x,f=(x-w)*B;for(let[t,G0,E0]of A)R[t]=O*C(z,G0)+I*C(z,E0)+y*C(N,G0)+f*C(N,E0);let h=(t,G0,E0,c)=>G0+0.5*F*(E0-t+F*(2*t-5*G0+4*E0-c+F*(3*(G0-E0)+c-t)));for(let[t,G0]of S)R[t]=h(C(M,G0),C(z,G0),C(N,G0),C(D,G0));let m=(t)=>{let G0=0;for(let E0 of k)G0+=C(t,E0)*C(z,E0);return G0<0?-1:1},d=m(M),a=m(N),g=m(D),W0=0;for(let t of k){let G0=h(d*C(M,t),C(z,t),a*C(N,t),g*C(D,t));W0+=G0*G0}W0=Math.sqrt(W0)||1,H$.forEach((t,G0)=>{let E0=k[G0]??0;R[t]=h(d*C(M,E0),C(z,E0),a*C(N,E0),g*C(D,E0))/W0});for(let t of VZ)R[t]=C(z,this.field(t));return R.index=q,R.ended=U>=H&&this.outcomeOf($,J,Q)>0,X}smooth=null;smoothKeys(){if(!this.smooth){let $=[];for(let[Q,Z]of UZ){let X=this.fields.get(Q),K=this.fields.get(Z);if(X!==void 0&&K!==void 0)$.push([Q,X,K])}let J=[];for(let Q of qZ){let Z=this.fields.get(Q);if(Z!==void 0)J.push([Q,Z])}this.smooth={moving:$,splined:J,quat:H$.map((Q)=>this.field(Q))}}return this.smooth}series($,J,Q,Z){let X=this.endOf($,J,Q),K=new Float32Array(X+1),Y=this.locate($,J,Q),W=this.fields.get(Z);if(!Y||W===void 0)return K;let[G,H]=Y;for(let U=0;U<=X;U++)K[U]=G[H+U*$.NF+W]??0;return K}field($){let J=this.fields.get($);if(J===void 0)throw Error(`Run ${this.name} does not record ${$}`);return J}locate($,J,Q){if(!this.packed)return $.data?[$.data,(J*$.R+Q)*$.F*$.NF]:null;let Z=this.scenarioData.get(J);if(!(Z instanceof Float32Array))return null;return[Z,(this.starts[J]?.[$.exam*$.R+Q]??0)*this.nf]}}function m8($,J,Q){let Z=$.exams[J]?.totals?.flights;if(Z)return Z;let X=$.scenarios.filter((W)=>W.in_training).map((W)=>W.key),K=0,Y=0;for(let W of $.exams.slice(0,J+1)){let G=X.reduce((H,U)=>H+(W.stats[U]?.flight_time??0),0)/Math.max(X.length,1);K+=(W.steps-Y)/Math.max(G/Q,1),Y=W.steps}return K}var p6=($)=>Math.max($-300,0)/343,x1=($)=>Math.pow(10,$/20),Y1={engine:-4,crackle:-18,throb:-16,ignition:-6,windCalm:-32,windStorm:-12,rush:-14,sea:-26,seaRough:-16,rain:-20,legs:-18,touchdown:-2,rcs:-24,explosion:0,splash:-4,thunder:-8};var s7={engine_near:{file:"engine_near.mp3",trim:8},engine_far:{file:"engine_far.mp3",trim:8},engine_rumble:{file:"engine_rumble.mp3",trim:4},ignition:{file:"ignition.mp3",trim:2},sonic_boom:{file:"sonic_boom.mp3",trim:0},explosion:{file:"explosion.mp3",trim:0}};function a7($,J,Q){let Z=Math.floor($.sampleRate*J),X=$.createBuffer(1,Z,$.sampleRate),K=X.getChannelData(0),Y=0,W=0,G=0,H=0;for(let F=0;F<Z;F++){let M=Math.random()*2-1;if(Q==="brown")Y=(Y+0.02*M)/1.02,K[F]=Y;else if(Q==="pink")W=0.997*W+0.029591*M,G=0.985*G+0.032534*M,H=0.95*H+0.048056*M,K[F]=W+G+H+M*0.1848;else K[F]=M}let U=0;for(let F=0;F<Z;F++)U+=(K[F]??0)**2;let q=0.25/Math.sqrt(U/Z);for(let F=0;F<Z;F++)K[F]=(K[F]??0)*q;let V=Math.min(2048,Z>>4);for(let F=0;F<V;F++){let M=F/V;K[F]=(K[F]??0)*M,K[Z-1-F]=(K[Z-1-F]??0)*M}return X}class W6{clipBase;enabled=!1;g=null;history=[];volumes={master:1,engine:1,ambience:1,effects:1};constructor($="sounds/"){this.clipBase=$}start(){if(this.g){this.g.ctx.resume(),this.enabled=!0;return}this.enabled=!0;let $=new AudioContext,J=a7($,4,"white"),Q=a7($,4,"pink"),Z=a7($,6,"brown"),X=$.createGain();X.gain.value=this.volumes.master;let K=$.createDynamicsCompressor();K.threshold.value=-3,K.knee.value=0,K.ratio.value=20,K.attack.value=0.002,K.release.value=0.15,X.connect(K).connect($.destination);let Y=(N)=>{let D=$.createGain();return D.gain.value=this.volumes[N],D.connect(X),D},W={engine:Y("engine"),ambience:Y("ambience"),effects:Y("effects")},G=$.createBuffer(2,$.sampleRate*2,$.sampleRate);for(let N=0;N<2;N++){let D=G.getChannelData(N);for(let C=0;C<D.length;C++)D[C]=(Math.random()*2-1)*Math.pow(1-C/D.length,4)*0.25}let H=$.createConvolver();H.buffer=G;let U=$.createGain();U.gain.value=x1(-14),H.connect(U).connect(W.effects);let q=$.createBiquadFilter();q.type="lowpass",q.frequency.value=4000,q.connect(W.engine);let V=$.createOscillator();V.type="sawtooth",V.frequency.value=38;let F=$.createBiquadFilter();F.type="lowpass",F.frequency.value=110;let M=$.createGain();M.gain.value=0,V.connect(F).connect(M).connect(q),V.start();let z=(N,D,C)=>{let R=$.createBufferSource();R.buffer=N,R.loop=!0,R.playbackRate.value=0.95+Math.random()*0.1;let A=R,S=[];for(let[w,x,B]of D){let O=$.createBiquadFilter();O.type=w,O.frequency.value=x,O.Q.value=B,A.connect(O),A=O,S.push(O)}let k=$.createGain();return k.gain.value=0,A.connect(k).connect(C),R.start(0,Math.random()*N.duration),{src:R,filters:S,gain:k}};this.g={ctx:$,white:J,pink:Q,brown:Z,master:X,limiter:K,buses:W,reverb:H,engineAir:q,throb:V,throbGain:M,engine:z(Z,[["lowpass",900,0.5]],q),crackle:z(J,[["bandpass",1400,0.8]],q),wind:z(Q,[["bandpass",500,0.6]],W.ambience),rush:z(Q,[["bandpass",900,0.9]],W.ambience),sea:z(Z,[["lowpass",600,0.5]],W.ambience),rain:z(J,[["highpass",3000,0.6]],W.ambience),clips:{},real:{},streamOut:null},this.loadClips(this.g)}stop(){this.enabled=!1,this.g?.ctx.suspend()}setVolume($,J){this.volumes[$]=J;let Q=this.g;if(!Q)return;($==="master"?Q.master:Q.buses[$]).gain.setTargetAtTime(J,Q.ctx.currentTime,0.05)}recordingStream(){let $=this.g;if(!$)return null;if(!$.streamOut)$.streamOut=$.ctx.createMediaStreamDestination(),$.limiter.connect($.streamOut);return $.streamOut.stream}async loadClips($){await Promise.all(Object.entries(s7).map(async([J,Q])=>{try{let Z=await(await fetch(this.clipBase+Q.file)).arrayBuffer();$.clips[J]=await $.ctx.decodeAudioData(Z)}catch(Z){console.warn(`sound ${J} unavailable, using synthesis`,Z)}}));for(let J of["engine_near","engine_far","engine_rumble"]){let Q=$.clips[J];if(!Q)continue;let Z=$.ctx.createBufferSource();Z.buffer=Q,Z.loop=!0;let X=$.ctx.createGain();X.gain.value=0,Z.connect(X).connect($.engineAir),Z.start(0,Math.random()*Q.duration),$.real[J]={src:Z,gain:X}}}play($,J,Q=1,Z=0,X=1){let K=this.g,Y=K?.clips[$];if(!K||!this.enabled||!Y)return!1;let W=K.ctx.currentTime+Z,G=K.ctx.createBufferSource();G.buffer=Y,G.playbackRate.value=X;let H=K.ctx.createGain();H.gain.value=x1(J+s7[$].trim)*Q,G.connect(H).connect(K.buses.effects);let U=K.ctx.createGain();return U.gain.value=0.5,H.connect(U).connect(K.reverb),G.start(W),!0}set($,J,Q=0.08){if(this.g)$.setTargetAtTime(J,this.g.ctx.currentTime,Q)}static distanceGain($,J){return J/Math.max($,J)}update({time:$,thrust:J,distance:Q,airspeed:Z,windSpeed:X,rain:K,waveHeight:Y,sea:W=!0,timeScale:G}){let H=this.g;if(!this.enabled||!H)return;this.history.push([$,J]);let U=$-p6(Q);while(this.history.length>2&&(this.history[1]?.[0]??1/0)<=U)this.history.shift();let q=this.history[0],V=q&&q[0]<=U?q[1]:0,F=G>0?1:0,M=W6.distanceGain(Q,60),z=20*Math.log10(0.35+0.65*V),N=V>0.01?F:0;if(H.real.engine_near||H.real.engine_far){let w=Math.min(Math.max(1-(Q-80)/500,0),1),x=x1(Y1.engine+z)*M*N,B=0.92+0.1*V,O=[["engine_near",Math.sqrt(w)],["engine_far",Math.sqrt(1-w)],["engine_rumble",0.6]];for(let[I,y]of O){let f=H.real[I];if(!f)continue;this.set(f.gain.gain,x*y*x1(s7[I].trim),0.03),f.src.playbackRate.setTargetAtTime(B,H.ctx.currentTime,0.2)}this.set(H.engine.gain.gain,0),this.set(H.crackle.gain.gain,0),this.set(H.throbGain.gain,x1(Y1.throb-6)*M*N)}else this.set(H.engine.gain.gain,x1(Y1.engine+z)*M*N),this.set(H.crackle.gain.gain,x1(Y1.crackle+z)*M*N),this.set(H.throbGain.gain,x1(Y1.throb)*M*N);H.throb.frequency.setTargetAtTime(32+12*V,H.ctx.currentTime,0.2),this.set(H.engineAir.frequency,600+6000*Math.pow(M,0.7),0.2);let D=Math.min(X/25,1);this.set(H.wind.gain.gain,x1(Y1.windCalm+(Y1.windStorm-Y1.windCalm)*D)*F,0.4);let C=H.wind.filters[0];if(C)this.set(C.frequency,350+500*D,0.4);let R=Math.min(Z/250,1);this.set(H.rush.gain.gain,R>0.05?x1(Y1.rush)*R*M*F:0,0.2);let A=H.rush.filters[0];if(A)this.set(A.frequency,500+1200*R,0.2);let S=0.75+0.25*Math.sin($*0.6)*Math.sin($*0.23),k=Y1.sea+(Y1.seaRough-Y1.sea)*Math.min(Y/5,1);this.set(H.sea.gain.gain,W?x1(k)*S*F:0,0.5),this.set(H.rain.gain.gain,K>0.02?x1(Y1.rain)*Math.sqrt(K)*F:0,0.5)}burst({buffer:$,filter:J="lowpass",from:Q=2000,to:Z=200,q:X=0.7,level:K=-12,attack:Y=0.005,decay:W=1.5,wet:G=!0,gain:H=1}){let U=this.g;if(!this.enabled||!U)return;let q=U.ctx,V=q.currentTime,F=$??U.white,M=q.createBufferSource();M.buffer=F;let z=q.createBiquadFilter();z.type=J,z.Q.value=X,z.frequency.setValueAtTime(Q,V),z.frequency.exponentialRampToValueAtTime(Math.max(Z,20),V+W);let N=q.createGain(),D=Math.max(x1(K)*H,0.0001);if(N.gain.setValueAtTime(0.0001,V),N.gain.exponentialRampToValueAtTime(D,V+Y),N.gain.exponentialRampToValueAtTime(0.0001,V+W),M.connect(z).connect(N).connect(U.buses.effects),G)N.connect(U.reverb);M.start(V,Math.random()*(F.duration-W-0.2)),M.stop(V+W+0.1)}tone({from:$=80,to:J=40,type:Q="sine",level:Z=-12,decay:X=0.4,delay:K=0,gain:Y=1}){let W=this.g;if(!this.enabled||!W)return;let G=W.ctx,H=G.currentTime+K,U=G.createOscillator();U.type=Q,U.frequency.setValueAtTime($,H),U.frequency.exponentialRampToValueAtTime(J,H+X);let q=G.createGain();q.gain.setValueAtTime(0.0001,H),q.gain.exponentialRampToValueAtTime(Math.max(x1(Z)*Y,0.0001),H+0.005),q.gain.exponentialRampToValueAtTime(0.0001,H+X),U.connect(q).connect(W.buses.effects),U.start(H),U.stop(H+X+0.05)}impact({level:$,gain:J=1,delay:Q=0,lowpass:Z=null,bandpass:X=null,q:K=0.8,decay:Y=0.35}){let W=this.g;if(!W)return;let G=W.ctx,H=G.currentTime+Q,U=G.createBufferSource();U.buffer=W.white;let q=G.createBiquadFilter();q.type=X?"bandpass":"lowpass",q.frequency.value=X??Z??1000,q.Q.value=K;let V=G.createGain();V.gain.setValueAtTime(Math.max(x1($)*J,0.0001),H),V.gain.exponentialRampToValueAtTime(0.0001,H+Y),U.connect(q).connect(V).connect(W.buses.effects),V.connect(W.reverb),U.start(H,Math.random()*2),U.stop(H+Y+0.05)}ring($,J,Q=1){let Z=this.g;if(!Z)return;let X=Z.ctx,K=X.currentTime,Y=X.createGain();Y.gain.value=Math.max(x1(J)*Q,0.0001)/Math.sqrt($.length),Y.connect(Z.buses.effects);let W=X.createGain();W.gain.value=0.8,Y.connect(W).connect(Z.reverb);for(let[G,H]of $){let U=X.createOscillator();U.frequency.value=G*(0.98+Math.random()*0.04);let q=X.createGain(),V=0.4+Math.random()*0.6;q.gain.setValueAtTime(0.0001,K),q.gain.exponentialRampToValueAtTime(V,K+0.004),q.gain.exponentialRampToValueAtTime(0.0001,K+H),U.connect(q).connect(Y),U.start(K),U.stop(K+H+0.05)}}ignition($=200){let J=W6.distanceGain($,60);if(this.play("ignition",Y1.ignition,J,p6($)))return;this.burst({buffer:this.g?.brown,from:1800,to:150,level:Y1.ignition,gain:J,decay:1,attack:0.03})}legs($=100){if(p6($)>0){setTimeout(()=>this.legs(300),p6($)*1000);return}let J=W6.distanceGain($,30);this.burst({filter:"highpass",from:3000,to:1800,level:Y1.legs-6,gain:J,decay:0.5,wet:!1});for(let Q=0;Q<4;Q++)this.tone({from:230+Math.random()*40,to:100,type:"triangle",level:Y1.legs,gain:J,decay:0.18,delay:0.45+Q*0.07})}touchdown($=2,J=60){if(p6(J)>0){setTimeout(()=>this.touchdown($,300),p6(J)*1000);return}if(!this.enabled||!this.g)return;let Q=Math.min($/6,1),Z=W6.distanceGain(J,30),X=Y1.touchdown+6*Q;[0,0.028+Math.random()*0.02,0.055+Math.random()*0.03,0.09+Math.random()*0.04].forEach((Y,W)=>{let G=Z*(W===0?1:0.6+Math.random()*0.3);this.tone({from:70-W*4,to:26,level:X-2,gain:G,decay:0.9,delay:Y}),this.impact({level:X-4,gain:G,delay:Y,lowpass:900}),this.impact({level:X-12,gain:G,delay:Y,bandpass:2600,q:4,decay:0.12})}),this.ring([[61,2.4],[97,1.9],[142,1.6],[211,1.2],[287,1],[431,0.7],[613,0.55],[877,0.4],[1243,0.3]],X-8,Z),this.burst({filter:"bandpass",from:3200,to:1400,q:1.2,level:Y1.legs-4,gain:Z,decay:0.7,attack:0.04})}rcs($=60){this.burst({filter:"highpass",from:4500,to:3500,level:Y1.rcs,gain:W6.distanceGain($,30),decay:0.25,attack:0.01,wet:!1})}sonicBoom($=2000){this.play("sonic_boom",Y1.explosion-4,Math.max(W6.distanceGain($,1500),0.4),0.3)}explosion($=150,J=1){let Q=Math.max(W6.distanceGain($,150),0.2)*J;if(this.play("explosion",Y1.explosion,Q,p6($)))return;setTimeout(()=>{this.burst({buffer:this.g?.brown,from:3000,to:40,level:Y1.explosion,gain:Q,decay:4,attack:0.004}),this.burst({filter:"bandpass",from:2500,to:300,q:1,level:Y1.explosion-10,gain:Q,decay:1.4}),this.tone({from:60,to:25,level:Y1.explosion-4,gain:Q,decay:2.2});for(let Z=0;Z<10;Z++)setTimeout(()=>this.burst({filter:"bandpass",from:1800+Math.random()*1500,to:800,q:3,level:Y1.explosion-16,gain:Q,decay:0.15,wet:!1}),200+Math.random()*2500)},p6($)*1000)}splash($=150,J=1){let Q=Math.max(W6.distanceGain($,100),0.2)*J;this.burst({buffer:this.g?.pink,from:5000,to:300,level:Y1.splash,gain:Q,decay:2.5,attack:0.01}),this.tone({from:70,to:30,level:Y1.splash-6,gain:Q,decay:1})}thunder($=3000){setTimeout(()=>{this.burst({buffer:this.g?.brown,from:900,to:50,level:Y1.thunder,decay:4.5,attack:0.25})},Math.min($/343,8)*1000)}}var W5={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},G5={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var zJ=2;var RJ=0,b5=1,_8=2,OJ=0,EJ=1,O7=2;var BJ=5;var _J=201;var CJ=205;var LJ=1,AJ=2,kJ=3,E7=4;var wJ=6,IJ=7;var v5=1000;var TJ=1006;var PJ=1008;var f5=1016;var B7="srgb";var SJ="srgb";class n6{addEventListener($,J){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[$]===void 0)Q[$]=[];if(Q[$].indexOf(J)===-1)Q[$].push(J)}hasEventListener($,J){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[$]!==void 0&&Q[$].indexOf(J)!==-1}removeEventListener($,J){if(this._listeners===void 0)return;let Z=this._listeners[$];if(Z!==void 0){let X=Z.indexOf(J);if(X!==-1)Z.splice(X,1)}}dispatchEvent($){if(this._listeners===void 0)return;let Q=this._listeners[$.type];if(Q!==void 0){$.target=this;let Z=Q.slice(0);for(let X=0,K=Z.length;X<K;X++)Z[X].call(this,$);$.target=null}}}var y1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],q$=1234567,U8=Math.PI/180,M8=180/Math.PI;function H5(){let $=Math.random()*4294967295|0,J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(y1[$&255]+y1[$>>8&255]+y1[$>>16&255]+y1[$>>24&255]+"-"+y1[J&255]+y1[J>>8&255]+"-"+y1[J>>16&15|64]+y1[J>>24&255]+"-"+y1[Q&63|128]+y1[Q>>8&255]+"-"+y1[Q>>16&255]+y1[Q>>24&255]+y1[Z&255]+y1[Z>>8&255]+y1[Z>>16&255]+y1[Z>>24&255]).toLowerCase()}function B1($,J,Q){return Math.max(J,Math.min(Q,$))}function b9($,J){return($%J+J)%J}function FZ($,J,Q,Z,X){return Z+($-J)*(X-Z)/(Q-J)}function NZ($,J,Q){if($!==J)return(Q-$)/(J-$);else return 0}function q8($,J,Q){return(1-Q)*$+Q*J}function DZ($,J,Q,Z){return q8($,J,1-Math.exp(-Q*Z))}function MZ($,J=1){return J-Math.abs(b9($,J*2)-J)}function zZ($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*(3-2*$)}function RZ($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*$*($*($*6-15)+10)}function OZ($,J){return $+Math.floor(Math.random()*(J-$+1))}function EZ($,J){return $+Math.random()*(J-$)}function BZ($){return $*(0.5-Math.random())}function _Z($){if($!==void 0)q$=$;let J=q$+=1831565813;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}function CZ($){return $*U8}function LZ($){return $*M8}function AZ($){return($&$-1)===0&&$!==0}function kZ($){return Math.pow(2,Math.ceil(Math.log($)/Math.LN2))}function wZ($){return Math.pow(2,Math.floor(Math.log($)/Math.LN2))}function IZ($,J,Q,Z,X){let{cos:K,sin:Y}=Math,W=K(Q/2),G=Y(Q/2),H=K((J+Z)/2),U=Y((J+Z)/2),q=K((J-Z)/2),V=Y((J-Z)/2),F=K((Z-J)/2),M=Y((Z-J)/2);switch(X){case"XYX":$.set(W*U,G*q,G*V,W*H);break;case"YZY":$.set(G*V,W*U,G*q,W*H);break;case"ZXZ":$.set(G*q,G*V,W*U,W*H);break;case"XZX":$.set(W*U,G*M,G*F,W*H);break;case"YXY":$.set(G*F,W*U,G*M,W*H);break;case"ZYZ":$.set(G*M,G*F,W*U,W*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+X)}}function P5($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return $/4294967295;case Uint16Array:return $/65535;case Uint8Array:return $/255;case Int32Array:return Math.max($/2147483647,-1);case Int16Array:return Math.max($/32767,-1);case Int8Array:return Math.max($/127,-1);default:throw Error("Invalid component type.")}}function g1($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return Math.round($*4294967295);case Uint16Array:return Math.round($*65535);case Uint8Array:return Math.round($*255);case Int32Array:return Math.round($*2147483647);case Int16Array:return Math.round($*32767);case Int8Array:return Math.round($*127);default:throw Error("Invalid component type.")}}var s0={DEG2RAD:U8,RAD2DEG:M8,generateUUID:H5,clamp:B1,euclideanModulo:b9,mapLinear:FZ,inverseLerp:NZ,lerp:q8,damp:DZ,pingpong:MZ,smoothstep:zZ,smootherstep:RZ,randInt:OZ,randFloat:EZ,randFloatSpread:BZ,seededRandom:_Z,degToRad:CZ,radToDeg:LZ,isPowerOfTwo:AZ,ceilPowerOfTwo:kZ,floorPowerOfTwo:wZ,setQuaternionFromProperEuler:IZ,normalize:g1,denormalize:P5};class o{constructor($=0,J=0){o.prototype.isVector2=!0,this.x=$,this.y=J}get width(){return this.x}set width($){this.x=$}get height(){return this.y}set height($){this.y=$}set($,J){return this.x=$,this.y=J,this}setScalar($){return this.x=$,this.y=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y)}copy($){return this.x=$.x,this.y=$.y,this}add($){return this.x+=$.x,this.y+=$.y,this}addScalar($){return this.x+=$,this.y+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this}sub($){return this.x-=$.x,this.y-=$.y,this}subScalar($){return this.x-=$,this.y-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this}multiply($){return this.x*=$.x,this.y*=$.y,this}multiplyScalar($){return this.x*=$,this.y*=$,this}divide($){return this.x/=$.x,this.y/=$.y,this}divideScalar($){return this.multiplyScalar(1/$)}applyMatrix3($){let J=this.x,Q=this.y,Z=$.elements;return this.x=Z[0]*J+Z[3]*Q+Z[6],this.y=Z[1]*J+Z[4]*Q+Z[7],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot($){return this.x*$.x+this.y*$.y}cross($){return this.x*$.y-this.y*$.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(B1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y;return J*J+Q*Q}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this}equals($){return $.x===this.x&&$.y===this.y}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this}rotateAround($,J){let Q=Math.cos(J),Z=Math.sin(J),X=this.x-$.x,K=this.y-$.y;return this.x=X*Q-K*Z+$.x,this.y=X*Z+K*Q+$.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class l0{constructor($,J,Q,Z,X,K,Y,W,G){if(l0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],$!==void 0)this.set($,J,Q,Z,X,K,Y,W,G)}set($,J,Q,Z,X,K,Y,W,G){let H=this.elements;return H[0]=$,H[1]=Z,H[2]=Y,H[3]=J,H[4]=X,H[5]=W,H[6]=Q,H[7]=K,H[8]=G,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],this}extractBasis($,J,Q){return $.setFromMatrix3Column(this,0),J.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4($){let J=$.elements;return this.set(J[0],J[4],J[8],J[1],J[5],J[9],J[2],J[6],J[10]),this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,X=this.elements,K=Q[0],Y=Q[3],W=Q[6],G=Q[1],H=Q[4],U=Q[7],q=Q[2],V=Q[5],F=Q[8],M=Z[0],z=Z[3],N=Z[6],D=Z[1],C=Z[4],R=Z[7],A=Z[2],S=Z[5],k=Z[8];return X[0]=K*M+Y*D+W*A,X[3]=K*z+Y*C+W*S,X[6]=K*N+Y*R+W*k,X[1]=G*M+H*D+U*A,X[4]=G*z+H*C+U*S,X[7]=G*N+H*R+U*k,X[2]=q*M+V*D+F*A,X[5]=q*z+V*C+F*S,X[8]=q*N+V*R+F*k,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[3]*=$,J[6]*=$,J[1]*=$,J[4]*=$,J[7]*=$,J[2]*=$,J[5]*=$,J[8]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],X=$[3],K=$[4],Y=$[5],W=$[6],G=$[7],H=$[8];return J*K*H-J*Y*G-Q*X*H+Q*Y*W+Z*X*G-Z*K*W}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],X=$[3],K=$[4],Y=$[5],W=$[6],G=$[7],H=$[8],U=H*K-Y*G,q=Y*W-H*X,V=G*X-K*W,F=J*U+Q*q+Z*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/F;return $[0]=U*M,$[1]=(Z*G-H*Q)*M,$[2]=(Y*Q-Z*K)*M,$[3]=q*M,$[4]=(H*J-Z*W)*M,$[5]=(Z*X-Y*J)*M,$[6]=V*M,$[7]=(Q*W-G*J)*M,$[8]=(K*J-Q*X)*M,this}transpose(){let $,J=this.elements;return $=J[1],J[1]=J[3],J[3]=$,$=J[2],J[2]=J[6],J[6]=$,$=J[5],J[5]=J[7],J[7]=$,this}getNormalMatrix($){return this.setFromMatrix4($).invert().transpose()}transposeIntoArray($){let J=this.elements;return $[0]=J[0],$[1]=J[3],$[2]=J[6],$[3]=J[1],$[4]=J[4],$[5]=J[7],$[6]=J[2],$[7]=J[5],$[8]=J[8],this}setUvTransform($,J,Q,Z,X,K,Y){let W=Math.cos(X),G=Math.sin(X);return this.set(Q*W,Q*G,-Q*(W*K+G*Y)+K+$,-Z*G,Z*W,-Z*(-G*K+W*Y)+Y+J,0,0,1),this}scale($,J){return this.premultiply(r7.makeScale($,J)),this}rotate($){return this.premultiply(r7.makeRotation(-$)),this}translate($,J){return this.premultiply(r7.makeTranslation($,J)),this}makeTranslation($,J){if($.isVector2)this.set(1,0,$.x,0,1,$.y,0,0,1);else this.set(1,0,$,0,1,J,0,0,1);return this}makeRotation($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,Q,J,0,0,0,1),this}makeScale($,J){return this.set($,0,0,0,J,0,0,0,1),this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<9;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<9;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$}clone(){return new this.constructor().fromArray(this.elements)}}var r7=new l0;function jJ($){for(let J=$.length-1;J>=0;--J)if($[J]>=65535)return!0;return!1}function z8($){return document.createElementNS("http://www.w3.org/1999/xhtml",$)}function TZ(){let $=z8("canvas");return $.style.display="block",$}var V$={};function G8($){if($ in V$)return;V$[$]=!0,console.warn($)}function PZ($,J,Q){return new Promise(function(Z,X){function K(){switch($.clientWaitSync(J,$.SYNC_FLUSH_COMMANDS_BIT,0)){case $.WAIT_FAILED:X();break;case $.TIMEOUT_EXPIRED:setTimeout(K,Q);break;default:Z()}}setTimeout(K,Q)})}function SZ($){let J=$.elements;J[2]=0.5*J[2]+0.5*J[3],J[6]=0.5*J[6]+0.5*J[7],J[10]=0.5*J[10]+0.5*J[11],J[14]=0.5*J[14]+0.5*J[15]}function jZ($){let J=$.elements;if(J[11]===-1)J[10]=-J[10]-1,J[14]=-J[14];else J[10]=-J[10],J[14]=-J[14]+1}var a0={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,J,Q){if(this.enabled===!1||J===Q||!J||!Q)return $;if(this.spaces[J].transfer==="srgb")$.r=P6($.r),$.g=P6($.g),$.b=P6($.b);if(this.spaces[J].primaries!==this.spaces[Q].primaries)$.applyMatrix3(this.spaces[J].toXYZ),$.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")$.r=x5($.r),$.g=x5($.g),$.b=x5($.b);return $},fromWorkingColorSpace:function($,J){return this.convert($,this.workingColorSpace,J)},toWorkingColorSpace:function($,J){return this.convert($,J,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,J=this.workingColorSpace){return $.fromArray(this.spaces[J].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,J,Q){return $.copy(this.spaces[J].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}};function P6($){return $<0.04045?$*0.0773993808:Math.pow($*0.9478672986+0.0521327014,2.4)}function x5($){return $<0.0031308?$*12.92:1.055*Math.pow($,0.41666)-0.055}var F$=[0.64,0.33,0.3,0.6,0.15,0.06],N$=[0.2126,0.7152,0.0722],D$=[0.3127,0.329],M$=new l0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),z$=new l0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);a0.define({["srgb-linear"]:{primaries:F$,whitePoint:D$,transfer:"linear",toXYZ:M$,fromXYZ:z$,luminanceCoefficients:N$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:F$,whitePoint:D$,transfer:"srgb",toXYZ:M$,fromXYZ:z$,luminanceCoefficients:N$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var z5;class xJ{static getDataURL($){if(/^data:/i.test($.src))return $.src;if(typeof HTMLCanvasElement>"u")return $.src;let J;if($ instanceof HTMLCanvasElement)J=$;else{if(z5===void 0)z5=z8("canvas");z5.width=$.width,z5.height=$.height;let Q=z5.getContext("2d");if($ instanceof ImageData)Q.putImageData($,0,0);else Q.drawImage($,0,0,$.width,$.height);J=z5}if(J.width>2048||J.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",$),J.toDataURL("image/jpeg",0.6);else return J.toDataURL("image/png")}static sRGBToLinear($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap){let J=z8("canvas");J.width=$.width,J.height=$.height;let Q=J.getContext("2d");Q.drawImage($,0,0,$.width,$.height);let Z=Q.getImageData(0,0,$.width,$.height),X=Z.data;for(let K=0;K<X.length;K++)X[K]=P6(X[K]/255)*255;return Q.putImageData(Z,0,0),J}else if($.data){let J=$.data.slice(0);for(let Q=0;Q<J.length;Q++)if(J instanceof Uint8Array||J instanceof Uint8ClampedArray)J[Q]=Math.floor(P6(J[Q]/255)*255);else J[Q]=P6(J[Q]);return{data:J,width:$.width,height:$.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),$}}var xZ=0;class v9{constructor($=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xZ++}),this.uuid=H5(),this.data=$,this.dataReady=!0,this.version=0}set needsUpdate($){if($===!0)this.version++}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.images[this.uuid]!==void 0)return $.images[this.uuid];let Q={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let X;if(Array.isArray(Z)){X=[];for(let K=0,Y=Z.length;K<Y;K++)if(Z[K].isDataTexture)X.push(t7(Z[K].image));else X.push(t7(Z[K]))}else X=t7(Z);Q.url=X}if(!J)$.images[this.uuid]=Q;return Q}}function t7($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap)return xJ.getDataURL($);else if($.data)return{data:Array.from($.data),width:$.width,height:$.height,type:$.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var yZ=0;class j1 extends n6{constructor($=j1.DEFAULT_IMAGE,J=j1.DEFAULT_MAPPING,Q=1001,Z=1001,X=1006,K=1008,Y=1023,W=1009,G=j1.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:yZ++}),this.uuid=H5(),this.name="",this.source=new v9($),this.mipmaps=[],this.mapping=J,this.channel=0,this.wrapS=Q,this.wrapT=Z,this.magFilter=X,this.minFilter=K,this.anisotropy=G,this.format=Y,this.internalFormat=null,this.type=W,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new l0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image($=null){this.source.data=$}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy($){return this.name=$.name,this.source=$.source,this.mipmaps=$.mipmaps.slice(0),this.mapping=$.mapping,this.channel=$.channel,this.wrapS=$.wrapS,this.wrapT=$.wrapT,this.magFilter=$.magFilter,this.minFilter=$.minFilter,this.anisotropy=$.anisotropy,this.format=$.format,this.internalFormat=$.internalFormat,this.type=$.type,this.offset.copy($.offset),this.repeat.copy($.repeat),this.center.copy($.center),this.rotation=$.rotation,this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrix.copy($.matrix),this.generateMipmaps=$.generateMipmaps,this.premultiplyAlpha=$.premultiplyAlpha,this.flipY=$.flipY,this.unpackAlignment=$.unpackAlignment,this.colorSpace=$.colorSpace,this.userData=JSON.parse(JSON.stringify($.userData)),this.needsUpdate=!0,this}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.textures[this.uuid]!==void 0)return $.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON($).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!J)$.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv($){if(this.mapping!==300)return $;if($.applyMatrix3(this.matrix),$.x<0||$.x>1)switch(this.wrapS){case 1000:$.x=$.x-Math.floor($.x);break;case 1001:$.x=$.x<0?0:1;break;case 1002:if(Math.abs(Math.floor($.x)%2)===1)$.x=Math.ceil($.x)-$.x;else $.x=$.x-Math.floor($.x);break}if($.y<0||$.y>1)switch(this.wrapT){case 1000:$.y=$.y-Math.floor($.y);break;case 1001:$.y=$.y<0?0:1;break;case 1002:if(Math.abs(Math.floor($.y)%2)===1)$.y=Math.ceil($.y)-$.y;else $.y=$.y-Math.floor($.y);break}if(this.flipY)$.y=1-$.y;return $}set needsUpdate($){if($===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate($){if($===!0)this.pmremVersion++}}j1.DEFAULT_IMAGE=null;j1.DEFAULT_MAPPING=300;j1.DEFAULT_ANISOTROPY=1;class t0{constructor($=0,J=0,Q=0,Z=1){t0.prototype.isVector4=!0,this.x=$,this.y=J,this.z=Q,this.w=Z}get width(){return this.z}set width($){this.z=$}get height(){return this.w}set height($){this.w=$}set($,J,Q,Z){return this.x=$,this.y=J,this.z=Q,this.w=Z,this}setScalar($){return this.x=$,this.y=$,this.z=$,this.w=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setW($){return this.w=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;case 3:this.w=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this.w=$.w!==void 0?$.w:1,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this.w+=$.w,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this.w+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this.w=$.w+J.w,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this.w+=$.w*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this.w-=$.w,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this.w-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this.w=$.w-J.w,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this.w*=$.w,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this.w*=$,this}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,X=this.w,K=$.elements;return this.x=K[0]*J+K[4]*Q+K[8]*Z+K[12]*X,this.y=K[1]*J+K[5]*Q+K[9]*Z+K[13]*X,this.z=K[2]*J+K[6]*Q+K[10]*Z+K[14]*X,this.w=K[3]*J+K[7]*Q+K[11]*Z+K[15]*X,this}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this.w/=$.w,this}divideScalar($){return this.multiplyScalar(1/$)}setAxisAngleFromQuaternion($){this.w=2*Math.acos($.w);let J=Math.sqrt(1-$.w*$.w);if(J<0.0001)this.x=1,this.y=0,this.z=0;else this.x=$.x/J,this.y=$.y/J,this.z=$.z/J;return this}setAxisAngleFromRotationMatrix($){let J,Q,Z,X,K=0.01,Y=0.1,W=$.elements,G=W[0],H=W[4],U=W[8],q=W[1],V=W[5],F=W[9],M=W[2],z=W[6],N=W[10];if(Math.abs(H-q)<0.01&&Math.abs(U-M)<0.01&&Math.abs(F-z)<0.01){if(Math.abs(H+q)<0.1&&Math.abs(U+M)<0.1&&Math.abs(F+z)<0.1&&Math.abs(G+V+N-3)<0.1)return this.set(1,0,0,0),this;J=Math.PI;let C=(G+1)/2,R=(V+1)/2,A=(N+1)/2,S=(H+q)/4,k=(U+M)/4,w=(F+z)/4;if(C>R&&C>A)if(C<0.01)Q=0,Z=0.707106781,X=0.707106781;else Q=Math.sqrt(C),Z=S/Q,X=k/Q;else if(R>A)if(R<0.01)Q=0.707106781,Z=0,X=0.707106781;else Z=Math.sqrt(R),Q=S/Z,X=w/Z;else if(A<0.01)Q=0.707106781,Z=0.707106781,X=0;else X=Math.sqrt(A),Q=k/X,Z=w/X;return this.set(Q,Z,X,J),this}let D=Math.sqrt((z-F)*(z-F)+(U-M)*(U-M)+(q-H)*(q-H));if(Math.abs(D)<0.001)D=1;return this.x=(z-F)/D,this.y=(U-M)/D,this.z=(q-H)/D,this.w=Math.acos((G+V+N-1)/2),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this.w=J[15],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this.w=Math.min(this.w,$.w),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this.w=Math.max(this.w,$.w),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this.w=Math.max($.w,Math.min(J.w,this.w)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this.w=Math.max($,Math.min(J,this.w)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z+this.w*$.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this.w+=($.w-this.w)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this.w=$.w+(J.w-$.w)*Q,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z&&$.w===this.w}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this.w=$[J+3],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$[J+3]=this.w,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this.w=$.getW(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yJ extends n6{constructor($=1,J=1,Q={}){super();this.isRenderTarget=!0,this.width=$,this.height=J,this.depth=1,this.scissor=new t0(0,0,$,J),this.scissorTest=!1,this.viewport=new t0(0,0,$,J);let Z={width:$,height:J,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let X=new j1(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);X.flipY=!1,X.generateMipmaps=Q.generateMipmaps,X.internalFormat=Q.internalFormat,this.textures=[];let K=Q.count;for(let Y=0;Y<K;Y++)this.textures[Y]=X.clone(),this.textures[Y].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture($){this.textures[0]=$}setSize($,J,Q=1){if(this.width!==$||this.height!==J||this.depth!==Q){this.width=$,this.height=J,this.depth=Q;for(let Z=0,X=this.textures.length;Z<X;Z++)this.textures[Z].image.width=$,this.textures[Z].image.height=J,this.textures[Z].image.depth=Q;this.dispose()}this.viewport.set(0,0,$,J),this.scissor.set(0,0,$,J)}clone(){return new this.constructor().copy(this)}copy($){this.width=$.width,this.height=$.height,this.depth=$.depth,this.scissor.copy($.scissor),this.scissorTest=$.scissorTest,this.viewport.copy($.viewport),this.textures.length=0;for(let Q=0,Z=$.textures.length;Q<Z;Q++)this.textures[Q]=$.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let J=Object.assign({},$.texture.image);if(this.texture.source=new v9(J),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,$.depthTexture!==null)this.depthTexture=$.depthTexture.clone();return this.samples=$.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class v1 extends yJ{constructor($=1,J=1,Q={}){super($,J,Q);this.isWebGLRenderTarget=!0}}class f9 extends j1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate($){this.layerUpdates.add($)}clearLayerUpdates(){this.layerUpdates.clear()}}class bJ extends j1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O6{constructor($=0,J=0,Q=0,Z=1){this.isQuaternion=!0,this._x=$,this._y=J,this._z=Q,this._w=Z}static slerpFlat($,J,Q,Z,X,K,Y){let W=Q[Z+0],G=Q[Z+1],H=Q[Z+2],U=Q[Z+3],q=X[K+0],V=X[K+1],F=X[K+2],M=X[K+3];if(Y===0){$[J+0]=W,$[J+1]=G,$[J+2]=H,$[J+3]=U;return}if(Y===1){$[J+0]=q,$[J+1]=V,$[J+2]=F,$[J+3]=M;return}if(U!==M||W!==q||G!==V||H!==F){let z=1-Y,N=W*q+G*V+H*F+U*M,D=N>=0?1:-1,C=1-N*N;if(C>Number.EPSILON){let A=Math.sqrt(C),S=Math.atan2(A,N*D);z=Math.sin(z*S)/A,Y=Math.sin(Y*S)/A}let R=Y*D;if(W=W*z+q*R,G=G*z+V*R,H=H*z+F*R,U=U*z+M*R,z===1-Y){let A=1/Math.sqrt(W*W+G*G+H*H+U*U);W*=A,G*=A,H*=A,U*=A}}$[J]=W,$[J+1]=G,$[J+2]=H,$[J+3]=U}static multiplyQuaternionsFlat($,J,Q,Z,X,K){let Y=Q[Z],W=Q[Z+1],G=Q[Z+2],H=Q[Z+3],U=X[K],q=X[K+1],V=X[K+2],F=X[K+3];return $[J]=Y*F+H*U+W*V-G*q,$[J+1]=W*F+H*q+G*U-Y*V,$[J+2]=G*F+H*V+Y*q-W*U,$[J+3]=H*F-Y*U-W*q-G*V,$}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get w(){return this._w}set w($){this._w=$,this._onChangeCallback()}set($,J,Q,Z){return this._x=$,this._y=J,this._z=Q,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy($){return this._x=$.x,this._y=$.y,this._z=$.z,this._w=$.w,this._onChangeCallback(),this}setFromEuler($,J=!0){let{_x:Q,_y:Z,_z:X,_order:K}=$,Y=Math.cos,W=Math.sin,G=Y(Q/2),H=Y(Z/2),U=Y(X/2),q=W(Q/2),V=W(Z/2),F=W(X/2);switch(K){case"XYZ":this._x=q*H*U+G*V*F,this._y=G*V*U-q*H*F,this._z=G*H*F+q*V*U,this._w=G*H*U-q*V*F;break;case"YXZ":this._x=q*H*U+G*V*F,this._y=G*V*U-q*H*F,this._z=G*H*F-q*V*U,this._w=G*H*U+q*V*F;break;case"ZXY":this._x=q*H*U-G*V*F,this._y=G*V*U+q*H*F,this._z=G*H*F+q*V*U,this._w=G*H*U-q*V*F;break;case"ZYX":this._x=q*H*U-G*V*F,this._y=G*V*U+q*H*F,this._z=G*H*F-q*V*U,this._w=G*H*U+q*V*F;break;case"YZX":this._x=q*H*U+G*V*F,this._y=G*V*U+q*H*F,this._z=G*H*F-q*V*U,this._w=G*H*U-q*V*F;break;case"XZY":this._x=q*H*U-G*V*F,this._y=G*V*U-q*H*F,this._z=G*H*F+q*V*U,this._w=G*H*U+q*V*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(J===!0)this._onChangeCallback();return this}setFromAxisAngle($,J){let Q=J/2,Z=Math.sin(Q);return this._x=$.x*Z,this._y=$.y*Z,this._z=$.z*Z,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix($){let J=$.elements,Q=J[0],Z=J[4],X=J[8],K=J[1],Y=J[5],W=J[9],G=J[2],H=J[6],U=J[10],q=Q+Y+U;if(q>0){let V=0.5/Math.sqrt(q+1);this._w=0.25/V,this._x=(H-W)*V,this._y=(X-G)*V,this._z=(K-Z)*V}else if(Q>Y&&Q>U){let V=2*Math.sqrt(1+Q-Y-U);this._w=(H-W)/V,this._x=0.25*V,this._y=(Z+K)/V,this._z=(X+G)/V}else if(Y>U){let V=2*Math.sqrt(1+Y-Q-U);this._w=(X-G)/V,this._x=(Z+K)/V,this._y=0.25*V,this._z=(W+H)/V}else{let V=2*Math.sqrt(1+U-Q-Y);this._w=(K-Z)/V,this._x=(X+G)/V,this._y=(W+H)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors($,J){let Q=$.dot(J)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs($.x)>Math.abs($.z))this._x=-$.y,this._y=$.x,this._z=0,this._w=Q;else this._x=0,this._y=-$.z,this._z=$.y,this._w=Q;else this._x=$.y*J.z-$.z*J.y,this._y=$.z*J.x-$.x*J.z,this._z=$.x*J.y-$.y*J.x,this._w=Q;return this.normalize()}angleTo($){return 2*Math.acos(Math.abs(B1(this.dot($),-1,1)))}rotateTowards($,J){let Q=this.angleTo($);if(Q===0)return this;let Z=Math.min(1,J/Q);return this.slerp($,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot($){return this._x*$._x+this._y*$._y+this._z*$._z+this._w*$._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let $=this.length();if($===0)this._x=0,this._y=0,this._z=0,this._w=1;else $=1/$,this._x=this._x*$,this._y=this._y*$,this._z=this._z*$,this._w=this._w*$;return this._onChangeCallback(),this}multiply($){return this.multiplyQuaternions(this,$)}premultiply($){return this.multiplyQuaternions($,this)}multiplyQuaternions($,J){let{_x:Q,_y:Z,_z:X,_w:K}=$,Y=J._x,W=J._y,G=J._z,H=J._w;return this._x=Q*H+K*Y+Z*G-X*W,this._y=Z*H+K*W+X*Y-Q*G,this._z=X*H+K*G+Q*W-Z*Y,this._w=K*H-Q*Y-Z*W-X*G,this._onChangeCallback(),this}slerp($,J){if(J===0)return this;if(J===1)return this.copy($);let Q=this._x,Z=this._y,X=this._z,K=this._w,Y=K*$._w+Q*$._x+Z*$._y+X*$._z;if(Y<0)this._w=-$._w,this._x=-$._x,this._y=-$._y,this._z=-$._z,Y=-Y;else this.copy($);if(Y>=1)return this._w=K,this._x=Q,this._y=Z,this._z=X,this;let W=1-Y*Y;if(W<=Number.EPSILON){let V=1-J;return this._w=V*K+J*this._w,this._x=V*Q+J*this._x,this._y=V*Z+J*this._y,this._z=V*X+J*this._z,this.normalize(),this}let G=Math.sqrt(W),H=Math.atan2(G,Y),U=Math.sin((1-J)*H)/G,q=Math.sin(J*H)/G;return this._w=K*U+this._w*q,this._x=Q*U+this._x*q,this._y=Z*U+this._y*q,this._z=X*U+this._z*q,this._onChangeCallback(),this}slerpQuaternions($,J,Q){return this.copy($).slerp(J,Q)}random(){let $=2*Math.PI*Math.random(),J=2*Math.PI*Math.random(),Q=Math.random(),Z=Math.sqrt(1-Q),X=Math.sqrt(Q);return this.set(Z*Math.sin($),Z*Math.cos($),X*Math.sin(J),X*Math.cos(J))}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._w===this._w}fromArray($,J=0){return this._x=$[J],this._y=$[J+1],this._z=$[J+2],this._w=$[J+3],this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._w,$}fromBufferAttribute($,J){return this._x=$.getX(J),this._y=$.getY(J),this._z=$.getZ(J),this._w=$.getW(J),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class _{constructor($=0,J=0,Q=0){_.prototype.isVector3=!0,this.x=$,this.y=J,this.z=Q}set($,J,Q){if(Q===void 0)Q=this.z;return this.x=$,this.y=J,this.z=Q,this}setScalar($){return this.x=$,this.y=$,this.z=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this}multiplyVectors($,J){return this.x=$.x*J.x,this.y=$.y*J.y,this.z=$.z*J.z,this}applyEuler($){return this.applyQuaternion(R$.setFromEuler($))}applyAxisAngle($,J){return this.applyQuaternion(R$.setFromAxisAngle($,J))}applyMatrix3($){let J=this.x,Q=this.y,Z=this.z,X=$.elements;return this.x=X[0]*J+X[3]*Q+X[6]*Z,this.y=X[1]*J+X[4]*Q+X[7]*Z,this.z=X[2]*J+X[5]*Q+X[8]*Z,this}applyNormalMatrix($){return this.applyMatrix3($).normalize()}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,X=$.elements,K=1/(X[3]*J+X[7]*Q+X[11]*Z+X[15]);return this.x=(X[0]*J+X[4]*Q+X[8]*Z+X[12])*K,this.y=(X[1]*J+X[5]*Q+X[9]*Z+X[13])*K,this.z=(X[2]*J+X[6]*Q+X[10]*Z+X[14])*K,this}applyQuaternion($){let J=this.x,Q=this.y,Z=this.z,X=$.x,K=$.y,Y=$.z,W=$.w,G=2*(K*Z-Y*Q),H=2*(Y*J-X*Z),U=2*(X*Q-K*J);return this.x=J+W*G+K*U-Y*H,this.y=Q+W*H+Y*G-X*U,this.z=Z+W*U+X*H-K*G,this}project($){return this.applyMatrix4($.matrixWorldInverse).applyMatrix4($.projectionMatrix)}unproject($){return this.applyMatrix4($.projectionMatrixInverse).applyMatrix4($.matrixWorld)}transformDirection($){let J=this.x,Q=this.y,Z=this.z,X=$.elements;return this.x=X[0]*J+X[4]*Q+X[8]*Z,this.y=X[1]*J+X[5]*Q+X[9]*Z,this.z=X[2]*J+X[6]*Q+X[10]*Z,this.normalize()}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this}divideScalar($){return this.multiplyScalar(1/$)}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this}cross($){return this.crossVectors(this,$)}crossVectors($,J){let{x:Q,y:Z,z:X}=$,K=J.x,Y=J.y,W=J.z;return this.x=Z*W-X*Y,this.y=X*K-Q*W,this.z=Q*Y-Z*K,this}projectOnVector($){let J=$.lengthSq();if(J===0)return this.set(0,0,0);let Q=$.dot(this)/J;return this.copy($).multiplyScalar(Q)}projectOnPlane($){return e7.copy(this).projectOnVector($),this.sub(e7)}reflect($){return this.sub(e7.copy($).multiplyScalar(2*this.dot($)))}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(B1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y,Z=this.z-$.z;return J*J+Q*Q+Z*Z}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)+Math.abs(this.z-$.z)}setFromSpherical($){return this.setFromSphericalCoords($.radius,$.phi,$.theta)}setFromSphericalCoords($,J,Q){let Z=Math.sin(J)*$;return this.x=Z*Math.sin(Q),this.y=Math.cos(J)*$,this.z=Z*Math.cos(Q),this}setFromCylindrical($){return this.setFromCylindricalCoords($.radius,$.theta,$.y)}setFromCylindricalCoords($,J,Q){return this.x=$*Math.sin(J),this.y=Q,this.z=$*Math.cos(J),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this}setFromMatrixScale($){let J=this.setFromMatrixColumn($,0).length(),Q=this.setFromMatrixColumn($,1).length(),Z=this.setFromMatrixColumn($,2).length();return this.x=J,this.y=Q,this.z=Z,this}setFromMatrixColumn($,J){return this.fromArray($.elements,J*4)}setFromMatrix3Column($,J){return this.fromArray($.elements,J*3)}setFromEuler($){return this.x=$._x,this.y=$._y,this.z=$._z,this}setFromColor($){return this.x=$.r,this.y=$.g,this.z=$.b,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let $=Math.random()*Math.PI*2,J=Math.random()*2-1,Q=Math.sqrt(1-J*J);return this.x=Q*Math.cos($),this.y=J,this.z=Q*Math.sin($),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var e7=new _,R$=new O6;class h5{constructor($=new _(1/0,1/0,1/0),J=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=$,this.max=J}set($,J){return this.min.copy($),this.max.copy(J),this}setFromArray($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J+=3)this.expandByPoint(G6.fromArray($,J));return this}setFromBufferAttribute($){this.makeEmpty();for(let J=0,Q=$.count;J<Q;J++)this.expandByPoint(G6.fromBufferAttribute($,J));return this}setFromPoints($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J++)this.expandByPoint($[J]);return this}setFromCenterAndSize($,J){let Q=G6.copy(J).multiplyScalar(0.5);return this.min.copy($).sub(Q),this.max.copy($).add(Q),this}setFromObject($,J=!1){return this.makeEmpty(),this.expandByObject($,J)}clone(){return new this.constructor().copy(this)}copy($){return this.min.copy($.min),this.max.copy($.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter($){return this.isEmpty()?$.set(0,0,0):$.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize($){return this.isEmpty()?$.set(0,0,0):$.subVectors(this.max,this.min)}expandByPoint($){return this.min.min($),this.max.max($),this}expandByVector($){return this.min.sub($),this.max.add($),this}expandByScalar($){return this.min.addScalar(-$),this.max.addScalar($),this}expandByObject($,J=!1){$.updateWorldMatrix(!1,!1);let Q=$.geometry;if(Q!==void 0){let X=Q.getAttribute("position");if(J===!0&&X!==void 0&&$.isInstancedMesh!==!0)for(let K=0,Y=X.count;K<Y;K++){if($.isMesh===!0)$.getVertexPosition(K,G6);else G6.fromBufferAttribute(X,K);G6.applyMatrix4($.matrixWorld),this.expandByPoint(G6)}else{if($.boundingBox!==void 0){if($.boundingBox===null)$.computeBoundingBox();u8.copy($.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();u8.copy(Q.boundingBox)}u8.applyMatrix4($.matrixWorld),this.union(u8)}}let Z=$.children;for(let X=0,K=Z.length;X<K;X++)this.expandByObject(Z[X],J);return this}containsPoint($){return $.x>=this.min.x&&$.x<=this.max.x&&$.y>=this.min.y&&$.y<=this.max.y&&$.z>=this.min.z&&$.z<=this.max.z}containsBox($){return this.min.x<=$.min.x&&$.max.x<=this.max.x&&this.min.y<=$.min.y&&$.max.y<=this.max.y&&this.min.z<=$.min.z&&$.max.z<=this.max.z}getParameter($,J){return J.set(($.x-this.min.x)/(this.max.x-this.min.x),($.y-this.min.y)/(this.max.y-this.min.y),($.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox($){return $.max.x>=this.min.x&&$.min.x<=this.max.x&&$.max.y>=this.min.y&&$.min.y<=this.max.y&&$.max.z>=this.min.z&&$.min.z<=this.max.z}intersectsSphere($){return this.clampPoint($.center,G6),G6.distanceToSquared($.center)<=$.radius*$.radius}intersectsPlane($){let J,Q;if($.normal.x>0)J=$.normal.x*this.min.x,Q=$.normal.x*this.max.x;else J=$.normal.x*this.max.x,Q=$.normal.x*this.min.x;if($.normal.y>0)J+=$.normal.y*this.min.y,Q+=$.normal.y*this.max.y;else J+=$.normal.y*this.max.y,Q+=$.normal.y*this.min.y;if($.normal.z>0)J+=$.normal.z*this.min.z,Q+=$.normal.z*this.max.z;else J+=$.normal.z*this.max.z,Q+=$.normal.z*this.min.z;return J<=-$.constant&&Q>=-$.constant}intersectsTriangle($){if(this.isEmpty())return!1;this.getCenter(Q8),l8.subVectors(this.max,Q8),R5.subVectors($.a,Q8),O5.subVectors($.b,Q8),E5.subVectors($.c,Q8),g6.subVectors(O5,R5),m6.subVectors(E5,O5),t6.subVectors(R5,E5);let J=[0,-g6.z,g6.y,0,-m6.z,m6.y,0,-t6.z,t6.y,g6.z,0,-g6.x,m6.z,0,-m6.x,t6.z,0,-t6.x,-g6.y,g6.x,0,-m6.y,m6.x,0,-t6.y,t6.x,0];if(!$9(J,R5,O5,E5,l8))return!1;if(J=[1,0,0,0,1,0,0,0,1],!$9(J,R5,O5,E5,l8))return!1;return d8.crossVectors(g6,m6),J=[d8.x,d8.y,d8.z],$9(J,R5,O5,E5,l8)}clampPoint($,J){return J.copy($).clamp(this.min,this.max)}distanceToPoint($){return this.clampPoint($,G6).distanceTo($)}getBoundingSphere($){if(this.isEmpty())$.makeEmpty();else this.getCenter($.center),$.radius=this.getSize(G6).length()*0.5;return $}intersect($){if(this.min.max($.min),this.max.min($.max),this.isEmpty())this.makeEmpty();return this}union($){return this.min.min($.min),this.max.max($.max),this}applyMatrix4($){if(this.isEmpty())return this;return A6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4($),A6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4($),A6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4($),A6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4($),A6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4($),A6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4($),A6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4($),A6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4($),this.setFromPoints(A6),this}translate($){return this.min.add($),this.max.add($),this}equals($){return $.min.equals(this.min)&&$.max.equals(this.max)}}var A6=[new _,new _,new _,new _,new _,new _,new _,new _],G6=new _,u8=new h5,R5=new _,O5=new _,E5=new _,g6=new _,m6=new _,t6=new _,Q8=new _,l8=new _,d8=new _,e6=new _;function $9($,J,Q,Z,X){for(let K=0,Y=$.length-3;K<=Y;K+=3){e6.fromArray($,K);let W=X.x*Math.abs(e6.x)+X.y*Math.abs(e6.y)+X.z*Math.abs(e6.z),G=J.dot(e6),H=Q.dot(e6),U=Z.dot(e6);if(Math.max(-Math.max(G,H,U),Math.min(G,H,U))>W)return!1}return!0}var bZ=new h5,Z8=new _,J9=new _;class p5{constructor($=new _,J=-1){this.isSphere=!0,this.center=$,this.radius=J}set($,J){return this.center.copy($),this.radius=J,this}setFromPoints($,J){let Q=this.center;if(J!==void 0)Q.copy(J);else bZ.setFromPoints($).getCenter(Q);let Z=0;for(let X=0,K=$.length;X<K;X++)Z=Math.max(Z,Q.distanceToSquared($[X]));return this.radius=Math.sqrt(Z),this}copy($){return this.center.copy($.center),this.radius=$.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint($){return $.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint($){return $.distanceTo(this.center)-this.radius}intersectsSphere($){let J=this.radius+$.radius;return $.center.distanceToSquared(this.center)<=J*J}intersectsBox($){return $.intersectsSphere(this)}intersectsPlane($){return Math.abs($.distanceToPoint(this.center))<=this.radius}clampPoint($,J){let Q=this.center.distanceToSquared($);if(J.copy($),Q>this.radius*this.radius)J.sub(this.center).normalize(),J.multiplyScalar(this.radius).add(this.center);return J}getBoundingBox($){if(this.isEmpty())return $.makeEmpty(),$;return $.set(this.center,this.center),$.expandByScalar(this.radius),$}applyMatrix4($){return this.center.applyMatrix4($),this.radius=this.radius*$.getMaxScaleOnAxis(),this}translate($){return this.center.add($),this}expandByPoint($){if(this.isEmpty())return this.center.copy($),this.radius=0,this;Z8.subVectors($,this.center);let J=Z8.lengthSq();if(J>this.radius*this.radius){let Q=Math.sqrt(J),Z=(Q-this.radius)*0.5;this.center.addScaledVector(Z8,Z/Q),this.radius+=Z}return this}union($){if($.isEmpty())return this;if(this.isEmpty())return this.copy($),this;if(this.center.equals($.center)===!0)this.radius=Math.max(this.radius,$.radius);else J9.subVectors($.center,this.center).setLength($.radius),this.expandByPoint(Z8.copy($.center).add(J9)),this.expandByPoint(Z8.copy($.center).sub(J9));return this}equals($){return $.center.equals(this.center)&&$.radius===this.radius}clone(){return new this.constructor().copy(this)}}var k6=new _,Q9=new _,c8=new _,u6=new _,Z9=new _,n8=new _,X9=new _;class g5{constructor($=new _,J=new _(0,0,-1)){this.origin=$,this.direction=J}set($,J){return this.origin.copy($),this.direction.copy(J),this}copy($){return this.origin.copy($.origin),this.direction.copy($.direction),this}at($,J){return J.copy(this.origin).addScaledVector(this.direction,$)}lookAt($){return this.direction.copy($).sub(this.origin).normalize(),this}recast($){return this.origin.copy(this.at($,k6)),this}closestPointToPoint($,J){J.subVectors($,this.origin);let Q=J.dot(this.direction);if(Q<0)return J.copy(this.origin);return J.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint($){return Math.sqrt(this.distanceSqToPoint($))}distanceSqToPoint($){let J=k6.subVectors($,this.origin).dot(this.direction);if(J<0)return this.origin.distanceToSquared($);return k6.copy(this.origin).addScaledVector(this.direction,J),k6.distanceToSquared($)}distanceSqToSegment($,J,Q,Z){Q9.copy($).add(J).multiplyScalar(0.5),c8.copy(J).sub($).normalize(),u6.copy(this.origin).sub(Q9);let X=$.distanceTo(J)*0.5,K=-this.direction.dot(c8),Y=u6.dot(this.direction),W=-u6.dot(c8),G=u6.lengthSq(),H=Math.abs(1-K*K),U,q,V,F;if(H>0)if(U=K*W-Y,q=K*Y-W,F=X*H,U>=0)if(q>=-F)if(q<=F){let M=1/H;U*=M,q*=M,V=U*(U+K*q+2*Y)+q*(K*U+q+2*W)+G}else q=X,U=Math.max(0,-(K*q+Y)),V=-U*U+q*(q+2*W)+G;else q=-X,U=Math.max(0,-(K*q+Y)),V=-U*U+q*(q+2*W)+G;else if(q<=-F)U=Math.max(0,-(-K*X+Y)),q=U>0?-X:Math.min(Math.max(-X,-W),X),V=-U*U+q*(q+2*W)+G;else if(q<=F)U=0,q=Math.min(Math.max(-X,-W),X),V=q*(q+2*W)+G;else U=Math.max(0,-(K*X+Y)),q=U>0?X:Math.min(Math.max(-X,-W),X),V=-U*U+q*(q+2*W)+G;else q=K>0?-X:X,U=Math.max(0,-(K*q+Y)),V=-U*U+q*(q+2*W)+G;if(Q)Q.copy(this.origin).addScaledVector(this.direction,U);if(Z)Z.copy(Q9).addScaledVector(c8,q);return V}intersectSphere($,J){k6.subVectors($.center,this.origin);let Q=k6.dot(this.direction),Z=k6.dot(k6)-Q*Q,X=$.radius*$.radius;if(Z>X)return null;let K=Math.sqrt(X-Z),Y=Q-K,W=Q+K;if(W<0)return null;if(Y<0)return this.at(W,J);return this.at(Y,J)}intersectsSphere($){return this.distanceSqToPoint($.center)<=$.radius*$.radius}distanceToPlane($){let J=$.normal.dot(this.direction);if(J===0){if($.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot($.normal)+$.constant)/J;return Q>=0?Q:null}intersectPlane($,J){let Q=this.distanceToPlane($);if(Q===null)return null;return this.at(Q,J)}intersectsPlane($){let J=$.distanceToPoint(this.origin);if(J===0)return!0;if($.normal.dot(this.direction)*J<0)return!0;return!1}intersectBox($,J){let Q,Z,X,K,Y,W,G=1/this.direction.x,H=1/this.direction.y,U=1/this.direction.z,q=this.origin;if(G>=0)Q=($.min.x-q.x)*G,Z=($.max.x-q.x)*G;else Q=($.max.x-q.x)*G,Z=($.min.x-q.x)*G;if(H>=0)X=($.min.y-q.y)*H,K=($.max.y-q.y)*H;else X=($.max.y-q.y)*H,K=($.min.y-q.y)*H;if(Q>K||X>Z)return null;if(X>Q||isNaN(Q))Q=X;if(K<Z||isNaN(Z))Z=K;if(U>=0)Y=($.min.z-q.z)*U,W=($.max.z-q.z)*U;else Y=($.max.z-q.z)*U,W=($.min.z-q.z)*U;if(Q>W||Y>Z)return null;if(Y>Q||Q!==Q)Q=Y;if(W<Z||Z!==Z)Z=W;if(Z<0)return null;return this.at(Q>=0?Q:Z,J)}intersectsBox($){return this.intersectBox($,k6)!==null}intersectTriangle($,J,Q,Z,X){Z9.subVectors(J,$),n8.subVectors(Q,$),X9.crossVectors(Z9,n8);let K=this.direction.dot(X9),Y;if(K>0){if(Z)return null;Y=1}else if(K<0)Y=-1,K=-K;else return null;u6.subVectors(this.origin,$);let W=Y*this.direction.dot(n8.crossVectors(u6,n8));if(W<0)return null;let G=Y*this.direction.dot(Z9.cross(u6));if(G<0)return null;if(W+G>K)return null;let H=-Y*u6.dot(X9);if(H<0)return null;return this.at(H/K,X)}applyMatrix4($){return this.origin.applyMatrix4($),this.direction.transformDirection($),this}equals($){return $.origin.equals(this.origin)&&$.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $1{constructor($,J,Q,Z,X,K,Y,W,G,H,U,q,V,F,M,z){if($1.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],$!==void 0)this.set($,J,Q,Z,X,K,Y,W,G,H,U,q,V,F,M,z)}set($,J,Q,Z,X,K,Y,W,G,H,U,q,V,F,M,z){let N=this.elements;return N[0]=$,N[4]=J,N[8]=Q,N[12]=Z,N[1]=X,N[5]=K,N[9]=Y,N[13]=W,N[2]=G,N[6]=H,N[10]=U,N[14]=q,N[3]=V,N[7]=F,N[11]=M,N[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $1().fromArray(this.elements)}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],J[9]=Q[9],J[10]=Q[10],J[11]=Q[11],J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],J[15]=Q[15],this}copyPosition($){let J=this.elements,Q=$.elements;return J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],this}setFromMatrix3($){let J=$.elements;return this.set(J[0],J[3],J[6],0,J[1],J[4],J[7],0,J[2],J[5],J[8],0,0,0,0,1),this}extractBasis($,J,Q){return $.setFromMatrixColumn(this,0),J.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis($,J,Q){return this.set($.x,J.x,Q.x,0,$.y,J.y,Q.y,0,$.z,J.z,Q.z,0,0,0,0,1),this}extractRotation($){let J=this.elements,Q=$.elements,Z=1/B5.setFromMatrixColumn($,0).length(),X=1/B5.setFromMatrixColumn($,1).length(),K=1/B5.setFromMatrixColumn($,2).length();return J[0]=Q[0]*Z,J[1]=Q[1]*Z,J[2]=Q[2]*Z,J[3]=0,J[4]=Q[4]*X,J[5]=Q[5]*X,J[6]=Q[6]*X,J[7]=0,J[8]=Q[8]*K,J[9]=Q[9]*K,J[10]=Q[10]*K,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromEuler($){let J=this.elements,Q=$.x,Z=$.y,X=$.z,K=Math.cos(Q),Y=Math.sin(Q),W=Math.cos(Z),G=Math.sin(Z),H=Math.cos(X),U=Math.sin(X);if($.order==="XYZ"){let q=K*H,V=K*U,F=Y*H,M=Y*U;J[0]=W*H,J[4]=-W*U,J[8]=G,J[1]=V+F*G,J[5]=q-M*G,J[9]=-Y*W,J[2]=M-q*G,J[6]=F+V*G,J[10]=K*W}else if($.order==="YXZ"){let q=W*H,V=W*U,F=G*H,M=G*U;J[0]=q+M*Y,J[4]=F*Y-V,J[8]=K*G,J[1]=K*U,J[5]=K*H,J[9]=-Y,J[2]=V*Y-F,J[6]=M+q*Y,J[10]=K*W}else if($.order==="ZXY"){let q=W*H,V=W*U,F=G*H,M=G*U;J[0]=q-M*Y,J[4]=-K*U,J[8]=F+V*Y,J[1]=V+F*Y,J[5]=K*H,J[9]=M-q*Y,J[2]=-K*G,J[6]=Y,J[10]=K*W}else if($.order==="ZYX"){let q=K*H,V=K*U,F=Y*H,M=Y*U;J[0]=W*H,J[4]=F*G-V,J[8]=q*G+M,J[1]=W*U,J[5]=M*G+q,J[9]=V*G-F,J[2]=-G,J[6]=Y*W,J[10]=K*W}else if($.order==="YZX"){let q=K*W,V=K*G,F=Y*W,M=Y*G;J[0]=W*H,J[4]=M-q*U,J[8]=F*U+V,J[1]=U,J[5]=K*H,J[9]=-Y*H,J[2]=-G*H,J[6]=V*U+F,J[10]=q-M*U}else if($.order==="XZY"){let q=K*W,V=K*G,F=Y*W,M=Y*G;J[0]=W*H,J[4]=-U,J[8]=G*H,J[1]=q*U+M,J[5]=K*H,J[9]=V*U-F,J[2]=F*U-V,J[6]=Y*H,J[10]=M*U+q}return J[3]=0,J[7]=0,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromQuaternion($){return this.compose(vZ,$,fZ)}lookAt($,J,Q){let Z=this.elements;if(i1.subVectors($,J),i1.lengthSq()===0)i1.z=1;if(i1.normalize(),l6.crossVectors(Q,i1),l6.lengthSq()===0){if(Math.abs(Q.z)===1)i1.x+=0.0001;else i1.z+=0.0001;i1.normalize(),l6.crossVectors(Q,i1)}return l6.normalize(),i8.crossVectors(i1,l6),Z[0]=l6.x,Z[4]=i8.x,Z[8]=i1.x,Z[1]=l6.y,Z[5]=i8.y,Z[9]=i1.y,Z[2]=l6.z,Z[6]=i8.z,Z[10]=i1.z,this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,X=this.elements,K=Q[0],Y=Q[4],W=Q[8],G=Q[12],H=Q[1],U=Q[5],q=Q[9],V=Q[13],F=Q[2],M=Q[6],z=Q[10],N=Q[14],D=Q[3],C=Q[7],R=Q[11],A=Q[15],S=Z[0],k=Z[4],w=Z[8],x=Z[12],B=Z[1],O=Z[5],I=Z[9],y=Z[13],f=Z[2],h=Z[6],m=Z[10],d=Z[14],a=Z[3],g=Z[7],W0=Z[11],t=Z[15];return X[0]=K*S+Y*B+W*f+G*a,X[4]=K*k+Y*O+W*h+G*g,X[8]=K*w+Y*I+W*m+G*W0,X[12]=K*x+Y*y+W*d+G*t,X[1]=H*S+U*B+q*f+V*a,X[5]=H*k+U*O+q*h+V*g,X[9]=H*w+U*I+q*m+V*W0,X[13]=H*x+U*y+q*d+V*t,X[2]=F*S+M*B+z*f+N*a,X[6]=F*k+M*O+z*h+N*g,X[10]=F*w+M*I+z*m+N*W0,X[14]=F*x+M*y+z*d+N*t,X[3]=D*S+C*B+R*f+A*a,X[7]=D*k+C*O+R*h+A*g,X[11]=D*w+C*I+R*m+A*W0,X[15]=D*x+C*y+R*d+A*t,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[4]*=$,J[8]*=$,J[12]*=$,J[1]*=$,J[5]*=$,J[9]*=$,J[13]*=$,J[2]*=$,J[6]*=$,J[10]*=$,J[14]*=$,J[3]*=$,J[7]*=$,J[11]*=$,J[15]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[4],Z=$[8],X=$[12],K=$[1],Y=$[5],W=$[9],G=$[13],H=$[2],U=$[6],q=$[10],V=$[14],F=$[3],M=$[7],z=$[11],N=$[15];return F*(+X*W*U-Z*G*U-X*Y*q+Q*G*q+Z*Y*V-Q*W*V)+M*(+J*W*V-J*G*q+X*K*q-Z*K*V+Z*G*H-X*W*H)+z*(+J*G*U-J*Y*V-X*K*U+Q*K*V+X*Y*H-Q*G*H)+N*(-Z*Y*H-J*W*U+J*Y*q+Z*K*U-Q*K*q+Q*W*H)}transpose(){let $=this.elements,J;return J=$[1],$[1]=$[4],$[4]=J,J=$[2],$[2]=$[8],$[8]=J,J=$[6],$[6]=$[9],$[9]=J,J=$[3],$[3]=$[12],$[12]=J,J=$[7],$[7]=$[13],$[13]=J,J=$[11],$[11]=$[14],$[14]=J,this}setPosition($,J,Q){let Z=this.elements;if($.isVector3)Z[12]=$.x,Z[13]=$.y,Z[14]=$.z;else Z[12]=$,Z[13]=J,Z[14]=Q;return this}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],X=$[3],K=$[4],Y=$[5],W=$[6],G=$[7],H=$[8],U=$[9],q=$[10],V=$[11],F=$[12],M=$[13],z=$[14],N=$[15],D=U*z*G-M*q*G+M*W*V-Y*z*V-U*W*N+Y*q*N,C=F*q*G-H*z*G-F*W*V+K*z*V+H*W*N-K*q*N,R=H*M*G-F*U*G+F*Y*V-K*M*V-H*Y*N+K*U*N,A=F*U*W-H*M*W-F*Y*q+K*M*q+H*Y*z-K*U*z,S=J*D+Q*C+Z*R+X*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/S;return $[0]=D*k,$[1]=(M*q*X-U*z*X-M*Z*V+Q*z*V+U*Z*N-Q*q*N)*k,$[2]=(Y*z*X-M*W*X+M*Z*G-Q*z*G-Y*Z*N+Q*W*N)*k,$[3]=(U*W*X-Y*q*X-U*Z*G+Q*q*G+Y*Z*V-Q*W*V)*k,$[4]=C*k,$[5]=(H*z*X-F*q*X+F*Z*V-J*z*V-H*Z*N+J*q*N)*k,$[6]=(F*W*X-K*z*X-F*Z*G+J*z*G+K*Z*N-J*W*N)*k,$[7]=(K*q*X-H*W*X+H*Z*G-J*q*G-K*Z*V+J*W*V)*k,$[8]=R*k,$[9]=(F*U*X-H*M*X-F*Q*V+J*M*V+H*Q*N-J*U*N)*k,$[10]=(K*M*X-F*Y*X+F*Q*G-J*M*G-K*Q*N+J*Y*N)*k,$[11]=(H*Y*X-K*U*X-H*Q*G+J*U*G+K*Q*V-J*Y*V)*k,$[12]=A*k,$[13]=(H*M*Z-F*U*Z+F*Q*q-J*M*q-H*Q*z+J*U*z)*k,$[14]=(F*Y*Z-K*M*Z-F*Q*W+J*M*W+K*Q*z-J*Y*z)*k,$[15]=(K*U*Z-H*Y*Z+H*Q*W-J*U*W-K*Q*q+J*Y*q)*k,this}scale($){let J=this.elements,Q=$.x,Z=$.y,X=$.z;return J[0]*=Q,J[4]*=Z,J[8]*=X,J[1]*=Q,J[5]*=Z,J[9]*=X,J[2]*=Q,J[6]*=Z,J[10]*=X,J[3]*=Q,J[7]*=Z,J[11]*=X,this}getMaxScaleOnAxis(){let $=this.elements,J=$[0]*$[0]+$[1]*$[1]+$[2]*$[2],Q=$[4]*$[4]+$[5]*$[5]+$[6]*$[6],Z=$[8]*$[8]+$[9]*$[9]+$[10]*$[10];return Math.sqrt(Math.max(J,Q,Z))}makeTranslation($,J,Q){if($.isVector3)this.set(1,0,0,$.x,0,1,0,$.y,0,0,1,$.z,0,0,0,1);else this.set(1,0,0,$,0,1,0,J,0,0,1,Q,0,0,0,1);return this}makeRotationX($){let J=Math.cos($),Q=Math.sin($);return this.set(1,0,0,0,0,J,-Q,0,0,Q,J,0,0,0,0,1),this}makeRotationY($){let J=Math.cos($),Q=Math.sin($);return this.set(J,0,Q,0,0,1,0,0,-Q,0,J,0,0,0,0,1),this}makeRotationZ($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,0,Q,J,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis($,J){let Q=Math.cos(J),Z=Math.sin(J),X=1-Q,K=$.x,Y=$.y,W=$.z,G=X*K,H=X*Y;return this.set(G*K+Q,G*Y-Z*W,G*W+Z*Y,0,G*Y+Z*W,H*Y+Q,H*W-Z*K,0,G*W-Z*Y,H*W+Z*K,X*W*W+Q,0,0,0,0,1),this}makeScale($,J,Q){return this.set($,0,0,0,0,J,0,0,0,0,Q,0,0,0,0,1),this}makeShear($,J,Q,Z,X,K){return this.set(1,Q,X,0,$,1,K,0,J,Z,1,0,0,0,0,1),this}compose($,J,Q){let Z=this.elements,X=J._x,K=J._y,Y=J._z,W=J._w,G=X+X,H=K+K,U=Y+Y,q=X*G,V=X*H,F=X*U,M=K*H,z=K*U,N=Y*U,D=W*G,C=W*H,R=W*U,A=Q.x,S=Q.y,k=Q.z;return Z[0]=(1-(M+N))*A,Z[1]=(V+R)*A,Z[2]=(F-C)*A,Z[3]=0,Z[4]=(V-R)*S,Z[5]=(1-(q+N))*S,Z[6]=(z+D)*S,Z[7]=0,Z[8]=(F+C)*k,Z[9]=(z-D)*k,Z[10]=(1-(q+M))*k,Z[11]=0,Z[12]=$.x,Z[13]=$.y,Z[14]=$.z,Z[15]=1,this}decompose($,J,Q){let Z=this.elements,X=B5.set(Z[0],Z[1],Z[2]).length(),K=B5.set(Z[4],Z[5],Z[6]).length(),Y=B5.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)X=-X;$.x=Z[12],$.y=Z[13],$.z=Z[14],H6.copy(this);let G=1/X,H=1/K,U=1/Y;return H6.elements[0]*=G,H6.elements[1]*=G,H6.elements[2]*=G,H6.elements[4]*=H,H6.elements[5]*=H,H6.elements[6]*=H,H6.elements[8]*=U,H6.elements[9]*=U,H6.elements[10]*=U,J.setFromRotationMatrix(H6),Q.x=X,Q.y=K,Q.z=Y,this}makePerspective($,J,Q,Z,X,K,Y=2000){let W=this.elements,G=2*X/(J-$),H=2*X/(Q-Z),U=(J+$)/(J-$),q=(Q+Z)/(Q-Z),V,F;if(Y===2000)V=-(K+X)/(K-X),F=-2*K*X/(K-X);else if(Y===2001)V=-K/(K-X),F=-K*X/(K-X);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return W[0]=G,W[4]=0,W[8]=U,W[12]=0,W[1]=0,W[5]=H,W[9]=q,W[13]=0,W[2]=0,W[6]=0,W[10]=V,W[14]=F,W[3]=0,W[7]=0,W[11]=-1,W[15]=0,this}makeOrthographic($,J,Q,Z,X,K,Y=2000){let W=this.elements,G=1/(J-$),H=1/(Q-Z),U=1/(K-X),q=(J+$)*G,V=(Q+Z)*H,F,M;if(Y===2000)F=(K+X)*U,M=-2*U;else if(Y===2001)F=X*U,M=-1*U;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return W[0]=2*G,W[4]=0,W[8]=0,W[12]=-q,W[1]=0,W[5]=2*H,W[9]=0,W[13]=-V,W[2]=0,W[6]=0,W[10]=M,W[14]=-F,W[3]=0,W[7]=0,W[11]=0,W[15]=1,this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<16;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<16;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$[J+9]=Q[9],$[J+10]=Q[10],$[J+11]=Q[11],$[J+12]=Q[12],$[J+13]=Q[13],$[J+14]=Q[14],$[J+15]=Q[15],$}}var B5=new _,H6=new $1,vZ=new _(0,0,0),fZ=new _(1,1,1),l6=new _,i8=new _,i1=new _,O$=new $1,E$=new O6;class s1{constructor($=0,J=0,Q=0,Z=s1.DEFAULT_ORDER){this.isEuler=!0,this._x=$,this._y=J,this._z=Q,this._order=Z}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get order(){return this._order}set order($){this._order=$,this._onChangeCallback()}set($,J,Q,Z=this._order){return this._x=$,this._y=J,this._z=Q,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy($){return this._x=$._x,this._y=$._y,this._z=$._z,this._order=$._order,this._onChangeCallback(),this}setFromRotationMatrix($,J=this._order,Q=!0){let Z=$.elements,X=Z[0],K=Z[4],Y=Z[8],W=Z[1],G=Z[5],H=Z[9],U=Z[2],q=Z[6],V=Z[10];switch(J){case"XYZ":if(this._y=Math.asin(B1(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,V),this._z=Math.atan2(-K,X);else this._x=Math.atan2(q,G),this._z=0;break;case"YXZ":if(this._x=Math.asin(-B1(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(Y,V),this._z=Math.atan2(W,G);else this._y=Math.atan2(-U,X),this._z=0;break;case"ZXY":if(this._x=Math.asin(B1(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-U,V),this._z=Math.atan2(-K,G);else this._y=0,this._z=Math.atan2(W,X);break;case"ZYX":if(this._y=Math.asin(-B1(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(q,V),this._z=Math.atan2(W,X);else this._x=0,this._z=Math.atan2(-K,G);break;case"YZX":if(this._z=Math.asin(B1(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-H,G),this._y=Math.atan2(-U,X);else this._x=0,this._y=Math.atan2(Y,V);break;case"XZY":if(this._z=Math.asin(-B1(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(q,G),this._y=Math.atan2(Y,X);else this._x=Math.atan2(-H,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+J)}if(this._order=J,Q===!0)this._onChangeCallback();return this}setFromQuaternion($,J,Q){return O$.makeRotationFromQuaternion($),this.setFromRotationMatrix(O$,J,Q)}setFromVector3($,J=this._order){return this.set($.x,$.y,$.z,J)}reorder($){return E$.setFromEuler(this),this.setFromQuaternion(E$,$)}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._order===this._order}fromArray($){if(this._x=$[0],this._y=$[1],this._z=$[2],$[3]!==void 0)this._order=$[3];return this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._order,$}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}s1.DEFAULT_ORDER="XYZ";class h9{constructor(){this.mask=1}set($){this.mask=(1<<$|0)>>>0}enable($){this.mask|=1<<$|0}enableAll(){this.mask=-1}toggle($){this.mask^=1<<$|0}disable($){this.mask&=~(1<<$|0)}disableAll(){this.mask=0}test($){return(this.mask&$.mask)!==0}isEnabled($){return(this.mask&(1<<$|0))!==0}}var hZ=0,B$=new _,_5=new O6,w6=new $1,o8=new _,X8=new _,pZ=new _,gZ=new O6,_$=new _(1,0,0),C$=new _(0,1,0),L$=new _(0,0,1),A$={type:"added"},mZ={type:"removed"},C5={type:"childadded",child:null},K9={type:"childremoved",child:null};class _1 extends n6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:hZ++}),this.uuid=H5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_1.DEFAULT_UP.clone();let $=new _,J=new s1,Q=new O6,Z=new _(1,1,1);function X(){Q.setFromEuler(J,!1)}function K(){J.setFromQuaternion(Q,void 0,!1)}J._onChange(X),Q._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:$},rotation:{configurable:!0,enumerable:!0,value:J},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new $1},normalMatrix:{value:new l0}}),this.matrix=new $1,this.matrixWorld=new $1,this.matrixAutoUpdate=_1.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new h9,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4($){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply($),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion($){return this.quaternion.premultiply($),this}setRotationFromAxisAngle($,J){this.quaternion.setFromAxisAngle($,J)}setRotationFromEuler($){this.quaternion.setFromEuler($,!0)}setRotationFromMatrix($){this.quaternion.setFromRotationMatrix($)}setRotationFromQuaternion($){this.quaternion.copy($)}rotateOnAxis($,J){return _5.setFromAxisAngle($,J),this.quaternion.multiply(_5),this}rotateOnWorldAxis($,J){return _5.setFromAxisAngle($,J),this.quaternion.premultiply(_5),this}rotateX($){return this.rotateOnAxis(_$,$)}rotateY($){return this.rotateOnAxis(C$,$)}rotateZ($){return this.rotateOnAxis(L$,$)}translateOnAxis($,J){return B$.copy($).applyQuaternion(this.quaternion),this.position.add(B$.multiplyScalar(J)),this}translateX($){return this.translateOnAxis(_$,$)}translateY($){return this.translateOnAxis(C$,$)}translateZ($){return this.translateOnAxis(L$,$)}localToWorld($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(this.matrixWorld)}worldToLocal($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(w6.copy(this.matrixWorld).invert())}lookAt($,J,Q){if($.isVector3)o8.copy($);else o8.set($,J,Q);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),X8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)w6.lookAt(X8,o8,this.up);else w6.lookAt(o8,X8,this.up);if(this.quaternion.setFromRotationMatrix(w6),Z)w6.extractRotation(Z.matrixWorld),_5.setFromRotationMatrix(w6),this.quaternion.premultiply(_5.invert())}add($){if(arguments.length>1){for(let J=0;J<arguments.length;J++)this.add(arguments[J]);return this}if($===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",$),this;if($&&$.isObject3D)$.removeFromParent(),$.parent=this,this.children.push($),$.dispatchEvent(A$),C5.child=$,this.dispatchEvent(C5),C5.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",$);return this}remove($){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let J=this.children.indexOf($);if(J!==-1)$.parent=null,this.children.splice(J,1),$.dispatchEvent(mZ),K9.child=$,this.dispatchEvent(K9),K9.child=null;return this}removeFromParent(){let $=this.parent;if($!==null)$.remove(this);return this}clear(){return this.remove(...this.children)}attach($){if(this.updateWorldMatrix(!0,!1),w6.copy(this.matrixWorld).invert(),$.parent!==null)$.parent.updateWorldMatrix(!0,!1),w6.multiply($.parent.matrixWorld);return $.applyMatrix4(w6),$.removeFromParent(),$.parent=this,this.children.push($),$.updateWorldMatrix(!1,!0),$.dispatchEvent(A$),C5.child=$,this.dispatchEvent(C5),C5.child=null,this}getObjectById($){return this.getObjectByProperty("id",$)}getObjectByName($){return this.getObjectByProperty("name",$)}getObjectByProperty($,J){if(this[$]===J)return this;for(let Q=0,Z=this.children.length;Q<Z;Q++){let K=this.children[Q].getObjectByProperty($,J);if(K!==void 0)return K}return}getObjectsByProperty($,J,Q=[]){if(this[$]===J)Q.push(this);let Z=this.children;for(let X=0,K=Z.length;X<K;X++)Z[X].getObjectsByProperty($,J,Q);return Q}getWorldPosition($){return this.updateWorldMatrix(!0,!1),$.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X8,$,pZ),$}getWorldScale($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X8,gZ,$),$}getWorldDirection($){this.updateWorldMatrix(!0,!1);let J=this.matrixWorld.elements;return $.set(J[8],J[9],J[10]).normalize()}raycast(){}traverse($){$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverse($)}traverseVisible($){if(this.visible===!1)return;$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverseVisible($)}traverseAncestors($){let J=this.parent;if(J!==null)$(J),J.traverseAncestors($)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld($){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].updateMatrixWorld($)}updateWorldMatrix($,J){let Q=this.parent;if($===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(J===!0){let Z=this.children;for(let X=0,K=Z.length;X<K;X++)Z[X].updateWorldMatrix(!1,!0)}}toJSON($){let J=$===void 0||typeof $==="string",Q={};if(J)$={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON($),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON($);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function X(Y,W){if(Y[W.uuid]===void 0)Y[W.uuid]=W.toJSON($);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON($).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON($).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=X($.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let W=Y.shapes;if(Array.isArray(W))for(let G=0,H=W.length;G<H;G++){let U=W[G];X($.shapes,U)}else X($.shapes,W)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)X($.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let W=0,G=this.material.length;W<G;W++)Y.push(X($.materials,this.material[W]));Z.material=Y}else Z.material=X($.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON($).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let W=this.animations[Y];Z.animations.push(X($.animations,W))}}if(J){let Y=K($.geometries),W=K($.materials),G=K($.textures),H=K($.images),U=K($.shapes),q=K($.skeletons),V=K($.animations),F=K($.nodes);if(Y.length>0)Q.geometries=Y;if(W.length>0)Q.materials=W;if(G.length>0)Q.textures=G;if(H.length>0)Q.images=H;if(U.length>0)Q.shapes=U;if(q.length>0)Q.skeletons=q;if(V.length>0)Q.animations=V;if(F.length>0)Q.nodes=F}return Q.object=Z,Q;function K(Y){let W=[];for(let G in Y){let H=Y[G];delete H.metadata,W.push(H)}return W}}clone($){return new this.constructor().copy(this,$)}copy($,J=!0){if(this.name=$.name,this.up.copy($.up),this.position.copy($.position),this.rotation.order=$.rotation.order,this.quaternion.copy($.quaternion),this.scale.copy($.scale),this.matrix.copy($.matrix),this.matrixWorld.copy($.matrixWorld),this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrixWorldAutoUpdate=$.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=$.matrixWorldNeedsUpdate,this.layers.mask=$.layers.mask,this.visible=$.visible,this.castShadow=$.castShadow,this.receiveShadow=$.receiveShadow,this.frustumCulled=$.frustumCulled,this.renderOrder=$.renderOrder,this.animations=$.animations.slice(),this.userData=JSON.parse(JSON.stringify($.userData)),J===!0)for(let Q=0;Q<$.children.length;Q++){let Z=$.children[Q];this.add(Z.clone())}return this}}_1.DEFAULT_UP=new _(0,1,0);_1.DEFAULT_MATRIX_AUTO_UPDATE=!0;_1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U6=new _,I6=new _,Y9=new _,T6=new _,L5=new _,A5=new _,k$=new _,W9=new _,G9=new _,H9=new _,U9=new t0,q9=new t0,V9=new t0;class q6{constructor($=new _,J=new _,Q=new _){this.a=$,this.b=J,this.c=Q}static getNormal($,J,Q,Z){Z.subVectors(Q,J),U6.subVectors($,J),Z.cross(U6);let X=Z.lengthSq();if(X>0)return Z.multiplyScalar(1/Math.sqrt(X));return Z.set(0,0,0)}static getBarycoord($,J,Q,Z,X){U6.subVectors(Z,J),I6.subVectors(Q,J),Y9.subVectors($,J);let K=U6.dot(U6),Y=U6.dot(I6),W=U6.dot(Y9),G=I6.dot(I6),H=I6.dot(Y9),U=K*G-Y*Y;if(U===0)return X.set(0,0,0),null;let q=1/U,V=(G*W-Y*H)*q,F=(K*H-Y*W)*q;return X.set(1-V-F,F,V)}static containsPoint($,J,Q,Z){if(this.getBarycoord($,J,Q,Z,T6)===null)return!1;return T6.x>=0&&T6.y>=0&&T6.x+T6.y<=1}static getInterpolation($,J,Q,Z,X,K,Y,W){if(this.getBarycoord($,J,Q,Z,T6)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(X,T6.x),W.addScaledVector(K,T6.y),W.addScaledVector(Y,T6.z),W}static getInterpolatedAttribute($,J,Q,Z,X,K){return U9.setScalar(0),q9.setScalar(0),V9.setScalar(0),U9.fromBufferAttribute($,J),q9.fromBufferAttribute($,Q),V9.fromBufferAttribute($,Z),K.setScalar(0),K.addScaledVector(U9,X.x),K.addScaledVector(q9,X.y),K.addScaledVector(V9,X.z),K}static isFrontFacing($,J,Q,Z){return U6.subVectors(Q,J),I6.subVectors($,J),U6.cross(I6).dot(Z)<0?!0:!1}set($,J,Q){return this.a.copy($),this.b.copy(J),this.c.copy(Q),this}setFromPointsAndIndices($,J,Q,Z){return this.a.copy($[J]),this.b.copy($[Q]),this.c.copy($[Z]),this}setFromAttributeAndIndices($,J,Q,Z){return this.a.fromBufferAttribute($,J),this.b.fromBufferAttribute($,Q),this.c.fromBufferAttribute($,Z),this}clone(){return new this.constructor().copy(this)}copy($){return this.a.copy($.a),this.b.copy($.b),this.c.copy($.c),this}getArea(){return U6.subVectors(this.c,this.b),I6.subVectors(this.a,this.b),U6.cross(I6).length()*0.5}getMidpoint($){return $.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal($){return q6.getNormal(this.a,this.b,this.c,$)}getPlane($){return $.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord($,J){return q6.getBarycoord($,this.a,this.b,this.c,J)}getInterpolation($,J,Q,Z,X){return q6.getInterpolation($,this.a,this.b,this.c,J,Q,Z,X)}containsPoint($){return q6.containsPoint($,this.a,this.b,this.c)}isFrontFacing($){return q6.isFrontFacing(this.a,this.b,this.c,$)}intersectsBox($){return $.intersectsTriangle(this)}closestPointToPoint($,J){let Q=this.a,Z=this.b,X=this.c,K,Y;L5.subVectors(Z,Q),A5.subVectors(X,Q),W9.subVectors($,Q);let W=L5.dot(W9),G=A5.dot(W9);if(W<=0&&G<=0)return J.copy(Q);G9.subVectors($,Z);let H=L5.dot(G9),U=A5.dot(G9);if(H>=0&&U<=H)return J.copy(Z);let q=W*U-H*G;if(q<=0&&W>=0&&H<=0)return K=W/(W-H),J.copy(Q).addScaledVector(L5,K);H9.subVectors($,X);let V=L5.dot(H9),F=A5.dot(H9);if(F>=0&&V<=F)return J.copy(X);let M=V*G-W*F;if(M<=0&&G>=0&&F<=0)return Y=G/(G-F),J.copy(Q).addScaledVector(A5,Y);let z=H*F-V*U;if(z<=0&&U-H>=0&&V-F>=0)return k$.subVectors(X,Z),Y=(U-H)/(U-H+(V-F)),J.copy(Z).addScaledVector(k$,Y);let N=1/(z+M+q);return K=M*N,Y=q*N,J.copy(Q).addScaledVector(L5,K).addScaledVector(A5,Y)}equals($){return $.a.equals(this.a)&&$.b.equals(this.b)&&$.c.equals(this.c)}}var vJ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},d6={h:0,s:0,l:0},s8={h:0,s:0,l:0};function F9($,J,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return $+(J-$)*6*Q;if(Q<0.5)return J;if(Q<0.6666666666666666)return $+(J-$)*6*(0.6666666666666666-Q);return $}class N0{constructor($,J,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set($,J,Q)}set($,J,Q){if(J===void 0&&Q===void 0){let Z=$;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB($,J,Q);return this}setScalar($){return this.r=$,this.g=$,this.b=$,this}setHex($,J="srgb"){return $=Math.floor($),this.r=($>>16&255)/255,this.g=($>>8&255)/255,this.b=($&255)/255,a0.toWorkingColorSpace(this,J),this}setRGB($,J,Q,Z=a0.workingColorSpace){return this.r=$,this.g=J,this.b=Q,a0.toWorkingColorSpace(this,Z),this}setHSL($,J,Q,Z=a0.workingColorSpace){if($=b9($,1),J=B1(J,0,1),Q=B1(Q,0,1),J===0)this.r=this.g=this.b=Q;else{let X=Q<=0.5?Q*(1+J):Q+J-Q*J,K=2*Q-X;this.r=F9(K,X,$+0.3333333333333333),this.g=F9(K,X,$),this.b=F9(K,X,$-0.3333333333333333)}return a0.toWorkingColorSpace(this,Z),this}setStyle($,J="srgb"){function Q(X){if(X===void 0)return;if(parseFloat(X)<1)console.warn("THREE.Color: Alpha component of "+$+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec($)){let X,K=Z[1],Y=Z[2];switch(K){case"rgb":case"rgba":if(X=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Q(X[4]),this.setRGB(Math.min(255,parseInt(X[1],10))/255,Math.min(255,parseInt(X[2],10))/255,Math.min(255,parseInt(X[3],10))/255,J);if(X=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Q(X[4]),this.setRGB(Math.min(100,parseInt(X[1],10))/100,Math.min(100,parseInt(X[2],10))/100,Math.min(100,parseInt(X[3],10))/100,J);break;case"hsl":case"hsla":if(X=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Q(X[4]),this.setHSL(parseFloat(X[1])/360,parseFloat(X[2])/100,parseFloat(X[3])/100,J);break;default:console.warn("THREE.Color: Unknown color model "+$)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec($)){let X=Z[1],K=X.length;if(K===3)return this.setRGB(parseInt(X.charAt(0),16)/15,parseInt(X.charAt(1),16)/15,parseInt(X.charAt(2),16)/15,J);else if(K===6)return this.setHex(parseInt(X,16),J);else console.warn("THREE.Color: Invalid hex color "+$)}else if($&&$.length>0)return this.setColorName($,J);return this}setColorName($,J="srgb"){let Q=vJ[$.toLowerCase()];if(Q!==void 0)this.setHex(Q,J);else console.warn("THREE.Color: Unknown color "+$);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy($){return this.r=$.r,this.g=$.g,this.b=$.b,this}copySRGBToLinear($){return this.r=P6($.r),this.g=P6($.g),this.b=P6($.b),this}copyLinearToSRGB($){return this.r=x5($.r),this.g=x5($.g),this.b=x5($.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex($="srgb"){return a0.fromWorkingColorSpace(b1.copy(this),$),Math.round(B1(b1.r*255,0,255))*65536+Math.round(B1(b1.g*255,0,255))*256+Math.round(B1(b1.b*255,0,255))}getHexString($="srgb"){return("000000"+this.getHex($).toString(16)).slice(-6)}getHSL($,J=a0.workingColorSpace){a0.fromWorkingColorSpace(b1.copy(this),J);let{r:Q,g:Z,b:X}=b1,K=Math.max(Q,Z,X),Y=Math.min(Q,Z,X),W,G,H=(Y+K)/2;if(Y===K)W=0,G=0;else{let U=K-Y;switch(G=H<=0.5?U/(K+Y):U/(2-K-Y),K){case Q:W=(Z-X)/U+(Z<X?6:0);break;case Z:W=(X-Q)/U+2;break;case X:W=(Q-Z)/U+4;break}W/=6}return $.h=W,$.s=G,$.l=H,$}getRGB($,J=a0.workingColorSpace){return a0.fromWorkingColorSpace(b1.copy(this),J),$.r=b1.r,$.g=b1.g,$.b=b1.b,$}getStyle($="srgb"){a0.fromWorkingColorSpace(b1.copy(this),$);let{r:J,g:Q,b:Z}=b1;if($!=="srgb")return`color(${$} ${J.toFixed(3)} ${Q.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(J*255)},${Math.round(Q*255)},${Math.round(Z*255)})`}offsetHSL($,J,Q){return this.getHSL(d6),this.setHSL(d6.h+$,d6.s+J,d6.l+Q)}add($){return this.r+=$.r,this.g+=$.g,this.b+=$.b,this}addColors($,J){return this.r=$.r+J.r,this.g=$.g+J.g,this.b=$.b+J.b,this}addScalar($){return this.r+=$,this.g+=$,this.b+=$,this}sub($){return this.r=Math.max(0,this.r-$.r),this.g=Math.max(0,this.g-$.g),this.b=Math.max(0,this.b-$.b),this}multiply($){return this.r*=$.r,this.g*=$.g,this.b*=$.b,this}multiplyScalar($){return this.r*=$,this.g*=$,this.b*=$,this}lerp($,J){return this.r+=($.r-this.r)*J,this.g+=($.g-this.g)*J,this.b+=($.b-this.b)*J,this}lerpColors($,J,Q){return this.r=$.r+(J.r-$.r)*Q,this.g=$.g+(J.g-$.g)*Q,this.b=$.b+(J.b-$.b)*Q,this}lerpHSL($,J){this.getHSL(d6),$.getHSL(s8);let Q=q8(d6.h,s8.h,J),Z=q8(d6.s,s8.s,J),X=q8(d6.l,s8.l,J);return this.setHSL(Q,Z,X),this}setFromVector3($){return this.r=$.x,this.g=$.y,this.b=$.z,this}applyMatrix3($){let J=this.r,Q=this.g,Z=this.b,X=$.elements;return this.r=X[0]*J+X[3]*Q+X[6]*Z,this.g=X[1]*J+X[4]*Q+X[7]*Z,this.b=X[2]*J+X[5]*Q+X[8]*Z,this}equals($){return $.r===this.r&&$.g===this.g&&$.b===this.b}fromArray($,J=0){return this.r=$[J],this.g=$[J+1],this.b=$[J+2],this}toArray($=[],J=0){return $[J]=this.r,$[J+1]=this.g,$[J+2]=this.b,$}fromBufferAttribute($,J){return this.r=$.getX(J),this.g=$.getY(J),this.b=$.getZ(J),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var b1=new N0;N0.NAMES=vJ;var uZ=0;class i6 extends n6{static get type(){return"Material"}get type(){return this.constructor.type}set type($){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:uZ++}),this.uuid=H5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new N0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest($){if(this._alphaTest>0!==$>0)this.version++;this._alphaTest=$}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues($){if($===void 0)return;for(let J in $){let Q=$[J];if(Q===void 0){console.warn(`THREE.Material: parameter '${J}' has value of undefined.`);continue}let Z=this[J];if(Z===void 0){console.warn(`THREE.Material: '${J}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(Q);else if(Z&&Z.isVector3&&(Q&&Q.isVector3))Z.copy(Q);else this[J]=Q}}toJSON($){let J=$===void 0||typeof $==="string";if(J)$={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON($).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON($).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON($).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON($).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON($).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON($).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON($).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON($).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON($).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON($).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON($).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON($).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON($).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON($).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON($).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON($).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON($).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON($).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON($).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON($).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON($).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON($).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON($).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON($).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function Z(X){let K=[];for(let Y in X){let W=X[Y];delete W.metadata,K.push(W)}return K}if(J){let X=Z($.textures),K=Z($.images);if(X.length>0)Q.textures=X;if(K.length>0)Q.images=K}return Q}clone(){return new this.constructor().copy(this)}copy($){this.name=$.name,this.blending=$.blending,this.side=$.side,this.vertexColors=$.vertexColors,this.opacity=$.opacity,this.transparent=$.transparent,this.blendSrc=$.blendSrc,this.blendDst=$.blendDst,this.blendEquation=$.blendEquation,this.blendSrcAlpha=$.blendSrcAlpha,this.blendDstAlpha=$.blendDstAlpha,this.blendEquationAlpha=$.blendEquationAlpha,this.blendColor.copy($.blendColor),this.blendAlpha=$.blendAlpha,this.depthFunc=$.depthFunc,this.depthTest=$.depthTest,this.depthWrite=$.depthWrite,this.stencilWriteMask=$.stencilWriteMask,this.stencilFunc=$.stencilFunc,this.stencilRef=$.stencilRef,this.stencilFuncMask=$.stencilFuncMask,this.stencilFail=$.stencilFail,this.stencilZFail=$.stencilZFail,this.stencilZPass=$.stencilZPass,this.stencilWrite=$.stencilWrite;let J=$.clippingPlanes,Q=null;if(J!==null){let Z=J.length;Q=Array(Z);for(let X=0;X!==Z;++X)Q[X]=J[X].clone()}return this.clippingPlanes=Q,this.clipIntersection=$.clipIntersection,this.clipShadows=$.clipShadows,this.shadowSide=$.shadowSide,this.colorWrite=$.colorWrite,this.precision=$.precision,this.polygonOffset=$.polygonOffset,this.polygonOffsetFactor=$.polygonOffsetFactor,this.polygonOffsetUnits=$.polygonOffsetUnits,this.dithering=$.dithering,this.alphaTest=$.alphaTest,this.alphaHash=$.alphaHash,this.alphaToCoverage=$.alphaToCoverage,this.premultipliedAlpha=$.premultipliedAlpha,this.forceSinglePass=$.forceSinglePass,this.visible=$.visible,this.toneMapped=$.toneMapped,this.userData=JSON.parse(JSON.stringify($.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate($){if($===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class S6 extends i6{static get type(){return"MeshBasicMaterial"}constructor($){super();this.isMeshBasicMaterial=!0,this.color=new N0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s1,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.specularMap=$.specularMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.combine=$.combine,this.reflectivity=$.reflectivity,this.refractionRatio=$.refractionRatio,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.fog=$.fog,this}}var E1=new _,a8=new o;class I1{constructor($,J,Q=!1){if(Array.isArray($))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=$,this.itemSize=J,this.count=$!==void 0?$.length/J:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate($){if($===!0)this.version++}setUsage($){return this.usage=$,this}addUpdateRange($,J){this.updateRanges.push({start:$,count:J})}clearUpdateRanges(){this.updateRanges.length=0}copy($){return this.name=$.name,this.array=new $.array.constructor($.array),this.itemSize=$.itemSize,this.count=$.count,this.normalized=$.normalized,this.usage=$.usage,this.gpuType=$.gpuType,this}copyAt($,J,Q){$*=this.itemSize,Q*=J.itemSize;for(let Z=0,X=this.itemSize;Z<X;Z++)this.array[$+Z]=J.array[Q+Z];return this}copyArray($){return this.array.set($),this}applyMatrix3($){if(this.itemSize===2)for(let J=0,Q=this.count;J<Q;J++)a8.fromBufferAttribute(this,J),a8.applyMatrix3($),this.setXY(J,a8.x,a8.y);else if(this.itemSize===3)for(let J=0,Q=this.count;J<Q;J++)E1.fromBufferAttribute(this,J),E1.applyMatrix3($),this.setXYZ(J,E1.x,E1.y,E1.z);return this}applyMatrix4($){for(let J=0,Q=this.count;J<Q;J++)E1.fromBufferAttribute(this,J),E1.applyMatrix4($),this.setXYZ(J,E1.x,E1.y,E1.z);return this}applyNormalMatrix($){for(let J=0,Q=this.count;J<Q;J++)E1.fromBufferAttribute(this,J),E1.applyNormalMatrix($),this.setXYZ(J,E1.x,E1.y,E1.z);return this}transformDirection($){for(let J=0,Q=this.count;J<Q;J++)E1.fromBufferAttribute(this,J),E1.transformDirection($),this.setXYZ(J,E1.x,E1.y,E1.z);return this}set($,J=0){return this.array.set($,J),this}getComponent($,J){let Q=this.array[$*this.itemSize+J];if(this.normalized)Q=P5(Q,this.array);return Q}setComponent($,J,Q){if(this.normalized)Q=g1(Q,this.array);return this.array[$*this.itemSize+J]=Q,this}getX($){let J=this.array[$*this.itemSize];if(this.normalized)J=P5(J,this.array);return J}setX($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize]=J,this}getY($){let J=this.array[$*this.itemSize+1];if(this.normalized)J=P5(J,this.array);return J}setY($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+1]=J,this}getZ($){let J=this.array[$*this.itemSize+2];if(this.normalized)J=P5(J,this.array);return J}setZ($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+2]=J,this}getW($){let J=this.array[$*this.itemSize+3];if(this.normalized)J=P5(J,this.array);return J}setW($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+3]=J,this}setXY($,J,Q){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this}setXYZ($,J,Q,Z){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array),Z=g1(Z,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this}setXYZW($,J,Q,Z,X){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array),Z=g1(Z,this.array),X=g1(X,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this.array[$+3]=X,this}onUpload($){return this.onUploadCallback=$,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let $={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")$.name=this.name;if(this.usage!==35044)$.usage=this.usage;return $}}class p9 extends I1{constructor($,J,Q){super(new Uint16Array($),J,Q)}}class g9 extends I1{constructor($,J,Q){super(new Uint32Array($),J,Q)}}class o0 extends I1{constructor($,J,Q){super(new Float32Array($),J,Q)}}var lZ=0,J6=new $1,N9=new _1,k5=new _,o1=new h5,K8=new h5,w1=new _;class q1 extends n6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lZ++}),this.uuid=H5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex($){if(Array.isArray($))this.index=new((jJ($))?g9:p9)($,1);else this.index=$;return this}setIndirect($){return this.indirect=$,this}getIndirect(){return this.indirect}getAttribute($){return this.attributes[$]}setAttribute($,J){return this.attributes[$]=J,this}deleteAttribute($){return delete this.attributes[$],this}hasAttribute($){return this.attributes[$]!==void 0}addGroup($,J,Q=0){this.groups.push({start:$,count:J,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange($,J){this.drawRange.start=$,this.drawRange.count=J}applyMatrix4($){let J=this.attributes.position;if(J!==void 0)J.applyMatrix4($),J.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let X=new l0().getNormalMatrix($);Q.applyNormalMatrix(X),Q.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection($),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion($){return J6.makeRotationFromQuaternion($),this.applyMatrix4(J6),this}rotateX($){return J6.makeRotationX($),this.applyMatrix4(J6),this}rotateY($){return J6.makeRotationY($),this.applyMatrix4(J6),this}rotateZ($){return J6.makeRotationZ($),this.applyMatrix4(J6),this}translate($,J,Q){return J6.makeTranslation($,J,Q),this.applyMatrix4(J6),this}scale($,J,Q){return J6.makeScale($,J,Q),this.applyMatrix4(J6),this}lookAt($){return N9.lookAt($),N9.updateMatrix(),this.applyMatrix4(N9.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(k5).negate(),this.translate(k5.x,k5.y,k5.z),this}setFromPoints($){let J=this.getAttribute("position");if(J===void 0){let Q=[];for(let Z=0,X=$.length;Z<X;Z++){let K=$[Z];Q.push(K.x,K.y,K.z||0)}this.setAttribute("position",new o0(Q,3))}else{for(let Q=0,Z=J.count;Q<Z;Q++){let X=$[Q];J.setXYZ(Q,X.x,X.y,X.z||0)}if($.length>J.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");J.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new h5;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if($!==void 0){if(this.boundingBox.setFromBufferAttribute($),J)for(let Q=0,Z=J.length;Q<Z;Q++){let X=J[Q];if(o1.setFromBufferAttribute(X),this.morphTargetsRelative)w1.addVectors(this.boundingBox.min,o1.min),this.boundingBox.expandByPoint(w1),w1.addVectors(this.boundingBox.max,o1.max),this.boundingBox.expandByPoint(w1);else this.boundingBox.expandByPoint(o1.min),this.boundingBox.expandByPoint(o1.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new p5;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if($){let Q=this.boundingSphere.center;if(o1.setFromBufferAttribute($),J)for(let X=0,K=J.length;X<K;X++){let Y=J[X];if(K8.setFromBufferAttribute(Y),this.morphTargetsRelative)w1.addVectors(o1.min,K8.min),o1.expandByPoint(w1),w1.addVectors(o1.max,K8.max),o1.expandByPoint(w1);else o1.expandByPoint(K8.min),o1.expandByPoint(K8.max)}o1.getCenter(Q);let Z=0;for(let X=0,K=$.count;X<K;X++)w1.fromBufferAttribute($,X),Z=Math.max(Z,Q.distanceToSquared(w1));if(J)for(let X=0,K=J.length;X<K;X++){let Y=J[X],W=this.morphTargetsRelative;for(let G=0,H=Y.count;G<H;G++){if(w1.fromBufferAttribute(Y,G),W)k5.fromBufferAttribute($,G),w1.add(k5);Z=Math.max(Z,Q.distanceToSquared(w1))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let $=this.index,J=this.attributes;if($===null||J.position===void 0||J.normal===void 0||J.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:Z,uv:X}=J;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new I1(new Float32Array(4*Q.count),4));let K=this.getAttribute("tangent"),Y=[],W=[];for(let w=0;w<Q.count;w++)Y[w]=new _,W[w]=new _;let G=new _,H=new _,U=new _,q=new o,V=new o,F=new o,M=new _,z=new _;function N(w,x,B){G.fromBufferAttribute(Q,w),H.fromBufferAttribute(Q,x),U.fromBufferAttribute(Q,B),q.fromBufferAttribute(X,w),V.fromBufferAttribute(X,x),F.fromBufferAttribute(X,B),H.sub(G),U.sub(G),V.sub(q),F.sub(q);let O=1/(V.x*F.y-F.x*V.y);if(!isFinite(O))return;M.copy(H).multiplyScalar(F.y).addScaledVector(U,-V.y).multiplyScalar(O),z.copy(U).multiplyScalar(V.x).addScaledVector(H,-F.x).multiplyScalar(O),Y[w].add(M),Y[x].add(M),Y[B].add(M),W[w].add(z),W[x].add(z),W[B].add(z)}let D=this.groups;if(D.length===0)D=[{start:0,count:$.count}];for(let w=0,x=D.length;w<x;++w){let B=D[w],O=B.start,I=B.count;for(let y=O,f=O+I;y<f;y+=3)N($.getX(y+0),$.getX(y+1),$.getX(y+2))}let C=new _,R=new _,A=new _,S=new _;function k(w){A.fromBufferAttribute(Z,w),S.copy(A);let x=Y[w];C.copy(x),C.sub(A.multiplyScalar(A.dot(x))).normalize(),R.crossVectors(S,x);let O=R.dot(W[w])<0?-1:1;K.setXYZW(w,C.x,C.y,C.z,O)}for(let w=0,x=D.length;w<x;++w){let B=D[w],O=B.start,I=B.count;for(let y=O,f=O+I;y<f;y+=3)k($.getX(y+0)),k($.getX(y+1)),k($.getX(y+2))}}computeVertexNormals(){let $=this.index,J=this.getAttribute("position");if(J!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new I1(new Float32Array(J.count*3),3),this.setAttribute("normal",Q);else for(let q=0,V=Q.count;q<V;q++)Q.setXYZ(q,0,0,0);let Z=new _,X=new _,K=new _,Y=new _,W=new _,G=new _,H=new _,U=new _;if($)for(let q=0,V=$.count;q<V;q+=3){let F=$.getX(q+0),M=$.getX(q+1),z=$.getX(q+2);Z.fromBufferAttribute(J,F),X.fromBufferAttribute(J,M),K.fromBufferAttribute(J,z),H.subVectors(K,X),U.subVectors(Z,X),H.cross(U),Y.fromBufferAttribute(Q,F),W.fromBufferAttribute(Q,M),G.fromBufferAttribute(Q,z),Y.add(H),W.add(H),G.add(H),Q.setXYZ(F,Y.x,Y.y,Y.z),Q.setXYZ(M,W.x,W.y,W.z),Q.setXYZ(z,G.x,G.y,G.z)}else for(let q=0,V=J.count;q<V;q+=3)Z.fromBufferAttribute(J,q+0),X.fromBufferAttribute(J,q+1),K.fromBufferAttribute(J,q+2),H.subVectors(K,X),U.subVectors(Z,X),H.cross(U),Q.setXYZ(q+0,H.x,H.y,H.z),Q.setXYZ(q+1,H.x,H.y,H.z),Q.setXYZ(q+2,H.x,H.y,H.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let $=this.attributes.normal;for(let J=0,Q=$.count;J<Q;J++)w1.fromBufferAttribute($,J),w1.normalize(),$.setXYZ(J,w1.x,w1.y,w1.z)}toNonIndexed(){function $(Y,W){let{array:G,itemSize:H,normalized:U}=Y,q=new G.constructor(W.length*H),V=0,F=0;for(let M=0,z=W.length;M<z;M++){if(Y.isInterleavedBufferAttribute)V=W[M]*Y.data.stride+Y.offset;else V=W[M]*H;for(let N=0;N<H;N++)q[F++]=G[V++]}return new I1(q,H,U)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let J=new q1,Q=this.index.array,Z=this.attributes;for(let Y in Z){let W=Z[Y],G=$(W,Q);J.setAttribute(Y,G)}let X=this.morphAttributes;for(let Y in X){let W=[],G=X[Y];for(let H=0,U=G.length;H<U;H++){let q=G[H],V=$(q,Q);W.push(V)}J.morphAttributes[Y]=W}J.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let Y=0,W=K.length;Y<W;Y++){let G=K[Y];J.addGroup(G.start,G.count,G.materialIndex)}return J}toJSON(){let $={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(Object.keys(this.userData).length>0)$.userData=this.userData;if(this.parameters!==void 0){let W=this.parameters;for(let G in W)if(W[G]!==void 0)$[G]=W[G];return $}$.data={attributes:{}};let J=this.index;if(J!==null)$.data.index={type:J.array.constructor.name,array:Array.prototype.slice.call(J.array)};let Q=this.attributes;for(let W in Q){let G=Q[W];$.data.attributes[W]=G.toJSON($.data)}let Z={},X=!1;for(let W in this.morphAttributes){let G=this.morphAttributes[W],H=[];for(let U=0,q=G.length;U<q;U++){let V=G[U];H.push(V.toJSON($.data))}if(H.length>0)Z[W]=H,X=!0}if(X)$.data.morphAttributes=Z,$.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)$.data.groups=JSON.parse(JSON.stringify(K));let Y=this.boundingSphere;if(Y!==null)$.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return $}clone(){return new this.constructor().copy(this)}copy($){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let J={};this.name=$.name;let Q=$.index;if(Q!==null)this.setIndex(Q.clone(J));let Z=$.attributes;for(let G in Z){let H=Z[G];this.setAttribute(G,H.clone(J))}let X=$.morphAttributes;for(let G in X){let H=[],U=X[G];for(let q=0,V=U.length;q<V;q++)H.push(U[q].clone(J));this.morphAttributes[G]=H}this.morphTargetsRelative=$.morphTargetsRelative;let K=$.groups;for(let G=0,H=K.length;G<H;G++){let U=K[G];this.addGroup(U.start,U.count,U.materialIndex)}let Y=$.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let W=$.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=$.drawRange.start,this.drawRange.count=$.drawRange.count,this.userData=$.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var w$=new $1,$5=new g5,r8=new p5,I$=new _,t8=new _,e8=new _,$7=new _,D9=new _,J7=new _,T$=new _,Q7=new _;class x0 extends _1{constructor($=new q1,J=new S6){super();this.isMesh=!0,this.type="Mesh",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){if(super.copy($,J),$.morphTargetInfluences!==void 0)this.morphTargetInfluences=$.morphTargetInfluences.slice();if($.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},$.morphTargetDictionary);return this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Z.length;X<K;X++){let Y=Z[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=X}}}}getVertexPosition($,J){let Q=this.geometry,Z=Q.attributes.position,X=Q.morphAttributes.position,K=Q.morphTargetsRelative;J.fromBufferAttribute(Z,$);let Y=this.morphTargetInfluences;if(X&&Y){J7.set(0,0,0);for(let W=0,G=X.length;W<G;W++){let H=Y[W],U=X[W];if(H===0)continue;if(D9.fromBufferAttribute(U,$),K)J7.addScaledVector(D9,H);else J7.addScaledVector(D9.sub(J),H)}J.add(J7)}return J}raycast($,J){let Q=this.geometry,Z=this.material,X=this.matrixWorld;if(Z===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(r8.copy(Q.boundingSphere),r8.applyMatrix4(X),$5.copy($.ray).recast($.near),r8.containsPoint($5.origin)===!1){if($5.intersectSphere(r8,I$)===null)return;if($5.origin.distanceToSquared(I$)>($.far-$.near)**2)return}if(w$.copy(X).invert(),$5.copy($.ray).applyMatrix4(w$),Q.boundingBox!==null){if($5.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections($,J,$5)}_computeIntersections($,J,Q){let Z,X=this.geometry,K=this.material,Y=X.index,W=X.attributes.position,G=X.attributes.uv,H=X.attributes.uv1,U=X.attributes.normal,q=X.groups,V=X.drawRange;if(Y!==null)if(Array.isArray(K))for(let F=0,M=q.length;F<M;F++){let z=q[F],N=K[z.materialIndex],D=Math.max(z.start,V.start),C=Math.min(Y.count,Math.min(z.start+z.count,V.start+V.count));for(let R=D,A=C;R<A;R+=3){let S=Y.getX(R),k=Y.getX(R+1),w=Y.getX(R+2);if(Z=Z7(this,N,$,Q,G,H,U,S,k,w),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=z.materialIndex,J.push(Z)}}else{let F=Math.max(0,V.start),M=Math.min(Y.count,V.start+V.count);for(let z=F,N=M;z<N;z+=3){let D=Y.getX(z),C=Y.getX(z+1),R=Y.getX(z+2);if(Z=Z7(this,K,$,Q,G,H,U,D,C,R),Z)Z.faceIndex=Math.floor(z/3),J.push(Z)}}else if(W!==void 0)if(Array.isArray(K))for(let F=0,M=q.length;F<M;F++){let z=q[F],N=K[z.materialIndex],D=Math.max(z.start,V.start),C=Math.min(W.count,Math.min(z.start+z.count,V.start+V.count));for(let R=D,A=C;R<A;R+=3){let S=R,k=R+1,w=R+2;if(Z=Z7(this,N,$,Q,G,H,U,S,k,w),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=z.materialIndex,J.push(Z)}}else{let F=Math.max(0,V.start),M=Math.min(W.count,V.start+V.count);for(let z=F,N=M;z<N;z+=3){let D=z,C=z+1,R=z+2;if(Z=Z7(this,K,$,Q,G,H,U,D,C,R),Z)Z.faceIndex=Math.floor(z/3),J.push(Z)}}}}function dZ($,J,Q,Z,X,K,Y,W){let G;if(J.side===1)G=Z.intersectTriangle(Y,K,X,!0,W);else G=Z.intersectTriangle(X,K,Y,J.side===0,W);if(G===null)return null;Q7.copy(W),Q7.applyMatrix4($.matrixWorld);let H=Q.ray.origin.distanceTo(Q7);if(H<Q.near||H>Q.far)return null;return{distance:H,point:Q7.clone(),object:$}}function Z7($,J,Q,Z,X,K,Y,W,G,H){$.getVertexPosition(W,t8),$.getVertexPosition(G,e8),$.getVertexPosition(H,$7);let U=dZ($,J,Q,Z,t8,e8,$7,T$);if(U){let q=new _;if(q6.getBarycoord(T$,t8,e8,$7,q),X)U.uv=q6.getInterpolatedAttribute(X,W,G,H,q,new o);if(K)U.uv1=q6.getInterpolatedAttribute(K,W,G,H,q,new o);if(Y){if(U.normal=q6.getInterpolatedAttribute(Y,W,G,H,q,new _),U.normal.dot(Z.direction)>0)U.normal.multiplyScalar(-1)}let V={a:W,b:G,c:H,normal:new _,materialIndex:0};q6.getNormal(t8,e8,$7,V.normal),U.face=V,U.barycoord=q}return U}class O1 extends q1{constructor($=1,J=1,Q=1,Z=1,X=1,K=1){super();this.type="BoxGeometry",this.parameters={width:$,height:J,depth:Q,widthSegments:Z,heightSegments:X,depthSegments:K};let Y=this;Z=Math.floor(Z),X=Math.floor(X),K=Math.floor(K);let W=[],G=[],H=[],U=[],q=0,V=0;F("z","y","x",-1,-1,Q,J,$,K,X,0),F("z","y","x",1,-1,Q,J,-$,K,X,1),F("x","z","y",1,1,$,Q,J,Z,K,2),F("x","z","y",1,-1,$,Q,-J,Z,K,3),F("x","y","z",1,-1,$,J,Q,Z,X,4),F("x","y","z",-1,-1,$,J,-Q,Z,X,5),this.setIndex(W),this.setAttribute("position",new o0(G,3)),this.setAttribute("normal",new o0(H,3)),this.setAttribute("uv",new o0(U,2));function F(M,z,N,D,C,R,A,S,k,w,x){let B=R/k,O=A/w,I=R/2,y=A/2,f=S/2,h=k+1,m=w+1,d=0,a=0,g=new _;for(let W0=0;W0<m;W0++){let t=W0*O-y;for(let G0=0;G0<h;G0++){let E0=G0*B-I;g[M]=E0*D,g[z]=t*C,g[N]=f,G.push(g.x,g.y,g.z),g[M]=0,g[z]=0,g[N]=S>0?1:-1,H.push(g.x,g.y,g.z),U.push(G0/k),U.push(1-W0/w),d+=1}}for(let W0=0;W0<w;W0++)for(let t=0;t<k;t++){let G0=q+t+h*W0,E0=q+t+h*(W0+1),c=q+(t+1)+h*(W0+1),J0=q+(t+1)+h*W0;W.push(G0,E0,J0),W.push(E0,c,J0),a+=6}Y.addGroup(V,a,x),V+=a,q+=d}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new O1($.width,$.height,$.depth,$.widthSegments,$.heightSegments,$.depthSegments)}}function y5($){let J={};for(let Q in $){J[Q]={};for(let Z in $[Q]){let X=$[Q][Z];if(X&&(X.isColor||X.isMatrix3||X.isMatrix4||X.isVector2||X.isVector3||X.isVector4||X.isTexture||X.isQuaternion))if(X.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),J[Q][Z]=null;else J[Q][Z]=X.clone();else if(Array.isArray(X))J[Q][Z]=X.slice();else J[Q][Z]=X}}return J}function m1($){let J={};for(let Q=0;Q<$.length;Q++){let Z=y5($[Q]);for(let X in Z)J[X]=Z[X]}return J}function cZ($){let J=[];for(let Q=0;Q<$.length;Q++)J.push($[Q].clone());return J}function fJ($){let J=$.getRenderTarget();if(J===null)return $.outputColorSpace;if(J.isXRRenderTarget===!0)return J.texture.colorSpace;return a0.workingColorSpace}var u1={clone:y5,merge:m1},nZ=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iZ=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class G1 extends i6{static get type(){return"ShaderMaterial"}constructor($){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nZ,this.fragmentShader=iZ,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,$!==void 0)this.setValues($)}copy($){return super.copy($),this.fragmentShader=$.fragmentShader,this.vertexShader=$.vertexShader,this.uniforms=y5($.uniforms),this.uniformsGroups=cZ($.uniformsGroups),this.defines=Object.assign({},$.defines),this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.fog=$.fog,this.lights=$.lights,this.clipping=$.clipping,this.extensions=Object.assign({},$.extensions),this.glslVersion=$.glslVersion,this}toJSON($){let J=super.toJSON($);J.glslVersion=this.glslVersion,J.uniforms={};for(let Z in this.uniforms){let K=this.uniforms[Z].value;if(K&&K.isTexture)J.uniforms[Z]={type:"t",value:K.toJSON($).uuid};else if(K&&K.isColor)J.uniforms[Z]={type:"c",value:K.getHex()};else if(K&&K.isVector2)J.uniforms[Z]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)J.uniforms[Z]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)J.uniforms[Z]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)J.uniforms[Z]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)J.uniforms[Z]={type:"m4",value:K.toArray()};else J.uniforms[Z]={value:K}}if(Object.keys(this.defines).length>0)J.defines=this.defines;J.vertexShader=this.vertexShader,J.fragmentShader=this.fragmentShader,J.lights=this.lights,J.clipping=this.clipping;let Q={};for(let Z in this.extensions)if(this.extensions[Z]===!0)Q[Z]=!0;if(Object.keys(Q).length>0)J.extensions=Q;return J}}class m9 extends _1{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $1,this.projectionMatrix=new $1,this.projectionMatrixInverse=new $1,this.coordinateSystem=2000}copy($,J){return super.copy($,J),this.matrixWorldInverse.copy($.matrixWorldInverse),this.projectionMatrix.copy($.projectionMatrix),this.projectionMatrixInverse.copy($.projectionMatrixInverse),this.coordinateSystem=$.coordinateSystem,this}getWorldDirection($){return super.getWorldDirection($).negate()}updateMatrixWorld($){super.updateMatrixWorld($),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix($,J){super.updateWorldMatrix($,J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var c6=new _,P$=new o,S$=new o;class S1 extends m9{constructor($=50,J=1,Q=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=$,this.zoom=1,this.near=Q,this.far=Z,this.focus=10,this.aspect=J,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.fov=$.fov,this.zoom=$.zoom,this.near=$.near,this.far=$.far,this.focus=$.focus,this.aspect=$.aspect,this.view=$.view===null?null:Object.assign({},$.view),this.filmGauge=$.filmGauge,this.filmOffset=$.filmOffset,this}setFocalLength($){let J=0.5*this.getFilmHeight()/$;this.fov=M8*2*Math.atan(J),this.updateProjectionMatrix()}getFocalLength(){let $=Math.tan(U8*0.5*this.fov);return 0.5*this.getFilmHeight()/$}getEffectiveFOV(){return M8*2*Math.atan(Math.tan(U8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds($,J,Q){c6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),J.set(c6.x,c6.y).multiplyScalar(-$/c6.z),c6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(c6.x,c6.y).multiplyScalar(-$/c6.z)}getViewSize($,J){return this.getViewBounds($,P$,S$),J.subVectors(S$,P$)}setViewOffset($,J,Q,Z,X,K){if(this.aspect=$/J,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=X,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=this.near,J=$*Math.tan(U8*0.5*this.fov)/this.zoom,Q=2*J,Z=this.aspect*Q,X=-0.5*Z,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:G}=K;X+=K.offsetX*Z/W,J-=K.offsetY*Q/G,Z*=K.width/W,Q*=K.height/G}let Y=this.filmOffset;if(Y!==0)X+=$*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(X,X+Z,J,J-Q,$,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.fov=this.fov,J.object.zoom=this.zoom,J.object.near=this.near,J.object.far=this.far,J.object.focus=this.focus,J.object.aspect=this.aspect,this.view!==null)J.object.view=Object.assign({},this.view);return J.object.filmGauge=this.filmGauge,J.object.filmOffset=this.filmOffset,J}}var w5=-90,I5=1;class hJ extends _1{constructor($,J,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new S1(w5,I5,$,J);Z.layers=this.layers,this.add(Z);let X=new S1(w5,I5,$,J);X.layers=this.layers,this.add(X);let K=new S1(w5,I5,$,J);K.layers=this.layers,this.add(K);let Y=new S1(w5,I5,$,J);Y.layers=this.layers,this.add(Y);let W=new S1(w5,I5,$,J);W.layers=this.layers,this.add(W);let G=new S1(w5,I5,$,J);G.layers=this.layers,this.add(G)}updateCoordinateSystem(){let $=this.coordinateSystem,J=this.children.concat(),[Q,Z,X,K,Y,W]=J;for(let G of J)this.remove(G);if($===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),X.up.set(0,0,-1),X.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if($===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),X.up.set(0,0,1),X.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+$);for(let G of J)this.add(G),G.updateMatrixWorld()}update($,J){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==$.coordinateSystem)this.coordinateSystem=$.coordinateSystem,this.updateCoordinateSystem();let[X,K,Y,W,G,H]=this.children,U=$.getRenderTarget(),q=$.getActiveCubeFace(),V=$.getActiveMipmapLevel(),F=$.xr.enabled;$.xr.enabled=!1;let M=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,$.setRenderTarget(Q,0,Z),$.render(J,X),$.setRenderTarget(Q,1,Z),$.render(J,K),$.setRenderTarget(Q,2,Z),$.render(J,Y),$.setRenderTarget(Q,3,Z),$.render(J,W),$.setRenderTarget(Q,4,Z),$.render(J,G),Q.texture.generateMipmaps=M,$.setRenderTarget(Q,5,Z),$.render(J,H),$.setRenderTarget(U,q,V),$.xr.enabled=F,Q.texture.needsPMREMUpdate=!0}}class u9 extends j1{constructor($,J,Q,Z,X,K,Y,W,G,H){$=$!==void 0?$:[],J=J!==void 0?J:301;super($,J,Q,Z,X,K,Y,W,G,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images($){this.image=$}}class pJ extends v1{constructor($=1,J={}){super($,$,J);this.isWebGLCubeRenderTarget=!0;let Q={width:$,height:$,depth:1},Z=[Q,Q,Q,Q,Q,Q];this.texture=new u9(Z,J.mapping,J.wrapS,J.wrapT,J.magFilter,J.minFilter,J.format,J.type,J.anisotropy,J.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=J.generateMipmaps!==void 0?J.generateMipmaps:!1,this.texture.minFilter=J.minFilter!==void 0?J.minFilter:1006}fromEquirectangularTexture($,J){this.texture.type=J.type,this.texture.colorSpace=J.colorSpace,this.texture.generateMipmaps=J.generateMipmaps,this.texture.minFilter=J.minFilter,this.texture.magFilter=J.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new O1(5,5,5),X=new G1({name:"CubemapFromEquirect",uniforms:y5(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});X.uniforms.tEquirect.value=J;let K=new x0(Z,X),Y=J.minFilter;if(J.minFilter===1008)J.minFilter=1006;return new hJ(1,10,this).update($,K),J.minFilter=Y,K.geometry.dispose(),K.material.dispose(),this}clear($,J,Q,Z){let X=$.getRenderTarget();for(let K=0;K<6;K++)$.setRenderTarget(this,K),$.clear(J,Q,Z);$.setRenderTarget(X)}}var M9=new _,oZ=new _,sZ=new l0;class Q6{constructor($=new _(1,0,0),J=0){this.isPlane=!0,this.normal=$,this.constant=J}set($,J){return this.normal.copy($),this.constant=J,this}setComponents($,J,Q,Z){return this.normal.set($,J,Q),this.constant=Z,this}setFromNormalAndCoplanarPoint($,J){return this.normal.copy($),this.constant=-J.dot(this.normal),this}setFromCoplanarPoints($,J,Q){let Z=M9.subVectors(Q,J).cross(oZ.subVectors($,J)).normalize();return this.setFromNormalAndCoplanarPoint(Z,$),this}copy($){return this.normal.copy($.normal),this.constant=$.constant,this}normalize(){let $=1/this.normal.length();return this.normal.multiplyScalar($),this.constant*=$,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint($){return this.normal.dot($)+this.constant}distanceToSphere($){return this.distanceToPoint($.center)-$.radius}projectPoint($,J){return J.copy($).addScaledVector(this.normal,-this.distanceToPoint($))}intersectLine($,J){let Q=$.delta(M9),Z=this.normal.dot(Q);if(Z===0){if(this.distanceToPoint($.start)===0)return J.copy($.start);return null}let X=-($.start.dot(this.normal)+this.constant)/Z;if(X<0||X>1)return null;return J.copy($.start).addScaledVector(Q,X)}intersectsLine($){let J=this.distanceToPoint($.start),Q=this.distanceToPoint($.end);return J<0&&Q>0||Q<0&&J>0}intersectsBox($){return $.intersectsPlane(this)}intersectsSphere($){return $.intersectsPlane(this)}coplanarPoint($){return $.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4($,J){let Q=J||sZ.getNormalMatrix($),Z=this.coplanarPoint(M9).applyMatrix4($),X=this.normal.applyMatrix3(Q).normalize();return this.constant=-Z.dot(X),this}translate($){return this.constant-=$.dot(this.normal),this}equals($){return $.normal.equals(this.normal)&&$.constant===this.constant}clone(){return new this.constructor().copy(this)}}var J5=new p5,X7=new _;class _7{constructor($=new Q6,J=new Q6,Q=new Q6,Z=new Q6,X=new Q6,K=new Q6){this.planes=[$,J,Q,Z,X,K]}set($,J,Q,Z,X,K){let Y=this.planes;return Y[0].copy($),Y[1].copy(J),Y[2].copy(Q),Y[3].copy(Z),Y[4].copy(X),Y[5].copy(K),this}copy($){let J=this.planes;for(let Q=0;Q<6;Q++)J[Q].copy($.planes[Q]);return this}setFromProjectionMatrix($,J=2000){let Q=this.planes,Z=$.elements,X=Z[0],K=Z[1],Y=Z[2],W=Z[3],G=Z[4],H=Z[5],U=Z[6],q=Z[7],V=Z[8],F=Z[9],M=Z[10],z=Z[11],N=Z[12],D=Z[13],C=Z[14],R=Z[15];if(Q[0].setComponents(W-X,q-G,z-V,R-N).normalize(),Q[1].setComponents(W+X,q+G,z+V,R+N).normalize(),Q[2].setComponents(W+K,q+H,z+F,R+D).normalize(),Q[3].setComponents(W-K,q-H,z-F,R-D).normalize(),Q[4].setComponents(W-Y,q-U,z-M,R-C).normalize(),J===2000)Q[5].setComponents(W+Y,q+U,z+M,R+C).normalize();else if(J===2001)Q[5].setComponents(Y,U,M,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+J);return this}intersectsObject($){if($.boundingSphere!==void 0){if($.boundingSphere===null)$.computeBoundingSphere();J5.copy($.boundingSphere).applyMatrix4($.matrixWorld)}else{let J=$.geometry;if(J.boundingSphere===null)J.computeBoundingSphere();J5.copy(J.boundingSphere).applyMatrix4($.matrixWorld)}return this.intersectsSphere(J5)}intersectsSprite($){return J5.center.set(0,0,0),J5.radius=0.7071067811865476,J5.applyMatrix4($.matrixWorld),this.intersectsSphere(J5)}intersectsSphere($){let J=this.planes,Q=$.center,Z=-$.radius;for(let X=0;X<6;X++)if(J[X].distanceToPoint(Q)<Z)return!1;return!0}intersectsBox($){let J=this.planes;for(let Q=0;Q<6;Q++){let Z=J[Q];if(X7.x=Z.normal.x>0?$.max.x:$.min.x,X7.y=Z.normal.y>0?$.max.y:$.min.y,X7.z=Z.normal.z>0?$.max.z:$.min.z,Z.distanceToPoint(X7)<0)return!1}return!0}containsPoint($){let J=this.planes;for(let Q=0;Q<6;Q++)if(J[Q].distanceToPoint($)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gJ(){let $=null,J=!1,Q=null,Z=null;function X(K,Y){Q(K,Y),Z=$.requestAnimationFrame(X)}return{start:function(){if(J===!0)return;if(Q===null)return;Z=$.requestAnimationFrame(X),J=!0},stop:function(){$.cancelAnimationFrame(Z),J=!1},setAnimationLoop:function(K){Q=K},setContext:function(K){$=K}}}function aZ($){let J=new WeakMap;function Q(W,G){let{array:H,usage:U}=W,q=H.byteLength,V=$.createBuffer();$.bindBuffer(G,V),$.bufferData(G,H,U),W.onUploadCallback();let F;if(H instanceof Float32Array)F=$.FLOAT;else if(H instanceof Uint16Array)if(W.isFloat16BufferAttribute)F=$.HALF_FLOAT;else F=$.UNSIGNED_SHORT;else if(H instanceof Int16Array)F=$.SHORT;else if(H instanceof Uint32Array)F=$.UNSIGNED_INT;else if(H instanceof Int32Array)F=$.INT;else if(H instanceof Int8Array)F=$.BYTE;else if(H instanceof Uint8Array)F=$.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)F=$.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:V,type:F,bytesPerElement:H.BYTES_PER_ELEMENT,version:W.version,size:q}}function Z(W,G,H){let{array:U,updateRanges:q}=G;if($.bindBuffer(H,W),q.length===0)$.bufferSubData(H,0,U);else{q.sort((F,M)=>F.start-M.start);let V=0;for(let F=1;F<q.length;F++){let M=q[V],z=q[F];if(z.start<=M.start+M.count+1)M.count=Math.max(M.count,z.start+z.count-M.start);else++V,q[V]=z}q.length=V+1;for(let F=0,M=q.length;F<M;F++){let z=q[F];$.bufferSubData(H,z.start*U.BYTES_PER_ELEMENT,U,z.start,z.count)}G.clearUpdateRanges()}G.onUploadCallback()}function X(W){if(W.isInterleavedBufferAttribute)W=W.data;return J.get(W)}function K(W){if(W.isInterleavedBufferAttribute)W=W.data;let G=J.get(W);if(G)$.deleteBuffer(G.buffer),J.delete(W)}function Y(W,G){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let U=J.get(W);if(!U||U.version<W.version)J.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let H=J.get(W);if(H===void 0)J.set(W,Q(W,G));else if(H.version<W.version){if(H.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(H.buffer,W,G),H.version=W.version}}return{get:X,remove:K,update:Y}}class o6 extends q1{constructor($=1,J=1,Q=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:$,height:J,widthSegments:Q,heightSegments:Z};let X=$/2,K=J/2,Y=Math.floor(Q),W=Math.floor(Z),G=Y+1,H=W+1,U=$/Y,q=J/W,V=[],F=[],M=[],z=[];for(let N=0;N<H;N++){let D=N*q-K;for(let C=0;C<G;C++){let R=C*U-X;F.push(R,-D,0),M.push(0,0,1),z.push(C/Y),z.push(1-N/W)}}for(let N=0;N<W;N++)for(let D=0;D<Y;D++){let C=D+G*N,R=D+G*(N+1),A=D+1+G*(N+1),S=D+1+G*N;V.push(C,R,S),V.push(R,A,S)}this.setIndex(V),this.setAttribute("position",new o0(F,3)),this.setAttribute("normal",new o0(M,3)),this.setAttribute("uv",new o0(z,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new o6($.width,$.height,$.widthSegments,$.heightSegments)}}var rZ=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tZ=`#ifdef USE_ALPHAHASH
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
#endif`,eZ=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$X=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZX=`#ifdef USE_AOMAP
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
#endif`,XX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KX=`#ifdef USE_BATCHING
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
#endif`,YX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UX=`#ifdef USE_IRIDESCENCE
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
#endif`,qX=`#ifdef USE_BUMPMAP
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
#endif`,VX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,OX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,EX=`#define PI 3.141592653589793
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
} // validated`,BX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_X=`vec3 transformedNormal = objectNormal;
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
#endif`,CX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wX="gl_FragColor = linearToOutputTexel( gl_FragColor );",IX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TX=`#ifdef USE_ENVMAP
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
#endif`,PX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,SX=`#ifdef USE_ENVMAP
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
#endif`,jX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xX=`#ifdef USE_ENVMAP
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
#endif`,yX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hX=`#ifdef USE_GRADIENTMAP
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
}`,pX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uX=`uniform bool receiveShadow;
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
#endif`,lX=`#ifdef USE_ENVMAP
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
#endif`,dX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oX=`PhysicalMaterial material;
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
#endif`,sX=`struct PhysicalMaterial {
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
}`,aX=`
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
#endif`,rX=`#if defined( RE_IndirectDiffuse )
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
#endif`,tX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eX=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$K=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JK=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QK=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YK=`#if defined( USE_POINTS_UV )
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
#endif`,WK=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HK=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UK=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qK=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VK=`#ifdef USE_MORPHTARGETS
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
#endif`,FK=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NK=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,DK=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RK=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OK=`#ifdef USE_NORMALMAP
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
#endif`,EK=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BK=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_K=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CK=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LK=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AK=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kK=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wK=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IK=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TK=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PK=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SK=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jK=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xK=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yK=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bK=`float getShadowMask() {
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
}`,vK=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fK=`#ifdef USE_SKINNING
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
#endif`,hK=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pK=`#ifdef USE_SKINNING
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
#endif`,gK=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mK=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uK=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lK=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dK=`#ifdef USE_TRANSMISSION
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
#endif`,cK=`#ifdef USE_TRANSMISSION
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
#endif`,nK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sK=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aK=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rK=`uniform sampler2D t2D;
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
}`,tK=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eK=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$Y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QY=`#include <common>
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
}`,ZY=`#if DEPTH_PACKING == 3200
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
}`,XY=`#define DISTANCE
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
}`,KY=`#define DISTANCE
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
}`,YY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GY=`uniform float scale;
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
}`,HY=`uniform vec3 diffuse;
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
}`,UY=`#include <common>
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
}`,qY=`uniform vec3 diffuse;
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
}`,VY=`#define LAMBERT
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
}`,FY=`#define LAMBERT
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
}`,NY=`#define MATCAP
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
}`,DY=`#define MATCAP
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
}`,MY=`#define NORMAL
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
}`,zY=`#define NORMAL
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
}`,RY=`#define PHONG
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
}`,OY=`#define PHONG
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
}`,EY=`#define STANDARD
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
}`,BY=`#define STANDARD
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
}`,_Y=`#define TOON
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
}`,CY=`#define TOON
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
}`,LY=`uniform float size;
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
}`,AY=`uniform vec3 diffuse;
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
}`,kY=`#include <common>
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
}`,wY=`uniform vec3 color;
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
}`,IY=`uniform float rotation;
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
}`,TY=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:rZ,alphahash_pars_fragment:tZ,alphamap_fragment:eZ,alphamap_pars_fragment:$X,alphatest_fragment:JX,alphatest_pars_fragment:QX,aomap_fragment:ZX,aomap_pars_fragment:XX,batching_pars_vertex:KX,batching_vertex:YX,begin_vertex:WX,beginnormal_vertex:GX,bsdfs:HX,iridescence_fragment:UX,bumpmap_pars_fragment:qX,clipping_planes_fragment:VX,clipping_planes_pars_fragment:FX,clipping_planes_pars_vertex:NX,clipping_planes_vertex:DX,color_fragment:MX,color_pars_fragment:zX,color_pars_vertex:RX,color_vertex:OX,common:EX,cube_uv_reflection_fragment:BX,defaultnormal_vertex:_X,displacementmap_pars_vertex:CX,displacementmap_vertex:LX,emissivemap_fragment:AX,emissivemap_pars_fragment:kX,colorspace_fragment:wX,colorspace_pars_fragment:IX,envmap_fragment:TX,envmap_common_pars_fragment:PX,envmap_pars_fragment:SX,envmap_pars_vertex:jX,envmap_physical_pars_fragment:lX,envmap_vertex:xX,fog_vertex:yX,fog_pars_vertex:bX,fog_fragment:vX,fog_pars_fragment:fX,gradientmap_pars_fragment:hX,lightmap_pars_fragment:pX,lights_lambert_fragment:gX,lights_lambert_pars_fragment:mX,lights_pars_begin:uX,lights_toon_fragment:dX,lights_toon_pars_fragment:cX,lights_phong_fragment:nX,lights_phong_pars_fragment:iX,lights_physical_fragment:oX,lights_physical_pars_fragment:sX,lights_fragment_begin:aX,lights_fragment_maps:rX,lights_fragment_end:tX,logdepthbuf_fragment:eX,logdepthbuf_pars_fragment:$K,logdepthbuf_pars_vertex:JK,logdepthbuf_vertex:QK,map_fragment:ZK,map_pars_fragment:XK,map_particle_fragment:KK,map_particle_pars_fragment:YK,metalnessmap_fragment:WK,metalnessmap_pars_fragment:GK,morphinstance_vertex:HK,morphcolor_vertex:UK,morphnormal_vertex:qK,morphtarget_pars_vertex:VK,morphtarget_vertex:FK,normal_fragment_begin:NK,normal_fragment_maps:DK,normal_pars_fragment:MK,normal_pars_vertex:zK,normal_vertex:RK,normalmap_pars_fragment:OK,clearcoat_normal_fragment_begin:EK,clearcoat_normal_fragment_maps:BK,clearcoat_pars_fragment:_K,iridescence_pars_fragment:CK,opaque_fragment:LK,packing:AK,premultiplied_alpha_fragment:kK,project_vertex:wK,dithering_fragment:IK,dithering_pars_fragment:TK,roughnessmap_fragment:PK,roughnessmap_pars_fragment:SK,shadowmap_pars_fragment:jK,shadowmap_pars_vertex:xK,shadowmap_vertex:yK,shadowmask_pars_fragment:bK,skinbase_vertex:vK,skinning_pars_vertex:fK,skinning_vertex:hK,skinnormal_vertex:pK,specularmap_fragment:gK,specularmap_pars_fragment:mK,tonemapping_fragment:uK,tonemapping_pars_fragment:lK,transmission_fragment:dK,transmission_pars_fragment:cK,uv_pars_fragment:nK,uv_pars_vertex:iK,uv_vertex:oK,worldpos_vertex:sK,background_vert:aK,background_frag:rK,backgroundCube_vert:tK,backgroundCube_frag:eK,cube_vert:$Y,cube_frag:JY,depth_vert:QY,depth_frag:ZY,distanceRGBA_vert:XY,distanceRGBA_frag:KY,equirect_vert:YY,equirect_frag:WY,linedashed_vert:GY,linedashed_frag:HY,meshbasic_vert:UY,meshbasic_frag:qY,meshlambert_vert:VY,meshlambert_frag:FY,meshmatcap_vert:NY,meshmatcap_frag:DY,meshnormal_vert:MY,meshnormal_frag:zY,meshphong_vert:RY,meshphong_frag:OY,meshphysical_vert:EY,meshphysical_frag:BY,meshtoon_vert:_Y,meshtoon_frag:CY,points_vert:LY,points_frag:AY,shadow_vert:kY,shadow_frag:wY,sprite_vert:IY,sprite_frag:TY},V0={common:{diffuse:{value:new N0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l0}},envmap:{envMap:{value:null},envMapRotation:{value:new l0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l0},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new N0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new N0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0},uvTransform:{value:new l0}},sprite:{diffuse:{value:new N0(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}}},R6={basic:{uniforms:m1([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:m1([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new N0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:m1([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new N0(0)},specular:{value:new N0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:m1([V0.common,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.roughnessmap,V0.metalnessmap,V0.fog,V0.lights,{emissive:{value:new N0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:m1([V0.common,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.gradientmap,V0.fog,V0.lights,{emissive:{value:new N0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:m1([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:m1([V0.points,V0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:m1([V0.common,V0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:m1([V0.common,V0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:m1([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:m1([V0.sprite,V0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new l0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:m1([V0.common,V0.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:m1([V0.lights,V0.fog,{color:{value:new N0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};R6.physical={uniforms:m1([R6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l0},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l0},sheen:{value:0},sheenColor:{value:new N0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l0},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l0},attenuationDistance:{value:0},attenuationColor:{value:new N0(0)},specularColor:{value:new N0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l0},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var K7={r:0,b:0,g:0},Q5=new s1,PY=new $1;function SY($,J,Q,Z,X,K,Y){let W=new N0(0),G=K===!0?0:1,H,U,q=null,V=0,F=null;function M(C){let R=C.isScene===!0?C.background:null;if(R&&R.isTexture)R=(C.backgroundBlurriness>0?Q:J).get(R);return R}function z(C){let R=!1,A=M(C);if(A===null)D(W,G);else if(A&&A.isColor)D(A,1),R=!0;let S=$.xr.getEnvironmentBlendMode();if(S==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(S==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if($.autoClear||R)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil)}function N(C,R){let A=M(R);if(A&&(A.isCubeTexture||A.mapping===306)){if(U===void 0)U=new x0(new O1(1,1,1),new G1({name:"BackgroundCubeMaterial",uniforms:y5(R6.backgroundCube.uniforms),vertexShader:R6.backgroundCube.vertexShader,fragmentShader:R6.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(S,k,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(U);if(Q5.copy(R.backgroundRotation),Q5.x*=-1,Q5.y*=-1,Q5.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1)Q5.y*=-1,Q5.z*=-1;if(U.material.uniforms.envMap.value=A,U.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,U.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(PY.makeRotationFromEuler(Q5)),U.material.toneMapped=a0.getTransfer(A.colorSpace)!=="srgb",q!==A||V!==A.version||F!==$.toneMapping)U.material.needsUpdate=!0,q=A,V=A.version,F=$.toneMapping;U.layers.enableAll(),C.unshift(U,U.geometry,U.material,0,0,null)}else if(A&&A.isTexture){if(H===void 0)H=new x0(new o6(2,2),new G1({name:"BackgroundMaterial",uniforms:y5(R6.background.uniforms),vertexShader:R6.background.vertexShader,fragmentShader:R6.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(H);if(H.material.uniforms.t2D.value=A,H.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,H.material.toneMapped=a0.getTransfer(A.colorSpace)!=="srgb",A.matrixAutoUpdate===!0)A.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(A.matrix),q!==A||V!==A.version||F!==$.toneMapping)H.material.needsUpdate=!0,q=A,V=A.version,F=$.toneMapping;H.layers.enableAll(),C.unshift(H,H.geometry,H.material,0,0,null)}}function D(C,R){C.getRGB(K7,fJ($)),Z.buffers.color.setClear(K7.r,K7.g,K7.b,R,Y)}return{getClearColor:function(){return W},setClearColor:function(C,R=1){W.set(C),G=R,D(W,G)},getClearAlpha:function(){return G},setClearAlpha:function(C){G=C,D(W,G)},render:z,addToRenderList:N}}function jY($,J){let Q=$.getParameter($.MAX_VERTEX_ATTRIBS),Z={},X=V(null),K=X,Y=!1;function W(O,I,y,f,h){let m=!1,d=q(f,y,I);if(K!==d)K=d,H(K.object);if(m=F(O,f,y,h),m)M(O,f,y,h);if(h!==null)J.update(h,$.ELEMENT_ARRAY_BUFFER);if(m||Y){if(Y=!1,A(O,I,y,f),h!==null)$.bindBuffer($.ELEMENT_ARRAY_BUFFER,J.get(h).buffer)}}function G(){return $.createVertexArray()}function H(O){return $.bindVertexArray(O)}function U(O){return $.deleteVertexArray(O)}function q(O,I,y){let f=y.wireframe===!0,h=Z[O.id];if(h===void 0)h={},Z[O.id]=h;let m=h[I.id];if(m===void 0)m={},h[I.id]=m;let d=m[f];if(d===void 0)d=V(G()),m[f]=d;return d}function V(O){let I=[],y=[],f=[];for(let h=0;h<Q;h++)I[h]=0,y[h]=0,f[h]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:y,attributeDivisors:f,object:O,attributes:{},index:null}}function F(O,I,y,f){let h=K.attributes,m=I.attributes,d=0,a=y.getAttributes();for(let g in a)if(a[g].location>=0){let t=h[g],G0=m[g];if(G0===void 0){if(g==="instanceMatrix"&&O.instanceMatrix)G0=O.instanceMatrix;if(g==="instanceColor"&&O.instanceColor)G0=O.instanceColor}if(t===void 0)return!0;if(t.attribute!==G0)return!0;if(G0&&t.data!==G0.data)return!0;d++}if(K.attributesNum!==d)return!0;if(K.index!==f)return!0;return!1}function M(O,I,y,f){let h={},m=I.attributes,d=0,a=y.getAttributes();for(let g in a)if(a[g].location>=0){let t=m[g];if(t===void 0){if(g==="instanceMatrix"&&O.instanceMatrix)t=O.instanceMatrix;if(g==="instanceColor"&&O.instanceColor)t=O.instanceColor}let G0={};if(G0.attribute=t,t&&t.data)G0.data=t.data;h[g]=G0,d++}K.attributes=h,K.attributesNum=d,K.index=f}function z(){let O=K.newAttributes;for(let I=0,y=O.length;I<y;I++)O[I]=0}function N(O){D(O,0)}function D(O,I){let{newAttributes:y,enabledAttributes:f,attributeDivisors:h}=K;if(y[O]=1,f[O]===0)$.enableVertexAttribArray(O),f[O]=1;if(h[O]!==I)$.vertexAttribDivisor(O,I),h[O]=I}function C(){let{newAttributes:O,enabledAttributes:I}=K;for(let y=0,f=I.length;y<f;y++)if(I[y]!==O[y])$.disableVertexAttribArray(y),I[y]=0}function R(O,I,y,f,h,m,d){if(d===!0)$.vertexAttribIPointer(O,I,y,h,m);else $.vertexAttribPointer(O,I,y,f,h,m)}function A(O,I,y,f){z();let h=f.attributes,m=y.getAttributes(),d=I.defaultAttributeValues;for(let a in m){let g=m[a];if(g.location>=0){let W0=h[a];if(W0===void 0){if(a==="instanceMatrix"&&O.instanceMatrix)W0=O.instanceMatrix;if(a==="instanceColor"&&O.instanceColor)W0=O.instanceColor}if(W0!==void 0){let{normalized:t,itemSize:G0}=W0,E0=J.get(W0);if(E0===void 0)continue;let{buffer:c,type:J0,bytesPerElement:w0}=E0,B0=J0===$.INT||J0===$.UNSIGNED_INT||W0.gpuType===1013;if(W0.isInterleavedBufferAttribute){let q0=W0.data,y0=q0.stride,h0=W0.offset;if(q0.isInstancedInterleavedBuffer){for(let b0=0;b0<g.locationSize;b0++)D(g.location+b0,q0.meshPerAttribute);if(O.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=q0.meshPerAttribute*q0.count}else for(let b0=0;b0<g.locationSize;b0++)N(g.location+b0);$.bindBuffer($.ARRAY_BUFFER,c);for(let b0=0;b0<g.locationSize;b0++)R(g.location+b0,G0/g.locationSize,J0,t,y0*w0,(h0+G0/g.locationSize*b0)*w0,B0)}else{if(W0.isInstancedBufferAttribute){for(let q0=0;q0<g.locationSize;q0++)D(g.location+q0,W0.meshPerAttribute);if(O.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=W0.meshPerAttribute*W0.count}else for(let q0=0;q0<g.locationSize;q0++)N(g.location+q0);$.bindBuffer($.ARRAY_BUFFER,c);for(let q0=0;q0<g.locationSize;q0++)R(g.location+q0,G0/g.locationSize,J0,t,G0*w0,G0/g.locationSize*q0*w0,B0)}}else if(d!==void 0){let t=d[a];if(t!==void 0)switch(t.length){case 2:$.vertexAttrib2fv(g.location,t);break;case 3:$.vertexAttrib3fv(g.location,t);break;case 4:$.vertexAttrib4fv(g.location,t);break;default:$.vertexAttrib1fv(g.location,t)}}}}C()}function S(){x();for(let O in Z){let I=Z[O];for(let y in I){let f=I[y];for(let h in f)U(f[h].object),delete f[h];delete I[y]}delete Z[O]}}function k(O){if(Z[O.id]===void 0)return;let I=Z[O.id];for(let y in I){let f=I[y];for(let h in f)U(f[h].object),delete f[h];delete I[y]}delete Z[O.id]}function w(O){for(let I in Z){let y=Z[I];if(y[O.id]===void 0)continue;let f=y[O.id];for(let h in f)U(f[h].object),delete f[h];delete y[O.id]}}function x(){if(B(),Y=!0,K===X)return;K=X,H(K.object)}function B(){X.geometry=null,X.program=null,X.wireframe=!1}return{setup:W,reset:x,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:k,releaseStatesOfProgram:w,initAttributes:z,enableAttribute:N,disableUnusedAttributes:C}}function xY($,J,Q){let Z;function X(H){Z=H}function K(H,U){$.drawArrays(Z,H,U),Q.update(U,Z,1)}function Y(H,U,q){if(q===0)return;$.drawArraysInstanced(Z,H,U,q),Q.update(U,Z,q)}function W(H,U,q){if(q===0)return;J.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,H,0,U,0,q);let F=0;for(let M=0;M<q;M++)F+=U[M];Q.update(F,Z,1)}function G(H,U,q,V){if(q===0)return;let F=J.get("WEBGL_multi_draw");if(F===null)for(let M=0;M<H.length;M++)Y(H[M],U[M],V[M]);else{F.multiDrawArraysInstancedWEBGL(Z,H,0,U,0,V,0,q);let M=0;for(let z=0;z<q;z++)M+=U[z]*V[z];Q.update(M,Z,1)}}this.setMode=X,this.render=K,this.renderInstances=Y,this.renderMultiDraw=W,this.renderMultiDrawInstances=G}function yY($,J,Q,Z){let X;function K(){if(X!==void 0)return X;if(J.has("EXT_texture_filter_anisotropic")===!0){let w=J.get("EXT_texture_filter_anisotropic");X=$.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else X=0;return X}function Y(w){if(w!==1023&&Z.convert(w)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(w){let x=w===1016&&(J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float"));if(w!==1009&&Z.convert(w)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==1015&&!x)return!1;return!0}function G(w){if(w==="highp"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.HIGH_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.MEDIUM_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=Q.precision!==void 0?Q.precision:"highp",U=G(H);if(U!==H)console.warn("THREE.WebGLRenderer:",H,"not supported, using",U,"instead."),H=U;let q=Q.logarithmicDepthBuffer===!0,V=Q.reverseDepthBuffer===!0&&J.has("EXT_clip_control"),F=$.getParameter($.MAX_TEXTURE_IMAGE_UNITS),M=$.getParameter($.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=$.getParameter($.MAX_TEXTURE_SIZE),N=$.getParameter($.MAX_CUBE_MAP_TEXTURE_SIZE),D=$.getParameter($.MAX_VERTEX_ATTRIBS),C=$.getParameter($.MAX_VERTEX_UNIFORM_VECTORS),R=$.getParameter($.MAX_VARYING_VECTORS),A=$.getParameter($.MAX_FRAGMENT_UNIFORM_VECTORS),S=M>0,k=$.getParameter($.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:G,textureFormatReadable:Y,textureTypeReadable:W,precision:H,logarithmicDepthBuffer:q,reverseDepthBuffer:V,maxTextures:F,maxVertexTextures:M,maxTextureSize:z,maxCubemapSize:N,maxAttributes:D,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:A,vertexTextures:S,maxSamples:k}}function bY($){let J=this,Q=null,Z=0,X=!1,K=!1,Y=new Q6,W=new l0,G={value:null,needsUpdate:!1};this.uniform=G,this.numPlanes=0,this.numIntersection=0,this.init=function(q,V){let F=q.length!==0||V||Z!==0||X;return X=V,Z=q.length,F},this.beginShadows=function(){K=!0,U(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(q,V){Q=U(q,V,0)},this.setState=function(q,V,F){let{clippingPlanes:M,clipIntersection:z,clipShadows:N}=q,D=$.get(q);if(!X||M===null||M.length===0||K&&!N)if(K)U(null);else H();else{let C=K?0:Z,R=C*4,A=D.clippingState||null;G.value=A,A=U(M,V,R,F);for(let S=0;S!==R;++S)A[S]=Q[S];D.clippingState=A,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=C}};function H(){if(G.value!==Q)G.value=Q,G.needsUpdate=Z>0;J.numPlanes=Z,J.numIntersection=0}function U(q,V,F,M){let z=q!==null?q.length:0,N=null;if(z!==0){if(N=G.value,M!==!0||N===null){let D=F+z*4,C=V.matrixWorldInverse;if(W.getNormalMatrix(C),N===null||N.length<D)N=new Float32Array(D);for(let R=0,A=F;R!==z;++R,A+=4)Y.copy(q[R]).applyMatrix4(C,W),Y.normal.toArray(N,A),N[A+3]=Y.constant}G.value=N,G.needsUpdate=!0}return J.numPlanes=z,J.numIntersection=0,N}}function vY($){let J=new WeakMap;function Q(Y,W){if(W===303)Y.mapping=301;else if(W===304)Y.mapping=302;return Y}function Z(Y){if(Y&&Y.isTexture){let W=Y.mapping;if(W===303||W===304)if(J.has(Y)){let G=J.get(Y).texture;return Q(G,Y.mapping)}else{let G=Y.image;if(G&&G.height>0){let H=new pJ(G.height);return H.fromEquirectangularTexture($,Y),J.set(Y,H),Y.addEventListener("dispose",X),Q(H.texture,Y.mapping)}else return null}}return Y}function X(Y){let W=Y.target;W.removeEventListener("dispose",X);let G=J.get(W);if(G!==void 0)J.delete(W),G.dispose()}function K(){J=new WeakMap}return{get:Z,dispose:K}}class C8 extends m9{constructor($=-1,J=1,Q=1,Z=-1,X=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=$,this.right=J,this.top=Q,this.bottom=Z,this.near=X,this.far=K,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.left=$.left,this.right=$.right,this.top=$.top,this.bottom=$.bottom,this.near=$.near,this.far=$.far,this.zoom=$.zoom,this.view=$.view===null?null:Object.assign({},$.view),this}setViewOffset($,J,Q,Z,X,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=X,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=(this.right-this.left)/(2*this.zoom),J=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,X=Q-$,K=Q+$,Y=Z+J,W=Z-J;if(this.view!==null&&this.view.enabled){let G=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;X+=G*this.view.offsetX,K=X+G*this.view.width,Y-=H*this.view.offsetY,W=Y-H*this.view.height}this.projectionMatrix.makeOrthographic(X,K,Y,W,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.zoom=this.zoom,J.object.left=this.left,J.object.right=this.right,J.object.top=this.top,J.object.bottom=this.bottom,J.object.near=this.near,J.object.far=this.far,this.view!==null)J.object.view=Object.assign({},this.view);return J}}var S5=4,j$=[0.125,0.215,0.35,0.446,0.526,0.582],K5=20,z9=new C8,x$=new N0,R9=null,O9=0,E9=0,B9=!1,X5=(1+Math.sqrt(5))/2,T5=1/X5,y$=[new _(-X5,T5,0),new _(X5,T5,0),new _(-T5,0,X5),new _(T5,0,X5),new _(0,X5,-T5),new _(0,X5,T5),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];class R8{constructor($){this._renderer=$,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene($,J=0,Q=0.1,Z=100){R9=this._renderer.getRenderTarget(),O9=this._renderer.getActiveCubeFace(),E9=this._renderer.getActiveMipmapLevel(),B9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let X=this._allocateTargets();if(X.depthBuffer=!0,this._sceneToCubeUV($,Q,Z,X),J>0)this._blur(X,0,0,J);return this._applyPMREM(X),this._cleanup(X),X}fromEquirectangular($,J=null){return this._fromTexture($,J)}fromCubemap($,J=null){return this._fromTexture($,J)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=f$(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=v$(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize($){this._lodMax=Math.floor(Math.log2($)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let $=0;$<this._lodPlanes.length;$++)this._lodPlanes[$].dispose()}_cleanup($){this._renderer.setRenderTarget(R9,O9,E9),this._renderer.xr.enabled=B9,$.scissorTest=!1,Y7($,0,0,$.width,$.height)}_fromTexture($,J){if($.mapping===301||$.mapping===302)this._setSize($.image.length===0?16:$.image[0].width||$.image[0].image.width);else this._setSize($.image.width/4);R9=this._renderer.getRenderTarget(),O9=this._renderer.getActiveCubeFace(),E9=this._renderer.getActiveMipmapLevel(),B9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=J||this._allocateTargets();return this._textureToCubeUV($,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let $=3*Math.max(this._cubeSize,112),J=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},Z=b$($,J,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==$||this._pingPongRenderTarget.height!==J){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=b$($,J,Q);let{_lodMax:X}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fY(X)),this._blurMaterial=hY(X,$,J)}return Z}_compileMaterial($){let J=new x0(this._lodPlanes[0],$);this._renderer.compile(J,z9)}_sceneToCubeUV($,J,Q,Z){let Y=new S1(90,1,J,Q),W=[1,-1,1,1,1,1],G=[1,1,1,-1,-1,-1],H=this._renderer,U=H.autoClear,q=H.toneMapping;H.getClearColor(x$),H.toneMapping=0,H.autoClear=!1;let V=new S6({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),F=new x0(new O1,V),M=!1,z=$.background;if(z){if(z.isColor)V.color.copy(z),$.background=null,M=!0}else V.color.copy(x$),M=!0;for(let N=0;N<6;N++){let D=N%3;if(D===0)Y.up.set(0,W[N],0),Y.lookAt(G[N],0,0);else if(D===1)Y.up.set(0,0,W[N]),Y.lookAt(0,G[N],0);else Y.up.set(0,W[N],0),Y.lookAt(0,0,G[N]);let C=this._cubeSize;if(Y7(Z,D*C,N>2?C:0,C,C),H.setRenderTarget(Z),M)H.render(F,Y);H.render($,Y)}F.geometry.dispose(),F.material.dispose(),H.toneMapping=q,H.autoClear=U,$.background=z}_textureToCubeUV($,J){let Q=this._renderer,Z=$.mapping===301||$.mapping===302;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=f$();this._cubemapMaterial.uniforms.flipEnvMap.value=$.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=v$();let X=Z?this._cubemapMaterial:this._equirectMaterial,K=new x0(this._lodPlanes[0],X),Y=X.uniforms;Y.envMap.value=$;let W=this._cubeSize;Y7(J,0,0,3*W,2*W),Q.setRenderTarget(J),Q.render(K,z9)}_applyPMREM($){let J=this._renderer,Q=J.autoClear;J.autoClear=!1;let Z=this._lodPlanes.length;for(let X=1;X<Z;X++){let K=Math.sqrt(this._sigmas[X]*this._sigmas[X]-this._sigmas[X-1]*this._sigmas[X-1]),Y=y$[(Z-X-1)%y$.length];this._blur($,X-1,X,K,Y)}J.autoClear=Q}_blur($,J,Q,Z,X){let K=this._pingPongRenderTarget;this._halfBlur($,K,J,Q,Z,"latitudinal",X),this._halfBlur(K,$,Q,Q,Z,"longitudinal",X)}_halfBlur($,J,Q,Z,X,K,Y){let W=this._renderer,G=this._blurMaterial;if(K!=="latitudinal"&&K!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let H=3,U=new x0(this._lodPlanes[Z],G),q=G.uniforms,V=this._sizeLods[Q]-1,F=isFinite(X)?Math.PI/(2*V):2*Math.PI/(2*K5-1),M=X/F,z=isFinite(X)?1+Math.floor(H*M):K5;if(z>K5)console.warn(`sigmaRadians, ${X}, is too large and will clip, as it requested ${z} samples when the maximum is set to ${K5}`);let N=[],D=0;for(let k=0;k<K5;++k){let w=k/M,x=Math.exp(-w*w/2);if(N.push(x),k===0)D+=x;else if(k<z)D+=2*x}for(let k=0;k<N.length;k++)N[k]=N[k]/D;if(q.envMap.value=$.texture,q.samples.value=z,q.weights.value=N,q.latitudinal.value=K==="latitudinal",Y)q.poleAxis.value=Y;let{_lodMax:C}=this;q.dTheta.value=F,q.mipInt.value=C-Q;let R=this._sizeLods[Z],A=3*R*(Z>C-S5?Z-C+S5:0),S=4*(this._cubeSize-R);Y7(J,A,S,3*R,2*R),W.setRenderTarget(J),W.render(U,z9)}}function fY($){let J=[],Q=[],Z=[],X=$,K=$-S5+1+j$.length;for(let Y=0;Y<K;Y++){let W=Math.pow(2,X);Q.push(W);let G=1/W;if(Y>$-S5)G=j$[Y-$+S5-1];else if(Y===0)G=0;Z.push(G);let H=1/(W-2),U=-H,q=1+H,V=[U,U,q,U,q,q,U,U,q,q,U,q],F=6,M=6,z=3,N=2,D=1,C=new Float32Array(z*M*F),R=new Float32Array(N*M*F),A=new Float32Array(D*M*F);for(let k=0;k<F;k++){let w=k%3*2/3-1,x=k>2?0:-1,B=[w,x,0,w+0.6666666666666666,x,0,w+0.6666666666666666,x+1,0,w,x,0,w+0.6666666666666666,x+1,0,w,x+1,0];C.set(B,z*M*k),R.set(V,N*M*k);let O=[k,k,k,k,k,k];A.set(O,D*M*k)}let S=new q1;if(S.setAttribute("position",new I1(C,z)),S.setAttribute("uv",new I1(R,N)),S.setAttribute("faceIndex",new I1(A,D)),J.push(S),X>S5)X--}return{lodPlanes:J,sizeLods:Q,sigmas:Z}}function b$($,J,Q){let Z=new v1($,J,Q);return Z.texture.mapping=306,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function Y7($,J,Q,Z,X){$.viewport.set(J,Q,Z,X),$.scissor.set(J,Q,Z,X)}function hY($,J,Q){let Z=new Float32Array(K5),X=new _(0,1,0);return new G1({name:"SphericalGaussianBlur",defines:{n:K5,CUBEUV_TEXEL_WIDTH:1/J,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${$}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:X}},vertexShader:l9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function v$(){return new G1({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:l9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function f$(){return new G1({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:l9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function l9(){return`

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
	`}function pY($){let J=new WeakMap,Q=null;function Z(W){if(W&&W.isTexture){let G=W.mapping,H=G===303||G===304,U=G===301||G===302;if(H||U){let q=J.get(W),V=q!==void 0?q.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==V){if(Q===null)Q=new R8($);return q=H?Q.fromEquirectangular(W,q):Q.fromCubemap(W,q),q.texture.pmremVersion=W.pmremVersion,J.set(W,q),q.texture}else if(q!==void 0)return q.texture;else{let F=W.image;if(H&&F&&F.height>0||U&&F&&X(F)){if(Q===null)Q=new R8($);return q=H?Q.fromEquirectangular(W):Q.fromCubemap(W),q.texture.pmremVersion=W.pmremVersion,J.set(W,q),W.addEventListener("dispose",K),q.texture}else return null}}}return W}function X(W){let G=0,H=6;for(let U=0;U<H;U++)if(W[U]!==void 0)G++;return G===H}function K(W){let G=W.target;G.removeEventListener("dispose",K);let H=J.get(G);if(H!==void 0)J.delete(G),H.dispose()}function Y(){if(J=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:Z,dispose:Y}}function gY($){let J={};function Q(Z){if(J[Z]!==void 0)return J[Z];let X;switch(Z){case"WEBGL_depth_texture":X=$.getExtension("WEBGL_depth_texture")||$.getExtension("MOZ_WEBGL_depth_texture")||$.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":X=$.getExtension("EXT_texture_filter_anisotropic")||$.getExtension("MOZ_EXT_texture_filter_anisotropic")||$.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":X=$.getExtension("WEBGL_compressed_texture_s3tc")||$.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":X=$.getExtension("WEBGL_compressed_texture_pvrtc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:X=$.getExtension(Z)}return J[Z]=X,X}return{has:function(Z){return Q(Z)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function(Z){let X=Q(Z);if(X===null)G8("THREE.WebGLRenderer: "+Z+" extension not supported.");return X}}}function mY($,J,Q,Z){let X={},K=new WeakMap;function Y(q){let V=q.target;if(V.index!==null)J.remove(V.index);for(let M in V.attributes)J.remove(V.attributes[M]);for(let M in V.morphAttributes){let z=V.morphAttributes[M];for(let N=0,D=z.length;N<D;N++)J.remove(z[N])}V.removeEventListener("dispose",Y),delete X[V.id];let F=K.get(V);if(F)J.remove(F),K.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Q.memory.geometries--}function W(q,V){if(X[V.id]===!0)return V;return V.addEventListener("dispose",Y),X[V.id]=!0,Q.memory.geometries++,V}function G(q){let V=q.attributes;for(let M in V)J.update(V[M],$.ARRAY_BUFFER);let F=q.morphAttributes;for(let M in F){let z=F[M];for(let N=0,D=z.length;N<D;N++)J.update(z[N],$.ARRAY_BUFFER)}}function H(q){let V=[],F=q.index,M=q.attributes.position,z=0;if(F!==null){let C=F.array;z=F.version;for(let R=0,A=C.length;R<A;R+=3){let S=C[R+0],k=C[R+1],w=C[R+2];V.push(S,k,k,w,w,S)}}else if(M!==void 0){let C=M.array;z=M.version;for(let R=0,A=C.length/3-1;R<A;R+=3){let S=R+0,k=R+1,w=R+2;V.push(S,k,k,w,w,S)}}else return;let N=new((jJ(V))?g9:p9)(V,1);N.version=z;let D=K.get(q);if(D)J.remove(D);K.set(q,N)}function U(q){let V=K.get(q);if(V){let F=q.index;if(F!==null){if(V.version<F.version)H(q)}}else H(q);return K.get(q)}return{get:W,update:G,getWireframeAttribute:U}}function uY($,J,Q){let Z;function X(V){Z=V}let K,Y;function W(V){K=V.type,Y=V.bytesPerElement}function G(V,F){$.drawElements(Z,F,K,V*Y),Q.update(F,Z,1)}function H(V,F,M){if(M===0)return;$.drawElementsInstanced(Z,F,K,V*Y,M),Q.update(F,Z,M)}function U(V,F,M){if(M===0)return;J.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,F,0,K,V,0,M);let N=0;for(let D=0;D<M;D++)N+=F[D];Q.update(N,Z,1)}function q(V,F,M,z){if(M===0)return;let N=J.get("WEBGL_multi_draw");if(N===null)for(let D=0;D<V.length;D++)H(V[D]/Y,F[D],z[D]);else{N.multiDrawElementsInstancedWEBGL(Z,F,0,K,V,0,z,0,M);let D=0;for(let C=0;C<M;C++)D+=F[C]*z[C];Q.update(D,Z,1)}}this.setMode=X,this.setIndex=W,this.render=G,this.renderInstances=H,this.renderMultiDraw=U,this.renderMultiDrawInstances=q}function lY($){let J={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(K,Y,W){switch(Q.calls++,Y){case $.TRIANGLES:Q.triangles+=W*(K/3);break;case $.LINES:Q.lines+=W*(K/2);break;case $.LINE_STRIP:Q.lines+=W*(K-1);break;case $.LINE_LOOP:Q.lines+=W*K;break;case $.POINTS:Q.points+=W*K;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function X(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:J,render:Q,programs:null,autoReset:!0,reset:X,update:Z}}function dY($,J,Q){let Z=new WeakMap,X=new t0;function K(Y,W,G){let H=Y.morphTargetInfluences,U=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,q=U!==void 0?U.length:0,V=Z.get(W);if(V===void 0||V.count!==q){let B=function(){w.dispose(),Z.delete(W),W.removeEventListener("dispose",B)};if(V!==void 0)V.texture.dispose();let F=W.morphAttributes.position!==void 0,M=W.morphAttributes.normal!==void 0,z=W.morphAttributes.color!==void 0,N=W.morphAttributes.position||[],D=W.morphAttributes.normal||[],C=W.morphAttributes.color||[],R=0;if(F===!0)R=1;if(M===!0)R=2;if(z===!0)R=3;let A=W.attributes.position.count*R,S=1;if(A>J.maxTextureSize)S=Math.ceil(A/J.maxTextureSize),A=J.maxTextureSize;let k=new Float32Array(A*S*4*q),w=new f9(k,A,S,q);w.type=1015,w.needsUpdate=!0;let x=R*4;for(let O=0;O<q;O++){let I=N[O],y=D[O],f=C[O],h=A*S*4*O;for(let m=0;m<I.count;m++){let d=m*x;if(F===!0)X.fromBufferAttribute(I,m),k[h+d+0]=X.x,k[h+d+1]=X.y,k[h+d+2]=X.z,k[h+d+3]=0;if(M===!0)X.fromBufferAttribute(y,m),k[h+d+4]=X.x,k[h+d+5]=X.y,k[h+d+6]=X.z,k[h+d+7]=0;if(z===!0)X.fromBufferAttribute(f,m),k[h+d+8]=X.x,k[h+d+9]=X.y,k[h+d+10]=X.z,k[h+d+11]=f.itemSize===4?X.w:1}}V={count:q,texture:w,size:new o(A,S)},Z.set(W,V),W.addEventListener("dispose",B)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)G.getUniforms().setValue($,"morphTexture",Y.morphTexture,Q);else{let F=0;for(let z=0;z<H.length;z++)F+=H[z];let M=W.morphTargetsRelative?1:1-F;G.getUniforms().setValue($,"morphTargetBaseInfluence",M),G.getUniforms().setValue($,"morphTargetInfluences",H)}G.getUniforms().setValue($,"morphTargetsTexture",V.texture,Q),G.getUniforms().setValue($,"morphTargetsTextureSize",V.size)}return{update:K}}function cY($,J,Q,Z){let X=new WeakMap;function K(G){let H=Z.render.frame,U=G.geometry,q=J.get(G,U);if(X.get(q)!==H)J.update(q),X.set(q,H);if(G.isInstancedMesh){if(G.hasEventListener("dispose",W)===!1)G.addEventListener("dispose",W);if(X.get(G)!==H){if(Q.update(G.instanceMatrix,$.ARRAY_BUFFER),G.instanceColor!==null)Q.update(G.instanceColor,$.ARRAY_BUFFER);X.set(G,H)}}if(G.isSkinnedMesh){let V=G.skeleton;if(X.get(V)!==H)V.update(),X.set(V,H)}return q}function Y(){X=new WeakMap}function W(G){let H=G.target;if(H.removeEventListener("dispose",W),Q.remove(H.instanceMatrix),H.instanceColor!==null)Q.remove(H.instanceColor)}return{update:K,dispose:Y}}class d9 extends j1{constructor($,J,Q,Z,X,K,Y,W,G,H=1026){if(H!==1026&&H!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&H===1026)Q=1014;if(Q===void 0&&H===1027)Q=1020;super(null,Z,X,K,Y,W,H,Q,G);this.isDepthTexture=!0,this.image={width:$,height:J},this.magFilter=Y!==void 0?Y:1003,this.minFilter=W!==void 0?W:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy($){return super.copy($),this.compareFunction=$.compareFunction,this}toJSON($){let J=super.toJSON($);if(this.compareFunction!==null)J.compareFunction=this.compareFunction;return J}}var mJ=new j1,h$=new d9(1,1),uJ=new f9,lJ=new bJ,dJ=new u9,p$=[],g$=[],m$=new Float32Array(16),u$=new Float32Array(9),l$=new Float32Array(4);function m5($,J,Q){let Z=$[0];if(Z<=0||Z>0)return $;let X=J*Q,K=p$[X];if(K===void 0)K=new Float32Array(X),p$[X]=K;if(J!==0){Z.toArray(K,0);for(let Y=1,W=0;Y!==J;++Y)W+=Q,$[Y].toArray(K,W)}return K}function C1($,J){if($.length!==J.length)return!1;for(let Q=0,Z=$.length;Q<Z;Q++)if($[Q]!==J[Q])return!1;return!0}function L1($,J){for(let Q=0,Z=J.length;Q<Z;Q++)$[Q]=J[Q]}function C7($,J){let Q=g$[J];if(Q===void 0)Q=new Int32Array(J),g$[J]=Q;for(let Z=0;Z!==J;++Z)Q[Z]=$.allocateTextureUnit();return Q}function nY($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1f(this.addr,J),Q[0]=J}function iY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2f(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(C1(Q,J))return;$.uniform2fv(this.addr,J),L1(Q,J)}}function oY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3f(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else if(J.r!==void 0){if(Q[0]!==J.r||Q[1]!==J.g||Q[2]!==J.b)$.uniform3f(this.addr,J.r,J.g,J.b),Q[0]=J.r,Q[1]=J.g,Q[2]=J.b}else{if(C1(Q,J))return;$.uniform3fv(this.addr,J),L1(Q,J)}}function sY($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4f(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(C1(Q,J))return;$.uniform4fv(this.addr,J),L1(Q,J)}}function aY($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(C1(Q,J))return;$.uniformMatrix2fv(this.addr,!1,J),L1(Q,J)}else{if(C1(Q,Z))return;l$.set(Z),$.uniformMatrix2fv(this.addr,!1,l$),L1(Q,Z)}}function rY($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(C1(Q,J))return;$.uniformMatrix3fv(this.addr,!1,J),L1(Q,J)}else{if(C1(Q,Z))return;u$.set(Z),$.uniformMatrix3fv(this.addr,!1,u$),L1(Q,Z)}}function tY($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(C1(Q,J))return;$.uniformMatrix4fv(this.addr,!1,J),L1(Q,J)}else{if(C1(Q,Z))return;m$.set(Z),$.uniformMatrix4fv(this.addr,!1,m$),L1(Q,Z)}}function eY($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1i(this.addr,J),Q[0]=J}function $W($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2i(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(C1(Q,J))return;$.uniform2iv(this.addr,J),L1(Q,J)}}function JW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3i(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(C1(Q,J))return;$.uniform3iv(this.addr,J),L1(Q,J)}}function QW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4i(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(C1(Q,J))return;$.uniform4iv(this.addr,J),L1(Q,J)}}function ZW($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1ui(this.addr,J),Q[0]=J}function XW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2ui(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(C1(Q,J))return;$.uniform2uiv(this.addr,J),L1(Q,J)}}function KW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3ui(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(C1(Q,J))return;$.uniform3uiv(this.addr,J),L1(Q,J)}}function YW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4ui(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(C1(Q,J))return;$.uniform4uiv(this.addr,J),L1(Q,J)}}function WW($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;let K;if(this.type===$.SAMPLER_2D_SHADOW)h$.compareFunction=515,K=h$;else K=mJ;Q.setTexture2D(J||K,X)}function GW($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;Q.setTexture3D(J||lJ,X)}function HW($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;Q.setTextureCube(J||dJ,X)}function UW($,J,Q){let Z=this.cache,X=Q.allocateTextureUnit();if(Z[0]!==X)$.uniform1i(this.addr,X),Z[0]=X;Q.setTexture2DArray(J||uJ,X)}function qW($){switch($){case 5126:return nY;case 35664:return iY;case 35665:return oY;case 35666:return sY;case 35674:return aY;case 35675:return rY;case 35676:return tY;case 5124:case 35670:return eY;case 35667:case 35671:return $W;case 35668:case 35672:return JW;case 35669:case 35673:return QW;case 5125:return ZW;case 36294:return XW;case 36295:return KW;case 36296:return YW;case 35678:case 36198:case 36298:case 36306:case 35682:return WW;case 35679:case 36299:case 36307:return GW;case 35680:case 36300:case 36308:case 36293:return HW;case 36289:case 36303:case 36311:case 36292:return UW}}function VW($,J){$.uniform1fv(this.addr,J)}function FW($,J){let Q=m5(J,this.size,2);$.uniform2fv(this.addr,Q)}function NW($,J){let Q=m5(J,this.size,3);$.uniform3fv(this.addr,Q)}function DW($,J){let Q=m5(J,this.size,4);$.uniform4fv(this.addr,Q)}function MW($,J){let Q=m5(J,this.size,4);$.uniformMatrix2fv(this.addr,!1,Q)}function zW($,J){let Q=m5(J,this.size,9);$.uniformMatrix3fv(this.addr,!1,Q)}function RW($,J){let Q=m5(J,this.size,16);$.uniformMatrix4fv(this.addr,!1,Q)}function OW($,J){$.uniform1iv(this.addr,J)}function EW($,J){$.uniform2iv(this.addr,J)}function BW($,J){$.uniform3iv(this.addr,J)}function _W($,J){$.uniform4iv(this.addr,J)}function CW($,J){$.uniform1uiv(this.addr,J)}function LW($,J){$.uniform2uiv(this.addr,J)}function AW($,J){$.uniform3uiv(this.addr,J)}function kW($,J){$.uniform4uiv(this.addr,J)}function wW($,J,Q){let Z=this.cache,X=J.length,K=C7(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),L1(Z,K);for(let Y=0;Y!==X;++Y)Q.setTexture2D(J[Y]||mJ,K[Y])}function IW($,J,Q){let Z=this.cache,X=J.length,K=C7(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),L1(Z,K);for(let Y=0;Y!==X;++Y)Q.setTexture3D(J[Y]||lJ,K[Y])}function TW($,J,Q){let Z=this.cache,X=J.length,K=C7(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),L1(Z,K);for(let Y=0;Y!==X;++Y)Q.setTextureCube(J[Y]||dJ,K[Y])}function PW($,J,Q){let Z=this.cache,X=J.length,K=C7(Q,X);if(!C1(Z,K))$.uniform1iv(this.addr,K),L1(Z,K);for(let Y=0;Y!==X;++Y)Q.setTexture2DArray(J[Y]||uJ,K[Y])}function SW($){switch($){case 5126:return VW;case 35664:return FW;case 35665:return NW;case 35666:return DW;case 35674:return MW;case 35675:return zW;case 35676:return RW;case 5124:case 35670:return OW;case 35667:case 35671:return EW;case 35668:case 35672:return BW;case 35669:case 35673:return _W;case 5125:return CW;case 36294:return LW;case 36295:return AW;case 36296:return kW;case 35678:case 36198:case 36298:case 36306:case 35682:return wW;case 35679:case 36299:case 36307:return IW;case 35680:case 36300:case 36308:case 36293:return TW;case 36289:case 36303:case 36311:case 36292:return PW}}class cJ{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.setValue=qW(J.type)}}class nJ{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.size=J.size,this.setValue=SW(J.type)}}class iJ{constructor($){this.id=$,this.seq=[],this.map={}}setValue($,J,Q){let Z=this.seq;for(let X=0,K=Z.length;X!==K;++X){let Y=Z[X];Y.setValue($,J[Y.id],Q)}}}var _9=/(\w+)(\])?(\[|\.)?/g;function d$($,J){$.seq.push(J),$.map[J.id]=J}function jW($,J,Q){let Z=$.name,X=Z.length;_9.lastIndex=0;while(!0){let K=_9.exec(Z),Y=_9.lastIndex,W=K[1],G=K[2]==="]",H=K[3];if(G)W=W|0;if(H===void 0||H==="["&&Y+2===X){d$(Q,H===void 0?new cJ(W,$,J):new nJ(W,$,J));break}else{let q=Q.map[W];if(q===void 0)q=new iJ(W),d$(Q,q);Q=q}}}class V8{constructor($,J){this.seq=[],this.map={};let Q=$.getProgramParameter(J,$.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;++Z){let X=$.getActiveUniform(J,Z),K=$.getUniformLocation(J,X.name);jW(X,K,this)}}setValue($,J,Q,Z){let X=this.map[J];if(X!==void 0)X.setValue($,Q,Z)}setOptional($,J,Q){let Z=J[Q];if(Z!==void 0)this.setValue($,Q,Z)}static upload($,J,Q,Z){for(let X=0,K=J.length;X!==K;++X){let Y=J[X],W=Q[Y.id];if(W.needsUpdate!==!1)Y.setValue($,W.value,Z)}}static seqWithValue($,J){let Q=[];for(let Z=0,X=$.length;Z!==X;++Z){let K=$[Z];if(K.id in J)Q.push(K)}return Q}}function c$($,J,Q){let Z=$.createShader(J);return $.shaderSource(Z,Q),$.compileShader(Z),Z}var xW=37297,yW=0;function bW($,J){let Q=$.split(`
`),Z=[],X=Math.max(J-6,0),K=Math.min(J+6,Q.length);for(let Y=X;Y<K;Y++){let W=Y+1;Z.push(`${W===J?">":" "} ${W}: ${Q[Y]}`)}return Z.join(`
`)}var n$=new l0;function vW($){a0._getMatrix(n$,a0.workingColorSpace,$);let J=`mat3( ${n$.elements.map((Q)=>Q.toFixed(4))} )`;switch(a0.getTransfer($)){case"linear":return[J,"LinearTransferOETF"];case"srgb":return[J,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",$),[J,"LinearTransferOETF"]}}function i$($,J,Q){let Z=$.getShaderParameter(J,$.COMPILE_STATUS),X=$.getShaderInfoLog(J).trim();if(Z&&X==="")return"";let K=/ERROR: 0:(\d+)/.exec(X);if(K){let Y=parseInt(K[1]);return Q.toUpperCase()+`

`+X+`

`+bW($.getShaderSource(J),Y)}else return X}function fW($,J){let Q=vW(J);return[`vec4 ${$}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function hW($,J){let Q;switch(J){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",J),Q="Linear"}return"vec3 "+$+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var W7=new _;function pW(){a0.getLuminanceCoefficients(W7);let $=W7.x.toFixed(4),J=W7.y.toFixed(4),Q=W7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$}, ${J}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function gW($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(H8).join(`
`)}function mW($){let J=[];for(let Q in $){let Z=$[Q];if(Z===!1)continue;J.push("#define "+Q+" "+Z)}return J.join(`
`)}function uW($,J){let Q={},Z=$.getProgramParameter(J,$.ACTIVE_ATTRIBUTES);for(let X=0;X<Z;X++){let K=$.getActiveAttrib(J,X),Y=K.name,W=1;if(K.type===$.FLOAT_MAT2)W=2;if(K.type===$.FLOAT_MAT3)W=3;if(K.type===$.FLOAT_MAT4)W=4;Q[Y]={type:K.type,location:$.getAttribLocation(J,Y),locationSize:W}}return Q}function H8($){return $!==""}function o$($,J){let Q=J.numSpotLightShadows+J.numSpotLightMaps-J.numSpotLightShadowsWithMaps;return $.replace(/NUM_DIR_LIGHTS/g,J.numDirLights).replace(/NUM_SPOT_LIGHTS/g,J.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,J.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,J.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,J.numPointLights).replace(/NUM_HEMI_LIGHTS/g,J.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,J.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,J.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,J.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,J.numPointLightShadows)}function s$($,J){return $.replace(/NUM_CLIPPING_PLANES/g,J.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,J.numClippingPlanes-J.numClipIntersection)}var lW=/^[ \t]*#include +<([\w\d./]+)>/gm;function T9($){return $.replace(lW,cW)}var dW=new Map;function cW($,J){let Q=c0[J];if(Q===void 0){let Z=dW.get(J);if(Z!==void 0)Q=c0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',J,Z);else throw Error("Can not resolve #include <"+J+">")}return T9(Q)}var nW=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a$($){return $.replace(nW,iW)}function iW($,J,Q,Z){let X="";for(let K=parseInt(J);K<parseInt(Q);K++)X+=Z.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return X}function r$($){let J=`precision ${$.precision} float;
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
#define LOW_PRECISION`;return J}function oW($){let J="SHADOWMAP_TYPE_BASIC";if($.shadowMapType===1)J="SHADOWMAP_TYPE_PCF";else if($.shadowMapType===2)J="SHADOWMAP_TYPE_PCF_SOFT";else if($.shadowMapType===3)J="SHADOWMAP_TYPE_VSM";return J}function sW($){let J="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case 301:case 302:J="ENVMAP_TYPE_CUBE";break;case 306:J="ENVMAP_TYPE_CUBE_UV";break}return J}function aW($){let J="ENVMAP_MODE_REFLECTION";if($.envMap)switch($.envMapMode){case 302:J="ENVMAP_MODE_REFRACTION";break}return J}function rW($){let J="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case 0:J="ENVMAP_BLENDING_MULTIPLY";break;case 1:J="ENVMAP_BLENDING_MIX";break;case 2:J="ENVMAP_BLENDING_ADD";break}return J}function tW($){let J=$.envMapCubeUVHeight;if(J===null)return null;let Q=Math.log2(J)-2,Z=1/J;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:Z,maxMip:Q}}function eW($,J,Q,Z){let X=$.getContext(),K=Q.defines,Y=Q.vertexShader,W=Q.fragmentShader,G=oW(Q),H=sW(Q),U=aW(Q),q=rW(Q),V=tW(Q),F=gW(Q),M=mW(K),z=X.createProgram(),N,D,C=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(N=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,M].filter(H8).join(`
`),N.length>0)N+=`
`;if(D=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,M].filter(H8).join(`
`),D.length>0)D+=`
`}else N=[r$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,M,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+U:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+G:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(H8).join(`
`),D=[r$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,M,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+H:"",Q.envMap?"#define "+U:"",Q.envMap?"#define "+q:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+G:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?c0.tonemapping_pars_fragment:"",Q.toneMapping!==0?hW("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,fW("linearToOutputTexel",Q.outputColorSpace),pW(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(H8).join(`
`);if(Y=T9(Y),Y=o$(Y,Q),Y=s$(Y,Q),W=T9(W),W=o$(W,Q),W=s$(W,Q),Y=a$(Y),W=a$(W),Q.isRawShaderMaterial!==!0)C=`#version 300 es
`,N=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,D=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let R=C+N+Y,A=C+D+W,S=c$(X,X.VERTEX_SHADER,R),k=c$(X,X.FRAGMENT_SHADER,A);if(X.attachShader(z,S),X.attachShader(z,k),Q.index0AttributeName!==void 0)X.bindAttribLocation(z,0,Q.index0AttributeName);else if(Q.morphTargets===!0)X.bindAttribLocation(z,0,"position");X.linkProgram(z);function w(I){if($.debug.checkShaderErrors){let y=X.getProgramInfoLog(z).trim(),f=X.getShaderInfoLog(S).trim(),h=X.getShaderInfoLog(k).trim(),m=!0,d=!0;if(X.getProgramParameter(z,X.LINK_STATUS)===!1)if(m=!1,typeof $.debug.onShaderError==="function")$.debug.onShaderError(X,z,S,k);else{let a=i$(X,S,"vertex"),g=i$(X,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+X.getError()+" - VALIDATE_STATUS "+X.getProgramParameter(z,X.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+y+`
`+a+`
`+g)}else if(y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",y);else if(f===""||h==="")d=!1;if(d)I.diagnostics={runnable:m,programLog:y,vertexShader:{log:f,prefix:N},fragmentShader:{log:h,prefix:D}}}X.deleteShader(S),X.deleteShader(k),x=new V8(X,z),B=uW(X,z)}let x;this.getUniforms=function(){if(x===void 0)w(this);return x};let B;this.getAttributes=function(){if(B===void 0)w(this);return B};let O=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(O===!1)O=X.getProgramParameter(z,xW);return O},this.destroy=function(){Z.releaseStatesOfProgram(this),X.deleteProgram(z),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=yW++,this.cacheKey=J,this.usedTimes=1,this.program=z,this.vertexShader=S,this.fragmentShader=k,this}var $2=0;class oJ{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update($){let{vertexShader:J,fragmentShader:Q}=$,Z=this._getShaderStage(J),X=this._getShaderStage(Q),K=this._getShaderCacheForMaterial($);if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;if(K.has(X)===!1)K.add(X),X.usedTimes++;return this}remove($){let J=this.materialCache.get($);for(let Q of J)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete($),this}getVertexShaderID($){return this._getShaderStage($.vertexShader).id}getFragmentShaderID($){return this._getShaderStage($.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial($){let J=this.materialCache,Q=J.get($);if(Q===void 0)Q=new Set,J.set($,Q);return Q}_getShaderStage($){let J=this.shaderCache,Q=J.get($);if(Q===void 0)Q=new sJ($),J.set($,Q);return Q}}class sJ{constructor($){this.id=$2++,this.code=$,this.usedTimes=0}}function J2($,J,Q,Z,X,K,Y){let W=new h9,G=new oJ,H=new Set,U=[],q=X.logarithmicDepthBuffer,V=X.vertexTextures,F=X.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function z(B){if(H.add(B),B===0)return"uv";return`uv${B}`}function N(B,O,I,y,f){let h=y.fog,m=f.geometry,d=B.isMeshStandardMaterial?y.environment:null,a=(B.isMeshStandardMaterial?Q:J).get(B.envMap||d),g=!!a&&a.mapping===306?a.image.height:null,W0=M[B.type];if(B.precision!==null){if(F=X.getMaxPrecision(B.precision),F!==B.precision)console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",F,"instead.")}let t=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,G0=t!==void 0?t.length:0,E0=0;if(m.morphAttributes.position!==void 0)E0=1;if(m.morphAttributes.normal!==void 0)E0=2;if(m.morphAttributes.color!==void 0)E0=3;let c,J0,w0,B0;if(W0){let Z1=R6[W0];c=Z1.vertexShader,J0=Z1.fragmentShader}else c=B.vertexShader,J0=B.fragmentShader,G.update(B),w0=G.getVertexShaderID(B),B0=G.getFragmentShaderID(B);let q0=$.getRenderTarget(),y0=$.state.buffers.depth.getReversed(),h0=f.isInstancedMesh===!0,b0=f.isBatchedMesh===!0,r=!!B.map,X0=!!B.matcap,P=!!a,C0=!!B.aoMap,K0=!!B.lightMap,k0=!!B.bumpMap,Q0=!!B.normalMap,v0=!!B.displacementMap,R0=!!B.emissiveMap,L0=!!B.metalnessMap,T=!!B.roughnessMap,E=B.anisotropy>0,p=B.clearcoat>0,i=B.dispersion>0,$0=B.iridescence>0,n=B.sheen>0,j0=B.transmission>0,F0=E&&!!B.anisotropyMap,D0=p&&!!B.clearcoatMap,p0=p&&!!B.clearcoatNormalMap,H0=p&&!!B.clearcoatRoughnessMap,_0=$0&&!!B.iridescenceMap,i0=$0&&!!B.iridescenceThicknessMap,f0=n&&!!B.sheenColorMap,A0=n&&!!B.sheenRoughnessMap,m0=!!B.specularMap,n0=!!B.specularColorMap,N1=!!B.specularIntensityMap,j=j0&&!!B.transmissionMap,Y0=j0&&!!B.thicknessMap,s=!!B.gradientMap,e=!!B.alphaMap,O0=B.alphaTest>0,M0=!!B.alphaHash,d0=!!B.extensions,z1=0;if(B.toneMapped){if(q0===null||q0.isXRRenderTarget===!0)z1=$.toneMapping}let T1={shaderID:W0,shaderType:B.type,shaderName:B.name,vertexShader:c,fragmentShader:J0,defines:B.defines,customVertexShaderID:w0,customFragmentShaderID:B0,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:F,batching:b0,batchingColor:b0&&f._colorsTexture!==null,instancing:h0,instancingColor:h0&&f.instanceColor!==null,instancingMorph:h0&&f.morphTexture!==null,supportsVertexTextures:V,outputColorSpace:q0===null?$.outputColorSpace:q0.isXRRenderTarget===!0?q0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!B.alphaToCoverage,map:r,matcap:X0,envMap:P,envMapMode:P&&a.mapping,envMapCubeUVHeight:g,aoMap:C0,lightMap:K0,bumpMap:k0,normalMap:Q0,displacementMap:V&&v0,emissiveMap:R0,normalMapObjectSpace:Q0&&B.normalMapType===1,normalMapTangentSpace:Q0&&B.normalMapType===0,metalnessMap:L0,roughnessMap:T,anisotropy:E,anisotropyMap:F0,clearcoat:p,clearcoatMap:D0,clearcoatNormalMap:p0,clearcoatRoughnessMap:H0,dispersion:i,iridescence:$0,iridescenceMap:_0,iridescenceThicknessMap:i0,sheen:n,sheenColorMap:f0,sheenRoughnessMap:A0,specularMap:m0,specularColorMap:n0,specularIntensityMap:N1,transmission:j0,transmissionMap:j,thicknessMap:Y0,gradientMap:s,opaque:B.transparent===!1&&B.blending===1&&B.alphaToCoverage===!1,alphaMap:e,alphaTest:O0,alphaHash:M0,combine:B.combine,mapUv:r&&z(B.map.channel),aoMapUv:C0&&z(B.aoMap.channel),lightMapUv:K0&&z(B.lightMap.channel),bumpMapUv:k0&&z(B.bumpMap.channel),normalMapUv:Q0&&z(B.normalMap.channel),displacementMapUv:v0&&z(B.displacementMap.channel),emissiveMapUv:R0&&z(B.emissiveMap.channel),metalnessMapUv:L0&&z(B.metalnessMap.channel),roughnessMapUv:T&&z(B.roughnessMap.channel),anisotropyMapUv:F0&&z(B.anisotropyMap.channel),clearcoatMapUv:D0&&z(B.clearcoatMap.channel),clearcoatNormalMapUv:p0&&z(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H0&&z(B.clearcoatRoughnessMap.channel),iridescenceMapUv:_0&&z(B.iridescenceMap.channel),iridescenceThicknessMapUv:i0&&z(B.iridescenceThicknessMap.channel),sheenColorMapUv:f0&&z(B.sheenColorMap.channel),sheenRoughnessMapUv:A0&&z(B.sheenRoughnessMap.channel),specularMapUv:m0&&z(B.specularMap.channel),specularColorMapUv:n0&&z(B.specularColorMap.channel),specularIntensityMapUv:N1&&z(B.specularIntensityMap.channel),transmissionMapUv:j&&z(B.transmissionMap.channel),thicknessMapUv:Y0&&z(B.thicknessMap.channel),alphaMapUv:e&&z(B.alphaMap.channel),vertexTangents:!!m.attributes.tangent&&(Q0||E),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!m.attributes.uv&&(r||e),fog:!!h,useFog:B.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:q,reverseDepthBuffer:y0,skinning:f.isSkinnedMesh===!0,morphTargets:m.morphAttributes.position!==void 0,morphNormals:m.morphAttributes.normal!==void 0,morphColors:m.morphAttributes.color!==void 0,morphTargetsCount:G0,morphTextureStride:E0,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:B.dithering,shadowMapEnabled:$.shadowMap.enabled&&I.length>0,shadowMapType:$.shadowMap.type,toneMapping:z1,decodeVideoTexture:r&&B.map.isVideoTexture===!0&&a0.getTransfer(B.map.colorSpace)==="srgb",decodeVideoTextureEmissive:R0&&B.emissiveMap.isVideoTexture===!0&&a0.getTransfer(B.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===2,flipSided:B.side===1,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:d0&&B.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(d0&&B.extensions.multiDraw===!0||b0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return T1.vertexUv1s=H.has(1),T1.vertexUv2s=H.has(2),T1.vertexUv3s=H.has(3),H.clear(),T1}function D(B){let O=[];if(B.shaderID)O.push(B.shaderID);else O.push(B.customVertexShaderID),O.push(B.customFragmentShaderID);if(B.defines!==void 0)for(let I in B.defines)O.push(I),O.push(B.defines[I]);if(B.isRawShaderMaterial===!1)C(O,B),R(O,B),O.push($.outputColorSpace);return O.push(B.customProgramCacheKey),O.join()}function C(B,O){B.push(O.precision),B.push(O.outputColorSpace),B.push(O.envMapMode),B.push(O.envMapCubeUVHeight),B.push(O.mapUv),B.push(O.alphaMapUv),B.push(O.lightMapUv),B.push(O.aoMapUv),B.push(O.bumpMapUv),B.push(O.normalMapUv),B.push(O.displacementMapUv),B.push(O.emissiveMapUv),B.push(O.metalnessMapUv),B.push(O.roughnessMapUv),B.push(O.anisotropyMapUv),B.push(O.clearcoatMapUv),B.push(O.clearcoatNormalMapUv),B.push(O.clearcoatRoughnessMapUv),B.push(O.iridescenceMapUv),B.push(O.iridescenceThicknessMapUv),B.push(O.sheenColorMapUv),B.push(O.sheenRoughnessMapUv),B.push(O.specularMapUv),B.push(O.specularColorMapUv),B.push(O.specularIntensityMapUv),B.push(O.transmissionMapUv),B.push(O.thicknessMapUv),B.push(O.combine),B.push(O.fogExp2),B.push(O.sizeAttenuation),B.push(O.morphTargetsCount),B.push(O.morphAttributeCount),B.push(O.numDirLights),B.push(O.numPointLights),B.push(O.numSpotLights),B.push(O.numSpotLightMaps),B.push(O.numHemiLights),B.push(O.numRectAreaLights),B.push(O.numDirLightShadows),B.push(O.numPointLightShadows),B.push(O.numSpotLightShadows),B.push(O.numSpotLightShadowsWithMaps),B.push(O.numLightProbes),B.push(O.shadowMapType),B.push(O.toneMapping),B.push(O.numClippingPlanes),B.push(O.numClipIntersection),B.push(O.depthPacking)}function R(B,O){if(W.disableAll(),O.supportsVertexTextures)W.enable(0);if(O.instancing)W.enable(1);if(O.instancingColor)W.enable(2);if(O.instancingMorph)W.enable(3);if(O.matcap)W.enable(4);if(O.envMap)W.enable(5);if(O.normalMapObjectSpace)W.enable(6);if(O.normalMapTangentSpace)W.enable(7);if(O.clearcoat)W.enable(8);if(O.iridescence)W.enable(9);if(O.alphaTest)W.enable(10);if(O.vertexColors)W.enable(11);if(O.vertexAlphas)W.enable(12);if(O.vertexUv1s)W.enable(13);if(O.vertexUv2s)W.enable(14);if(O.vertexUv3s)W.enable(15);if(O.vertexTangents)W.enable(16);if(O.anisotropy)W.enable(17);if(O.alphaHash)W.enable(18);if(O.batching)W.enable(19);if(O.dispersion)W.enable(20);if(O.batchingColor)W.enable(21);if(B.push(W.mask),W.disableAll(),O.fog)W.enable(0);if(O.useFog)W.enable(1);if(O.flatShading)W.enable(2);if(O.logarithmicDepthBuffer)W.enable(3);if(O.reverseDepthBuffer)W.enable(4);if(O.skinning)W.enable(5);if(O.morphTargets)W.enable(6);if(O.morphNormals)W.enable(7);if(O.morphColors)W.enable(8);if(O.premultipliedAlpha)W.enable(9);if(O.shadowMapEnabled)W.enable(10);if(O.doubleSided)W.enable(11);if(O.flipSided)W.enable(12);if(O.useDepthPacking)W.enable(13);if(O.dithering)W.enable(14);if(O.transmission)W.enable(15);if(O.sheen)W.enable(16);if(O.opaque)W.enable(17);if(O.pointsUvs)W.enable(18);if(O.decodeVideoTexture)W.enable(19);if(O.decodeVideoTextureEmissive)W.enable(20);if(O.alphaToCoverage)W.enable(21);B.push(W.mask)}function A(B){let O=M[B.type],I;if(O){let y=R6[O];I=u1.clone(y.uniforms)}else I=B.uniforms;return I}function S(B,O){let I;for(let y=0,f=U.length;y<f;y++){let h=U[y];if(h.cacheKey===O){I=h,++I.usedTimes;break}}if(I===void 0)I=new eW($,O,B,K),U.push(I);return I}function k(B){if(--B.usedTimes===0){let O=U.indexOf(B);U[O]=U[U.length-1],U.pop(),B.destroy()}}function w(B){G.remove(B)}function x(){G.dispose()}return{getParameters:N,getProgramCacheKey:D,getUniforms:A,acquireProgram:S,releaseProgram:k,releaseShaderCache:w,programs:U,dispose:x}}function Q2(){let $=new WeakMap;function J(Y){return $.has(Y)}function Q(Y){let W=$.get(Y);if(W===void 0)W={},$.set(Y,W);return W}function Z(Y){$.delete(Y)}function X(Y,W,G){$.get(Y)[W]=G}function K(){$=new WeakMap}return{has:J,get:Q,remove:Z,update:X,dispose:K}}function Z2($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.material.id!==J.material.id)return $.material.id-J.material.id;else if($.z!==J.z)return $.z-J.z;else return $.id-J.id}function t$($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.z!==J.z)return J.z-$.z;else return $.id-J.id}function e$(){let $=[],J=0,Q=[],Z=[],X=[];function K(){J=0,Q.length=0,Z.length=0,X.length=0}function Y(q,V,F,M,z,N){let D=$[J];if(D===void 0)D={id:q.id,object:q,geometry:V,material:F,groupOrder:M,renderOrder:q.renderOrder,z,group:N},$[J]=D;else D.id=q.id,D.object=q,D.geometry=V,D.material=F,D.groupOrder=M,D.renderOrder=q.renderOrder,D.z=z,D.group=N;return J++,D}function W(q,V,F,M,z,N){let D=Y(q,V,F,M,z,N);if(F.transmission>0)Z.push(D);else if(F.transparent===!0)X.push(D);else Q.push(D)}function G(q,V,F,M,z,N){let D=Y(q,V,F,M,z,N);if(F.transmission>0)Z.unshift(D);else if(F.transparent===!0)X.unshift(D);else Q.unshift(D)}function H(q,V){if(Q.length>1)Q.sort(q||Z2);if(Z.length>1)Z.sort(V||t$);if(X.length>1)X.sort(V||t$)}function U(){for(let q=J,V=$.length;q<V;q++){let F=$[q];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Q,transmissive:Z,transparent:X,init:K,push:W,unshift:G,finish:U,sort:H}}function X2(){let $=new WeakMap;function J(Z,X){let K=$.get(Z),Y;if(K===void 0)Y=new e$,$.set(Z,[Y]);else if(X>=K.length)Y=new e$,K.push(Y);else Y=K[X];return Y}function Q(){$=new WeakMap}return{get:J,dispose:Q}}function K2(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={direction:new _,color:new N0};break;case"SpotLight":Q={position:new _,direction:new _,color:new N0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new _,color:new N0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new _,skyColor:new N0,groundColor:new N0};break;case"RectAreaLight":Q={color:new N0,position:new _,halfWidth:new _,halfHeight:new _};break}return $[J.id]=Q,Q}}}function Y2(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return $[J.id]=Q,Q}}}var W2=0;function G2($,J){return(J.castShadow?2:0)-($.castShadow?2:0)+(J.map?1:0)-($.map?1:0)}function H2($){let J=new K2,Q=Y2(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)Z.probe.push(new _);let X=new _,K=new $1,Y=new $1;function W(H){let U=0,q=0,V=0;for(let B=0;B<9;B++)Z.probe[B].set(0,0,0);let F=0,M=0,z=0,N=0,D=0,C=0,R=0,A=0,S=0,k=0,w=0;H.sort(G2);for(let B=0,O=H.length;B<O;B++){let I=H[B],y=I.color,f=I.intensity,h=I.distance,m=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)U+=y.r*f,q+=y.g*f,V+=y.b*f;else if(I.isLightProbe){for(let d=0;d<9;d++)Z.probe[d].addScaledVector(I.sh.coefficients[d],f);w++}else if(I.isDirectionalLight){let d=J.get(I);if(d.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let a=I.shadow,g=Q.get(I);g.shadowIntensity=a.intensity,g.shadowBias=a.bias,g.shadowNormalBias=a.normalBias,g.shadowRadius=a.radius,g.shadowMapSize=a.mapSize,Z.directionalShadow[F]=g,Z.directionalShadowMap[F]=m,Z.directionalShadowMatrix[F]=I.shadow.matrix,C++}Z.directional[F]=d,F++}else if(I.isSpotLight){let d=J.get(I);d.position.setFromMatrixPosition(I.matrixWorld),d.color.copy(y).multiplyScalar(f),d.distance=h,d.coneCos=Math.cos(I.angle),d.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),d.decay=I.decay,Z.spot[z]=d;let a=I.shadow;if(I.map){if(Z.spotLightMap[S]=I.map,S++,a.updateMatrices(I),I.castShadow)k++}if(Z.spotLightMatrix[z]=a.matrix,I.castShadow){let g=Q.get(I);g.shadowIntensity=a.intensity,g.shadowBias=a.bias,g.shadowNormalBias=a.normalBias,g.shadowRadius=a.radius,g.shadowMapSize=a.mapSize,Z.spotShadow[z]=g,Z.spotShadowMap[z]=m,A++}z++}else if(I.isRectAreaLight){let d=J.get(I);d.color.copy(y).multiplyScalar(f),d.halfWidth.set(I.width*0.5,0,0),d.halfHeight.set(0,I.height*0.5,0),Z.rectArea[N]=d,N++}else if(I.isPointLight){let d=J.get(I);if(d.color.copy(I.color).multiplyScalar(I.intensity),d.distance=I.distance,d.decay=I.decay,I.castShadow){let a=I.shadow,g=Q.get(I);g.shadowIntensity=a.intensity,g.shadowBias=a.bias,g.shadowNormalBias=a.normalBias,g.shadowRadius=a.radius,g.shadowMapSize=a.mapSize,g.shadowCameraNear=a.camera.near,g.shadowCameraFar=a.camera.far,Z.pointShadow[M]=g,Z.pointShadowMap[M]=m,Z.pointShadowMatrix[M]=I.shadow.matrix,R++}Z.point[M]=d,M++}else if(I.isHemisphereLight){let d=J.get(I);d.skyColor.copy(I.color).multiplyScalar(f),d.groundColor.copy(I.groundColor).multiplyScalar(f),Z.hemi[D]=d,D++}}if(N>0)if($.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=V0.LTC_FLOAT_1,Z.rectAreaLTC2=V0.LTC_FLOAT_2;else Z.rectAreaLTC1=V0.LTC_HALF_1,Z.rectAreaLTC2=V0.LTC_HALF_2;Z.ambient[0]=U,Z.ambient[1]=q,Z.ambient[2]=V;let x=Z.hash;if(x.directionalLength!==F||x.pointLength!==M||x.spotLength!==z||x.rectAreaLength!==N||x.hemiLength!==D||x.numDirectionalShadows!==C||x.numPointShadows!==R||x.numSpotShadows!==A||x.numSpotMaps!==S||x.numLightProbes!==w)Z.directional.length=F,Z.spot.length=z,Z.rectArea.length=N,Z.point.length=M,Z.hemi.length=D,Z.directionalShadow.length=C,Z.directionalShadowMap.length=C,Z.pointShadow.length=R,Z.pointShadowMap.length=R,Z.spotShadow.length=A,Z.spotShadowMap.length=A,Z.directionalShadowMatrix.length=C,Z.pointShadowMatrix.length=R,Z.spotLightMatrix.length=A+S-k,Z.spotLightMap.length=S,Z.numSpotLightShadowsWithMaps=k,Z.numLightProbes=w,x.directionalLength=F,x.pointLength=M,x.spotLength=z,x.rectAreaLength=N,x.hemiLength=D,x.numDirectionalShadows=C,x.numPointShadows=R,x.numSpotShadows=A,x.numSpotMaps=S,x.numLightProbes=w,Z.version=W2++}function G(H,U){let q=0,V=0,F=0,M=0,z=0,N=U.matrixWorldInverse;for(let D=0,C=H.length;D<C;D++){let R=H[D];if(R.isDirectionalLight){let A=Z.directional[q];A.direction.setFromMatrixPosition(R.matrixWorld),X.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(X),A.direction.transformDirection(N),q++}else if(R.isSpotLight){let A=Z.spot[F];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(N),A.direction.setFromMatrixPosition(R.matrixWorld),X.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(X),A.direction.transformDirection(N),F++}else if(R.isRectAreaLight){let A=Z.rectArea[M];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(N),Y.identity(),K.copy(R.matrixWorld),K.premultiply(N),Y.extractRotation(K),A.halfWidth.set(R.width*0.5,0,0),A.halfHeight.set(0,R.height*0.5,0),A.halfWidth.applyMatrix4(Y),A.halfHeight.applyMatrix4(Y),M++}else if(R.isPointLight){let A=Z.point[V];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(N),V++}else if(R.isHemisphereLight){let A=Z.hemi[z];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(N),z++}}}return{setup:W,setupView:G,state:Z}}function $J($){let J=new H2($),Q=[],Z=[];function X(U){H.camera=U,Q.length=0,Z.length=0}function K(U){Q.push(U)}function Y(U){Z.push(U)}function W(){J.setup(Q)}function G(U){J.setupView(Q,U)}let H={lightsArray:Q,shadowsArray:Z,camera:null,lights:J,transmissionRenderTarget:{}};return{init:X,state:H,setupLights:W,setupLightsView:G,pushLight:K,pushShadow:Y}}function U2($){let J=new WeakMap;function Q(X,K=0){let Y=J.get(X),W;if(Y===void 0)W=new $J($),J.set(X,[W]);else if(K>=Y.length)W=new $J($),Y.push(W);else W=Y[K];return W}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}class aJ extends i6{static get type(){return"MeshDepthMaterial"}constructor($){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues($)}copy($){return super.copy($),this.depthPacking=$.depthPacking,this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this}}class rJ extends i6{static get type(){return"MeshDistanceMaterial"}constructor($){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues($)}copy($){return super.copy($),this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this}}var q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`;function F2($,J,Q){let Z=new _7,X=new o,K=new o,Y=new t0,W=new aJ({depthPacking:3201}),G=new rJ,H={},U=Q.maxTextureSize,q={[0]:1,[1]:0,[2]:2},V=new G1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:q2,fragmentShader:V2}),F=V.clone();F.defines.HORIZONTAL_PASS=1;let M=new q1;M.setAttribute("position",new I1(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new x0(M,V),N=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let D=this.type;this.render=function(k,w,x){if(N.enabled===!1)return;if(N.autoUpdate===!1&&N.needsUpdate===!1)return;if(k.length===0)return;let B=$.getRenderTarget(),O=$.getActiveCubeFace(),I=$.getActiveMipmapLevel(),y=$.state;y.setBlending(0),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let f=D!==3&&this.type===3,h=D===3&&this.type!==3;for(let m=0,d=k.length;m<d;m++){let a=k[m],g=a.shadow;if(g===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;X.copy(g.mapSize);let W0=g.getFrameExtents();if(X.multiply(W0),K.copy(g.mapSize),X.x>U||X.y>U){if(X.x>U)K.x=Math.floor(U/W0.x),X.x=K.x*W0.x,g.mapSize.x=K.x;if(X.y>U)K.y=Math.floor(U/W0.y),X.y=K.y*W0.y,g.mapSize.y=K.y}if(g.map===null||f===!0||h===!0){let G0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(g.map!==null)g.map.dispose();g.map=new v1(X.x,X.y,G0),g.map.texture.name=a.name+".shadowMap",g.camera.updateProjectionMatrix()}$.setRenderTarget(g.map),$.clear();let t=g.getViewportCount();for(let G0=0;G0<t;G0++){let E0=g.getViewport(G0);Y.set(K.x*E0.x,K.y*E0.y,K.x*E0.z,K.y*E0.w),y.viewport(Y),g.updateMatrices(a,G0),Z=g.getFrustum(),A(w,x,g.camera,a,this.type)}if(g.isPointLightShadow!==!0&&this.type===3)C(g,x);g.needsUpdate=!1}D=this.type,N.needsUpdate=!1,$.setRenderTarget(B,O,I)};function C(k,w){let x=J.update(z);if(V.defines.VSM_SAMPLES!==k.blurSamples)V.defines.VSM_SAMPLES=k.blurSamples,F.defines.VSM_SAMPLES=k.blurSamples,V.needsUpdate=!0,F.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new v1(X.x,X.y);V.uniforms.shadow_pass.value=k.map.texture,V.uniforms.resolution.value=k.mapSize,V.uniforms.radius.value=k.radius,$.setRenderTarget(k.mapPass),$.clear(),$.renderBufferDirect(w,null,x,V,z,null),F.uniforms.shadow_pass.value=k.mapPass.texture,F.uniforms.resolution.value=k.mapSize,F.uniforms.radius.value=k.radius,$.setRenderTarget(k.map),$.clear(),$.renderBufferDirect(w,null,x,F,z,null)}function R(k,w,x,B){let O=null,I=x.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(I!==void 0)O=I;else if(O=x.isPointLight===!0?G:W,$.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let y=O.uuid,f=w.uuid,h=H[y];if(h===void 0)h={},H[y]=h;let m=h[f];if(m===void 0)m=O.clone(),h[f]=m,w.addEventListener("dispose",S);O=m}if(O.visible=w.visible,O.wireframe=w.wireframe,B===3)O.side=w.shadowSide!==null?w.shadowSide:w.side;else O.side=w.shadowSide!==null?w.shadowSide:q[w.side];if(O.alphaMap=w.alphaMap,O.alphaTest=w.alphaTest,O.map=w.map,O.clipShadows=w.clipShadows,O.clippingPlanes=w.clippingPlanes,O.clipIntersection=w.clipIntersection,O.displacementMap=w.displacementMap,O.displacementScale=w.displacementScale,O.displacementBias=w.displacementBias,O.wireframeLinewidth=w.wireframeLinewidth,O.linewidth=w.linewidth,x.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let y=$.properties.get(O);y.light=x}return O}function A(k,w,x,B,O){if(k.visible===!1)return;if(k.layers.test(w.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&O===3)&&(!k.frustumCulled||Z.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,k.matrixWorld);let f=J.update(k),h=k.material;if(Array.isArray(h)){let m=f.groups;for(let d=0,a=m.length;d<a;d++){let g=m[d],W0=h[g.materialIndex];if(W0&&W0.visible){let t=R(k,W0,B,O);k.onBeforeShadow($,k,w,x,f,t,g),$.renderBufferDirect(x,null,f,t,k,g),k.onAfterShadow($,k,w,x,f,t,g)}}}else if(h.visible){let m=R(k,h,B,O);k.onBeforeShadow($,k,w,x,f,m,null),$.renderBufferDirect(x,null,f,m,k,null),k.onAfterShadow($,k,w,x,f,m,null)}}}let y=k.children;for(let f=0,h=y.length;f<h;f++)A(y[f],w,x,B,O)}function S(k){k.target.removeEventListener("dispose",S);for(let x in H){let B=H[x],O=k.target.uuid;if(O in B)B[O].dispose(),delete B[O]}}}var N2={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function D2($,J){function Q(){let j=!1,Y0=new t0,s=null,e=new t0(0,0,0,0);return{setMask:function(O0){if(s!==O0&&!j)$.colorMask(O0,O0,O0,O0),s=O0},setLocked:function(O0){j=O0},setClear:function(O0,M0,d0,z1,T1){if(T1===!0)O0*=z1,M0*=z1,d0*=z1;if(Y0.set(O0,M0,d0,z1),e.equals(Y0)===!1)$.clearColor(O0,M0,d0,z1),e.copy(Y0)},reset:function(){j=!1,s=null,e.set(-1,0,0,0)}}}function Z(){let j=!1,Y0=!1,s=null,e=null,O0=null;return{setReversed:function(M0){if(Y0!==M0){let d0=J.get("EXT_clip_control");if(Y0)d0.clipControlEXT(d0.LOWER_LEFT_EXT,d0.ZERO_TO_ONE_EXT);else d0.clipControlEXT(d0.LOWER_LEFT_EXT,d0.NEGATIVE_ONE_TO_ONE_EXT);let z1=O0;O0=null,this.setClear(z1)}Y0=M0},getReversed:function(){return Y0},setTest:function(M0){if(M0)q0($.DEPTH_TEST);else y0($.DEPTH_TEST)},setMask:function(M0){if(s!==M0&&!j)$.depthMask(M0),s=M0},setFunc:function(M0){if(Y0)M0=N2[M0];if(e!==M0){switch(M0){case 0:$.depthFunc($.NEVER);break;case 1:$.depthFunc($.ALWAYS);break;case 2:$.depthFunc($.LESS);break;case 3:$.depthFunc($.LEQUAL);break;case 4:$.depthFunc($.EQUAL);break;case 5:$.depthFunc($.GEQUAL);break;case 6:$.depthFunc($.GREATER);break;case 7:$.depthFunc($.NOTEQUAL);break;default:$.depthFunc($.LEQUAL)}e=M0}},setLocked:function(M0){j=M0},setClear:function(M0){if(O0!==M0){if(Y0)M0=1-M0;$.clearDepth(M0),O0=M0}},reset:function(){j=!1,s=null,e=null,O0=null,Y0=!1}}}function X(){let j=!1,Y0=null,s=null,e=null,O0=null,M0=null,d0=null,z1=null,T1=null;return{setTest:function(Z1){if(!j)if(Z1)q0($.STENCIL_TEST);else y0($.STENCIL_TEST)},setMask:function(Z1){if(Y0!==Z1&&!j)$.stencilMask(Z1),Y0=Z1},setFunc:function(Z1,_6,N6){if(s!==Z1||e!==_6||O0!==N6)$.stencilFunc(Z1,_6,N6),s=Z1,e=_6,O0=N6},setOp:function(Z1,_6,N6){if(M0!==Z1||d0!==_6||z1!==N6)$.stencilOp(Z1,_6,N6),M0=Z1,d0=_6,z1=N6},setLocked:function(Z1){j=Z1},setClear:function(Z1){if(T1!==Z1)$.clearStencil(Z1),T1=Z1},reset:function(){j=!1,Y0=null,s=null,e=null,O0=null,M0=null,d0=null,z1=null,T1=null}}}let K=new Q,Y=new Z,W=new X,G=new WeakMap,H=new WeakMap,U={},q={},V=new WeakMap,F=[],M=null,z=!1,N=null,D=null,C=null,R=null,A=null,S=null,k=null,w=new N0(0,0,0),x=0,B=!1,O=null,I=null,y=null,f=null,h=null,m=$.getParameter($.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,a=0,g=$.getParameter($.VERSION);if(g.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(g)[1]),d=a>=1;else if(g.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),d=a>=2;let W0=null,t={},G0=$.getParameter($.SCISSOR_BOX),E0=$.getParameter($.VIEWPORT),c=new t0().fromArray(G0),J0=new t0().fromArray(E0);function w0(j,Y0,s,e){let O0=new Uint8Array(4),M0=$.createTexture();$.bindTexture(j,M0),$.texParameteri(j,$.TEXTURE_MIN_FILTER,$.NEAREST),$.texParameteri(j,$.TEXTURE_MAG_FILTER,$.NEAREST);for(let d0=0;d0<s;d0++)if(j===$.TEXTURE_3D||j===$.TEXTURE_2D_ARRAY)$.texImage3D(Y0,0,$.RGBA,1,1,e,0,$.RGBA,$.UNSIGNED_BYTE,O0);else $.texImage2D(Y0+d0,0,$.RGBA,1,1,0,$.RGBA,$.UNSIGNED_BYTE,O0);return M0}let B0={};B0[$.TEXTURE_2D]=w0($.TEXTURE_2D,$.TEXTURE_2D,1),B0[$.TEXTURE_CUBE_MAP]=w0($.TEXTURE_CUBE_MAP,$.TEXTURE_CUBE_MAP_POSITIVE_X,6),B0[$.TEXTURE_2D_ARRAY]=w0($.TEXTURE_2D_ARRAY,$.TEXTURE_2D_ARRAY,1,1),B0[$.TEXTURE_3D]=w0($.TEXTURE_3D,$.TEXTURE_3D,1,1),K.setClear(0,0,0,1),Y.setClear(1),W.setClear(0),q0($.DEPTH_TEST),Y.setFunc(3),k0(!1),Q0(1),q0($.CULL_FACE),C0(0);function q0(j){if(U[j]!==!0)$.enable(j),U[j]=!0}function y0(j){if(U[j]!==!1)$.disable(j),U[j]=!1}function h0(j,Y0){if(q[j]!==Y0){if($.bindFramebuffer(j,Y0),q[j]=Y0,j===$.DRAW_FRAMEBUFFER)q[$.FRAMEBUFFER]=Y0;if(j===$.FRAMEBUFFER)q[$.DRAW_FRAMEBUFFER]=Y0;return!0}return!1}function b0(j,Y0){let s=F,e=!1;if(j){if(s=V.get(Y0),s===void 0)s=[],V.set(Y0,s);let O0=j.textures;if(s.length!==O0.length||s[0]!==$.COLOR_ATTACHMENT0){for(let M0=0,d0=O0.length;M0<d0;M0++)s[M0]=$.COLOR_ATTACHMENT0+M0;s.length=O0.length,e=!0}}else if(s[0]!==$.BACK)s[0]=$.BACK,e=!0;if(e)$.drawBuffers(s)}function r(j){if(M!==j)return $.useProgram(j),M=j,!0;return!1}let X0={[100]:$.FUNC_ADD,[101]:$.FUNC_SUBTRACT,[102]:$.FUNC_REVERSE_SUBTRACT};X0[103]=$.MIN,X0[104]=$.MAX;let P={[200]:$.ZERO,[201]:$.ONE,[202]:$.SRC_COLOR,[204]:$.SRC_ALPHA,[210]:$.SRC_ALPHA_SATURATE,[208]:$.DST_COLOR,[206]:$.DST_ALPHA,[203]:$.ONE_MINUS_SRC_COLOR,[205]:$.ONE_MINUS_SRC_ALPHA,[209]:$.ONE_MINUS_DST_COLOR,[207]:$.ONE_MINUS_DST_ALPHA,[211]:$.CONSTANT_COLOR,[212]:$.ONE_MINUS_CONSTANT_COLOR,[213]:$.CONSTANT_ALPHA,[214]:$.ONE_MINUS_CONSTANT_ALPHA};function C0(j,Y0,s,e,O0,M0,d0,z1,T1,Z1){if(j===0){if(z===!0)y0($.BLEND),z=!1;return}if(z===!1)q0($.BLEND),z=!0;if(j!==5){if(j!==N||Z1!==B){if(D!==100||A!==100)$.blendEquation($.FUNC_ADD),D=100,A=100;if(Z1)switch(j){case 1:$.blendFuncSeparate($.ONE,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.ONE,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFuncSeparate($.ZERO,$.SRC_COLOR,$.ZERO,$.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case 1:$.blendFuncSeparate($.SRC_ALPHA,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.SRC_ALPHA,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFunc($.ZERO,$.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}C=null,R=null,S=null,k=null,w.set(0,0,0),x=0,N=j,B=Z1}return}if(O0=O0||Y0,M0=M0||s,d0=d0||e,Y0!==D||O0!==A)$.blendEquationSeparate(X0[Y0],X0[O0]),D=Y0,A=O0;if(s!==C||e!==R||M0!==S||d0!==k)$.blendFuncSeparate(P[s],P[e],P[M0],P[d0]),C=s,R=e,S=M0,k=d0;if(z1.equals(w)===!1||T1!==x)$.blendColor(z1.r,z1.g,z1.b,T1),w.copy(z1),x=T1;N=j,B=!1}function K0(j,Y0){j.side===2?y0($.CULL_FACE):q0($.CULL_FACE);let s=j.side===1;if(Y0)s=!s;k0(s),j.blending===1&&j.transparent===!1?C0(0):C0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),Y.setFunc(j.depthFunc),Y.setTest(j.depthTest),Y.setMask(j.depthWrite),K.setMask(j.colorWrite);let e=j.stencilWrite;if(W.setTest(e),e)W.setMask(j.stencilWriteMask),W.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),W.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);R0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q0($.SAMPLE_ALPHA_TO_COVERAGE):y0($.SAMPLE_ALPHA_TO_COVERAGE)}function k0(j){if(O!==j){if(j)$.frontFace($.CW);else $.frontFace($.CCW);O=j}}function Q0(j){if(j!==0){if(q0($.CULL_FACE),j!==I)if(j===1)$.cullFace($.BACK);else if(j===2)$.cullFace($.FRONT);else $.cullFace($.FRONT_AND_BACK)}else y0($.CULL_FACE);I=j}function v0(j){if(j!==y){if(d)$.lineWidth(j);y=j}}function R0(j,Y0,s){if(j){if(q0($.POLYGON_OFFSET_FILL),f!==Y0||h!==s)$.polygonOffset(Y0,s),f=Y0,h=s}else y0($.POLYGON_OFFSET_FILL)}function L0(j){if(j)q0($.SCISSOR_TEST);else y0($.SCISSOR_TEST)}function T(j){if(j===void 0)j=$.TEXTURE0+m-1;if(W0!==j)$.activeTexture(j),W0=j}function E(j,Y0,s){if(s===void 0)if(W0===null)s=$.TEXTURE0+m-1;else s=W0;let e=t[s];if(e===void 0)e={type:void 0,texture:void 0},t[s]=e;if(e.type!==j||e.texture!==Y0){if(W0!==s)$.activeTexture(s),W0=s;$.bindTexture(j,Y0||B0[j]),e.type=j,e.texture=Y0}}function p(){let j=t[W0];if(j!==void 0&&j.type!==void 0)$.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function i(){try{$.compressedTexImage2D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $0(){try{$.compressedTexImage3D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function n(){try{$.texSubImage2D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function j0(){try{$.texSubImage3D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function F0(){try{$.compressedTexSubImage2D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function D0(){try{$.compressedTexSubImage3D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function p0(){try{$.texStorage2D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function H0(){try{$.texStorage3D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _0(){try{$.texImage2D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function i0(){try{$.texImage3D.apply($,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function f0(j){if(c.equals(j)===!1)$.scissor(j.x,j.y,j.z,j.w),c.copy(j)}function A0(j){if(J0.equals(j)===!1)$.viewport(j.x,j.y,j.z,j.w),J0.copy(j)}function m0(j,Y0){let s=H.get(Y0);if(s===void 0)s=new WeakMap,H.set(Y0,s);let e=s.get(j);if(e===void 0)e=$.getUniformBlockIndex(Y0,j.name),s.set(j,e)}function n0(j,Y0){let e=H.get(Y0).get(j);if(G.get(Y0)!==e)$.uniformBlockBinding(Y0,e,j.__bindingPointIndex),G.set(Y0,e)}function N1(){$.disable($.BLEND),$.disable($.CULL_FACE),$.disable($.DEPTH_TEST),$.disable($.POLYGON_OFFSET_FILL),$.disable($.SCISSOR_TEST),$.disable($.STENCIL_TEST),$.disable($.SAMPLE_ALPHA_TO_COVERAGE),$.blendEquation($.FUNC_ADD),$.blendFunc($.ONE,$.ZERO),$.blendFuncSeparate($.ONE,$.ZERO,$.ONE,$.ZERO),$.blendColor(0,0,0,0),$.colorMask(!0,!0,!0,!0),$.clearColor(0,0,0,0),$.depthMask(!0),$.depthFunc($.LESS),Y.setReversed(!1),$.clearDepth(1),$.stencilMask(4294967295),$.stencilFunc($.ALWAYS,0,4294967295),$.stencilOp($.KEEP,$.KEEP,$.KEEP),$.clearStencil(0),$.cullFace($.BACK),$.frontFace($.CCW),$.polygonOffset(0,0),$.activeTexture($.TEXTURE0),$.bindFramebuffer($.FRAMEBUFFER,null),$.bindFramebuffer($.DRAW_FRAMEBUFFER,null),$.bindFramebuffer($.READ_FRAMEBUFFER,null),$.useProgram(null),$.lineWidth(1),$.scissor(0,0,$.canvas.width,$.canvas.height),$.viewport(0,0,$.canvas.width,$.canvas.height),U={},W0=null,t={},q={},V=new WeakMap,F=[],M=null,z=!1,N=null,D=null,C=null,R=null,A=null,S=null,k=null,w=new N0(0,0,0),x=0,B=!1,O=null,I=null,y=null,f=null,h=null,c.set(0,0,$.canvas.width,$.canvas.height),J0.set(0,0,$.canvas.width,$.canvas.height),K.reset(),Y.reset(),W.reset()}return{buffers:{color:K,depth:Y,stencil:W},enable:q0,disable:y0,bindFramebuffer:h0,drawBuffers:b0,useProgram:r,setBlending:C0,setMaterial:K0,setFlipSided:k0,setCullFace:Q0,setLineWidth:v0,setPolygonOffset:R0,setScissorTest:L0,activeTexture:T,bindTexture:E,unbindTexture:p,compressedTexImage2D:i,compressedTexImage3D:$0,texImage2D:_0,texImage3D:i0,updateUBOMapping:m0,uniformBlockBinding:n0,texStorage2D:p0,texStorage3D:H0,texSubImage2D:n,texSubImage3D:j0,compressedTexSubImage2D:F0,compressedTexSubImage3D:D0,scissor:f0,viewport:A0,reset:N1}}function JJ($,J,Q,Z){let X=M2(Z);switch(Q){case 1021:return $*J;case 1024:return $*J;case 1025:return $*J*2;case 1028:return $*J/X.components*X.byteLength;case 1029:return $*J/X.components*X.byteLength;case 1030:return $*J*2/X.components*X.byteLength;case 1031:return $*J*2/X.components*X.byteLength;case 1022:return $*J*3/X.components*X.byteLength;case 1023:return $*J*4/X.components*X.byteLength;case 1033:return $*J*4/X.components*X.byteLength;case 33776:case 33777:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 33778:case 33779:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 35841:case 35843:return Math.max($,16)*Math.max(J,8)/4;case 35840:case 35842:return Math.max($,8)*Math.max(J,8)/2;case 36196:case 37492:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 37496:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37808:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37809:return Math.floor(($+4)/5)*Math.floor((J+3)/4)*16;case 37810:return Math.floor(($+4)/5)*Math.floor((J+4)/5)*16;case 37811:return Math.floor(($+5)/6)*Math.floor((J+4)/5)*16;case 37812:return Math.floor(($+5)/6)*Math.floor((J+5)/6)*16;case 37813:return Math.floor(($+7)/8)*Math.floor((J+4)/5)*16;case 37814:return Math.floor(($+7)/8)*Math.floor((J+5)/6)*16;case 37815:return Math.floor(($+7)/8)*Math.floor((J+7)/8)*16;case 37816:return Math.floor(($+9)/10)*Math.floor((J+4)/5)*16;case 37817:return Math.floor(($+9)/10)*Math.floor((J+5)/6)*16;case 37818:return Math.floor(($+9)/10)*Math.floor((J+7)/8)*16;case 37819:return Math.floor(($+9)/10)*Math.floor((J+9)/10)*16;case 37820:return Math.floor(($+11)/12)*Math.floor((J+9)/10)*16;case 37821:return Math.floor(($+11)/12)*Math.floor((J+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil($/4)*Math.ceil(J/4)*16;case 36283:case 36284:return Math.ceil($/4)*Math.ceil(J/4)*8;case 36285:case 36286:return Math.ceil($/4)*Math.ceil(J/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function M2($){switch($){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${$}.`)}function z2($,J,Q,Z,X,K,Y){let W=J.has("WEBGL_multisampled_render_to_texture")?J.get("WEBGL_multisampled_render_to_texture"):null,G=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new o,U=new WeakMap,q,V=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function M(T,E){return F?new OffscreenCanvas(T,E):z8("canvas")}function z(T,E,p){let i=1,$0=L0(T);if($0.width>p||$0.height>p)i=p/Math.max($0.width,$0.height);if(i<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let n=Math.floor(i*$0.width),j0=Math.floor(i*$0.height);if(q===void 0)q=M(n,j0);let F0=E?M(n,j0):q;return F0.width=n,F0.height=j0,F0.getContext("2d").drawImage(T,0,0,n,j0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$0.width+"x"+$0.height+") to ("+n+"x"+j0+")."),F0}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$0.width+"x"+$0.height+").");return T}return T}function N(T){return T.generateMipmaps}function D(T){$.generateMipmap(T)}function C(T){if(T.isWebGLCubeRenderTarget)return $.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return $.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return $.TEXTURE_2D_ARRAY;return $.TEXTURE_2D}function R(T,E,p,i,$0=!1){if(T!==null){if($[T]!==void 0)return $[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let n=E;if(E===$.RED){if(p===$.FLOAT)n=$.R32F;if(p===$.HALF_FLOAT)n=$.R16F;if(p===$.UNSIGNED_BYTE)n=$.R8}if(E===$.RED_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.R8UI;if(p===$.UNSIGNED_SHORT)n=$.R16UI;if(p===$.UNSIGNED_INT)n=$.R32UI;if(p===$.BYTE)n=$.R8I;if(p===$.SHORT)n=$.R16I;if(p===$.INT)n=$.R32I}if(E===$.RG){if(p===$.FLOAT)n=$.RG32F;if(p===$.HALF_FLOAT)n=$.RG16F;if(p===$.UNSIGNED_BYTE)n=$.RG8}if(E===$.RG_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RG8UI;if(p===$.UNSIGNED_SHORT)n=$.RG16UI;if(p===$.UNSIGNED_INT)n=$.RG32UI;if(p===$.BYTE)n=$.RG8I;if(p===$.SHORT)n=$.RG16I;if(p===$.INT)n=$.RG32I}if(E===$.RGB_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RGB8UI;if(p===$.UNSIGNED_SHORT)n=$.RGB16UI;if(p===$.UNSIGNED_INT)n=$.RGB32UI;if(p===$.BYTE)n=$.RGB8I;if(p===$.SHORT)n=$.RGB16I;if(p===$.INT)n=$.RGB32I}if(E===$.RGBA_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RGBA8UI;if(p===$.UNSIGNED_SHORT)n=$.RGBA16UI;if(p===$.UNSIGNED_INT)n=$.RGBA32UI;if(p===$.BYTE)n=$.RGBA8I;if(p===$.SHORT)n=$.RGBA16I;if(p===$.INT)n=$.RGBA32I}if(E===$.RGB){if(p===$.UNSIGNED_INT_5_9_9_9_REV)n=$.RGB9_E5}if(E===$.RGBA){let j0=$0?"linear":a0.getTransfer(i);if(p===$.FLOAT)n=$.RGBA32F;if(p===$.HALF_FLOAT)n=$.RGBA16F;if(p===$.UNSIGNED_BYTE)n=j0==="srgb"?$.SRGB8_ALPHA8:$.RGBA8;if(p===$.UNSIGNED_SHORT_4_4_4_4)n=$.RGBA4;if(p===$.UNSIGNED_SHORT_5_5_5_1)n=$.RGB5_A1}if(n===$.R16F||n===$.R32F||n===$.RG16F||n===$.RG32F||n===$.RGBA16F||n===$.RGBA32F)J.get("EXT_color_buffer_float");return n}function A(T,E){let p;if(T){if(E===null||E===1014||E===1020)p=$.DEPTH24_STENCIL8;else if(E===1015)p=$.DEPTH32F_STENCIL8;else if(E===1012)p=$.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===1014||E===1020)p=$.DEPTH_COMPONENT24;else if(E===1015)p=$.DEPTH_COMPONENT32F;else if(E===1012)p=$.DEPTH_COMPONENT16;return p}function S(T,E){if(N(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006)return Math.log2(Math.max(E.width,E.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return E.mipmaps.length;else return 1}function k(T){let E=T.target;if(E.removeEventListener("dispose",k),x(E),E.isVideoTexture)U.delete(E)}function w(T){let E=T.target;E.removeEventListener("dispose",w),O(E)}function x(T){let E=Z.get(T);if(E.__webglInit===void 0)return;let p=T.source,i=V.get(p);if(i){let $0=i[E.__cacheKey];if($0.usedTimes--,$0.usedTimes===0)B(T);if(Object.keys(i).length===0)V.delete(p)}Z.remove(T)}function B(T){let E=Z.get(T);$.deleteTexture(E.__webglTexture);let p=T.source,i=V.get(p);delete i[E.__cacheKey],Y.memory.textures--}function O(T){let E=Z.get(T);if(T.depthTexture)T.depthTexture.dispose(),Z.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let i=0;i<6;i++){if(Array.isArray(E.__webglFramebuffer[i]))for(let $0=0;$0<E.__webglFramebuffer[i].length;$0++)$.deleteFramebuffer(E.__webglFramebuffer[i][$0]);else $.deleteFramebuffer(E.__webglFramebuffer[i]);if(E.__webglDepthbuffer)$.deleteRenderbuffer(E.__webglDepthbuffer[i])}else{if(Array.isArray(E.__webglFramebuffer))for(let i=0;i<E.__webglFramebuffer.length;i++)$.deleteFramebuffer(E.__webglFramebuffer[i]);else $.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)$.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)$.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let i=0;i<E.__webglColorRenderbuffer.length;i++)if(E.__webglColorRenderbuffer[i])$.deleteRenderbuffer(E.__webglColorRenderbuffer[i])}if(E.__webglDepthRenderbuffer)$.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let p=T.textures;for(let i=0,$0=p.length;i<$0;i++){let n=Z.get(p[i]);if(n.__webglTexture)$.deleteTexture(n.__webglTexture),Y.memory.textures--;Z.remove(p[i])}Z.remove(T)}let I=0;function y(){I=0}function f(){let T=I;if(T>=X.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+X.maxTextures);return I+=1,T}function h(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function m(T,E){let p=Z.get(T);if(T.isVideoTexture)v0(T);if(T.isRenderTargetTexture===!1&&T.version>0&&p.__version!==T.version){let i=T.image;if(i===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(i.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J0(p,T,E);return}}Q.bindTexture($.TEXTURE_2D,p.__webglTexture,$.TEXTURE0+E)}function d(T,E){let p=Z.get(T);if(T.version>0&&p.__version!==T.version){J0(p,T,E);return}Q.bindTexture($.TEXTURE_2D_ARRAY,p.__webglTexture,$.TEXTURE0+E)}function a(T,E){let p=Z.get(T);if(T.version>0&&p.__version!==T.version){J0(p,T,E);return}Q.bindTexture($.TEXTURE_3D,p.__webglTexture,$.TEXTURE0+E)}function g(T,E){let p=Z.get(T);if(T.version>0&&p.__version!==T.version){w0(p,T,E);return}Q.bindTexture($.TEXTURE_CUBE_MAP,p.__webglTexture,$.TEXTURE0+E)}let W0={[1000]:$.REPEAT,[1001]:$.CLAMP_TO_EDGE,[1002]:$.MIRRORED_REPEAT},t={[1003]:$.NEAREST,[1004]:$.NEAREST_MIPMAP_NEAREST,[1005]:$.NEAREST_MIPMAP_LINEAR,[1006]:$.LINEAR,[1007]:$.LINEAR_MIPMAP_NEAREST,[1008]:$.LINEAR_MIPMAP_LINEAR},G0={[512]:$.NEVER,[519]:$.ALWAYS,[513]:$.LESS,[515]:$.LEQUAL,[514]:$.EQUAL,[518]:$.GEQUAL,[516]:$.GREATER,[517]:$.NOTEQUAL};function E0(T,E){if(E.type===1015&&J.has("OES_texture_float_linear")===!1&&(E.magFilter===1006||E.magFilter===1007||E.magFilter===1005||E.magFilter===1008||E.minFilter===1006||E.minFilter===1007||E.minFilter===1005||E.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if($.texParameteri(T,$.TEXTURE_WRAP_S,W0[E.wrapS]),$.texParameteri(T,$.TEXTURE_WRAP_T,W0[E.wrapT]),T===$.TEXTURE_3D||T===$.TEXTURE_2D_ARRAY)$.texParameteri(T,$.TEXTURE_WRAP_R,W0[E.wrapR]);if($.texParameteri(T,$.TEXTURE_MAG_FILTER,t[E.magFilter]),$.texParameteri(T,$.TEXTURE_MIN_FILTER,t[E.minFilter]),E.compareFunction)$.texParameteri(T,$.TEXTURE_COMPARE_MODE,$.COMPARE_REF_TO_TEXTURE),$.texParameteri(T,$.TEXTURE_COMPARE_FUNC,G0[E.compareFunction]);if(J.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===1003)return;if(E.minFilter!==1005&&E.minFilter!==1008)return;if(E.type===1015&&J.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||Z.get(E).__currentAnisotropy){let p=J.get("EXT_texture_filter_anisotropic");$.texParameterf(T,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,X.getMaxAnisotropy())),Z.get(E).__currentAnisotropy=E.anisotropy}}}function c(T,E){let p=!1;if(T.__webglInit===void 0)T.__webglInit=!0,E.addEventListener("dispose",k);let i=E.source,$0=V.get(i);if($0===void 0)$0={},V.set(i,$0);let n=h(E);if(n!==T.__cacheKey){if($0[n]===void 0)$0[n]={texture:$.createTexture(),usedTimes:0},Y.memory.textures++,p=!0;$0[n].usedTimes++;let j0=$0[T.__cacheKey];if(j0!==void 0){if($0[T.__cacheKey].usedTimes--,j0.usedTimes===0)B(E)}T.__cacheKey=n,T.__webglTexture=$0[n].texture}return p}function J0(T,E,p){let i=$.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)i=$.TEXTURE_2D_ARRAY;if(E.isData3DTexture)i=$.TEXTURE_3D;let $0=c(T,E),n=E.source;Q.bindTexture(i,T.__webglTexture,$.TEXTURE0+p);let j0=Z.get(n);if(n.version!==j0.__version||$0===!0){Q.activeTexture($.TEXTURE0+p);let F0=a0.getPrimaries(a0.workingColorSpace),D0=E.colorSpace===""?null:a0.getPrimaries(E.colorSpace),p0=E.colorSpace===""||F0===D0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,E.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,E.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,p0);let H0=z(E.image,!1,X.maxTextureSize);H0=R0(E,H0);let _0=K.convert(E.format,E.colorSpace),i0=K.convert(E.type),f0=R(E.internalFormat,_0,i0,E.colorSpace,E.isVideoTexture);E0(i,E);let A0,m0=E.mipmaps,n0=E.isVideoTexture!==!0,N1=j0.__version===void 0||$0===!0,j=n.dataReady,Y0=S(E,H0);if(E.isDepthTexture){if(f0=A(E.format===1027,E.type),N1)if(n0)Q.texStorage2D($.TEXTURE_2D,1,f0,H0.width,H0.height);else Q.texImage2D($.TEXTURE_2D,0,f0,H0.width,H0.height,0,_0,i0,null)}else if(E.isDataTexture)if(m0.length>0){if(n0&&N1)Q.texStorage2D($.TEXTURE_2D,Y0,f0,m0[0].width,m0[0].height);for(let s=0,e=m0.length;s<e;s++)if(A0=m0[s],n0){if(j)Q.texSubImage2D($.TEXTURE_2D,s,0,0,A0.width,A0.height,_0,i0,A0.data)}else Q.texImage2D($.TEXTURE_2D,s,f0,A0.width,A0.height,0,_0,i0,A0.data);E.generateMipmaps=!1}else if(n0){if(N1)Q.texStorage2D($.TEXTURE_2D,Y0,f0,H0.width,H0.height);if(j)Q.texSubImage2D($.TEXTURE_2D,0,0,0,H0.width,H0.height,_0,i0,H0.data)}else Q.texImage2D($.TEXTURE_2D,0,f0,H0.width,H0.height,0,_0,i0,H0.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(n0&&N1)Q.texStorage3D($.TEXTURE_2D_ARRAY,Y0,f0,m0[0].width,m0[0].height,H0.depth);for(let s=0,e=m0.length;s<e;s++)if(A0=m0[s],E.format!==1023)if(_0!==null)if(n0){if(j)if(E.layerUpdates.size>0){let O0=JJ(A0.width,A0.height,E.format,E.type);for(let M0 of E.layerUpdates){let d0=A0.data.subarray(M0*O0/A0.data.BYTES_PER_ELEMENT,(M0+1)*O0/A0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,M0,A0.width,A0.height,1,_0,d0)}E.clearLayerUpdates()}else Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,0,A0.width,A0.height,H0.depth,_0,A0.data)}else Q.compressedTexImage3D($.TEXTURE_2D_ARRAY,s,f0,A0.width,A0.height,H0.depth,0,A0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(j)Q.texSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,0,A0.width,A0.height,H0.depth,_0,i0,A0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,s,f0,A0.width,A0.height,H0.depth,0,_0,i0,A0.data)}else{if(n0&&N1)Q.texStorage2D($.TEXTURE_2D,Y0,f0,m0[0].width,m0[0].height);for(let s=0,e=m0.length;s<e;s++)if(A0=m0[s],E.format!==1023)if(_0!==null)if(n0){if(j)Q.compressedTexSubImage2D($.TEXTURE_2D,s,0,0,A0.width,A0.height,_0,A0.data)}else Q.compressedTexImage2D($.TEXTURE_2D,s,f0,A0.width,A0.height,0,A0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(j)Q.texSubImage2D($.TEXTURE_2D,s,0,0,A0.width,A0.height,_0,i0,A0.data)}else Q.texImage2D($.TEXTURE_2D,s,f0,A0.width,A0.height,0,_0,i0,A0.data)}else if(E.isDataArrayTexture)if(n0){if(N1)Q.texStorage3D($.TEXTURE_2D_ARRAY,Y0,f0,H0.width,H0.height,H0.depth);if(j)if(E.layerUpdates.size>0){let s=JJ(H0.width,H0.height,E.format,E.type);for(let e of E.layerUpdates){let O0=H0.data.subarray(e*s/H0.data.BYTES_PER_ELEMENT,(e+1)*s/H0.data.BYTES_PER_ELEMENT);Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,e,H0.width,H0.height,1,_0,i0,O0)}E.clearLayerUpdates()}else Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,0,H0.width,H0.height,H0.depth,_0,i0,H0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,0,f0,H0.width,H0.height,H0.depth,0,_0,i0,H0.data);else if(E.isData3DTexture)if(n0){if(N1)Q.texStorage3D($.TEXTURE_3D,Y0,f0,H0.width,H0.height,H0.depth);if(j)Q.texSubImage3D($.TEXTURE_3D,0,0,0,0,H0.width,H0.height,H0.depth,_0,i0,H0.data)}else Q.texImage3D($.TEXTURE_3D,0,f0,H0.width,H0.height,H0.depth,0,_0,i0,H0.data);else if(E.isFramebufferTexture){if(N1)if(n0)Q.texStorage2D($.TEXTURE_2D,Y0,f0,H0.width,H0.height);else{let{width:s,height:e}=H0;for(let O0=0;O0<Y0;O0++)Q.texImage2D($.TEXTURE_2D,O0,f0,s,e,0,_0,i0,null),s>>=1,e>>=1}}else if(m0.length>0){if(n0&&N1){let s=L0(m0[0]);Q.texStorage2D($.TEXTURE_2D,Y0,f0,s.width,s.height)}for(let s=0,e=m0.length;s<e;s++)if(A0=m0[s],n0){if(j)Q.texSubImage2D($.TEXTURE_2D,s,0,0,_0,i0,A0)}else Q.texImage2D($.TEXTURE_2D,s,f0,_0,i0,A0);E.generateMipmaps=!1}else if(n0){if(N1){let s=L0(H0);Q.texStorage2D($.TEXTURE_2D,Y0,f0,s.width,s.height)}if(j)Q.texSubImage2D($.TEXTURE_2D,0,0,0,_0,i0,H0)}else Q.texImage2D($.TEXTURE_2D,0,f0,_0,i0,H0);if(N(E))D(i);if(j0.__version=n.version,E.onUpdate)E.onUpdate(E)}T.__version=E.version}function w0(T,E,p){if(E.image.length!==6)return;let i=c(T,E),$0=E.source;Q.bindTexture($.TEXTURE_CUBE_MAP,T.__webglTexture,$.TEXTURE0+p);let n=Z.get($0);if($0.version!==n.__version||i===!0){Q.activeTexture($.TEXTURE0+p);let j0=a0.getPrimaries(a0.workingColorSpace),F0=E.colorSpace===""?null:a0.getPrimaries(E.colorSpace),D0=E.colorSpace===""||j0===F0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,E.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,E.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,D0);let p0=E.isCompressedTexture||E.image[0].isCompressedTexture,H0=E.image[0]&&E.image[0].isDataTexture,_0=[];for(let e=0;e<6;e++){if(!p0&&!H0)_0[e]=z(E.image[e],!0,X.maxCubemapSize);else _0[e]=H0?E.image[e].image:E.image[e];_0[e]=R0(E,_0[e])}let i0=_0[0],f0=K.convert(E.format,E.colorSpace),A0=K.convert(E.type),m0=R(E.internalFormat,f0,A0,E.colorSpace),n0=E.isVideoTexture!==!0,N1=n.__version===void 0||i===!0,j=$0.dataReady,Y0=S(E,i0);E0($.TEXTURE_CUBE_MAP,E);let s;if(p0){if(n0&&N1)Q.texStorage2D($.TEXTURE_CUBE_MAP,Y0,m0,i0.width,i0.height);for(let e=0;e<6;e++){s=_0[e].mipmaps;for(let O0=0;O0<s.length;O0++){let M0=s[O0];if(E.format!==1023)if(f0!==null)if(n0){if(j)Q.compressedTexSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,0,0,M0.width,M0.height,f0,M0.data)}else Q.compressedTexImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,m0,M0.width,M0.height,0,M0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(n0){if(j)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,0,0,M0.width,M0.height,f0,A0,M0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0,m0,M0.width,M0.height,0,f0,A0,M0.data)}}}else{if(s=E.mipmaps,n0&&N1){if(s.length>0)Y0++;let e=L0(_0[0]);Q.texStorage2D($.TEXTURE_CUBE_MAP,Y0,m0,e.width,e.height)}for(let e=0;e<6;e++)if(H0){if(n0){if(j)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_0[e].width,_0[e].height,f0,A0,_0[e].data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,m0,_0[e].width,_0[e].height,0,f0,A0,_0[e].data);for(let O0=0;O0<s.length;O0++){let d0=s[O0].image[e].image;if(n0){if(j)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,0,0,d0.width,d0.height,f0,A0,d0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,m0,d0.width,d0.height,0,f0,A0,d0.data)}}else{if(n0){if(j)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f0,A0,_0[e])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,m0,f0,A0,_0[e]);for(let O0=0;O0<s.length;O0++){let M0=s[O0];if(n0){if(j)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,0,0,f0,A0,M0.image[e])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,O0+1,m0,f0,A0,M0.image[e])}}}if(N(E))D($.TEXTURE_CUBE_MAP);if(n.__version=$0.version,E.onUpdate)E.onUpdate(E)}T.__version=E.version}function B0(T,E,p,i,$0,n){let j0=K.convert(p.format,p.colorSpace),F0=K.convert(p.type),D0=R(p.internalFormat,j0,F0,p.colorSpace),p0=Z.get(E),H0=Z.get(p);if(H0.__renderTarget=E,!p0.__hasExternalTextures){let _0=Math.max(1,E.width>>n),i0=Math.max(1,E.height>>n);if($0===$.TEXTURE_3D||$0===$.TEXTURE_2D_ARRAY)Q.texImage3D($0,n,D0,_0,i0,E.depth,0,j0,F0,null);else Q.texImage2D($0,n,D0,_0,i0,0,j0,F0,null)}if(Q.bindFramebuffer($.FRAMEBUFFER,T),Q0(E))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,i,$0,H0.__webglTexture,0,k0(E));else if($0===$.TEXTURE_2D||$0>=$.TEXTURE_CUBE_MAP_POSITIVE_X&&$0<=$.TEXTURE_CUBE_MAP_NEGATIVE_Z)$.framebufferTexture2D($.FRAMEBUFFER,i,$0,H0.__webglTexture,n);Q.bindFramebuffer($.FRAMEBUFFER,null)}function q0(T,E,p){if($.bindRenderbuffer($.RENDERBUFFER,T),E.depthBuffer){let i=E.depthTexture,$0=i&&i.isDepthTexture?i.type:null,n=A(E.stencilBuffer,$0),j0=E.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,F0=k0(E);if(Q0(E))W.renderbufferStorageMultisampleEXT($.RENDERBUFFER,F0,n,E.width,E.height);else if(p)$.renderbufferStorageMultisample($.RENDERBUFFER,F0,n,E.width,E.height);else $.renderbufferStorage($.RENDERBUFFER,n,E.width,E.height);$.framebufferRenderbuffer($.FRAMEBUFFER,j0,$.RENDERBUFFER,T)}else{let i=E.textures;for(let $0=0;$0<i.length;$0++){let n=i[$0],j0=K.convert(n.format,n.colorSpace),F0=K.convert(n.type),D0=R(n.internalFormat,j0,F0,n.colorSpace),p0=k0(E);if(p&&Q0(E)===!1)$.renderbufferStorageMultisample($.RENDERBUFFER,p0,D0,E.width,E.height);else if(Q0(E))W.renderbufferStorageMultisampleEXT($.RENDERBUFFER,p0,D0,E.width,E.height);else $.renderbufferStorage($.RENDERBUFFER,D0,E.width,E.height)}}$.bindRenderbuffer($.RENDERBUFFER,null)}function y0(T,E){if(E&&E.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer($.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let i=Z.get(E.depthTexture);if(i.__renderTarget=E,!i.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0;m(E.depthTexture,0);let $0=i.__webglTexture,n=k0(E);if(E.depthTexture.format===1026)if(Q0(E))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,$0,0,n);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,$0,0);else if(E.depthTexture.format===1027)if(Q0(E))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,$0,0,n);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,$0,0);else throw Error("Unknown depthTexture format")}function h0(T){let E=Z.get(T),p=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let i=T.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(i){let $0=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,i.removeEventListener("dispose",$0)};i.addEventListener("dispose",$0),E.__depthDisposeCallback=$0}E.__boundDepthTexture=i}if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(p)throw Error("target.depthTexture not supported in Cube render targets");y0(E.__webglFramebuffer,T)}else if(p){E.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(Q.bindFramebuffer($.FRAMEBUFFER,E.__webglFramebuffer[i]),E.__webglDepthbuffer[i]===void 0)E.__webglDepthbuffer[i]=$.createRenderbuffer(),q0(E.__webglDepthbuffer[i],T,!1);else{let $0=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,n=E.__webglDepthbuffer[i];$.bindRenderbuffer($.RENDERBUFFER,n),$.framebufferRenderbuffer($.FRAMEBUFFER,$0,$.RENDERBUFFER,n)}}else if(Q.bindFramebuffer($.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=$.createRenderbuffer(),q0(E.__webglDepthbuffer,T,!1);else{let i=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,$0=E.__webglDepthbuffer;$.bindRenderbuffer($.RENDERBUFFER,$0),$.framebufferRenderbuffer($.FRAMEBUFFER,i,$.RENDERBUFFER,$0)}Q.bindFramebuffer($.FRAMEBUFFER,null)}function b0(T,E,p){let i=Z.get(T);if(E!==void 0)B0(i.__webglFramebuffer,T,T.texture,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,0);if(p!==void 0)h0(T)}function r(T){let E=T.texture,p=Z.get(T),i=Z.get(E);T.addEventListener("dispose",w);let $0=T.textures,n=T.isWebGLCubeRenderTarget===!0,j0=$0.length>1;if(!j0){if(i.__webglTexture===void 0)i.__webglTexture=$.createTexture();i.__version=E.version,Y.memory.textures++}if(n){p.__webglFramebuffer=[];for(let F0=0;F0<6;F0++)if(E.mipmaps&&E.mipmaps.length>0){p.__webglFramebuffer[F0]=[];for(let D0=0;D0<E.mipmaps.length;D0++)p.__webglFramebuffer[F0][D0]=$.createFramebuffer()}else p.__webglFramebuffer[F0]=$.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){p.__webglFramebuffer=[];for(let F0=0;F0<E.mipmaps.length;F0++)p.__webglFramebuffer[F0]=$.createFramebuffer()}else p.__webglFramebuffer=$.createFramebuffer();if(j0)for(let F0=0,D0=$0.length;F0<D0;F0++){let p0=Z.get($0[F0]);if(p0.__webglTexture===void 0)p0.__webglTexture=$.createTexture(),Y.memory.textures++}if(T.samples>0&&Q0(T)===!1){p.__webglMultisampledFramebuffer=$.createFramebuffer(),p.__webglColorRenderbuffer=[],Q.bindFramebuffer($.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let F0=0;F0<$0.length;F0++){let D0=$0[F0];p.__webglColorRenderbuffer[F0]=$.createRenderbuffer(),$.bindRenderbuffer($.RENDERBUFFER,p.__webglColorRenderbuffer[F0]);let p0=K.convert(D0.format,D0.colorSpace),H0=K.convert(D0.type),_0=R(D0.internalFormat,p0,H0,D0.colorSpace,T.isXRRenderTarget===!0),i0=k0(T);$.renderbufferStorageMultisample($.RENDERBUFFER,i0,_0,T.width,T.height),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+F0,$.RENDERBUFFER,p.__webglColorRenderbuffer[F0])}if($.bindRenderbuffer($.RENDERBUFFER,null),T.depthBuffer)p.__webglDepthRenderbuffer=$.createRenderbuffer(),q0(p.__webglDepthRenderbuffer,T,!0);Q.bindFramebuffer($.FRAMEBUFFER,null)}}if(n){Q.bindTexture($.TEXTURE_CUBE_MAP,i.__webglTexture),E0($.TEXTURE_CUBE_MAP,E);for(let F0=0;F0<6;F0++)if(E.mipmaps&&E.mipmaps.length>0)for(let D0=0;D0<E.mipmaps.length;D0++)B0(p.__webglFramebuffer[F0][D0],T,E,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+F0,D0);else B0(p.__webglFramebuffer[F0],T,E,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0);if(N(E))D($.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(j0){for(let F0=0,D0=$0.length;F0<D0;F0++){let p0=$0[F0],H0=Z.get(p0);if(Q.bindTexture($.TEXTURE_2D,H0.__webglTexture),E0($.TEXTURE_2D,p0),B0(p.__webglFramebuffer,T,p0,$.COLOR_ATTACHMENT0+F0,$.TEXTURE_2D,0),N(p0))D($.TEXTURE_2D)}Q.unbindTexture()}else{let F0=$.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)F0=T.isWebGL3DRenderTarget?$.TEXTURE_3D:$.TEXTURE_2D_ARRAY;if(Q.bindTexture(F0,i.__webglTexture),E0(F0,E),E.mipmaps&&E.mipmaps.length>0)for(let D0=0;D0<E.mipmaps.length;D0++)B0(p.__webglFramebuffer[D0],T,E,$.COLOR_ATTACHMENT0,F0,D0);else B0(p.__webglFramebuffer,T,E,$.COLOR_ATTACHMENT0,F0,0);if(N(E))D(F0);Q.unbindTexture()}if(T.depthBuffer)h0(T)}function X0(T){let E=T.textures;for(let p=0,i=E.length;p<i;p++){let $0=E[p];if(N($0)){let n=C(T),j0=Z.get($0).__webglTexture;Q.bindTexture(n,j0),D(n),Q.unbindTexture()}}}let P=[],C0=[];function K0(T){if(T.samples>0){if(Q0(T)===!1){let{textures:E,width:p,height:i}=T,$0=$.COLOR_BUFFER_BIT,n=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,j0=Z.get(T),F0=E.length>1;if(F0)for(let D0=0;D0<E.length;D0++)Q.bindFramebuffer($.FRAMEBUFFER,j0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+D0,$.RENDERBUFFER,null),Q.bindFramebuffer($.FRAMEBUFFER,j0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+D0,$.TEXTURE_2D,null,0);Q.bindFramebuffer($.READ_FRAMEBUFFER,j0.__webglMultisampledFramebuffer),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,j0.__webglFramebuffer);for(let D0=0;D0<E.length;D0++){if(T.resolveDepthBuffer){if(T.depthBuffer)$0|=$.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)$0|=$.STENCIL_BUFFER_BIT}if(F0){$.framebufferRenderbuffer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.RENDERBUFFER,j0.__webglColorRenderbuffer[D0]);let p0=Z.get(E[D0]).__webglTexture;$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,p0,0)}if($.blitFramebuffer(0,0,p,i,0,0,p,i,$0,$.NEAREST),G===!0){if(P.length=0,C0.length=0,P.push($.COLOR_ATTACHMENT0+D0),T.depthBuffer&&T.resolveDepthBuffer===!1)P.push(n),C0.push(n),$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,C0);$.invalidateFramebuffer($.READ_FRAMEBUFFER,P)}}if(Q.bindFramebuffer($.READ_FRAMEBUFFER,null),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,null),F0)for(let D0=0;D0<E.length;D0++){Q.bindFramebuffer($.FRAMEBUFFER,j0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+D0,$.RENDERBUFFER,j0.__webglColorRenderbuffer[D0]);let p0=Z.get(E[D0]).__webglTexture;Q.bindFramebuffer($.FRAMEBUFFER,j0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+D0,$.TEXTURE_2D,p0,0)}Q.bindFramebuffer($.DRAW_FRAMEBUFFER,j0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&G){let E=T.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT;$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,[E])}}}function k0(T){return Math.min(X.maxSamples,T.samples)}function Q0(T){let E=Z.get(T);return T.samples>0&&J.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function v0(T){let E=Y.render.frame;if(U.get(T)!==E)U.set(T,E),T.update()}function R0(T,E){let{colorSpace:p,format:i,type:$0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return E;if(p!=="srgb-linear"&&p!=="")if(a0.getTransfer(p)==="srgb"){if(i!==1023||$0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",p);return E}function L0(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)H.width=T.naturalWidth||T.width,H.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)H.width=T.displayWidth,H.height=T.displayHeight;else H.width=T.width,H.height=T.height;return H}this.allocateTextureUnit=f,this.resetTextureUnits=y,this.setTexture2D=m,this.setTexture2DArray=d,this.setTexture3D=a,this.setTextureCube=g,this.rebindTextures=b0,this.setupRenderTarget=r,this.updateRenderTargetMipmap=X0,this.updateMultisampleRenderTarget=K0,this.setupDepthRenderbuffer=h0,this.setupFrameBufferTexture=B0,this.useMultisampledRTT=Q0}function R2($,J){function Q(Z,X=""){let K,Y=a0.getTransfer(X);if(Z===1009)return $.UNSIGNED_BYTE;if(Z===1017)return $.UNSIGNED_SHORT_4_4_4_4;if(Z===1018)return $.UNSIGNED_SHORT_5_5_5_1;if(Z===35902)return $.UNSIGNED_INT_5_9_9_9_REV;if(Z===1010)return $.BYTE;if(Z===1011)return $.SHORT;if(Z===1012)return $.UNSIGNED_SHORT;if(Z===1013)return $.INT;if(Z===1014)return $.UNSIGNED_INT;if(Z===1015)return $.FLOAT;if(Z===1016)return $.HALF_FLOAT;if(Z===1021)return $.ALPHA;if(Z===1022)return $.RGB;if(Z===1023)return $.RGBA;if(Z===1024)return $.LUMINANCE;if(Z===1025)return $.LUMINANCE_ALPHA;if(Z===1026)return $.DEPTH_COMPONENT;if(Z===1027)return $.DEPTH_STENCIL;if(Z===1028)return $.RED;if(Z===1029)return $.RED_INTEGER;if(Z===1030)return $.RG;if(Z===1031)return $.RG_INTEGER;if(Z===1033)return $.RGBA_INTEGER;if(Z===33776||Z===33777||Z===33778||Z===33779)if(Y==="srgb")if(K=J.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Z===33776)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===33777)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===33778)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===33779)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=J.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Z===33776)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===33777)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===33778)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===33779)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===35840||Z===35841||Z===35842||Z===35843)if(K=J.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Z===35840)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===35841)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===35842)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===35843)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===36196||Z===37492||Z===37496)if(K=J.get("WEBGL_compressed_texture_etc"),K!==null){if(Z===36196||Z===37492)return Y==="srgb"?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Z===37496)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===37808||Z===37809||Z===37810||Z===37811||Z===37812||Z===37813||Z===37814||Z===37815||Z===37816||Z===37817||Z===37818||Z===37819||Z===37820||Z===37821)if(K=J.get("WEBGL_compressed_texture_astc"),K!==null){if(Z===37808)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===37809)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===37810)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===37811)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===37812)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===37813)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===37814)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===37815)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===37816)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===37817)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===37818)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===37819)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===37820)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===37821)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===36492||Z===36494||Z===36495)if(K=J.get("EXT_texture_compression_bptc"),K!==null){if(Z===36492)return Y==="srgb"?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===36494)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===36495)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===36283||Z===36284||Z===36285||Z===36286)if(K=J.get("EXT_texture_compression_rgtc"),K!==null){if(Z===36492)return K.COMPRESSED_RED_RGTC1_EXT;if(Z===36284)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===36285)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===36286)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===1020)return $.UNSIGNED_INT_24_8;return $[Z]!==void 0?$[Z]:null}return{convert:Q}}class tJ extends S1{constructor($=[]){super();this.isArrayCamera=!0,this.cameras=$}}class R1 extends _1{constructor(){super();this.isGroup=!0,this.type="Group"}}var O2={type:"move"};class M7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new R1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new R1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new R1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _;return this._grip}dispatchEvent($){if(this._targetRay!==null)this._targetRay.dispatchEvent($);if(this._grip!==null)this._grip.dispatchEvent($);if(this._hand!==null)this._hand.dispatchEvent($);return this}connect($){if($&&$.hand){let J=this._hand;if(J)for(let Q of $.hand.values())this._getHandJoint(J,Q)}return this.dispatchEvent({type:"connected",data:$}),this}disconnect($){if(this.dispatchEvent({type:"disconnected",data:$}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update($,J,Q){let Z=null,X=null,K=null,Y=this._targetRay,W=this._grip,G=this._hand;if($&&J.session.visibilityState!=="visible-blurred"){if(G&&$.hand){K=!0;for(let M of $.hand.values()){let z=J.getJointPose(M,Q),N=this._getHandJoint(G,M);if(z!==null)N.matrix.fromArray(z.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,N.jointRadius=z.radius;N.visible=z!==null}let H=G.joints["index-finger-tip"],U=G.joints["thumb-tip"],q=H.position.distanceTo(U.position),V=0.02,F=0.005;if(G.inputState.pinching&&q>V+F)G.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:$.handedness,target:this});else if(!G.inputState.pinching&&q<=V-F)G.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:$.handedness,target:this})}else if(W!==null&&$.gripSpace){if(X=J.getPose($.gripSpace,Q),X!==null){if(W.matrix.fromArray(X.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,X.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(X.linearVelocity);else W.hasLinearVelocity=!1;if(X.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(X.angularVelocity);else W.hasAngularVelocity=!1}}if(Y!==null){if(Z=J.getPose($.targetRaySpace,Q),Z===null&&X!==null)Z=X;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(O2)}}}if(Y!==null)Y.visible=Z!==null;if(W!==null)W.visible=X!==null;if(G!==null)G.visible=K!==null;return this}_getHandJoint($,J){if($.joints[J.jointName]===void 0){let Q=new R1;Q.matrixAutoUpdate=!1,Q.visible=!1,$.joints[J.jointName]=Q,$.add(Q)}return $.joints[J.jointName]}}var E2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B2=`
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

}`;class eJ{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init($,J,Q){if(this.texture===null){let Z=new j1,X=$.properties.get(Z);if(X.__webglTexture=J.texture,J.depthNear!=Q.depthNear||J.depthFar!=Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh($){if(this.texture!==null){if(this.mesh===null){let J=$.cameras[0].viewport,Q=new G1({vertexShader:E2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:J.z},depthHeight:{value:J.w}}});this.mesh=new x0(new o6(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $Q extends n6{constructor($,J){super();let Q=this,Z=null,X=1,K=null,Y="local-floor",W=1,G=null,H=null,U=null,q=null,V=null,F=null,M=new eJ,z=J.getContextAttributes(),N=null,D=null,C=[],R=[],A=new o,S=null,k=new S1;k.viewport=new t0;let w=new S1;w.viewport=new t0;let x=[k,w],B=new tJ,O=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(c){let J0=C[c];if(J0===void 0)J0=new M7,C[c]=J0;return J0.getTargetRaySpace()},this.getControllerGrip=function(c){let J0=C[c];if(J0===void 0)J0=new M7,C[c]=J0;return J0.getGripSpace()},this.getHand=function(c){let J0=C[c];if(J0===void 0)J0=new M7,C[c]=J0;return J0.getHandSpace()};function y(c){let J0=R.indexOf(c.inputSource);if(J0===-1)return;let w0=C[J0];if(w0!==void 0)w0.update(c.inputSource,c.frame,G||K),w0.dispatchEvent({type:c.type,data:c.inputSource})}function f(){Z.removeEventListener("select",y),Z.removeEventListener("selectstart",y),Z.removeEventListener("selectend",y),Z.removeEventListener("squeeze",y),Z.removeEventListener("squeezestart",y),Z.removeEventListener("squeezeend",y),Z.removeEventListener("end",f),Z.removeEventListener("inputsourceschange",h);for(let c=0;c<C.length;c++){let J0=R[c];if(J0===null)continue;R[c]=null,C[c].disconnect(J0)}O=null,I=null,M.reset(),$.setRenderTarget(N),V=null,q=null,U=null,Z=null,D=null,E0.stop(),Q.isPresenting=!1,$.setPixelRatio(S),$.setSize(A.width,A.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(c){if(X=c,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(c){if(Y=c,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return G||K},this.setReferenceSpace=function(c){G=c},this.getBaseLayer=function(){return q!==null?q:V},this.getBinding=function(){return U},this.getFrame=function(){return F},this.getSession=function(){return Z},this.setSession=async function(c){if(Z=c,Z!==null){if(N=$.getRenderTarget(),Z.addEventListener("select",y),Z.addEventListener("selectstart",y),Z.addEventListener("selectend",y),Z.addEventListener("squeeze",y),Z.addEventListener("squeezestart",y),Z.addEventListener("squeezeend",y),Z.addEventListener("end",f),Z.addEventListener("inputsourceschange",h),z.xrCompatible!==!0)await J.makeXRCompatible();if(S=$.getPixelRatio(),$.getSize(A),Z.renderState.layers===void 0){let J0={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:X};V=new XRWebGLLayer(Z,J,J0),Z.updateRenderState({baseLayer:V}),$.setPixelRatio(1),$.setSize(V.framebufferWidth,V.framebufferHeight,!1),D=new v1(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:$.outputColorSpace,stencilBuffer:z.stencil})}else{let J0=null,w0=null,B0=null;if(z.depth)B0=z.stencil?J.DEPTH24_STENCIL8:J.DEPTH_COMPONENT24,J0=z.stencil?1027:1026,w0=z.stencil?1020:1014;let q0={colorFormat:J.RGBA8,depthFormat:B0,scaleFactor:X};U=new XRWebGLBinding(Z,J),q=U.createProjectionLayer(q0),Z.updateRenderState({layers:[q]}),$.setPixelRatio(1),$.setSize(q.textureWidth,q.textureHeight,!1),D=new v1(q.textureWidth,q.textureHeight,{format:1023,type:1009,depthTexture:new d9(q.textureWidth,q.textureHeight,w0,void 0,void 0,void 0,void 0,void 0,void 0,J0),stencilBuffer:z.stencil,colorSpace:$.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(W),G=null,K=await Z.requestReferenceSpace(Y),E0.setContext(Z),E0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function h(c){for(let J0=0;J0<c.removed.length;J0++){let w0=c.removed[J0],B0=R.indexOf(w0);if(B0>=0)R[B0]=null,C[B0].disconnect(w0)}for(let J0=0;J0<c.added.length;J0++){let w0=c.added[J0],B0=R.indexOf(w0);if(B0===-1){for(let y0=0;y0<C.length;y0++)if(y0>=R.length){R.push(w0),B0=y0;break}else if(R[y0]===null){R[y0]=w0,B0=y0;break}if(B0===-1)break}let q0=C[B0];if(q0)q0.connect(w0)}}let m=new _,d=new _;function a(c,J0,w0){m.setFromMatrixPosition(J0.matrixWorld),d.setFromMatrixPosition(w0.matrixWorld);let B0=m.distanceTo(d),q0=J0.projectionMatrix.elements,y0=w0.projectionMatrix.elements,h0=q0[14]/(q0[10]-1),b0=q0[14]/(q0[10]+1),r=(q0[9]+1)/q0[5],X0=(q0[9]-1)/q0[5],P=(q0[8]-1)/q0[0],C0=(y0[8]+1)/y0[0],K0=h0*P,k0=h0*C0,Q0=B0/(-P+C0),v0=Q0*-P;if(J0.matrixWorld.decompose(c.position,c.quaternion,c.scale),c.translateX(v0),c.translateZ(Q0),c.matrixWorld.compose(c.position,c.quaternion,c.scale),c.matrixWorldInverse.copy(c.matrixWorld).invert(),q0[10]===-1)c.projectionMatrix.copy(J0.projectionMatrix),c.projectionMatrixInverse.copy(J0.projectionMatrixInverse);else{let R0=h0+Q0,L0=b0+Q0,T=K0-v0,E=k0+(B0-v0),p=r*b0/L0*R0,i=X0*b0/L0*R0;c.projectionMatrix.makePerspective(T,E,p,i,R0,L0),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}}function g(c,J0){if(J0===null)c.matrixWorld.copy(c.matrix);else c.matrixWorld.multiplyMatrices(J0.matrixWorld,c.matrix);c.matrixWorldInverse.copy(c.matrixWorld).invert()}this.updateCamera=function(c){if(Z===null)return;let{near:J0,far:w0}=c;if(M.texture!==null){if(M.depthNear>0)J0=M.depthNear;if(M.depthFar>0)w0=M.depthFar}if(B.near=w.near=k.near=J0,B.far=w.far=k.far=w0,O!==B.near||I!==B.far)Z.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,I=B.far;k.layers.mask=c.layers.mask|2,w.layers.mask=c.layers.mask|4,B.layers.mask=k.layers.mask|w.layers.mask;let B0=c.parent,q0=B.cameras;g(B,B0);for(let y0=0;y0<q0.length;y0++)g(q0[y0],B0);if(q0.length===2)a(B,k,w);else B.projectionMatrix.copy(k.projectionMatrix);W0(c,B,B0)};function W0(c,J0,w0){if(w0===null)c.matrix.copy(J0.matrixWorld);else c.matrix.copy(w0.matrixWorld),c.matrix.invert(),c.matrix.multiply(J0.matrixWorld);if(c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),c.projectionMatrix.copy(J0.projectionMatrix),c.projectionMatrixInverse.copy(J0.projectionMatrixInverse),c.isPerspectiveCamera)c.fov=M8*2*Math.atan(1/c.projectionMatrix.elements[5]),c.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(q===null&&V===null)return;return W},this.setFoveation=function(c){if(W=c,q!==null)q.fixedFoveation=c;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=c},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(B)};let t=null;function G0(c,J0){if(H=J0.getViewerPose(G||K),F=J0,H!==null){let w0=H.views;if(V!==null)$.setRenderTargetFramebuffer(D,V.framebuffer),$.setRenderTarget(D);let B0=!1;if(w0.length!==B.cameras.length)B.cameras.length=0,B0=!0;for(let y0=0;y0<w0.length;y0++){let h0=w0[y0],b0=null;if(V!==null)b0=V.getViewport(h0);else{let X0=U.getViewSubImage(q,h0);if(b0=X0.viewport,y0===0)$.setRenderTargetTextures(D,X0.colorTexture,q.ignoreDepthValues?void 0:X0.depthStencilTexture),$.setRenderTarget(D)}let r=x[y0];if(r===void 0)r=new S1,r.layers.enable(y0),r.viewport=new t0,x[y0]=r;if(r.matrix.fromArray(h0.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.projectionMatrix.fromArray(h0.projectionMatrix),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.viewport.set(b0.x,b0.y,b0.width,b0.height),y0===0)B.matrix.copy(r.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(B0===!0)B.cameras.push(r)}let q0=Z.enabledFeatures;if(q0&&q0.includes("depth-sensing")){let y0=U.getDepthInformation(w0[0]);if(y0&&y0.isValid&&y0.texture)M.init($,y0,Z.renderState)}}for(let w0=0;w0<C.length;w0++){let B0=R[w0],q0=C[w0];if(B0!==null&&q0!==void 0)q0.update(B0,J0,G||K)}if(t)t(c,J0);if(J0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:J0});F=null}let E0=new gJ;E0.setAnimationLoop(G0),this.setAnimationLoop=function(c){t=c},this.dispose=function(){}}}var Z5=new s1,_2=new $1;function C2($,J){function Q(N,D){if(N.matrixAutoUpdate===!0)N.updateMatrix();D.value.copy(N.matrix)}function Z(N,D){if(D.color.getRGB(N.fogColor.value,fJ($)),D.isFog)N.fogNear.value=D.near,N.fogFar.value=D.far;else if(D.isFogExp2)N.fogDensity.value=D.density}function X(N,D,C,R,A){if(D.isMeshBasicMaterial)K(N,D);else if(D.isMeshLambertMaterial)K(N,D);else if(D.isMeshToonMaterial)K(N,D),q(N,D);else if(D.isMeshPhongMaterial)K(N,D),U(N,D);else if(D.isMeshStandardMaterial){if(K(N,D),V(N,D),D.isMeshPhysicalMaterial)F(N,D,A)}else if(D.isMeshMatcapMaterial)K(N,D),M(N,D);else if(D.isMeshDepthMaterial)K(N,D);else if(D.isMeshDistanceMaterial)K(N,D),z(N,D);else if(D.isMeshNormalMaterial)K(N,D);else if(D.isLineBasicMaterial){if(Y(N,D),D.isLineDashedMaterial)W(N,D)}else if(D.isPointsMaterial)G(N,D,C,R);else if(D.isSpriteMaterial)H(N,D);else if(D.isShadowMaterial)N.color.value.copy(D.color),N.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function K(N,D){if(N.opacity.value=D.opacity,D.color)N.diffuse.value.copy(D.color);if(D.emissive)N.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)N.map.value=D.map,Q(D.map,N.mapTransform);if(D.alphaMap)N.alphaMap.value=D.alphaMap,Q(D.alphaMap,N.alphaMapTransform);if(D.bumpMap){if(N.bumpMap.value=D.bumpMap,Q(D.bumpMap,N.bumpMapTransform),N.bumpScale.value=D.bumpScale,D.side===1)N.bumpScale.value*=-1}if(D.normalMap){if(N.normalMap.value=D.normalMap,Q(D.normalMap,N.normalMapTransform),N.normalScale.value.copy(D.normalScale),D.side===1)N.normalScale.value.negate()}if(D.displacementMap)N.displacementMap.value=D.displacementMap,Q(D.displacementMap,N.displacementMapTransform),N.displacementScale.value=D.displacementScale,N.displacementBias.value=D.displacementBias;if(D.emissiveMap)N.emissiveMap.value=D.emissiveMap,Q(D.emissiveMap,N.emissiveMapTransform);if(D.specularMap)N.specularMap.value=D.specularMap,Q(D.specularMap,N.specularMapTransform);if(D.alphaTest>0)N.alphaTest.value=D.alphaTest;let C=J.get(D),R=C.envMap,A=C.envMapRotation;if(R){if(N.envMap.value=R,Z5.copy(A),Z5.x*=-1,Z5.y*=-1,Z5.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)Z5.y*=-1,Z5.z*=-1;N.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(Z5)),N.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,N.reflectivity.value=D.reflectivity,N.ior.value=D.ior,N.refractionRatio.value=D.refractionRatio}if(D.lightMap)N.lightMap.value=D.lightMap,N.lightMapIntensity.value=D.lightMapIntensity,Q(D.lightMap,N.lightMapTransform);if(D.aoMap)N.aoMap.value=D.aoMap,N.aoMapIntensity.value=D.aoMapIntensity,Q(D.aoMap,N.aoMapTransform)}function Y(N,D){if(N.diffuse.value.copy(D.color),N.opacity.value=D.opacity,D.map)N.map.value=D.map,Q(D.map,N.mapTransform)}function W(N,D){N.dashSize.value=D.dashSize,N.totalSize.value=D.dashSize+D.gapSize,N.scale.value=D.scale}function G(N,D,C,R){if(N.diffuse.value.copy(D.color),N.opacity.value=D.opacity,N.size.value=D.size*C,N.scale.value=R*0.5,D.map)N.map.value=D.map,Q(D.map,N.uvTransform);if(D.alphaMap)N.alphaMap.value=D.alphaMap,Q(D.alphaMap,N.alphaMapTransform);if(D.alphaTest>0)N.alphaTest.value=D.alphaTest}function H(N,D){if(N.diffuse.value.copy(D.color),N.opacity.value=D.opacity,N.rotation.value=D.rotation,D.map)N.map.value=D.map,Q(D.map,N.mapTransform);if(D.alphaMap)N.alphaMap.value=D.alphaMap,Q(D.alphaMap,N.alphaMapTransform);if(D.alphaTest>0)N.alphaTest.value=D.alphaTest}function U(N,D){N.specular.value.copy(D.specular),N.shininess.value=Math.max(D.shininess,0.0001)}function q(N,D){if(D.gradientMap)N.gradientMap.value=D.gradientMap}function V(N,D){if(N.metalness.value=D.metalness,D.metalnessMap)N.metalnessMap.value=D.metalnessMap,Q(D.metalnessMap,N.metalnessMapTransform);if(N.roughness.value=D.roughness,D.roughnessMap)N.roughnessMap.value=D.roughnessMap,Q(D.roughnessMap,N.roughnessMapTransform);if(D.envMap)N.envMapIntensity.value=D.envMapIntensity}function F(N,D,C){if(N.ior.value=D.ior,D.sheen>0){if(N.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),N.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)N.sheenColorMap.value=D.sheenColorMap,Q(D.sheenColorMap,N.sheenColorMapTransform);if(D.sheenRoughnessMap)N.sheenRoughnessMap.value=D.sheenRoughnessMap,Q(D.sheenRoughnessMap,N.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(N.clearcoat.value=D.clearcoat,N.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)N.clearcoatMap.value=D.clearcoatMap,Q(D.clearcoatMap,N.clearcoatMapTransform);if(D.clearcoatRoughnessMap)N.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,Q(D.clearcoatRoughnessMap,N.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(N.clearcoatNormalMap.value=D.clearcoatNormalMap,Q(D.clearcoatNormalMap,N.clearcoatNormalMapTransform),N.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===1)N.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)N.dispersion.value=D.dispersion;if(D.iridescence>0){if(N.iridescence.value=D.iridescence,N.iridescenceIOR.value=D.iridescenceIOR,N.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],N.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)N.iridescenceMap.value=D.iridescenceMap,Q(D.iridescenceMap,N.iridescenceMapTransform);if(D.iridescenceThicknessMap)N.iridescenceThicknessMap.value=D.iridescenceThicknessMap,Q(D.iridescenceThicknessMap,N.iridescenceThicknessMapTransform)}if(D.transmission>0){if(N.transmission.value=D.transmission,N.transmissionSamplerMap.value=C.texture,N.transmissionSamplerSize.value.set(C.width,C.height),D.transmissionMap)N.transmissionMap.value=D.transmissionMap,Q(D.transmissionMap,N.transmissionMapTransform);if(N.thickness.value=D.thickness,D.thicknessMap)N.thicknessMap.value=D.thicknessMap,Q(D.thicknessMap,N.thicknessMapTransform);N.attenuationDistance.value=D.attenuationDistance,N.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(N.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)N.anisotropyMap.value=D.anisotropyMap,Q(D.anisotropyMap,N.anisotropyMapTransform)}if(N.specularIntensity.value=D.specularIntensity,N.specularColor.value.copy(D.specularColor),D.specularColorMap)N.specularColorMap.value=D.specularColorMap,Q(D.specularColorMap,N.specularColorMapTransform);if(D.specularIntensityMap)N.specularIntensityMap.value=D.specularIntensityMap,Q(D.specularIntensityMap,N.specularIntensityMapTransform)}function M(N,D){if(D.matcap)N.matcap.value=D.matcap}function z(N,D){let C=J.get(D).light;N.referencePosition.value.setFromMatrixPosition(C.matrixWorld),N.nearDistance.value=C.shadow.camera.near,N.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:X}}function L2($,J,Q,Z){let X={},K={},Y=[],W=$.getParameter($.MAX_UNIFORM_BUFFER_BINDINGS);function G(C,R){let A=R.program;Z.uniformBlockBinding(C,A)}function H(C,R){let A=X[C.id];if(A===void 0)M(C),A=U(C),X[C.id]=A,C.addEventListener("dispose",N);let S=R.program;Z.updateUBOMapping(C,S);let k=J.render.frame;if(K[C.id]!==k)V(C),K[C.id]=k}function U(C){let R=q();C.__bindingPointIndex=R;let A=$.createBuffer(),S=C.__size,k=C.usage;return $.bindBuffer($.UNIFORM_BUFFER,A),$.bufferData($.UNIFORM_BUFFER,S,k),$.bindBuffer($.UNIFORM_BUFFER,null),$.bindBufferBase($.UNIFORM_BUFFER,R,A),A}function q(){for(let C=0;C<W;C++)if(Y.indexOf(C)===-1)return Y.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(C){let R=X[C.id],A=C.uniforms,S=C.__cache;$.bindBuffer($.UNIFORM_BUFFER,R);for(let k=0,w=A.length;k<w;k++){let x=Array.isArray(A[k])?A[k]:[A[k]];for(let B=0,O=x.length;B<O;B++){let I=x[B];if(F(I,k,B,S)===!0){let y=I.__offset,f=Array.isArray(I.value)?I.value:[I.value],h=0;for(let m=0;m<f.length;m++){let d=f[m],a=z(d);if(typeof d==="number"||typeof d==="boolean")I.__data[0]=d,$.bufferSubData($.UNIFORM_BUFFER,y+h,I.__data);else if(d.isMatrix3)I.__data[0]=d.elements[0],I.__data[1]=d.elements[1],I.__data[2]=d.elements[2],I.__data[3]=0,I.__data[4]=d.elements[3],I.__data[5]=d.elements[4],I.__data[6]=d.elements[5],I.__data[7]=0,I.__data[8]=d.elements[6],I.__data[9]=d.elements[7],I.__data[10]=d.elements[8],I.__data[11]=0;else d.toArray(I.__data,h),h+=a.storage/Float32Array.BYTES_PER_ELEMENT}$.bufferSubData($.UNIFORM_BUFFER,y,I.__data)}}}$.bindBuffer($.UNIFORM_BUFFER,null)}function F(C,R,A,S){let k=C.value,w=R+"_"+A;if(S[w]===void 0){if(typeof k==="number"||typeof k==="boolean")S[w]=k;else S[w]=k.clone();return!0}else{let x=S[w];if(typeof k==="number"||typeof k==="boolean"){if(x!==k)return S[w]=k,!0}else if(x.equals(k)===!1)return x.copy(k),!0}return!1}function M(C){let R=C.uniforms,A=0,S=16;for(let w=0,x=R.length;w<x;w++){let B=Array.isArray(R[w])?R[w]:[R[w]];for(let O=0,I=B.length;O<I;O++){let y=B[O],f=Array.isArray(y.value)?y.value:[y.value];for(let h=0,m=f.length;h<m;h++){let d=f[h],a=z(d),g=A%S,W0=g%a.boundary,t=g+W0;if(A+=W0,t!==0&&S-t<a.storage)A+=S-t;y.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=A,A+=a.storage}}}let k=A%S;if(k>0)A+=S-k;return C.__size=A,C.__cache={},this}function z(C){let R={boundary:0,storage:0};if(typeof C==="number"||typeof C==="boolean")R.boundary=4,R.storage=4;else if(C.isVector2)R.boundary=8,R.storage=8;else if(C.isVector3||C.isColor)R.boundary=16,R.storage=12;else if(C.isVector4)R.boundary=16,R.storage=16;else if(C.isMatrix3)R.boundary=48,R.storage=48;else if(C.isMatrix4)R.boundary=64,R.storage=64;else if(C.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C);return R}function N(C){let R=C.target;R.removeEventListener("dispose",N);let A=Y.indexOf(R.__bindingPointIndex);Y.splice(A,1),$.deleteBuffer(X[R.id]),delete X[R.id],delete K[R.id]}function D(){for(let C in X)$.deleteBuffer(X[C]);Y=[],X={},K={}}return{bind:G,update:H,dispose:D}}class c9{constructor($={}){let{canvas:J=TZ(),context:Q=null,depth:Z=!0,stencil:X=!1,alpha:K=!1,antialias:Y=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:G=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:U=!1,reverseDepthBuffer:q=!1}=$;this.isWebGLRenderer=!0;let V;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");V=Q.getContextAttributes().alpha}else V=K;let F=new Uint32Array(4),M=new Int32Array(4),z=null,N=null,D=[],C=[];this.domElement=J,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let R=this,A=!1,S=0,k=0,w=null,x=-1,B=null,O=new t0,I=new t0,y=null,f=new N0(0),h=0,m=J.width,d=J.height,a=1,g=null,W0=null,t=new t0(0,0,m,d),G0=new t0(0,0,m,d),E0=!1,c=new _7,J0=!1,w0=!1,B0=new $1,q0=new $1,y0=new _,h0=new t0,b0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},r=!1;function X0(){return w===null?a:1}let P=Q;function C0(L,v){return J.getContext(L,v)}try{let L={alpha:!0,depth:Z,stencil:X,antialias:Y,premultipliedAlpha:W,preserveDrawingBuffer:G,powerPreference:H,failIfMajorPerformanceCaveat:U};if("setAttribute"in J)J.setAttribute("data-engine","three.js r170");if(J.addEventListener("webglcontextlost",s,!1),J.addEventListener("webglcontextrestored",e,!1),J.addEventListener("webglcontextcreationerror",O0,!1),P===null){if(P=C0("webgl2",L),P===null)if(C0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let K0,k0,Q0,v0,R0,L0,T,E,p,i,$0,n,j0,F0,D0,p0,H0,_0,i0,f0,A0,m0,n0,N1;function j(){if(K0=new gY(P),K0.init(),m0=new R2(P,K0),k0=new yY(P,K0,$,m0),Q0=new D2(P,K0),k0.reverseDepthBuffer&&q)Q0.buffers.depth.setReversed(!0);v0=new lY(P),R0=new Q2,L0=new z2(P,K0,Q0,R0,k0,m0,v0),T=new vY(R),E=new pY(R),p=new aZ(P),n0=new jY(P,p),i=new mY(P,p,v0,n0),$0=new cY(P,i,p,v0),i0=new dY(P,k0,L0),p0=new bY(R0),n=new J2(R,T,E,K0,k0,n0,p0),j0=new C2(R,R0),F0=new X2,D0=new U2(K0),_0=new SY(R,T,E,Q0,$0,V,W),H0=new F2(R,$0,k0),N1=new L2(P,v0,k0,Q0),f0=new xY(P,K0,v0),A0=new uY(P,K0,v0),v0.programs=n.programs,R.capabilities=k0,R.extensions=K0,R.properties=R0,R.renderLists=F0,R.shadowMap=H0,R.state=Q0,R.info=v0}j();let Y0=new $Q(R,P);this.xr=Y0,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let L=K0.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=K0.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(L){if(L===void 0)return;a=L,this.setSize(m,d,!1)},this.getSize=function(L){return L.set(m,d)},this.setSize=function(L,v,u=!0){if(Y0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(m=L,d=v,J.width=Math.floor(L*a),J.height=Math.floor(v*a),u===!0)J.style.width=L+"px",J.style.height=v+"px";this.setViewport(0,0,L,v)},this.getDrawingBufferSize=function(L){return L.set(m*a,d*a).floor()},this.setDrawingBufferSize=function(L,v,u){m=L,d=v,a=u,J.width=Math.floor(L*u),J.height=Math.floor(v*u),this.setViewport(0,0,L,v)},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(t)},this.setViewport=function(L,v,u,l){if(L.isVector4)t.set(L.x,L.y,L.z,L.w);else t.set(L,v,u,l);Q0.viewport(O.copy(t).multiplyScalar(a).round())},this.getScissor=function(L){return L.copy(G0)},this.setScissor=function(L,v,u,l){if(L.isVector4)G0.set(L.x,L.y,L.z,L.w);else G0.set(L,v,u,l);Q0.scissor(I.copy(G0).multiplyScalar(a).round())},this.getScissorTest=function(){return E0},this.setScissorTest=function(L){Q0.setScissorTest(E0=L)},this.setOpaqueSort=function(L){g=L},this.setTransparentSort=function(L){W0=L},this.getClearColor=function(L){return L.copy(_0.getClearColor())},this.setClearColor=function(){_0.setClearColor.apply(_0,arguments)},this.getClearAlpha=function(){return _0.getClearAlpha()},this.setClearAlpha=function(){_0.setClearAlpha.apply(_0,arguments)},this.clear=function(L=!0,v=!0,u=!0){let l=0;if(L){let b=!1;if(w!==null){let U0=w.texture.format;b=U0===1033||U0===1031||U0===1029}if(b){let U0=w.texture.type,z0=U0===1009||U0===1014||U0===1012||U0===1020||U0===1017||U0===1018,I0=_0.getClearColor(),T0=_0.getClearAlpha(),g0=I0.r,u0=I0.g,P0=I0.b;if(z0)F[0]=g0,F[1]=u0,F[2]=P0,F[3]=T0,P.clearBufferuiv(P.COLOR,0,F);else M[0]=g0,M[1]=u0,M[2]=P0,M[3]=T0,P.clearBufferiv(P.COLOR,0,M)}else l|=P.COLOR_BUFFER_BIT}if(v)l|=P.DEPTH_BUFFER_BIT;if(u)l|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);P.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){J.removeEventListener("webglcontextlost",s,!1),J.removeEventListener("webglcontextrestored",e,!1),J.removeEventListener("webglcontextcreationerror",O0,!1),F0.dispose(),D0.dispose(),R0.dispose(),T.dispose(),E.dispose(),$0.dispose(),n0.dispose(),N1.dispose(),n.dispose(),Y0.dispose(),Y0.removeEventListener("sessionstart",N6),Y0.removeEventListener("sessionend",c4),r6.stop()};function s(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function e(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let L=v0.autoReset,v=H0.enabled,u=H0.autoUpdate,l=H0.needsUpdate,b=H0.type;j(),v0.autoReset=L,H0.enabled=v,H0.autoUpdate=u,H0.needsUpdate=l,H0.type=b}function O0(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function M0(L){let v=L.target;v.removeEventListener("dispose",M0),d0(v)}function d0(L){z1(L),R0.remove(L)}function z1(L){let v=R0.get(L).programs;if(v!==void 0){if(v.forEach(function(u){n.releaseProgram(u)}),L.isShaderMaterial)n.releaseShaderCache(L)}}this.renderBufferDirect=function(L,v,u,l,b,U0){if(v===null)v=b0;let z0=b.isMesh&&b.matrixWorld.determinant()<0,I0=YZ(L,v,u,l,b);Q0.setMaterial(l,z0);let T0=u.index,g0=1;if(l.wireframe===!0){if(T0=i.getWireframeAttribute(u),T0===void 0)return;g0=2}let u0=u.drawRange,P0=u.attributes.position,e0=u0.start*g0,U1=(u0.start+u0.count)*g0;if(U0!==null)e0=Math.max(e0,U0.start*g0),U1=Math.min(U1,(U0.start+U0.count)*g0);if(T0!==null)e0=Math.max(e0,0),U1=Math.min(U1,T0.count);else if(P0!==void 0&&P0!==null)e0=Math.max(e0,0),U1=Math.min(U1,P0.count);let V1=U1-e0;if(V1<0||V1===1/0)return;n0.setup(b,l,I0,u,T0);let l1,X1=f0;if(T0!==null)l1=p.get(T0),X1=A0,X1.setIndex(l1);if(b.isMesh)if(l.wireframe===!0)Q0.setLineWidth(l.wireframeLinewidth*X0()),X1.setMode(P.LINES);else X1.setMode(P.TRIANGLES);else if(b.isLine){let S0=l.linewidth;if(S0===void 0)S0=1;if(Q0.setLineWidth(S0*X0()),b.isLineSegments)X1.setMode(P.LINES);else if(b.isLineLoop)X1.setMode(P.LINE_LOOP);else X1.setMode(P.LINE_STRIP)}else if(b.isPoints)X1.setMode(P.POINTS);else if(b.isSprite)X1.setMode(P.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)X1.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(!K0.get("WEBGL_multi_draw")){let{_multiDrawStarts:S0,_multiDrawCounts:C6,_multiDrawCount:K1}=b,K6=T0?p.get(T0).bytesPerElement:1,M5=R0.get(l).currentProgram.getUniforms();for(let n1=0;n1<K1;n1++)M5.setValue(P,"_gl_DrawID",n1),X1.render(S0[n1]/K6,C6[n1])}else X1.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)X1.renderInstances(e0,V1,b.count);else if(u.isInstancedBufferGeometry){let S0=u._maxInstanceCount!==void 0?u._maxInstanceCount:1/0,C6=Math.min(u.instanceCount,S0);X1.renderInstances(e0,V1,C6)}else X1.render(e0,V1)};function T1(L,v,u){if(L.transparent===!0&&L.side===2&&L.forceSinglePass===!1)L.side=1,L.needsUpdate=!0,x8(L,v,u),L.side=0,L.needsUpdate=!0,x8(L,v,u),L.side=2;else x8(L,v,u)}this.compile=function(L,v,u=null){if(u===null)u=L;if(N=D0.get(u),N.init(v),C.push(N),u.traverseVisible(function(b){if(b.isLight&&b.layers.test(v.layers)){if(N.pushLight(b),b.castShadow)N.pushShadow(b)}}),L!==u)L.traverseVisible(function(b){if(b.isLight&&b.layers.test(v.layers)){if(N.pushLight(b),b.castShadow)N.pushShadow(b)}});N.setupLights();let l=new Set;return L.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let U0=b.material;if(U0)if(Array.isArray(U0))for(let z0=0;z0<U0.length;z0++){let I0=U0[z0];T1(I0,u,b),l.add(I0)}else T1(U0,u,b),l.add(U0)}),C.pop(),N=null,l},this.compileAsync=function(L,v,u=null){let l=this.compile(L,v,u);return new Promise((b)=>{function U0(){if(l.forEach(function(z0){if(R0.get(z0).currentProgram.isReady())l.delete(z0)}),l.size===0){b(L);return}setTimeout(U0,10)}if(K0.get("KHR_parallel_shader_compile")!==null)U0();else setTimeout(U0,10)})};let Z1=null;function _6(L){if(Z1)Z1(L)}function N6(){r6.stop()}function c4(){r6.start()}let r6=new gJ;if(r6.setAnimationLoop(_6),typeof self<"u")r6.setContext(self);this.setAnimationLoop=function(L){Z1=L,Y0.setAnimationLoop(L),L===null?r6.stop():r6.start()},Y0.addEventListener("sessionstart",N6),Y0.addEventListener("sessionend",c4),this.render=function(L,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(Y0.enabled===!0&&Y0.isPresenting===!0){if(Y0.cameraAutoUpdate===!0)Y0.updateCamera(v);v=Y0.getCamera()}if(L.isScene===!0)L.onBeforeRender(R,L,v,w);if(N=D0.get(L,C.length),N.init(v),C.push(N),q0.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),c.setFromProjectionMatrix(q0),w0=this.localClippingEnabled,J0=p0.init(this.clippingPlanes,w0),z=F0.get(L,D.length),z.init(),D.push(z),Y0.enabled===!0&&Y0.isPresenting===!0){let U0=R.xr.getDepthSensingMesh();if(U0!==null)d7(U0,v,-1/0,R.sortObjects)}if(d7(L,v,0,R.sortObjects),z.finish(),R.sortObjects===!0)z.sort(g,W0);if(r=Y0.enabled===!1||Y0.isPresenting===!1||Y0.hasDepthSensing()===!1,r)_0.addToRenderList(z,L);if(this.info.render.frame++,J0===!0)p0.beginShadows();let u=N.state.shadowsArray;if(H0.render(u,L,v),J0===!0)p0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:l,transmissive:b}=z;if(N.setupLights(),v.isArrayCamera){let U0=v.cameras;if(b.length>0)for(let z0=0,I0=U0.length;z0<I0;z0++){let T0=U0[z0];i4(l,b,L,T0)}if(r)_0.render(L);for(let z0=0,I0=U0.length;z0<I0;z0++){let T0=U0[z0];n4(z,L,T0,T0.viewport)}}else{if(b.length>0)i4(l,b,L,v);if(r)_0.render(L);n4(z,L,v)}if(w!==null)L0.updateMultisampleRenderTarget(w),L0.updateRenderTargetMipmap(w);if(L.isScene===!0)L.onAfterRender(R,L,v);if(n0.resetDefaultState(),x=-1,B=null,C.pop(),C.length>0){if(N=C[C.length-1],J0===!0)p0.setGlobalState(R.clippingPlanes,N.state.camera)}else N=null;if(D.pop(),D.length>0)z=D[D.length-1];else z=null};function d7(L,v,u,l){if(L.visible===!1)return;if(L.layers.test(v.layers)){if(L.isGroup)u=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(v)}else if(L.isLight){if(N.pushLight(L),L.castShadow)N.pushShadow(L)}else if(L.isSprite){if(!L.frustumCulled||c.intersectsSprite(L)){if(l)h0.setFromMatrixPosition(L.matrixWorld).applyMatrix4(q0);let z0=$0.update(L),I0=L.material;if(I0.visible)z.push(L,z0,I0,u,h0.z,null)}}else if(L.isMesh||L.isLine||L.isPoints){if(!L.frustumCulled||c.intersectsObject(L)){let z0=$0.update(L),I0=L.material;if(l){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();h0.copy(L.boundingSphere.center)}else{if(z0.boundingSphere===null)z0.computeBoundingSphere();h0.copy(z0.boundingSphere.center)}h0.applyMatrix4(L.matrixWorld).applyMatrix4(q0)}if(Array.isArray(I0)){let T0=z0.groups;for(let g0=0,u0=T0.length;g0<u0;g0++){let P0=T0[g0],e0=I0[P0.materialIndex];if(e0&&e0.visible)z.push(L,z0,e0,u,h0.z,P0)}}else if(I0.visible)z.push(L,z0,I0,u,h0.z,null)}}}let U0=L.children;for(let z0=0,I0=U0.length;z0<I0;z0++)d7(U0[z0],v,u,l)}function n4(L,v,u,l){let{opaque:b,transmissive:U0,transparent:z0}=L;if(N.setupLightsView(u),J0===!0)p0.setGlobalState(R.clippingPlanes,u);if(l)Q0.viewport(O.copy(l));if(b.length>0)j8(b,v,u);if(U0.length>0)j8(U0,v,u);if(z0.length>0)j8(z0,v,u);Q0.buffers.depth.setTest(!0),Q0.buffers.depth.setMask(!0),Q0.buffers.color.setMask(!0),Q0.setPolygonOffset(!1)}function i4(L,v,u,l){if((u.isScene===!0?u.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[l.id]===void 0)N.state.transmissionRenderTarget[l.id]=new v1(1,1,{generateMipmaps:!0,type:K0.has("EXT_color_buffer_half_float")||K0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:X,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:a0.workingColorSpace});let U0=N.state.transmissionRenderTarget[l.id],z0=l.viewport||O;U0.setSize(z0.z,z0.w);let I0=R.getRenderTarget();if(R.setRenderTarget(U0),R.getClearColor(f),h=R.getClearAlpha(),h<1)R.setClearColor(16777215,0.5);if(R.clear(),r)_0.render(u);let T0=R.toneMapping;R.toneMapping=0;let g0=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(N.setupLightsView(l),J0===!0)p0.setGlobalState(R.clippingPlanes,l);if(j8(L,u,l),L0.updateMultisampleRenderTarget(U0),L0.updateRenderTargetMipmap(U0),K0.has("WEBGL_multisampled_render_to_texture")===!1){let u0=!1;for(let P0=0,e0=v.length;P0<e0;P0++){let U1=v[P0],V1=U1.object,l1=U1.geometry,X1=U1.material,S0=U1.group;if(X1.side===2&&V1.layers.test(l.layers)){let C6=X1.side;X1.side=1,X1.needsUpdate=!0,o4(V1,u,l,l1,X1,S0),X1.side=C6,X1.needsUpdate=!0,u0=!0}}if(u0===!0)L0.updateMultisampleRenderTarget(U0),L0.updateRenderTargetMipmap(U0)}if(R.setRenderTarget(I0),R.setClearColor(f,h),g0!==void 0)l.viewport=g0;R.toneMapping=T0}function j8(L,v,u){let l=v.isScene===!0?v.overrideMaterial:null;for(let b=0,U0=L.length;b<U0;b++){let z0=L[b],I0=z0.object,T0=z0.geometry,g0=l===null?z0.material:l,u0=z0.group;if(I0.layers.test(u.layers))o4(I0,v,u,T0,g0,u0)}}function o4(L,v,u,l,b,U0){if(L.onBeforeRender(R,v,u,l,b,U0),L.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),b.onBeforeRender(R,v,u,l,L,U0),b.transparent===!0&&b.side===2&&b.forceSinglePass===!1)b.side=1,b.needsUpdate=!0,R.renderBufferDirect(u,v,l,b,L,U0),b.side=0,b.needsUpdate=!0,R.renderBufferDirect(u,v,l,b,L,U0),b.side=2;else R.renderBufferDirect(u,v,l,b,L,U0);L.onAfterRender(R,v,u,l,b,U0)}function x8(L,v,u){if(v.isScene!==!0)v=b0;let l=R0.get(L),b=N.state.lights,U0=N.state.shadowsArray,z0=b.state.version,I0=n.getParameters(L,b.state,U0,v,u),T0=n.getProgramCacheKey(I0),g0=l.programs;if(l.environment=L.isMeshStandardMaterial?v.environment:null,l.fog=v.fog,l.envMap=(L.isMeshStandardMaterial?E:T).get(L.envMap||l.environment),l.envMapRotation=l.environment!==null&&L.envMap===null?v.environmentRotation:L.envMapRotation,g0===void 0)L.addEventListener("dispose",M0),g0=new Map,l.programs=g0;let u0=g0.get(T0);if(u0!==void 0){if(l.currentProgram===u0&&l.lightsStateVersion===z0)return a4(L,I0),u0}else I0.uniforms=n.getUniforms(L),L.onBeforeCompile(I0,R),u0=n.acquireProgram(I0,T0),g0.set(T0,u0),l.uniforms=I0.uniforms;let P0=l.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)P0.clippingPlanes=p0.uniform;if(a4(L,I0),l.needsLights=GZ(L),l.lightsStateVersion=z0,l.needsLights)P0.ambientLightColor.value=b.state.ambient,P0.lightProbe.value=b.state.probe,P0.directionalLights.value=b.state.directional,P0.directionalLightShadows.value=b.state.directionalShadow,P0.spotLights.value=b.state.spot,P0.spotLightShadows.value=b.state.spotShadow,P0.rectAreaLights.value=b.state.rectArea,P0.ltc_1.value=b.state.rectAreaLTC1,P0.ltc_2.value=b.state.rectAreaLTC2,P0.pointLights.value=b.state.point,P0.pointLightShadows.value=b.state.pointShadow,P0.hemisphereLights.value=b.state.hemi,P0.directionalShadowMap.value=b.state.directionalShadowMap,P0.directionalShadowMatrix.value=b.state.directionalShadowMatrix,P0.spotShadowMap.value=b.state.spotShadowMap,P0.spotLightMatrix.value=b.state.spotLightMatrix,P0.spotLightMap.value=b.state.spotLightMap,P0.pointShadowMap.value=b.state.pointShadowMap,P0.pointShadowMatrix.value=b.state.pointShadowMatrix;return l.currentProgram=u0,l.uniformsList=null,u0}function s4(L){if(L.uniformsList===null){let v=L.currentProgram.getUniforms();L.uniformsList=V8.seqWithValue(v.seq,L.uniforms)}return L.uniformsList}function a4(L,v){let u=R0.get(L);u.outputColorSpace=v.outputColorSpace,u.batching=v.batching,u.batchingColor=v.batchingColor,u.instancing=v.instancing,u.instancingColor=v.instancingColor,u.instancingMorph=v.instancingMorph,u.skinning=v.skinning,u.morphTargets=v.morphTargets,u.morphNormals=v.morphNormals,u.morphColors=v.morphColors,u.morphTargetsCount=v.morphTargetsCount,u.numClippingPlanes=v.numClippingPlanes,u.numIntersection=v.numClipIntersection,u.vertexAlphas=v.vertexAlphas,u.vertexTangents=v.vertexTangents,u.toneMapping=v.toneMapping}function YZ(L,v,u,l,b){if(v.isScene!==!0)v=b0;L0.resetTextureUnits();let U0=v.fog,z0=l.isMeshStandardMaterial?v.environment:null,I0=w===null?R.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:"srgb-linear",T0=(l.isMeshStandardMaterial?E:T).get(l.envMap||z0),g0=l.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,u0=!!u.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),P0=!!u.morphAttributes.position,e0=!!u.morphAttributes.normal,U1=!!u.morphAttributes.color,V1=0;if(l.toneMapped){if(w===null||w.isXRRenderTarget===!0)V1=R.toneMapping}let l1=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,X1=l1!==void 0?l1.length:0,S0=R0.get(l),C6=N.state.lights;if(J0===!0){if(w0===!0||L!==B){let t1=L===B&&l.id===x;p0.setState(l,L,t1)}}let K1=!1;if(l.version===S0.__version){if(S0.needsLights&&S0.lightsStateVersion!==C6.state.version)K1=!0;else if(S0.outputColorSpace!==I0)K1=!0;else if(b.isBatchedMesh&&S0.batching===!1)K1=!0;else if(!b.isBatchedMesh&&S0.batching===!0)K1=!0;else if(b.isBatchedMesh&&S0.batchingColor===!0&&b.colorTexture===null)K1=!0;else if(b.isBatchedMesh&&S0.batchingColor===!1&&b.colorTexture!==null)K1=!0;else if(b.isInstancedMesh&&S0.instancing===!1)K1=!0;else if(!b.isInstancedMesh&&S0.instancing===!0)K1=!0;else if(b.isSkinnedMesh&&S0.skinning===!1)K1=!0;else if(!b.isSkinnedMesh&&S0.skinning===!0)K1=!0;else if(b.isInstancedMesh&&S0.instancingColor===!0&&b.instanceColor===null)K1=!0;else if(b.isInstancedMesh&&S0.instancingColor===!1&&b.instanceColor!==null)K1=!0;else if(b.isInstancedMesh&&S0.instancingMorph===!0&&b.morphTexture===null)K1=!0;else if(b.isInstancedMesh&&S0.instancingMorph===!1&&b.morphTexture!==null)K1=!0;else if(S0.envMap!==T0)K1=!0;else if(l.fog===!0&&S0.fog!==U0)K1=!0;else if(S0.numClippingPlanes!==void 0&&(S0.numClippingPlanes!==p0.numPlanes||S0.numIntersection!==p0.numIntersection))K1=!0;else if(S0.vertexAlphas!==g0)K1=!0;else if(S0.vertexTangents!==u0)K1=!0;else if(S0.morphTargets!==P0)K1=!0;else if(S0.morphNormals!==e0)K1=!0;else if(S0.morphColors!==U1)K1=!0;else if(S0.toneMapping!==V1)K1=!0;else if(S0.morphTargetsCount!==X1)K1=!0}else K1=!0,S0.__version=l.version;let K6=S0.currentProgram;if(K1===!0)K6=x8(l,v,b);let M5=!1,n1=!1,t5=!1,F1=K6.getUniforms(),D6=S0.uniforms;if(Q0.useProgram(K6.program))M5=!0,n1=!0,t5=!0;if(l.id!==x)x=l.id,n1=!0;if(M5||B!==L){if(Q0.buffers.depth.getReversed())B0.copy(L.projectionMatrix),SZ(B0),jZ(B0),F1.setValue(P,"projectionMatrix",B0);else F1.setValue(P,"projectionMatrix",L.projectionMatrix);F1.setValue(P,"viewMatrix",L.matrixWorldInverse);let b6=F1.map.cameraPosition;if(b6!==void 0)b6.setValue(P,y0.setFromMatrixPosition(L.matrixWorld));if(k0.logarithmicDepthBuffer)F1.setValue(P,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)F1.setValue(P,"isOrthographic",L.isOrthographicCamera===!0);if(B!==L)B=L,n1=!0,t5=!0}if(b.isSkinnedMesh){F1.setOptional(P,b,"bindMatrix"),F1.setOptional(P,b,"bindMatrixInverse");let t1=b.skeleton;if(t1){if(t1.boneTexture===null)t1.computeBoneTexture();F1.setValue(P,"boneTexture",t1.boneTexture,L0)}}if(b.isBatchedMesh){if(F1.setOptional(P,b,"batchingTexture"),F1.setValue(P,"batchingTexture",b._matricesTexture,L0),F1.setOptional(P,b,"batchingIdTexture"),F1.setValue(P,"batchingIdTexture",b._indirectTexture,L0),F1.setOptional(P,b,"batchingColorTexture"),b._colorsTexture!==null)F1.setValue(P,"batchingColorTexture",b._colorsTexture,L0)}let e5=u.morphAttributes;if(e5.position!==void 0||e5.normal!==void 0||e5.color!==void 0)i0.update(b,u,K6);if(n1||S0.receiveShadow!==b.receiveShadow)S0.receiveShadow=b.receiveShadow,F1.setValue(P,"receiveShadow",b.receiveShadow);if(l.isMeshGouraudMaterial&&l.envMap!==null)D6.envMap.value=T0,D6.flipEnvMap.value=T0.isCubeTexture&&T0.isRenderTargetTexture===!1?-1:1;if(l.isMeshStandardMaterial&&l.envMap===null&&v.environment!==null)D6.envMapIntensity.value=v.environmentIntensity;if(n1){if(F1.setValue(P,"toneMappingExposure",R.toneMappingExposure),S0.needsLights)WZ(D6,t5);if(U0&&l.fog===!0)j0.refreshFogUniforms(D6,U0);j0.refreshMaterialUniforms(D6,l,a,d,N.state.transmissionRenderTarget[L.id]),V8.upload(P,s4(S0),D6,L0)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)V8.upload(P,s4(S0),D6,L0),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)F1.setValue(P,"center",b.center);if(F1.setValue(P,"modelViewMatrix",b.modelViewMatrix),F1.setValue(P,"normalMatrix",b.normalMatrix),F1.setValue(P,"modelMatrix",b.matrixWorld),l.isShaderMaterial||l.isRawShaderMaterial){let t1=l.uniformsGroups;for(let b6=0,v6=t1.length;b6<v6;b6++){let r4=t1[b6];N1.update(r4,K6),N1.bind(r4,K6)}}return K6}function WZ(L,v){L.ambientLightColor.needsUpdate=v,L.lightProbe.needsUpdate=v,L.directionalLights.needsUpdate=v,L.directionalLightShadows.needsUpdate=v,L.pointLights.needsUpdate=v,L.pointLightShadows.needsUpdate=v,L.spotLights.needsUpdate=v,L.spotLightShadows.needsUpdate=v,L.rectAreaLights.needsUpdate=v,L.hemisphereLights.needsUpdate=v}function GZ(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}if(this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,v,u){R0.get(L.texture).__webglTexture=v,R0.get(L.depthTexture).__webglTexture=u;let l=R0.get(L);if(l.__hasExternalTextures=!0,l.__autoAllocateDepthBuffer=u===void 0,!l.__autoAllocateDepthBuffer){if(K0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),l.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(L,v){let u=R0.get(L);u.__webglFramebuffer=v,u.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(L,v=0,u=0){w=L,S=v,k=u;let l=!0,b=null,U0=!1,z0=!1;if(L){let T0=R0.get(L);if(T0.__useDefaultFramebuffer!==void 0)Q0.bindFramebuffer(P.FRAMEBUFFER,null),l=!1;else if(T0.__webglFramebuffer===void 0)L0.setupRenderTarget(L);else if(T0.__hasExternalTextures)L0.rebindTextures(L,R0.get(L.texture).__webglTexture,R0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let P0=L.depthTexture;if(T0.__boundDepthTexture!==P0){if(P0!==null&&R0.has(P0)&&(L.width!==P0.image.width||L.height!==P0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L0.setupDepthRenderbuffer(L)}}let g0=L.texture;if(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)z0=!0;let u0=R0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(u0[v]))b=u0[v][u];else b=u0[v];U0=!0}else if(L.samples>0&&L0.useMultisampledRTT(L)===!1)b=R0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(u0))b=u0[u];else b=u0;O.copy(L.viewport),I.copy(L.scissor),y=L.scissorTest}else O.copy(t).multiplyScalar(a).floor(),I.copy(G0).multiplyScalar(a).floor(),y=E0;if(Q0.bindFramebuffer(P.FRAMEBUFFER,b)&&l)Q0.drawBuffers(L,b);if(Q0.viewport(O),Q0.scissor(I),Q0.setScissorTest(y),U0){let T0=R0.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+v,T0.__webglTexture,u)}else if(z0){let T0=R0.get(L.texture),g0=v||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,T0.__webglTexture,u||0,g0)}x=-1},this.readRenderTargetPixels=function(L,v,u,l,b,U0,z0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I0=R0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&z0!==void 0)I0=I0[z0];if(I0){Q0.bindFramebuffer(P.FRAMEBUFFER,I0);try{let T0=L.texture,g0=T0.format,u0=T0.type;if(!k0.textureFormatReadable(g0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k0.textureTypeReadable(u0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=L.width-l&&(u>=0&&u<=L.height-b))P.readPixels(v,u,l,b,m0.convert(g0),m0.convert(u0),U0)}finally{let T0=w!==null?R0.get(w).__webglFramebuffer:null;Q0.bindFramebuffer(P.FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(L,v,u,l,b,U0,z0){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I0=R0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&z0!==void 0)I0=I0[z0];if(I0){let T0=L.texture,g0=T0.format,u0=T0.type;if(!k0.textureFormatReadable(g0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k0.textureTypeReadable(u0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=L.width-l&&(u>=0&&u<=L.height-b)){Q0.bindFramebuffer(P.FRAMEBUFFER,I0);let P0=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,P0),P.bufferData(P.PIXEL_PACK_BUFFER,U0.byteLength,P.STREAM_READ),P.readPixels(v,u,l,b,m0.convert(g0),m0.convert(u0),0);let e0=w!==null?R0.get(w).__webglFramebuffer:null;Q0.bindFramebuffer(P.FRAMEBUFFER,e0);let U1=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await PZ(P,U1,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,P0),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,U0),P.deleteBuffer(P0),P.deleteSync(U1),U0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,v=null,u=0){if(L.isTexture!==!0)G8("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,L=arguments[1];let l=Math.pow(2,-u),b=Math.floor(L.image.width*l),U0=Math.floor(L.image.height*l),z0=v!==null?v.x:0,I0=v!==null?v.y:0;L0.setTexture2D(L,0),P.copyTexSubImage2D(P.TEXTURE_2D,u,0,0,z0,I0,b,U0),Q0.unbindTexture()},this.copyTextureToTexture=function(L,v,u=null,l=null,b=0){if(L.isTexture!==!0)G8("WebGLRenderer: copyTextureToTexture function signature has changed."),l=arguments[0]||null,L=arguments[1],v=arguments[2],b=arguments[3]||0,u=null;let U0,z0,I0,T0,g0,u0,P0,e0,U1,V1=L.isCompressedTexture?L.mipmaps[b]:L.image;if(u!==null)U0=u.max.x-u.min.x,z0=u.max.y-u.min.y,I0=u.isBox3?u.max.z-u.min.z:1,T0=u.min.x,g0=u.min.y,u0=u.isBox3?u.min.z:0;else U0=V1.width,z0=V1.height,I0=V1.depth||1,T0=0,g0=0,u0=0;if(l!==null)P0=l.x,e0=l.y,U1=l.z;else P0=0,e0=0,U1=0;let l1=m0.convert(v.format),X1=m0.convert(v.type),S0;if(v.isData3DTexture)L0.setTexture3D(v,0),S0=P.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)L0.setTexture2DArray(v,0),S0=P.TEXTURE_2D_ARRAY;else L0.setTexture2D(v,0),S0=P.TEXTURE_2D;P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,v.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,v.unpackAlignment);let C6=P.getParameter(P.UNPACK_ROW_LENGTH),K1=P.getParameter(P.UNPACK_IMAGE_HEIGHT),K6=P.getParameter(P.UNPACK_SKIP_PIXELS),M5=P.getParameter(P.UNPACK_SKIP_ROWS),n1=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,V1.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,V1.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,T0),P.pixelStorei(P.UNPACK_SKIP_ROWS,g0),P.pixelStorei(P.UNPACK_SKIP_IMAGES,u0);let t5=L.isDataArrayTexture||L.isData3DTexture,F1=v.isDataArrayTexture||v.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let D6=R0.get(L),e5=R0.get(v),t1=R0.get(D6.__renderTarget),b6=R0.get(e5.__renderTarget);Q0.bindFramebuffer(P.READ_FRAMEBUFFER,t1.__webglFramebuffer),Q0.bindFramebuffer(P.DRAW_FRAMEBUFFER,b6.__webglFramebuffer);for(let v6=0;v6<I0;v6++){if(t5)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,R0.get(L).__webglTexture,b,u0+v6);if(L.isDepthTexture){if(F1)P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,R0.get(v).__webglTexture,b,U1+v6);P.blitFramebuffer(T0,g0,U0,z0,P0,e0,U0,z0,P.DEPTH_BUFFER_BIT,P.NEAREST)}else if(F1)P.copyTexSubImage3D(S0,b,P0,e0,U1+v6,T0,g0,U0,z0);else P.copyTexSubImage2D(S0,b,P0,e0,U1+v6,T0,g0,U0,z0)}Q0.bindFramebuffer(P.READ_FRAMEBUFFER,null),Q0.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F1)if(L.isDataTexture||L.isData3DTexture)P.texSubImage3D(S0,b,P0,e0,U1,U0,z0,I0,l1,X1,V1.data);else if(v.isCompressedArrayTexture)P.compressedTexSubImage3D(S0,b,P0,e0,U1,U0,z0,I0,l1,V1.data);else P.texSubImage3D(S0,b,P0,e0,U1,U0,z0,I0,l1,X1,V1);else if(L.isDataTexture)P.texSubImage2D(P.TEXTURE_2D,b,P0,e0,U0,z0,l1,X1,V1.data);else if(L.isCompressedTexture)P.compressedTexSubImage2D(P.TEXTURE_2D,b,P0,e0,V1.width,V1.height,l1,V1.data);else P.texSubImage2D(P.TEXTURE_2D,b,P0,e0,U0,z0,l1,X1,V1);if(P.pixelStorei(P.UNPACK_ROW_LENGTH,C6),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,K1),P.pixelStorei(P.UNPACK_SKIP_PIXELS,K6),P.pixelStorei(P.UNPACK_SKIP_ROWS,M5),P.pixelStorei(P.UNPACK_SKIP_IMAGES,n1),b===0&&v.generateMipmaps)P.generateMipmap(S0);Q0.unbindTexture()},this.copyTextureToTexture3D=function(L,v,u=null,l=null,b=0){if(L.isTexture!==!0)G8("WebGLRenderer: copyTextureToTexture3D function signature has changed."),u=arguments[0]||null,l=arguments[1]||null,L=arguments[2],v=arguments[3],b=arguments[4]||0;return G8('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,v,u,l,b)},this.initRenderTarget=function(L){if(R0.get(L).__webglFramebuffer===void 0)L0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)L0.setTextureCube(L,0);else if(L.isData3DTexture)L0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)L0.setTexture2DArray(L,0);else L0.setTexture2D(L,0);Q0.unbindTexture()},this.resetState=function(){S=0,k=0,w=null,Q0.reset(),n0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace($){this._outputColorSpace=$;let J=this.getContext();J.drawingBufferColorspace=a0._getDrawingBufferColorSpace($),J.unpackColorSpace=a0._getUnpackColorSpace()}}class L7{constructor($,J=0.00025){this.isFogExp2=!0,this.name="",this.color=new N0($),this.density=J}clone(){return new L7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class L8 extends _1{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new s1,this.environmentIntensity=1,this.environmentRotation=new s1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy($,J){if(super.copy($,J),$.background!==null)this.background=$.background.clone();if($.environment!==null)this.environment=$.environment.clone();if($.fog!==null)this.fog=$.fog.clone();if(this.backgroundBlurriness=$.backgroundBlurriness,this.backgroundIntensity=$.backgroundIntensity,this.backgroundRotation.copy($.backgroundRotation),this.environmentIntensity=$.environmentIntensity,this.environmentRotation.copy($.environmentRotation),$.overrideMaterial!==null)this.overrideMaterial=$.overrideMaterial.clone();return this.matrixAutoUpdate=$.matrixAutoUpdate,this}toJSON($){let J=super.toJSON($);if(this.fog!==null)J.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)J.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)J.object.backgroundIntensity=this.backgroundIntensity;if(J.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)J.object.environmentIntensity=this.environmentIntensity;return J.object.environmentRotation=this.environmentRotation.toArray(),J}}class n9 extends j1{constructor($=null,J=1,Q=1,Z,X,K,Y,W,G=1003,H=1003,U,q){super(null,K,Y,W,G,H,Z,X,U,q);this.isDataTexture=!0,this.image={data:$,width:J,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class A7 extends I1{constructor($,J,Q,Z=1){super($,J,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy($){return super.copy($),this.meshPerAttribute=$.meshPerAttribute,this}toJSON(){let $=super.toJSON();return $.meshPerAttribute=this.meshPerAttribute,$.isInstancedBufferAttribute=!0,$}}class u5 extends i6{static get type(){return"LineBasicMaterial"}constructor($){super();this.isLineBasicMaterial=!0,this.color=new N0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.linewidth=$.linewidth,this.linecap=$.linecap,this.linejoin=$.linejoin,this.fog=$.fog,this}}var z7=new _,R7=new _,QJ=new $1,Y8=new g5,G7=new p5,C9=new _,ZJ=new _;class JQ extends _1{constructor($=new q1,J=new u5){super();this.isLine=!0,this.type="Line",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[0];for(let Z=1,X=J.count;Z<X;Z++)z7.fromBufferAttribute(J,Z-1),R7.fromBufferAttribute(J,Z),Q[Z]=Q[Z-1],Q[Z]+=z7.distanceTo(R7);$.setAttribute("lineDistance",new o0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,X=$.params.Line.threshold,K=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(G7.copy(Q.boundingSphere),G7.applyMatrix4(Z),G7.radius+=X,$.ray.intersectsSphere(G7)===!1)return;QJ.copy(Z).invert(),Y8.copy($.ray).applyMatrix4(QJ);let Y=X/((this.scale.x+this.scale.y+this.scale.z)/3),W=Y*Y,G=this.isLineSegments?2:1,H=Q.index,q=Q.attributes.position;if(H!==null){let V=Math.max(0,K.start),F=Math.min(H.count,K.start+K.count);for(let M=V,z=F-1;M<z;M+=G){let N=H.getX(M),D=H.getX(M+1),C=H7(this,$,Y8,W,N,D);if(C)J.push(C)}if(this.isLineLoop){let M=H.getX(F-1),z=H.getX(V),N=H7(this,$,Y8,W,M,z);if(N)J.push(N)}}else{let V=Math.max(0,K.start),F=Math.min(q.count,K.start+K.count);for(let M=V,z=F-1;M<z;M+=G){let N=H7(this,$,Y8,W,M,M+1);if(N)J.push(N)}if(this.isLineLoop){let M=H7(this,$,Y8,W,F-1,V);if(M)J.push(M)}}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Z.length;X<K;X++){let Y=Z[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=X}}}}}function H7($,J,Q,Z,X,K){let Y=$.geometry.attributes.position;if(z7.fromBufferAttribute(Y,X),R7.fromBufferAttribute(Y,K),Q.distanceSqToSegment(z7,R7,C9,ZJ)>Z)return;C9.applyMatrix4($.matrixWorld);let G=J.ray.origin.distanceTo(C9);if(G<J.near||G>J.far)return;return{distance:G,point:ZJ.clone().applyMatrix4($.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:$}}var XJ=new _,KJ=new _;class A8 extends JQ{constructor($,J){super($,J);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[];for(let Z=0,X=J.count;Z<X;Z+=2)XJ.fromBufferAttribute(J,Z),KJ.fromBufferAttribute(J,Z+1),Q[Z]=Z===0?0:Q[Z-1],Q[Z+1]=Q[Z]+XJ.distanceTo(KJ);$.setAttribute("lineDistance",new o0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class QQ extends i6{static get type(){return"PointsMaterial"}constructor($){super();this.isPointsMaterial=!0,this.color=new N0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.alphaMap=$.alphaMap,this.size=$.size,this.sizeAttenuation=$.sizeAttenuation,this.fog=$.fog,this}}var YJ=new $1,P9=new g5,U7=new p5,q7=new _;class i9 extends _1{constructor($=new q1,J=new QQ){super();this.isPoints=!0,this.type="Points",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,X=$.params.Points.threshold,K=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(U7.copy(Q.boundingSphere),U7.applyMatrix4(Z),U7.radius+=X,$.ray.intersectsSphere(U7)===!1)return;YJ.copy(Z).invert(),P9.copy($.ray).applyMatrix4(YJ);let Y=X/((this.scale.x+this.scale.y+this.scale.z)/3),W=Y*Y,G=Q.index,U=Q.attributes.position;if(G!==null){let q=Math.max(0,K.start),V=Math.min(G.count,K.start+K.count);for(let F=q,M=V;F<M;F++){let z=G.getX(F);q7.fromBufferAttribute(U,z),WJ(q7,z,W,Z,$,J,this)}}else{let q=Math.max(0,K.start),V=Math.min(U.count,K.start+K.count);for(let F=q,M=V;F<M;F++)q7.fromBufferAttribute(U,F),WJ(q7,F,W,Z,$,J,this)}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Z.length;X<K;X++){let Y=Z[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=X}}}}}function WJ($,J,Q,Z,X,K,Y){let W=P9.distanceSqToPoint($);if(W<Q){let G=new _;P9.closestPointToPoint($,G),G.applyMatrix4(Z);let H=X.ray.origin.distanceTo(G);if(H<X.near||H>X.far)return;K.push({distance:H,distanceToRay:Math.sqrt(W),point:G,index:J,face:null,faceIndex:null,barycoord:null,object:Y})}}class l5 extends j1{constructor($,J,Q,Z,X,K,Y,W,G){super($,J,Q,Z,X,K,Y,W,G);this.isCanvasTexture=!0,this.needsUpdate=!0}}class V6{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt($,J){let Q=this.getUtoTmapping($);return this.getPoint(Q,J)}getPoints($=5){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPoint(Q/$));return J}getSpacedPoints($=5){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPointAt(Q/$));return J}getLength(){let $=this.getLengths();return $[$.length-1]}getLengths($=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===$+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let J=[],Q,Z=this.getPoint(0),X=0;J.push(0);for(let K=1;K<=$;K++)Q=this.getPoint(K/$),X+=Q.distanceTo(Z),J.push(X),Z=Q;return this.cacheArcLengths=J,J}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping($,J){let Q=this.getLengths(),Z=0,X=Q.length,K;if(J)K=J;else K=$*Q[X-1];let Y=0,W=X-1,G;while(Y<=W)if(Z=Math.floor(Y+(W-Y)/2),G=Q[Z]-K,G<0)Y=Z+1;else if(G>0)W=Z-1;else{W=Z;break}if(Z=W,Q[Z]===K)return Z/(X-1);let H=Q[Z],q=Q[Z+1]-H,V=(K-H)/q;return(Z+V)/(X-1)}getTangent($,J){let Z=$-0.0001,X=$+0.0001;if(Z<0)Z=0;if(X>1)X=1;let K=this.getPoint(Z),Y=this.getPoint(X),W=J||(K.isVector2?new o:new _);return W.copy(Y).sub(K).normalize(),W}getTangentAt($,J){let Q=this.getUtoTmapping($);return this.getTangent(Q,J)}computeFrenetFrames($,J){let Q=new _,Z=[],X=[],K=[],Y=new _,W=new $1;for(let V=0;V<=$;V++){let F=V/$;Z[V]=this.getTangentAt(F,new _)}X[0]=new _,K[0]=new _;let G=Number.MAX_VALUE,H=Math.abs(Z[0].x),U=Math.abs(Z[0].y),q=Math.abs(Z[0].z);if(H<=G)G=H,Q.set(1,0,0);if(U<=G)G=U,Q.set(0,1,0);if(q<=G)Q.set(0,0,1);Y.crossVectors(Z[0],Q).normalize(),X[0].crossVectors(Z[0],Y),K[0].crossVectors(Z[0],X[0]);for(let V=1;V<=$;V++){if(X[V]=X[V-1].clone(),K[V]=K[V-1].clone(),Y.crossVectors(Z[V-1],Z[V]),Y.length()>Number.EPSILON){Y.normalize();let F=Math.acos(B1(Z[V-1].dot(Z[V]),-1,1));X[V].applyMatrix4(W.makeRotationAxis(Y,F))}K[V].crossVectors(Z[V],X[V])}if(J===!0){let V=Math.acos(B1(X[0].dot(X[$]),-1,1));if(V/=$,Z[0].dot(Y.crossVectors(X[0],X[$]))>0)V=-V;for(let F=1;F<=$;F++)X[F].applyMatrix4(W.makeRotationAxis(Z[F],V*F)),K[F].crossVectors(Z[F],X[F])}return{tangents:Z,normals:X,binormals:K}}clone(){return new this.constructor().copy(this)}copy($){return this.arcLengthDivisions=$.arcLengthDivisions,this}toJSON(){let $={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return $.arcLengthDivisions=this.arcLengthDivisions,$.type=this.type,$}fromJSON($){return this.arcLengthDivisions=$.arcLengthDivisions,this}}class k7 extends V6{constructor($=0,J=0,Q=1,Z=1,X=0,K=Math.PI*2,Y=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=$,this.aY=J,this.xRadius=Q,this.yRadius=Z,this.aStartAngle=X,this.aEndAngle=K,this.aClockwise=Y,this.aRotation=W}getPoint($,J=new o){let Q=J,Z=Math.PI*2,X=this.aEndAngle-this.aStartAngle,K=Math.abs(X)<Number.EPSILON;while(X<0)X+=Z;while(X>Z)X-=Z;if(X<Number.EPSILON)if(K)X=0;else X=Z;if(this.aClockwise===!0&&!K)if(X===Z)X=-Z;else X=X-Z;let Y=this.aStartAngle+$*X,W=this.aX+this.xRadius*Math.cos(Y),G=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let H=Math.cos(this.aRotation),U=Math.sin(this.aRotation),q=W-this.aX,V=G-this.aY;W=q*H-V*U+this.aX,G=q*U+V*H+this.aY}return Q.set(W,G)}copy($){return super.copy($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}toJSON(){let $=super.toJSON();return $.aX=this.aX,$.aY=this.aY,$.xRadius=this.xRadius,$.yRadius=this.yRadius,$.aStartAngle=this.aStartAngle,$.aEndAngle=this.aEndAngle,$.aClockwise=this.aClockwise,$.aRotation=this.aRotation,$}fromJSON($){return super.fromJSON($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}}class ZQ extends k7{constructor($,J,Q,Z,X,K){super($,J,Q,Q,Z,X,K);this.isArcCurve=!0,this.type="ArcCurve"}}function o9(){let $=0,J=0,Q=0,Z=0;function X(K,Y,W,G){$=K,J=W,Q=-3*K+3*Y-2*W-G,Z=2*K-2*Y+W+G}return{initCatmullRom:function(K,Y,W,G,H){X(Y,W,H*(W-K),H*(G-Y))},initNonuniformCatmullRom:function(K,Y,W,G,H,U,q){let V=(Y-K)/H-(W-K)/(H+U)+(W-Y)/U,F=(W-Y)/U-(G-Y)/(U+q)+(G-W)/q;V*=U,F*=U,X(Y,W,V,F)},calc:function(K){let Y=K*K,W=Y*K;return $+J*K+Q*Y+Z*W}}}var V7=new _,L9=new o9,A9=new o9,k9=new o9;class XQ extends V6{constructor($=[],J=!1,Q="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=$,this.closed=J,this.curveType=Q,this.tension=Z}getPoint($,J=new _){let Q=J,Z=this.points,X=Z.length,K=(X-(this.closed?0:1))*$,Y=Math.floor(K),W=K-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/X)+1)*X;else if(W===0&&Y===X-1)Y=X-2,W=1;let G,H;if(this.closed||Y>0)G=Z[(Y-1)%X];else V7.subVectors(Z[0],Z[1]).add(Z[0]),G=V7;let U=Z[Y%X],q=Z[(Y+1)%X];if(this.closed||Y+2<X)H=Z[(Y+2)%X];else V7.subVectors(Z[X-1],Z[X-2]).add(Z[X-1]),H=V7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,F=Math.pow(G.distanceToSquared(U),V),M=Math.pow(U.distanceToSquared(q),V),z=Math.pow(q.distanceToSquared(H),V);if(M<0.0001)M=1;if(F<0.0001)F=M;if(z<0.0001)z=M;L9.initNonuniformCatmullRom(G.x,U.x,q.x,H.x,F,M,z),A9.initNonuniformCatmullRom(G.y,U.y,q.y,H.y,F,M,z),k9.initNonuniformCatmullRom(G.z,U.z,q.z,H.z,F,M,z)}else if(this.curveType==="catmullrom")L9.initCatmullRom(G.x,U.x,q.x,H.x,this.tension),A9.initCatmullRom(G.y,U.y,q.y,H.y,this.tension),k9.initCatmullRom(G.z,U.z,q.z,H.z,this.tension);return Q.set(L9.calc(W),A9.calc(W),k9.calc(W)),Q}copy($){super.copy($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(Z.clone())}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Q=this.points.length;J<Q;J++){let Z=this.points[J];$.points.push(Z.toArray())}return $.closed=this.closed,$.curveType=this.curveType,$.tension=this.tension,$}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(new _().fromArray(Z))}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}}function GJ($,J,Q,Z,X){let K=(Z-J)*0.5,Y=(X-Q)*0.5,W=$*$,G=$*W;return(2*Q-2*Z+K+Y)*G+(-3*Q+3*Z-2*K-Y)*W+K*$+Q}function A2($,J){let Q=1-$;return Q*Q*J}function k2($,J){return 2*(1-$)*$*J}function w2($,J){return $*$*J}function F8($,J,Q,Z){return A2($,J)+k2($,Q)+w2($,Z)}function I2($,J){let Q=1-$;return Q*Q*Q*J}function T2($,J){let Q=1-$;return 3*Q*Q*$*J}function P2($,J){return 3*(1-$)*$*$*J}function S2($,J){return $*$*$*J}function N8($,J,Q,Z,X){return I2($,J)+T2($,Q)+P2($,Z)+S2($,X)}class s9 extends V6{constructor($=new o,J=new o,Q=new o,Z=new o){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=$,this.v1=J,this.v2=Q,this.v3=Z}getPoint($,J=new o){let Q=J,Z=this.v0,X=this.v1,K=this.v2,Y=this.v3;return Q.set(N8($,Z.x,X.x,K.x,Y.x),N8($,Z.y,X.y,K.y,Y.y)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class KQ extends V6{constructor($=new _,J=new _,Q=new _,Z=new _){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=$,this.v1=J,this.v2=Q,this.v3=Z}getPoint($,J=new _){let Q=J,Z=this.v0,X=this.v1,K=this.v2,Y=this.v3;return Q.set(N8($,Z.x,X.x,K.x,Y.x),N8($,Z.y,X.y,K.y,Y.y),N8($,Z.z,X.z,K.z,Y.z)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class a9 extends V6{constructor($=new o,J=new o){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=$,this.v2=J}getPoint($,J=new o){let Q=J;if($===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar($).add(this.v1);return Q}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new o){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class YQ extends V6{constructor($=new _,J=new _){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=$,this.v2=J}getPoint($,J=new _){let Q=J;if($===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar($).add(this.v1);return Q}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new _){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class r9 extends V6{constructor($=new o,J=new o,Q=new o){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=$,this.v1=J,this.v2=Q}getPoint($,J=new o){let Q=J,Z=this.v0,X=this.v1,K=this.v2;return Q.set(F8($,Z.x,X.x,K.x),F8($,Z.y,X.y,K.y)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class WQ extends V6{constructor($=new _,J=new _,Q=new _){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=$,this.v1=J,this.v2=Q}getPoint($,J=new _){let Q=J,Z=this.v0,X=this.v1,K=this.v2;return Q.set(F8($,Z.x,X.x,K.x),F8($,Z.y,X.y,K.y),F8($,Z.z,X.z,K.z)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class t9 extends V6{constructor($=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=$}getPoint($,J=new o){let Q=J,Z=this.points,X=(Z.length-1)*$,K=Math.floor(X),Y=X-K,W=Z[K===0?K:K-1],G=Z[K],H=Z[K>Z.length-2?Z.length-1:K+1],U=Z[K>Z.length-3?Z.length-1:K+2];return Q.set(GJ(Y,W.x,G.x,H.x,U.x),GJ(Y,W.y,G.y,H.y,U.y)),Q}copy($){super.copy($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(Z.clone())}return this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Q=this.points.length;J<Q;J++){let Z=this.points[J];$.points.push(Z.toArray())}return $}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(new o().fromArray(Z))}return this}}var S9=Object.freeze({__proto__:null,ArcCurve:ZQ,CatmullRomCurve3:XQ,CubicBezierCurve:s9,CubicBezierCurve3:KQ,EllipseCurve:k7,LineCurve:a9,LineCurve3:YQ,QuadraticBezierCurve:r9,QuadraticBezierCurve3:WQ,SplineCurve:t9});class GQ extends V6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add($){this.curves.push($)}closePath(){let $=this.curves[0].getPoint(0),J=this.curves[this.curves.length-1].getPoint(1);if(!$.equals(J)){let Q=$.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new S9[Q](J,$))}return this}getPoint($,J){let Q=$*this.getLength(),Z=this.getCurveLengths(),X=0;while(X<Z.length){if(Z[X]>=Q){let K=Z[X]-Q,Y=this.curves[X],W=Y.getLength(),G=W===0?0:1-K/W;return Y.getPointAt(G,J)}X++}return null}getLength(){let $=this.getCurveLengths();return $[$.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let $=[],J=0;for(let Q=0,Z=this.curves.length;Q<Z;Q++)J+=this.curves[Q].getLength(),$.push(J);return this.cacheLengths=$,$}getSpacedPoints($=40){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPoint(Q/$));if(this.autoClose)J.push(J[0]);return J}getPoints($=12){let J=[],Q;for(let Z=0,X=this.curves;Z<X.length;Z++){let K=X[Z],Y=K.isEllipseCurve?$*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?$*K.points.length:$,W=K.getPoints(Y);for(let G=0;G<W.length;G++){let H=W[G];if(Q&&Q.equals(H))continue;J.push(H),Q=H}}if(this.autoClose&&J.length>1&&!J[J.length-1].equals(J[0]))J.push(J[0]);return J}copy($){super.copy($),this.curves=[];for(let J=0,Q=$.curves.length;J<Q;J++){let Z=$.curves[J];this.curves.push(Z.clone())}return this.autoClose=$.autoClose,this}toJSON(){let $=super.toJSON();$.autoClose=this.autoClose,$.curves=[];for(let J=0,Q=this.curves.length;J<Q;J++){let Z=this.curves[J];$.curves.push(Z.toJSON())}return $}fromJSON($){super.fromJSON($),this.autoClose=$.autoClose,this.curves=[];for(let J=0,Q=$.curves.length;J<Q;J++){let Z=$.curves[J];this.curves.push(new S9[Z.type]().fromJSON(Z))}return this}}class j9 extends GQ{constructor($){super();if(this.type="Path",this.currentPoint=new o,$)this.setFromPoints($)}setFromPoints($){this.moveTo($[0].x,$[0].y);for(let J=1,Q=$.length;J<Q;J++)this.lineTo($[J].x,$[J].y);return this}moveTo($,J){return this.currentPoint.set($,J),this}lineTo($,J){let Q=new a9(this.currentPoint.clone(),new o($,J));return this.curves.push(Q),this.currentPoint.set($,J),this}quadraticCurveTo($,J,Q,Z){let X=new r9(this.currentPoint.clone(),new o($,J),new o(Q,Z));return this.curves.push(X),this.currentPoint.set(Q,Z),this}bezierCurveTo($,J,Q,Z,X,K){let Y=new s9(this.currentPoint.clone(),new o($,J),new o(Q,Z),new o(X,K));return this.curves.push(Y),this.currentPoint.set(X,K),this}splineThru($){let J=[this.currentPoint.clone()].concat($),Q=new t9(J);return this.curves.push(Q),this.currentPoint.copy($[$.length-1]),this}arc($,J,Q,Z,X,K){let Y=this.currentPoint.x,W=this.currentPoint.y;return this.absarc($+Y,J+W,Q,Z,X,K),this}absarc($,J,Q,Z,X,K){return this.absellipse($,J,Q,Q,Z,X,K),this}ellipse($,J,Q,Z,X,K,Y,W){let G=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse($+G,J+H,Q,Z,X,K,Y,W),this}absellipse($,J,Q,Z,X,K,Y,W){let G=new k7($,J,Q,Z,X,K,Y,W);if(this.curves.length>0){let U=G.getPoint(0);if(!U.equals(this.currentPoint))this.lineTo(U.x,U.y)}this.curves.push(G);let H=G.getPoint(1);return this.currentPoint.copy(H),this}copy($){return super.copy($),this.currentPoint.copy($.currentPoint),this}toJSON(){let $=super.toJSON();return $.currentPoint=this.currentPoint.toArray(),$}fromJSON($){return super.fromJSON($),this.currentPoint.fromArray($.currentPoint),this}}class d5 extends q1{constructor($=[new o(0,-0.5),new o(0.5,0),new o(0,0.5)],J=12,Q=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:$,segments:J,phiStart:Q,phiLength:Z},J=Math.floor(J),Z=B1(Z,0,Math.PI*2);let X=[],K=[],Y=[],W=[],G=[],H=1/J,U=new _,q=new o,V=new _,F=new _,M=new _,z=0,N=0;for(let D=0;D<=$.length-1;D++)switch(D){case 0:z=$[D+1].x-$[D].x,N=$[D+1].y-$[D].y,V.x=N*1,V.y=-z,V.z=N*0,M.copy(V),V.normalize(),W.push(V.x,V.y,V.z);break;case $.length-1:W.push(M.x,M.y,M.z);break;default:z=$[D+1].x-$[D].x,N=$[D+1].y-$[D].y,V.x=N*1,V.y=-z,V.z=N*0,F.copy(V),V.x+=M.x,V.y+=M.y,V.z+=M.z,V.normalize(),W.push(V.x,V.y,V.z),M.copy(F)}for(let D=0;D<=J;D++){let C=Q+D*H*Z,R=Math.sin(C),A=Math.cos(C);for(let S=0;S<=$.length-1;S++){U.x=$[S].x*R,U.y=$[S].y,U.z=$[S].x*A,K.push(U.x,U.y,U.z),q.x=D/J,q.y=S/($.length-1),Y.push(q.x,q.y);let k=W[3*S+0]*R,w=W[3*S+1],x=W[3*S+0]*A;G.push(k,w,x)}}for(let D=0;D<J;D++)for(let C=0;C<$.length-1;C++){let R=C+D*$.length,A=R,S=R+$.length,k=R+$.length+1,w=R+1;X.push(A,S,w),X.push(k,w,S)}this.setIndex(X),this.setAttribute("position",new o0(K,3)),this.setAttribute("uv",new o0(Y,2)),this.setAttribute("normal",new o0(G,3))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new d5($.points,$.segments,$.phiStart,$.phiLength)}}class k8 extends q1{constructor($=1,J=32,Q=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:$,segments:J,thetaStart:Q,thetaLength:Z},J=Math.max(3,J);let X=[],K=[],Y=[],W=[],G=new _,H=new o;K.push(0,0,0),Y.push(0,0,1),W.push(0.5,0.5);for(let U=0,q=3;U<=J;U++,q+=3){let V=Q+U/J*Z;G.x=$*Math.cos(V),G.y=$*Math.sin(V),K.push(G.x,G.y,G.z),Y.push(0,0,1),H.x=(K[q]/$+1)/2,H.y=(K[q+1]/$+1)/2,W.push(H.x,H.y)}for(let U=1;U<=J;U++)X.push(U,U+1,0);this.setIndex(X),this.setAttribute("position",new o0(K,3)),this.setAttribute("normal",new o0(Y,3)),this.setAttribute("uv",new o0(W,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new k8($.radius,$.segments,$.thetaStart,$.thetaLength)}}class a1 extends q1{constructor($=1,J=1,Q=1,Z=32,X=1,K=!1,Y=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:$,radiusBottom:J,height:Q,radialSegments:Z,heightSegments:X,openEnded:K,thetaStart:Y,thetaLength:W};let G=this;Z=Math.floor(Z),X=Math.floor(X);let H=[],U=[],q=[],V=[],F=0,M=[],z=Q/2,N=0;if(D(),K===!1){if($>0)C(!0);if(J>0)C(!1)}this.setIndex(H),this.setAttribute("position",new o0(U,3)),this.setAttribute("normal",new o0(q,3)),this.setAttribute("uv",new o0(V,2));function D(){let R=new _,A=new _,S=0,k=(J-$)/Q;for(let w=0;w<=X;w++){let x=[],B=w/X,O=B*(J-$)+$;for(let I=0;I<=Z;I++){let y=I/Z,f=y*W+Y,h=Math.sin(f),m=Math.cos(f);A.x=O*h,A.y=-B*Q+z,A.z=O*m,U.push(A.x,A.y,A.z),R.set(h,k,m).normalize(),q.push(R.x,R.y,R.z),V.push(y,1-B),x.push(F++)}M.push(x)}for(let w=0;w<Z;w++)for(let x=0;x<X;x++){let B=M[x][w],O=M[x+1][w],I=M[x+1][w+1],y=M[x][w+1];if($>0||x!==0)H.push(B,O,y),S+=3;if(J>0||x!==X-1)H.push(O,I,y),S+=3}G.addGroup(N,S,0),N+=S}function C(R){let A=F,S=new o,k=new _,w=0,x=R===!0?$:J,B=R===!0?1:-1;for(let I=1;I<=Z;I++)U.push(0,z*B,0),q.push(0,B,0),V.push(0.5,0.5),F++;let O=F;for(let I=0;I<=Z;I++){let f=I/Z*W+Y,h=Math.cos(f),m=Math.sin(f);k.x=x*m,k.y=z*B,k.z=x*h,U.push(k.x,k.y,k.z),q.push(0,B,0),S.x=h*0.5+0.5,S.y=m*0.5*B+0.5,V.push(S.x,S.y),F++}for(let I=0;I<Z;I++){let y=A+I,f=O+I;if(R===!0)H.push(f,f+1,y);else H.push(f+1,f,y);w+=3}G.addGroup(N,w,R===!0?1:2),N+=w}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new a1($.radiusTop,$.radiusBottom,$.height,$.radialSegments,$.heightSegments,$.openEnded,$.thetaStart,$.thetaLength)}}class w7 extends j9{constructor($){super($);this.uuid=H5(),this.type="Shape",this.holes=[]}getPointsHoles($){let J=[];for(let Q=0,Z=this.holes.length;Q<Z;Q++)J[Q]=this.holes[Q].getPoints($);return J}extractPoints($){return{shape:this.getPoints($),holes:this.getPointsHoles($)}}copy($){super.copy($),this.holes=[];for(let J=0,Q=$.holes.length;J<Q;J++){let Z=$.holes[J];this.holes.push(Z.clone())}return this}toJSON(){let $=super.toJSON();$.uuid=this.uuid,$.holes=[];for(let J=0,Q=this.holes.length;J<Q;J++){let Z=this.holes[J];$.holes.push(Z.toJSON())}return $}fromJSON($){super.fromJSON($),this.uuid=$.uuid,this.holes=[];for(let J=0,Q=$.holes.length;J<Q;J++){let Z=$.holes[J];this.holes.push(new j9().fromJSON(Z))}return this}}var j2={triangulate:function($,J,Q=2){let Z=J&&J.length,X=Z?J[0]*Q:$.length,K=HQ($,0,X,Q,!0),Y=[];if(!K||K.next===K.prev)return Y;let W,G,H,U,q,V,F;if(Z)K=f2($,J,K,Q);if($.length>80*Q){W=H=$[0],G=U=$[1];for(let M=Q;M<X;M+=Q){if(q=$[M],V=$[M+1],q<W)W=q;if(V<G)G=V;if(q>H)H=q;if(V>U)U=V}F=Math.max(H-W,U-G),F=F!==0?32767/F:0}return O8(K,Y,Q,W,G,F,0),Y}};function HQ($,J,Q,Z,X){let K,Y;if(X===o2($,J,Q,Z)>0)for(K=J;K<Q;K+=Z)Y=HJ(K,$[K],$[K+1],Y);else for(K=Q-Z;K>=J;K-=Z)Y=HJ(K,$[K],$[K+1],Y);if(Y&&I7(Y,Y.next))B8(Y),Y=Y.next;return Y}function Y5($,J){if(!$)return $;if(!J)J=$;let Q=$,Z;do if(Z=!1,!Q.steiner&&(I7(Q,Q.next)||M1(Q.prev,Q,Q.next)===0)){if(B8(Q),Q=J=Q.prev,Q===Q.next)break;Z=!0}else Q=Q.next;while(Z||Q!==J);return J}function O8($,J,Q,Z,X,K,Y){if(!$)return;if(!Y&&K)u2($,Z,X,K);let W=$,G,H;while($.prev!==$.next){if(G=$.prev,H=$.next,K?y2($,Z,X,K):x2($)){J.push(G.i/Q|0),J.push($.i/Q|0),J.push(H.i/Q|0),B8($),$=H.next,W=H.next;continue}if($=H,$===W){if(!Y)O8(Y5($),J,Q,Z,X,K,1);else if(Y===1)$=b2(Y5($),J,Q),O8($,J,Q,Z,X,K,2);else if(Y===2)v2($,J,Q,Z,X,K);break}}}function x2($){let J=$.prev,Q=$,Z=$.next;if(M1(J,Q,Z)>=0)return!1;let X=J.x,K=Q.x,Y=Z.x,W=J.y,G=Q.y,H=Z.y,U=X<K?X<Y?X:Y:K<Y?K:Y,q=W<G?W<H?W:H:G<H?G:H,V=X>K?X>Y?X:Y:K>Y?K:Y,F=W>G?W>H?W:H:G>H?G:H,M=Z.next;while(M!==J){if(M.x>=U&&M.x<=V&&M.y>=q&&M.y<=F&&j5(X,W,K,G,Y,H,M.x,M.y)&&M1(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function y2($,J,Q,Z){let X=$.prev,K=$,Y=$.next;if(M1(X,K,Y)>=0)return!1;let W=X.x,G=K.x,H=Y.x,U=X.y,q=K.y,V=Y.y,F=W<G?W<H?W:H:G<H?G:H,M=U<q?U<V?U:V:q<V?q:V,z=W>G?W>H?W:H:G>H?G:H,N=U>q?U>V?U:V:q>V?q:V,D=x9(F,M,J,Q,Z),C=x9(z,N,J,Q,Z),R=$.prevZ,A=$.nextZ;while(R&&R.z>=D&&A&&A.z<=C){if(R.x>=F&&R.x<=z&&R.y>=M&&R.y<=N&&R!==X&&R!==Y&&j5(W,U,G,q,H,V,R.x,R.y)&&M1(R.prev,R,R.next)>=0)return!1;if(R=R.prevZ,A.x>=F&&A.x<=z&&A.y>=M&&A.y<=N&&A!==X&&A!==Y&&j5(W,U,G,q,H,V,A.x,A.y)&&M1(A.prev,A,A.next)>=0)return!1;A=A.nextZ}while(R&&R.z>=D){if(R.x>=F&&R.x<=z&&R.y>=M&&R.y<=N&&R!==X&&R!==Y&&j5(W,U,G,q,H,V,R.x,R.y)&&M1(R.prev,R,R.next)>=0)return!1;R=R.prevZ}while(A&&A.z<=C){if(A.x>=F&&A.x<=z&&A.y>=M&&A.y<=N&&A!==X&&A!==Y&&j5(W,U,G,q,H,V,A.x,A.y)&&M1(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function b2($,J,Q){let Z=$;do{let X=Z.prev,K=Z.next.next;if(!I7(X,K)&&UQ(X,Z,Z.next,K)&&E8(X,K)&&E8(K,X))J.push(X.i/Q|0),J.push(Z.i/Q|0),J.push(K.i/Q|0),B8(Z),B8(Z.next),Z=$=K;Z=Z.next}while(Z!==$);return Y5(Z)}function v2($,J,Q,Z,X,K){let Y=$;do{let W=Y.next.next;while(W!==Y.prev){if(Y.i!==W.i&&c2(Y,W)){let G=qQ(Y,W);Y=Y5(Y,Y.next),G=Y5(G,G.next),O8(Y,J,Q,Z,X,K,0),O8(G,J,Q,Z,X,K,0);return}W=W.next}Y=Y.next}while(Y!==$)}function f2($,J,Q,Z){let X=[],K,Y,W,G,H;for(K=0,Y=J.length;K<Y;K++){if(W=J[K]*Z,G=K<Y-1?J[K+1]*Z:$.length,H=HQ($,W,G,Z,!1),H===H.next)H.steiner=!0;X.push(d2(H))}X.sort(h2);for(K=0;K<X.length;K++)Q=p2(X[K],Q);return Q}function h2($,J){return $.x-J.x}function p2($,J){let Q=g2($,J);if(!Q)return J;let Z=qQ(Q,$);return Y5(Z,Z.next),Y5(Q,Q.next)}function g2($,J){let Q=J,Z=-1/0,X,K=$.x,Y=$.y;do{if(Y<=Q.y&&Y>=Q.next.y&&Q.next.y!==Q.y){let V=Q.x+(Y-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(V<=K&&V>Z){if(Z=V,X=Q.x<Q.next.x?Q:Q.next,V===K)return X}}Q=Q.next}while(Q!==J);if(!X)return null;let W=X,G=X.x,H=X.y,U=1/0,q;Q=X;do{if(K>=Q.x&&Q.x>=G&&K!==Q.x&&j5(Y<H?K:Z,Y,G,H,Y<H?Z:K,Y,Q.x,Q.y)){if(q=Math.abs(Y-Q.y)/(K-Q.x),E8(Q,$)&&(q<U||q===U&&(Q.x>X.x||Q.x===X.x&&m2(X,Q))))X=Q,U=q}Q=Q.next}while(Q!==W);return X}function m2($,J){return M1($.prev,$,J.prev)<0&&M1(J.next,$,$.next)<0}function u2($,J,Q,Z){let X=$;do{if(X.z===0)X.z=x9(X.x,X.y,J,Q,Z);X.prevZ=X.prev,X.nextZ=X.next,X=X.next}while(X!==$);X.prevZ.nextZ=null,X.prevZ=null,l2(X)}function l2($){let J,Q,Z,X,K,Y,W,G,H=1;do{Q=$,$=null,K=null,Y=0;while(Q){Y++,Z=Q,W=0;for(J=0;J<H;J++)if(W++,Z=Z.nextZ,!Z)break;G=H;while(W>0||G>0&&Z){if(W!==0&&(G===0||!Z||Q.z<=Z.z))X=Q,Q=Q.nextZ,W--;else X=Z,Z=Z.nextZ,G--;if(K)K.nextZ=X;else $=X;X.prevZ=K,K=X}Q=Z}K.nextZ=null,H*=2}while(Y>1);return $}function x9($,J,Q,Z,X){return $=($-Q)*X|0,J=(J-Z)*X|0,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,$|J<<1}function d2($){let J=$,Q=$;do{if(J.x<Q.x||J.x===Q.x&&J.y<Q.y)Q=J;J=J.next}while(J!==$);return Q}function j5($,J,Q,Z,X,K,Y,W){return(X-Y)*(J-W)>=($-Y)*(K-W)&&($-Y)*(Z-W)>=(Q-Y)*(J-W)&&(Q-Y)*(K-W)>=(X-Y)*(Z-W)}function c2($,J){return $.next.i!==J.i&&$.prev.i!==J.i&&!n2($,J)&&(E8($,J)&&E8(J,$)&&i2($,J)&&(M1($.prev,$,J.prev)||M1($,J.prev,J))||I7($,J)&&M1($.prev,$,$.next)>0&&M1(J.prev,J,J.next)>0)}function M1($,J,Q){return(J.y-$.y)*(Q.x-J.x)-(J.x-$.x)*(Q.y-J.y)}function I7($,J){return $.x===J.x&&$.y===J.y}function UQ($,J,Q,Z){let X=N7(M1($,J,Q)),K=N7(M1($,J,Z)),Y=N7(M1(Q,Z,$)),W=N7(M1(Q,Z,J));if(X!==K&&Y!==W)return!0;if(X===0&&F7($,Q,J))return!0;if(K===0&&F7($,Z,J))return!0;if(Y===0&&F7(Q,$,Z))return!0;if(W===0&&F7(Q,J,Z))return!0;return!1}function F7($,J,Q){return J.x<=Math.max($.x,Q.x)&&J.x>=Math.min($.x,Q.x)&&J.y<=Math.max($.y,Q.y)&&J.y>=Math.min($.y,Q.y)}function N7($){return $>0?1:$<0?-1:0}function n2($,J){let Q=$;do{if(Q.i!==$.i&&Q.next.i!==$.i&&Q.i!==J.i&&Q.next.i!==J.i&&UQ(Q,Q.next,$,J))return!0;Q=Q.next}while(Q!==$);return!1}function E8($,J){return M1($.prev,$,$.next)<0?M1($,J,$.next)>=0&&M1($,$.prev,J)>=0:M1($,J,$.prev)<0||M1($,$.next,J)<0}function i2($,J){let Q=$,Z=!1,X=($.x+J.x)/2,K=($.y+J.y)/2;do{if(Q.y>K!==Q.next.y>K&&Q.next.y!==Q.y&&X<(Q.next.x-Q.x)*(K-Q.y)/(Q.next.y-Q.y)+Q.x)Z=!Z;Q=Q.next}while(Q!==$);return Z}function qQ($,J){let Q=new y9($.i,$.x,$.y),Z=new y9(J.i,J.x,J.y),X=$.next,K=J.prev;return $.next=J,J.prev=$,Q.next=X,X.prev=Q,Z.next=Q,Q.prev=Z,K.next=Z,Z.prev=K,Z}function HJ($,J,Q,Z){let X=new y9($,J,Q);if(!Z)X.prev=X,X.next=X;else X.next=Z.next,X.prev=Z,Z.next.prev=X,Z.next=X;return X}function B8($){if($.next.prev=$.prev,$.prev.next=$.next,$.prevZ)$.prevZ.nextZ=$.nextZ;if($.nextZ)$.nextZ.prevZ=$.prevZ}function y9($,J,Q){this.i=$,this.x=J,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function o2($,J,Q,Z){let X=0;for(let K=J,Y=Q-Z;K<Q;K+=Z)X+=($[Y]-$[K])*($[K+1]+$[Y+1]),Y=K;return X}class D8{static area($){let J=$.length,Q=0;for(let Z=J-1,X=0;X<J;Z=X++)Q+=$[Z].x*$[X].y-$[X].x*$[Z].y;return Q*0.5}static isClockWise($){return D8.area($)<0}static triangulateShape($,J){let Q=[],Z=[],X=[];UJ($),qJ(Q,$);let K=$.length;J.forEach(UJ);for(let W=0;W<J.length;W++)Z.push(K),K+=J[W].length,qJ(Q,J[W]);let Y=j2.triangulate(Q,Z);for(let W=0;W<Y.length;W+=3)X.push(Y.slice(W,W+3));return X}}function UJ($){let J=$.length;if(J>2&&$[J-1].equals($[0]))$.pop()}function qJ($,J){for(let Q=0;Q<J.length;Q++)$.push(J[Q].x),$.push(J[Q].y)}class T7 extends q1{constructor($=new w7([new o(0.5,0.5),new o(-0.5,0.5),new o(-0.5,-0.5),new o(0.5,-0.5)]),J={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:$,options:J},$=Array.isArray($)?$:[$];let Q=this,Z=[],X=[];for(let Y=0,W=$.length;Y<W;Y++){let G=$[Y];K(G)}this.setAttribute("position",new o0(Z,3)),this.setAttribute("uv",new o0(X,2)),this.computeVertexNormals();function K(Y){let W=[],G=J.curveSegments!==void 0?J.curveSegments:12,H=J.steps!==void 0?J.steps:1,U=J.depth!==void 0?J.depth:1,q=J.bevelEnabled!==void 0?J.bevelEnabled:!0,V=J.bevelThickness!==void 0?J.bevelThickness:0.2,F=J.bevelSize!==void 0?J.bevelSize:V-0.1,M=J.bevelOffset!==void 0?J.bevelOffset:0,z=J.bevelSegments!==void 0?J.bevelSegments:3,N=J.extrudePath,D=J.UVGenerator!==void 0?J.UVGenerator:s2,C,R=!1,A,S,k,w;if(N)C=N.getSpacedPoints(H),R=!0,q=!1,A=N.computeFrenetFrames(H,!1),S=new _,k=new _,w=new _;if(!q)z=0,V=0,F=0,M=0;let x=Y.extractPoints(G),B=x.shape,O=x.holes;if(!D8.isClockWise(B)){B=B.reverse();for(let r=0,X0=O.length;r<X0;r++){let P=O[r];if(D8.isClockWise(P))O[r]=P.reverse()}}let y=D8.triangulateShape(B,O),f=B;for(let r=0,X0=O.length;r<X0;r++){let P=O[r];B=B.concat(P)}function h(r,X0,P){if(!X0)console.error("THREE.ExtrudeGeometry: vec does not exist");return r.clone().addScaledVector(X0,P)}let m=B.length,d=y.length;function a(r,X0,P){let C0,K0,k0,Q0=r.x-X0.x,v0=r.y-X0.y,R0=P.x-r.x,L0=P.y-r.y,T=Q0*Q0+v0*v0,E=Q0*L0-v0*R0;if(Math.abs(E)>Number.EPSILON){let p=Math.sqrt(T),i=Math.sqrt(R0*R0+L0*L0),$0=X0.x-v0/p,n=X0.y+Q0/p,j0=P.x-L0/i,F0=P.y+R0/i,D0=((j0-$0)*L0-(F0-n)*R0)/(Q0*L0-v0*R0);C0=$0+Q0*D0-r.x,K0=n+v0*D0-r.y;let p0=C0*C0+K0*K0;if(p0<=2)return new o(C0,K0);else k0=Math.sqrt(p0/2)}else{let p=!1;if(Q0>Number.EPSILON){if(R0>Number.EPSILON)p=!0}else if(Q0<-Number.EPSILON){if(R0<-Number.EPSILON)p=!0}else if(Math.sign(v0)===Math.sign(L0))p=!0;if(p)C0=-v0,K0=Q0,k0=Math.sqrt(T);else C0=Q0,K0=v0,k0=Math.sqrt(T/2)}return new o(C0/k0,K0/k0)}let g=[];for(let r=0,X0=f.length,P=X0-1,C0=r+1;r<X0;r++,P++,C0++){if(P===X0)P=0;if(C0===X0)C0=0;g[r]=a(f[r],f[P],f[C0])}let W0=[],t,G0=g.concat();for(let r=0,X0=O.length;r<X0;r++){let P=O[r];t=[];for(let C0=0,K0=P.length,k0=K0-1,Q0=C0+1;C0<K0;C0++,k0++,Q0++){if(k0===K0)k0=0;if(Q0===K0)Q0=0;t[C0]=a(P[C0],P[k0],P[Q0])}W0.push(t),G0=G0.concat(t)}for(let r=0;r<z;r++){let X0=r/z,P=V*Math.cos(X0*Math.PI/2),C0=F*Math.sin(X0*Math.PI/2)+M;for(let K0=0,k0=f.length;K0<k0;K0++){let Q0=h(f[K0],g[K0],C0);B0(Q0.x,Q0.y,-P)}for(let K0=0,k0=O.length;K0<k0;K0++){let Q0=O[K0];t=W0[K0];for(let v0=0,R0=Q0.length;v0<R0;v0++){let L0=h(Q0[v0],t[v0],C0);B0(L0.x,L0.y,-P)}}}let E0=F+M;for(let r=0;r<m;r++){let X0=q?h(B[r],G0[r],E0):B[r];if(!R)B0(X0.x,X0.y,0);else k.copy(A.normals[0]).multiplyScalar(X0.x),S.copy(A.binormals[0]).multiplyScalar(X0.y),w.copy(C[0]).add(k).add(S),B0(w.x,w.y,w.z)}for(let r=1;r<=H;r++)for(let X0=0;X0<m;X0++){let P=q?h(B[X0],G0[X0],E0):B[X0];if(!R)B0(P.x,P.y,U/H*r);else k.copy(A.normals[r]).multiplyScalar(P.x),S.copy(A.binormals[r]).multiplyScalar(P.y),w.copy(C[r]).add(k).add(S),B0(w.x,w.y,w.z)}for(let r=z-1;r>=0;r--){let X0=r/z,P=V*Math.cos(X0*Math.PI/2),C0=F*Math.sin(X0*Math.PI/2)+M;for(let K0=0,k0=f.length;K0<k0;K0++){let Q0=h(f[K0],g[K0],C0);B0(Q0.x,Q0.y,U+P)}for(let K0=0,k0=O.length;K0<k0;K0++){let Q0=O[K0];t=W0[K0];for(let v0=0,R0=Q0.length;v0<R0;v0++){let L0=h(Q0[v0],t[v0],C0);if(!R)B0(L0.x,L0.y,U+P);else B0(L0.x,L0.y+C[H-1].y,C[H-1].x+P)}}}c(),J0();function c(){let r=Z.length/3;if(q){let X0=0,P=m*X0;for(let C0=0;C0<d;C0++){let K0=y[C0];q0(K0[2]+P,K0[1]+P,K0[0]+P)}X0=H+z*2,P=m*X0;for(let C0=0;C0<d;C0++){let K0=y[C0];q0(K0[0]+P,K0[1]+P,K0[2]+P)}}else{for(let X0=0;X0<d;X0++){let P=y[X0];q0(P[2],P[1],P[0])}for(let X0=0;X0<d;X0++){let P=y[X0];q0(P[0]+m*H,P[1]+m*H,P[2]+m*H)}}Q.addGroup(r,Z.length/3-r,0)}function J0(){let r=Z.length/3,X0=0;w0(f,X0),X0+=f.length;for(let P=0,C0=O.length;P<C0;P++){let K0=O[P];w0(K0,X0),X0+=K0.length}Q.addGroup(r,Z.length/3-r,1)}function w0(r,X0){let P=r.length;while(--P>=0){let C0=P,K0=P-1;if(K0<0)K0=r.length-1;for(let k0=0,Q0=H+z*2;k0<Q0;k0++){let v0=m*k0,R0=m*(k0+1),L0=X0+C0+v0,T=X0+K0+v0,E=X0+K0+R0,p=X0+C0+R0;y0(L0,T,E,p)}}}function B0(r,X0,P){W.push(r),W.push(X0),W.push(P)}function q0(r,X0,P){h0(r),h0(X0),h0(P);let C0=Z.length/3,K0=D.generateTopUV(Q,Z,C0-3,C0-2,C0-1);b0(K0[0]),b0(K0[1]),b0(K0[2])}function y0(r,X0,P,C0){h0(r),h0(X0),h0(C0),h0(X0),h0(P),h0(C0);let K0=Z.length/3,k0=D.generateSideWallUV(Q,Z,K0-6,K0-3,K0-2,K0-1);b0(k0[0]),b0(k0[1]),b0(k0[3]),b0(k0[1]),b0(k0[2]),b0(k0[3])}function h0(r){Z.push(W[r*3+0]),Z.push(W[r*3+1]),Z.push(W[r*3+2])}function b0(r){X.push(r.x),X.push(r.y)}}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}toJSON(){let $=super.toJSON(),J=this.parameters.shapes,Q=this.parameters.options;return a2(J,Q,$)}static fromJSON($,J){let Q=[];for(let X=0,K=$.shapes.length;X<K;X++){let Y=J[$.shapes[X]];Q.push(Y)}let Z=$.options.extrudePath;if(Z!==void 0)$.options.extrudePath=new S9[Z.type]().fromJSON(Z);return new T7(Q,$.options)}}var s2={generateTopUV:function($,J,Q,Z,X){let K=J[Q*3],Y=J[Q*3+1],W=J[Z*3],G=J[Z*3+1],H=J[X*3],U=J[X*3+1];return[new o(K,Y),new o(W,G),new o(H,U)]},generateSideWallUV:function($,J,Q,Z,X,K){let Y=J[Q*3],W=J[Q*3+1],G=J[Q*3+2],H=J[Z*3],U=J[Z*3+1],q=J[Z*3+2],V=J[X*3],F=J[X*3+1],M=J[X*3+2],z=J[K*3],N=J[K*3+1],D=J[K*3+2];if(Math.abs(W-U)<Math.abs(Y-H))return[new o(Y,1-G),new o(H,1-q),new o(V,1-M),new o(z,1-D)];else return[new o(W,1-G),new o(U,1-q),new o(F,1-M),new o(N,1-D)]}};function a2($,J,Q){if(Q.shapes=[],Array.isArray($))for(let Z=0,X=$.length;Z<X;Z++){let K=$[Z];Q.shapes.push(K.uuid)}else Q.shapes.push($.uuid);if(Q.options=Object.assign({},J),J.extrudePath!==void 0)Q.options.extrudePath=J.extrudePath.toJSON();return Q}class w8 extends q1{constructor($=1,J=0.4,Q=12,Z=48,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:$,tube:J,radialSegments:Q,tubularSegments:Z,arc:X},Q=Math.floor(Q),Z=Math.floor(Z);let K=[],Y=[],W=[],G=[],H=new _,U=new _,q=new _;for(let V=0;V<=Q;V++)for(let F=0;F<=Z;F++){let M=F/Z*X,z=V/Q*Math.PI*2;U.x=($+J*Math.cos(z))*Math.cos(M),U.y=($+J*Math.cos(z))*Math.sin(M),U.z=J*Math.sin(z),Y.push(U.x,U.y,U.z),H.x=$*Math.cos(M),H.y=$*Math.sin(M),q.subVectors(U,H).normalize(),W.push(q.x,q.y,q.z),G.push(F/Z),G.push(V/Q)}for(let V=1;V<=Q;V++)for(let F=1;F<=Z;F++){let M=(Z+1)*V+F-1,z=(Z+1)*(V-1)+F-1,N=(Z+1)*(V-1)+F,D=(Z+1)*V+F;K.push(M,z,D),K.push(z,N,D)}this.setIndex(K),this.setAttribute("position",new o0(Y,3)),this.setAttribute("normal",new o0(W,3)),this.setAttribute("uv",new o0(G,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new w8($.radius,$.tube,$.radialSegments,$.tubularSegments,$.arc)}}class e9 extends G1{static get type(){return"RawShaderMaterial"}constructor($){super($);this.isRawShaderMaterial=!0}}class A1 extends i6{static get type(){return"MeshStandardMaterial"}constructor($){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new N0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s1,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.defines={STANDARD:""},this.color.copy($.color),this.roughness=$.roughness,this.metalness=$.metalness,this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.emissive.copy($.emissive),this.emissiveMap=$.emissiveMap,this.emissiveIntensity=$.emissiveIntensity,this.bumpMap=$.bumpMap,this.bumpScale=$.bumpScale,this.normalMap=$.normalMap,this.normalMapType=$.normalMapType,this.normalScale.copy($.normalScale),this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.roughnessMap=$.roughnessMap,this.metalnessMap=$.metalnessMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.envMapIntensity=$.envMapIntensity,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.flatShading=$.flatShading,this.fog=$.fog,this}}function D7($,J,Q){if(!$||!Q&&$.constructor===J)return $;if(typeof J.BYTES_PER_ELEMENT==="number")return new J($);return Array.prototype.slice.call($)}function r2($){return ArrayBuffer.isView($)&&!($ instanceof DataView)}class I8{constructor($,J,Q,Z){this.parameterPositions=$,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new J.constructor(Q),this.sampleValues=J,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate($){let J=this.parameterPositions,Q=this._cachedIndex,Z=J[Q],X=J[Q-1];Q:{$:{let K;J:{Z:if(!($<Z)){for(let Y=Q+2;;){if(Z===void 0){if($<X)break Z;return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===Y)break;if(X=Z,Z=J[++Q],$<Z)break $}K=J.length;break J}if(!($>=X)){let Y=J[1];if($<Y)Q=2,X=Y;for(let W=Q-2;;){if(X===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===W)break;if(Z=X,X=J[--Q-1],$>=X)break $}K=Q,Q=0;break J}break Q}while(Q<K){let Y=Q+K>>>1;if($<J[Y])K=Y;else Q=Y+1}if(Z=J[Q],X=J[Q-1],X===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,X,Z)}return this.interpolate_(Q,X,$,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_($){let J=this.resultBuffer,Q=this.sampleValues,Z=this.valueSize,X=$*Z;for(let K=0;K!==Z;++K)J[K]=Q[X+K];return J}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class VQ extends I8{constructor($,J,Q,Z){super($,J,Q,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_($,J,Q){let Z=this.parameterPositions,X=$-2,K=$+1,Y=Z[X],W=Z[K];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:X=$,Y=2*J-Q;break;case 2402:X=Z.length-2,Y=J+Z[X]-Z[X+1];break;default:X=$,Y=Q}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:K=$,W=2*Q-J;break;case 2402:K=1,W=Q+Z[1]-Z[0];break;default:K=$-1,W=J}let G=(Q-J)*0.5,H=this.valueSize;this._weightPrev=G/(J-Y),this._weightNext=G/(W-Q),this._offsetPrev=X*H,this._offsetNext=K*H}interpolate_($,J,Q,Z){let X=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,W=$*Y,G=W-Y,H=this._offsetPrev,U=this._offsetNext,q=this._weightPrev,V=this._weightNext,F=(Q-J)/(Z-J),M=F*F,z=M*F,N=-q*z+2*q*M-q*F,D=(1+q)*z+(-1.5-2*q)*M+(-0.5+q)*F+1,C=(-1-V)*z+(1.5+V)*M+0.5*F,R=V*z-V*M;for(let A=0;A!==Y;++A)X[A]=N*K[H+A]+D*K[G+A]+C*K[W+A]+R*K[U+A];return X}}class FQ extends I8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let X=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,W=$*Y,G=W-Y,H=(Q-J)/(Z-J),U=1-H;for(let q=0;q!==Y;++q)X[q]=K[G+q]*U+K[W+q]*H;return X}}class NQ extends I8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($){return this.copySampleValue_($-1)}}class E6{constructor($,J,Q,Z){if($===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(J===void 0||J.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+$);this.name=$,this.times=D7(J,this.TimeBufferType),this.values=D7(Q,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON($){let J=$.constructor,Q;if(J.toJSON!==this.toJSON)Q=J.toJSON($);else{Q={name:$.name,times:D7($.times,Array),values:D7($.values,Array)};let Z=$.getInterpolation();if(Z!==$.DefaultInterpolation)Q.interpolation=Z}return Q.type=$.ValueTypeName,Q}InterpolantFactoryMethodDiscrete($){return new NQ(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodLinear($){return new FQ(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodSmooth($){return new VQ(this.times,this.values,this.getValueSize(),$)}setInterpolation($){let J;switch($){case 2300:J=this.InterpolantFactoryMethodDiscrete;break;case 2301:J=this.InterpolantFactoryMethodLinear;break;case 2302:J=this.InterpolantFactoryMethodSmooth;break}if(J===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if($!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=J,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift($){if($!==0){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]+=$}return this}scale($){if($!==1){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]*=$}return this}trim($,J){let Q=this.times,Z=Q.length,X=0,K=Z-1;while(X!==Z&&Q[X]<$)++X;while(K!==-1&&Q[K]>J)--K;if(++K,X!==0||K!==Z){if(X>=K)K=Math.max(K,1),X=K-1;let Y=this.getValueSize();this.times=Q.slice(X,K),this.values=this.values.slice(X*Y,K*Y)}return this}validate(){let $=!0,J=this.getValueSize();if(J-Math.floor(J)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),$=!1;let Q=this.times,Z=this.values,X=Q.length;if(X===0)console.error("THREE.KeyframeTrack: Track is empty.",this),$=!1;let K=null;for(let Y=0;Y!==X;Y++){let W=Q[Y];if(typeof W==="number"&&isNaN(W)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,W),$=!1;break}if(K!==null&&K>W){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,W,K),$=!1;break}K=W}if(Z!==void 0){if(r2(Z))for(let Y=0,W=Z.length;Y!==W;++Y){let G=Z[Y];if(isNaN(G)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,G),$=!1;break}}}return $}optimize(){let $=this.times.slice(),J=this.values.slice(),Q=this.getValueSize(),Z=this.getInterpolation()===2302,X=$.length-1,K=1;for(let Y=1;Y<X;++Y){let W=!1,G=$[Y],H=$[Y+1];if(G!==H&&(Y!==1||G!==$[0]))if(!Z){let U=Y*Q,q=U-Q,V=U+Q;for(let F=0;F!==Q;++F){let M=J[U+F];if(M!==J[q+F]||M!==J[V+F]){W=!0;break}}}else W=!0;if(W){if(Y!==K){$[K]=$[Y];let U=Y*Q,q=K*Q;for(let V=0;V!==Q;++V)J[q+V]=J[U+V]}++K}}if(X>0){$[K]=$[X];for(let Y=X*Q,W=K*Q,G=0;G!==Q;++G)J[W+G]=J[Y+G];++K}if(K!==$.length)this.times=$.slice(0,K),this.values=J.slice(0,K*Q);else this.times=$,this.values=J;return this}clone(){let $=this.times.slice(),J=this.values.slice(),Z=new this.constructor(this.name,$,J);return Z.createInterpolant=this.createInterpolant,Z}}E6.prototype.TimeBufferType=Float32Array;E6.prototype.ValueBufferType=Float32Array;E6.prototype.DefaultInterpolation=2301;class c5 extends E6{constructor($,J,Q){super($,J,Q)}}c5.prototype.ValueTypeName="bool";c5.prototype.ValueBufferType=Array;c5.prototype.DefaultInterpolation=2300;c5.prototype.InterpolantFactoryMethodLinear=void 0;c5.prototype.InterpolantFactoryMethodSmooth=void 0;class DQ extends E6{}DQ.prototype.ValueTypeName="color";class MQ extends E6{}MQ.prototype.ValueTypeName="number";class zQ extends I8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let X=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,W=(Q-J)/(Z-J),G=$*Y;for(let H=G+Y;G!==H;G+=4)O6.slerpFlat(X,0,K,G-Y,K,G,W);return X}}class $4 extends E6{InterpolantFactoryMethodLinear($){return new zQ(this.times,this.values,this.getValueSize(),$)}}$4.prototype.ValueTypeName="quaternion";$4.prototype.InterpolantFactoryMethodSmooth=void 0;class n5 extends E6{constructor($,J,Q){super($,J,Q)}}n5.prototype.ValueTypeName="string";n5.prototype.ValueBufferType=Array;n5.prototype.DefaultInterpolation=2300;n5.prototype.InterpolantFactoryMethodLinear=void 0;n5.prototype.InterpolantFactoryMethodSmooth=void 0;class RQ extends E6{}RQ.prototype.ValueTypeName="vector";var VJ={enabled:!1,files:{},add:function($,J){if(this.enabled===!1)return;this.files[$]=J},get:function($){if(this.enabled===!1)return;return this.files[$]},remove:function($){delete this.files[$]},clear:function(){this.files={}}};class OQ{constructor($,J,Q){let Z=this,X=!1,K=0,Y=0,W=void 0,G=[];this.onStart=void 0,this.onLoad=$,this.onProgress=J,this.onError=Q,this.itemStart=function(H){if(Y++,X===!1){if(Z.onStart!==void 0)Z.onStart(H,K,Y)}X=!0},this.itemEnd=function(H){if(K++,Z.onProgress!==void 0)Z.onProgress(H,K,Y);if(K===Y){if(X=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(H){if(Z.onError!==void 0)Z.onError(H)},this.resolveURL=function(H){if(W)return W(H);return H},this.setURLModifier=function(H){return W=H,this},this.addHandler=function(H,U){return G.push(H,U),this},this.removeHandler=function(H){let U=G.indexOf(H);if(U!==-1)G.splice(U,2);return this},this.getHandler=function(H){for(let U=0,q=G.length;U<q;U+=2){let V=G[U],F=G[U+1];if(V.global)V.lastIndex=0;if(V.test(H))return F}return null}}}var t2=new OQ;class P7{constructor($){this.manager=$!==void 0?$:t2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync($,J){let Q=this;return new Promise(function(Z,X){Q.load($,Z,J,X)})}parse(){}setCrossOrigin($){return this.crossOrigin=$,this}setWithCredentials($){return this.withCredentials=$,this}setPath($){return this.path=$,this}setResourcePath($){return this.resourcePath=$,this}setRequestHeader($){return this.requestHeader=$,this}}P7.DEFAULT_MATERIAL_NAME="__DEFAULT";class EQ extends P7{constructor($){super($)}load($,J,Q,Z){if(this.path!==void 0)$=this.path+$;$=this.manager.resolveURL($);let X=this,K=VJ.get($);if(K!==void 0)return X.manager.itemStart($),setTimeout(function(){if(J)J(K);X.manager.itemEnd($)},0),K;let Y=z8("img");function W(){if(H(),VJ.add($,this),J)J(this);X.manager.itemEnd($)}function G(U){if(H(),Z)Z(U);X.manager.itemError($),X.manager.itemEnd($)}function H(){Y.removeEventListener("load",W,!1),Y.removeEventListener("error",G,!1)}if(Y.addEventListener("load",W,!1),Y.addEventListener("error",G,!1),$.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return X.manager.itemStart($),Y.src=$,Y}}class J4 extends P7{constructor($){super($)}load($,J,Q,Z){let X=new j1,K=new EQ(this.manager);return K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load($,function(Y){if(X.image=Y,X.needsUpdate=!0,J!==void 0)J(X)},Q,Z),X}}class S7 extends _1{constructor($,J=1){super();this.isLight=!0,this.type="Light",this.color=new N0($),this.intensity=J}dispose(){}copy($,J){return super.copy($,J),this.color.copy($.color),this.intensity=$.intensity,this}toJSON($){let J=super.toJSON($);if(J.object.color=this.color.getHex(),J.object.intensity=this.intensity,this.groundColor!==void 0)J.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)J.object.distance=this.distance;if(this.angle!==void 0)J.object.angle=this.angle;if(this.decay!==void 0)J.object.decay=this.decay;if(this.penumbra!==void 0)J.object.penumbra=this.penumbra;if(this.shadow!==void 0)J.object.shadow=this.shadow.toJSON();if(this.target!==void 0)J.object.target=this.target.uuid;return J}}class Q4 extends S7{constructor($,J,Q){super($,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new N0(J)}copy($,J){return super.copy($,J),this.groundColor.copy($.groundColor),this}}var w9=new $1,FJ=new _,NJ=new _;class Z4{constructor($){this.camera=$,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.map=null,this.mapPass=null,this.matrix=new $1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _7,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new t0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices($){let J=this.camera,Q=this.matrix;FJ.setFromMatrixPosition($.matrixWorld),J.position.copy(FJ),NJ.setFromMatrixPosition($.target.matrixWorld),J.lookAt(NJ),J.updateMatrixWorld(),w9.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),this._frustum.setFromProjectionMatrix(w9),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(w9)}getViewport($){return this._viewports[$]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy($){return this.camera=$.camera.clone(),this.intensity=$.intensity,this.bias=$.bias,this.radius=$.radius,this.mapSize.copy($.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let $={};if(this.intensity!==1)$.intensity=this.intensity;if(this.bias!==0)$.bias=this.bias;if(this.normalBias!==0)$.normalBias=this.normalBias;if(this.radius!==1)$.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)$.mapSize=this.mapSize.toArray();return $.camera=this.camera.toJSON(!1).object,delete $.camera.matrix,$}}var DJ=new $1,W8=new _,I9=new _;class BQ extends Z4{constructor(){super(new S1(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new o(4,2),this._viewportCount=6,this._viewports=[new t0(2,1,1,1),new t0(0,1,1,1),new t0(3,1,1,1),new t0(1,1,1,1),new t0(3,0,1,1),new t0(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices($,J=0){let Q=this.camera,Z=this.matrix,X=$.distance||Q.far;if(X!==Q.far)Q.far=X,Q.updateProjectionMatrix();W8.setFromMatrixPosition($.matrixWorld),Q.position.copy(W8),I9.copy(Q.position),I9.add(this._cubeDirections[J]),Q.up.copy(this._cubeUps[J]),Q.lookAt(I9),Q.updateMatrixWorld(),Z.makeTranslation(-W8.x,-W8.y,-W8.z),DJ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(DJ)}}class U5 extends S7{constructor($,J,Q=0,Z=2){super($,J);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=Z,this.shadow=new BQ}get power(){return this.intensity*4*Math.PI}set power($){this.intensity=$/(4*Math.PI)}dispose(){this.shadow.dispose()}copy($,J){return super.copy($,J),this.distance=$.distance,this.decay=$.decay,this.shadow=$.shadow.clone(),this}}class _Q extends Z4{constructor(){super(new C8(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class X4 extends S7{constructor($,J){super($,J);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_1.DEFAULT_UP),this.updateMatrix(),this.target=new _1,this.shadow=new _Q}dispose(){this.shadow.dispose()}copy($){return super.copy($),this.target=$.target.clone(),this.shadow=$.shadow.clone(),this}}class K4 extends q1{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy($){return super.copy($),this.instanceCount=$.instanceCount,this}toJSON(){let $=super.toJSON();return $.instanceCount=this.instanceCount,$.isInstancedBufferGeometry=!0,$}}class T8{constructor($=!0){this.autoStart=$,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=MJ(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let $=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let J=MJ();$=(J-this.oldTime)/1000,this.oldTime=J,this.elapsedTime+=$}return $}}function MJ(){return performance.now()}var Y4="\\[\\]\\.:\\/",e2=new RegExp("["+Y4+"]","g"),W4="[^"+Y4+"]",$G="[^"+Y4.replace("\\.","")+"]",JG=/((?:WC+[\/:])*)/.source.replace("WC",W4),QG=/(WCOD+)?/.source.replace("WCOD",$G),ZG=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",W4),XG=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",W4),KG=new RegExp("^"+JG+QG+ZG+XG+"$"),YG=["material","materials","bones","map"];class CQ{constructor($,J,Q){let Z=Q||W1.parseTrackName(J);this._targetGroup=$,this._bindings=$.subscribe_(J,Z)}getValue($,J){this.bind();let Q=this._targetGroup.nCachedObjects_,Z=this._bindings[Q];if(Z!==void 0)Z.getValue($,J)}setValue($,J){let Q=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,X=Q.length;Z!==X;++Z)Q[Z].setValue($,J)}bind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].bind()}unbind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].unbind()}}class W1{constructor($,J,Q){this.path=J,this.parsedPath=Q||W1.parseTrackName(J),this.node=W1.findNode($,this.parsedPath.nodeName),this.rootNode=$,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create($,J,Q){if(!($&&$.isAnimationObjectGroup))return new W1($,J,Q);else return new W1.Composite($,J,Q)}static sanitizeNodeName($){return $.replace(/\s/g,"_").replace(e2,"")}static parseTrackName($){let J=KG.exec($);if(J===null)throw Error("PropertyBinding: Cannot parse trackName: "+$);let Q={nodeName:J[2],objectName:J[3],objectIndex:J[4],propertyName:J[5],propertyIndex:J[6]},Z=Q.nodeName&&Q.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let X=Q.nodeName.substring(Z+1);if(YG.indexOf(X)!==-1)Q.nodeName=Q.nodeName.substring(0,Z),Q.objectName=X}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+$);return Q}static findNode($,J){if(J===void 0||J===""||J==="."||J===-1||J===$.name||J===$.uuid)return $;if($.skeleton){let Q=$.skeleton.getBoneByName(J);if(Q!==void 0)return Q}if($.children){let Q=function(X){for(let K=0;K<X.length;K++){let Y=X[K];if(Y.name===J||Y.uuid===J)return Y;let W=Q(Y.children);if(W)return W}return null},Z=Q($.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct($,J){$[J]=this.targetObject[this.propertyName]}_getValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)$[J++]=Q[Z]}_getValue_arrayElement($,J){$[J]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray($,J){this.resolvedProperty.toArray($,J)}_setValue_direct($,J){this.targetObject[this.propertyName]=$[J]}_setValue_direct_setNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)Q[Z]=$[J++]}_setValue_array_setNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)Q[Z]=$[J++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,X=Q.length;Z!==X;++Z)Q[Z]=$[J++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement($,J){this.resolvedProperty[this.propertyIndex]=$[J]}_setValue_arrayElement_setNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray($,J){this.resolvedProperty.fromArray($,J)}_setValue_fromArray_setNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound($,J){this.bind(),this.getValue($,J)}_setValue_unbound($,J){this.bind(),this.setValue($,J)}bind(){let $=this.node,J=this.parsedPath,Q=J.objectName,Z=J.propertyName,X=J.propertyIndex;if(!$)$=W1.findNode(this.rootNode,J.nodeName),this.node=$;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!$){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let G=J.objectIndex;switch(Q){case"materials":if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}$=$.material.materials;break;case"bones":if(!$.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}$=$.skeleton.bones;for(let H=0;H<$.length;H++)if($[H].name===G){G=H;break}break;case"map":if("map"in $){$=$.map;break}if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}$=$.material.map;break;default:if($[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}$=$[Q]}if(G!==void 0){if($[G]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,$);return}$=$[G]}}let K=$[Z];if(K===void 0){let G=J.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+G+"."+Z+" but it wasn't found.",$);return}let Y=this.Versioning.None;if(this.targetObject=$,$.needsUpdate!==void 0)Y=this.Versioning.NeedsUpdate;else if($.matrixWorldNeedsUpdate!==void 0)Y=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(X!==void 0){if(Z==="morphTargetInfluences"){if(!$.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!$.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if($.morphTargetDictionary[X]!==void 0)X=$.morphTargetDictionary[X]}W=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=X}else if(K.fromArray!==void 0&&K.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))W=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Z;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}W1.Composite=CQ;W1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};W1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};W1.prototype.GetterByBindingType=[W1.prototype._getValue_direct,W1.prototype._getValue_array,W1.prototype._getValue_arrayElement,W1.prototype._getValue_toArray];W1.prototype.SetterByBindingTypeAndVersioning=[[W1.prototype._setValue_direct,W1.prototype._setValue_direct_setNeedsUpdate,W1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[W1.prototype._setValue_array,W1.prototype._setValue_array_setNeedsUpdate,W1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[W1.prototype._setValue_arrayElement,W1.prototype._setValue_arrayElement_setNeedsUpdate,W1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[W1.prototype._setValue_fromArray,W1.prototype._setValue_fromArray_setNeedsUpdate,W1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J3=new Float32Array(1);class s6{constructor($=1,J=0,Q=0){return this.radius=$,this.phi=J,this.theta=Q,this}set($,J,Q){return this.radius=$,this.phi=J,this.theta=Q,this}copy($){return this.radius=$.radius,this.phi=$.phi,this.theta=$.theta,this}makeSafe(){return this.phi=Math.max(0.000001,Math.min(Math.PI-0.000001,this.phi)),this}setFromVector3($){return this.setFromCartesianCoords($.x,$.y,$.z)}setFromCartesianCoords($,J,Q){if(this.radius=Math.sqrt($*$+J*J+Q*Q),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2($,Q),this.phi=Math.acos(B1(J/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class G4 extends n6{constructor($,J=null){super();this.object=$,this.domElement=J,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var LQ={type:"change"},U4={type:"start"},kQ={type:"end"},j7=new g5,AQ=new Q6,WG=Math.cos(70*s0.DEG2RAD),k1=new _,c1=2*Math.PI,H1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},H4=0.000001;class q4 extends G4{constructor($,J=null){super($,J);if(this.state=H1.NONE,this.enabled=!0,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:W5.ROTATE,MIDDLE:W5.DOLLY,RIGHT:W5.PAN},this.touches={ONE:G5.ROTATE,TWO:G5.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new O6,this._lastTargetPosition=new _,this._quat=new O6().setFromUnitVectors($.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new s6,this._sphericalDelta=new s6,this._scale=1,this._panOffset=new _,this._rotateStart=new o,this._rotateEnd=new o,this._rotateDelta=new o,this._panStart=new o,this._panEnd=new o,this._panDelta=new o,this._dollyStart=new o,this._dollyEnd=new o,this._dollyDelta=new o,this._dollyDirection=new _,this._mouse=new o,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=HG.bind(this),this._onPointerDown=GG.bind(this),this._onPointerUp=UG.bind(this),this._onContextMenu=zG.bind(this),this._onMouseWheel=FG.bind(this),this._onKeyDown=NG.bind(this),this._onTouchStart=DG.bind(this),this._onTouchMove=MG.bind(this),this._onMouseDown=qG.bind(this),this._onMouseMove=VG.bind(this),this._interceptControlDown=RG.bind(this),this._interceptControlUp=OG.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(LQ),this.update(),this.state=H1.NONE}update($=null){let J=this.object.position;if(k1.copy(J).sub(this.target),k1.applyQuaternion(this._quat),this._spherical.setFromVector3(k1),this.autoRotate&&this.state===H1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(Z)){if(Q<-Math.PI)Q+=c1;else if(Q>Math.PI)Q-=c1;if(Z<-Math.PI)Z+=c1;else if(Z>Math.PI)Z-=c1;if(Q<=Z)this._spherical.theta=Math.max(Q,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+Z)/2?Math.max(Q,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let X=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),X=K!=this._spherical.radius}if(k1.setFromSpherical(this._spherical),k1.applyQuaternion(this._quatInverse),J.copy(this.target).add(k1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let Y=k1.length();K=this._clampDistance(Y*this._scale);let W=Y-K;this.object.position.addScaledVector(this._dollyDirection,W),this.object.updateMatrixWorld(),X=!!W}else if(this.object.isOrthographicCamera){let Y=new _(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let W=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),X=W!==this.object.zoom;let G=new _(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(Y),this.object.updateMatrixWorld(),K=k1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(j7.origin.copy(this.object.position),j7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(j7.direction))<WG)this.object.lookAt(this.target);else AQ.setFromNormalAndCoplanarPoint(this.object.up,this.target),j7.intersectPlane(AQ,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),X=!0}if(this._scale=1,this._performCursorZoom=!1,X||this._lastPosition.distanceToSquared(this.object.position)>H4||8*(1-this._lastQuaternion.dot(this.object.quaternion))>H4||this._lastTargetPosition.distanceToSquared(this.target)>H4)return this.dispatchEvent(LQ),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return c1/60*this.autoRotateSpeed*$;else return c1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){k1.setFromMatrixColumn(J,0),k1.multiplyScalar(-$),this._panOffset.add(k1)}_panUp($,J){if(this.screenSpacePanning===!0)k1.setFromMatrixColumn(J,1);else k1.setFromMatrixColumn(J,0),k1.crossVectors(this.object.up,k1);k1.multiplyScalar($),this._panOffset.add(k1)}_pan($,J){let Q=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;k1.copy(Z).sub(this.target);let X=k1.length();X*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*X/Q.clientHeight,this.object.matrix),this._panUp(2*J*X/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),Z=$-Q.left,X=J-Q.top,K=Q.width,Y=Q.height;this._mouse.x=Z/K*2-1,this._mouse.y=-(X/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(c1*this._rotateDelta.x/J.clientHeight),this._rotateUp(c1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._rotateStart.set(Q,Z)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panStart.set(Q,Z)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,X=Math.sqrt(Q*Q+Z*Z);this._dollyStart.set(0,X)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),Z=0.5*($.pageX+Q.x),X=0.5*($.pageY+Q.y);this._rotateEnd.set(Z,X)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(c1*this._rotateDelta.x/J.clientHeight),this._rotateUp(c1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panEnd.set(Q,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,X=Math.sqrt(Q*Q+Z*Z);this._dollyEnd.set(0,X),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+J.x)*0.5,Y=($.pageY+J.y)*0.5;this._updateZoomParameters(K,Y)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new o,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function GG($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function HG($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function UG($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kQ),this.state=H1.NONE;break;case 1:let J=this._pointers[0],Q=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Q.x,pageY:Q.y});break}}function qG($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case W5.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=H1.DOLLY;break;case W5.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}break;case W5.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(U4)}function VG($){switch(this.state){case H1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case H1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case H1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function FG($){if(this.enabled===!1||this.enableZoom===!1||this.state!==H1.NONE)return;$.preventDefault(),this.dispatchEvent(U4),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(kQ)}function NG($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function DG($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case G5.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=H1.TOUCH_ROTATE;break;case G5.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=H1.TOUCH_PAN;break;default:this.state=H1.NONE}break;case 2:switch(this.touches.TWO){case G5.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=H1.TOUCH_DOLLY_PAN;break;case G5.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=H1.TOUCH_DOLLY_ROTATE;break;default:this.state=H1.NONE}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(U4)}function MG($){switch(this._trackPointer($),this.state){case H1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case H1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case H1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case H1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=H1.NONE}}function zG($){if(this.enabled===!1)return;$.preventDefault()}function RG($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function OG($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var y7=["drone","free","site","far","bird"],EG={site:{label:"Site",offset:[40,9,-22],frame:150},far:{label:"Far",offset:[-320,4,260],frame:120}},BG=new s6(110,s0.degToRad(97),Math.PI/4),x7={theta:Math.atan2(-380,300),distance:484,height:22,zoom:1};function wQ($){let J=$.deltaY*($.deltaMode===1?16:$.deltaMode===2?400:1);return Math.exp(s0.clamp(J,-150,150)*0.0013)}var IQ=($,J,Q)=>$+(J-$)*(1-Math.exp(-Q*12));class V4{camera;canvas;keys;subject;help;siteCameras;mode="drone";swarmShot=!1;controls;orbitOffset=new _().setFromSpherical(BG);orbitLast=new _;lastUserMove=0;fly={yaw:0,pitch:0,velocity:new _,speed:60,drag:null};swarm={...x7,drag:null};swarmZoom=x7.zoom;swarmTarget=new _;swarmSpread=200;tmp=new _;buttons;aim=new _;birdSpot=new _;zoom={site:1,far:1,bird:1};zoomGoal={site:1,far:1,bird:1};auto=null;lastVehicle=new _;push=1;aerialBearing=0;constructor($,J,Q,Z,X,K=EG){this.camera=$;this.canvas=J;this.keys=Q;this.subject=Z;this.help=X;this.siteCameras=K;let Y=new q4($,J);Y.enabled=!1,Y.enableDamping=!0,Y.dampingFactor=0.08,Y.enablePan=!1,Y.rotateSpeed=0.45,Y.zoomSpeed=0.7,Y.minDistance=25,Y.maxDistance=1500,Y.minPolarAngle=s0.degToRad(68),Y.maxPolarAngle=s0.degToRad(104),Y.addEventListener("start",()=>{this.lastUserMove=performance.now()}),Y.addEventListener("end",()=>{this.lastUserMove=performance.now()}),this.controls=Y,this.buttons=Array.from(document.querySelectorAll("[data-cam]"));for(let W of this.buttons){W.onclick=()=>this.set(W.dataset.cam??"drone");let G=y7.indexOf(W.dataset.cam)+1;if(G>0&&!W.querySelector(".key"))W.insertAdjacentHTML("afterbegin",`<span class="key">${G}</span>`)}this.wireFly(),this.wireSwarm(),this.wireSite()}setAutoCut($){if($)this.auto={shot:"swarm",since:performance.now(),phase:"falling",landedAt:0,still:0,turn:0,saved:{swarmShot:this.swarmShot,orbit:this.orbitOffset.clone()}},this.subject.vehicle(this.lastVehicle),this.cut("swarm");else if(this.auto){let{saved:J}=this.auto;this.auto=null,this.push=1,this.swarmShot=J.swarmShot,this.orbitOffset.copy(J.orbit),this.set(this.mode==="free"?"free":"drone",!0)}}cut($){let J=this.auto;if(!J)return;if(J.shot=$,J.since=performance.now(),J.turn+=1,$==="swarm"||$==="chase"){if(this.swarmShot=$==="swarm",$==="chase"){let Q=J.phase==="landed";this.orbitOffset.setFromSpherical(new s6(Q?120:160,s0.degToRad(Q?78:97),Math.PI/4+J.turn*1.9)),this.lastUserMove=0}this.set("drone",!0)}else{if($==="aerial")this.aerialBearing=Math.atan2(260,-320)+(J.turn%2?0.9:-0.6);this.set($==="wide"?"far":$==="aerial"?"bird":$==="deck"?"site":$)}}updateAutoCut($){let J=this.auto;if(!J)return;let Q=performance.now(),Z=Q-J.since,X=this.subject.vehicle(this.tmp),K=$>0?X.distanceTo(this.lastVehicle)/$:0;this.lastVehicle.copy(X);let Y=X.y-this.subject.site(new _).y;if(this.push=1.1-0.18*Math.min(Z/7000,1),J.still=K<0.8&&Y<120?J.still+$:0,J.phase!=="landed"&&J.still>0.6)J.phase="landed",J.landedAt=Q;if(J.phase==="falling"){if(Y<260)return J.phase="final",this.cut("aerial");if(J.shot==="swarm"&&(Y<1150&&Z>2500||Z>6000))return this.cut("chase");if(J.shot==="chase"&&Z>3800&&Y<700)this.cut("wide");return}if(J.phase==="final"){if(Z>14000)J.phase="landed";return}if(J.landedAt&&Q-J.landedAt<3500)return;let W=["deck","chase","wide","aerial","bird"];if(J.shot==="aerial"&&J.turn<=5)return this.cut("deck");if(Z>(J.shot==="deck"||J.shot==="chase"?4500:5500)){let G=W.indexOf(J.shot);this.cut(W[(G+1)%W.length]??"wide")}}label($){if($==="site"||$==="far")return this.siteCameras[$].label;return{drone:"Drone",free:"Free",bird:"Bird's-eye",fixed:"Fixed"}[$]}setSwarmShot($){this.swarmShot=$,this.set(this.mode,!0)}set($,J=!1){let Q=!J&&this.mode==="drone";this.mode=$;let Z=$==="drone"&&!this.swarmShot;if(this.controls.enabled=Z,$==="free")this.enterFly();if($==="site"||$==="far"||$==="bird")this.subject.vehicle(this.aim),this.birdSpot.copy(this.aim);let X=$==="drone"&&this.swarmShot?"swarm":$==="fixed"?"drone":$;if(this.help.show(X,this.label($),y7.map((K)=>this.label(K))),Z&&(!Q||J)){let K=this.subject.vehicle(new _);this.orbitLast.copy(K),this.controls.target.copy(K),this.camera.position.copy(K).add(this.orbitOffset),this.controls.update()}for(let K of this.buttons)K.classList.toggle("on",K.dataset.cam===$)}pose($,J,Q=50){this.mode="fixed",this.camera.position.set(...$),this.camera.lookAt(new _(...J)),this.camera.fov=Q}headingDegrees(){let $=this.camera.getWorldDirection(this.tmp);if(Math.hypot($.x,$.z)<=0.05)return null;return s0.radToDeg(Math.atan2(-$.z,$.x))}distanceToVehicle(){return this.camera.position.distanceTo(this.subject.vehicle(this.tmp))}enterFly(){let $=new s1().setFromQuaternion(this.camera.quaternion,"YXZ");this.fly.yaw=$.y,this.fly.pitch=$.x,this.fly.velocity.set(0,0,0)}faceVehicle(){let $=this.subject.vehicle(new _).sub(this.camera.position).normalize();this.fly.yaw=Math.atan2(-$.x,-$.z),this.fly.pitch=Math.asin(s0.clamp($.y,-1,1))}wireFly(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(this.mode!=="free"||J.button!==0)return;this.fly.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.fly.drag;if(!Q)return;this.fly.yaw-=(J.clientX-Q.x)*0.0028,this.fly.pitch=s0.clamp(this.fly.pitch-(J.clientY-Q.y)*0.0028,-1.5,1.5),this.fly.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{this.fly.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(this.mode!=="free")return;J.preventDefault(),this.fly.speed=s0.clamp(this.fly.speed*(J.deltaY<0?1.25:0.8),5,1500),this.help.note(`Flying speed ${Math.round(this.fly.speed)} m/s`)},{passive:!1})}updateFly($){let{camera:J,keys:Q,fly:Z}=this;J.quaternion.setFromEuler(new s1(Z.pitch,Z.yaw,0,"YXZ"));let X=new _(0,0,-1).applyQuaternion(J.quaternion),K=new _(1,0,0).applyQuaternion(J.quaternion),Y=new _().addScaledVector(X,Q.pair("KeyW","KeyS")).addScaledVector(K,Q.pair("KeyD","KeyA")).addScaledVector(new _(0,1,0),Q.pair("KeyE","KeyQ"));if(Y.lengthSq()>0)Y.normalize().multiplyScalar(Z.speed*(Q.shift()?4:1));if(Z.velocity.lerp(Y,1-Math.exp(-$*6)),J.position.addScaledVector(Z.velocity,$),J.position.y<2)J.position.y=2;J.fov=50}get swarmActive(){return this.swarmShot&&this.mode==="drone"}clampSwarm(){let $=this.swarm;$.distance=s0.clamp($.distance,140,1600),$.height=s0.clamp($.height,4,600),$.zoom=s0.clamp($.zoom,0.45,2.5)}wireSwarm(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(!this.swarmActive||J.button!==0)return;this.swarm.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.swarm.drag;if(!Q)return;this.swarm.theta-=(J.clientX-Q.x)*0.004,this.swarm.height*=Math.exp((J.clientY-Q.y)*0.006),this.clampSwarm(),this.swarm.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{if(!this.swarm.drag)return;this.swarm.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(!this.swarmActive)return;J.preventDefault(),this.swarmZoom=s0.clamp(this.swarmZoom*wQ(J),0.45,2.5)},{passive:!1}),$.addEventListener("dblclick",()=>{if(!this.swarmActive)return;Object.assign(this.swarm,x7),this.swarmZoom=x7.zoom,this.help.note("Camera back to the default shot")})}updateSwarm($){let{camera:J,keys:Q,swarm:Z}=this,X=[this.subject.vehicle(new _),...this.subject.swarm()],K=X.reduce((U,q)=>U.add(q),new _).multiplyScalar(1/X.length),Y=Math.max(...X.map((U)=>U.distanceTo(K)),40);this.swarmTarget.lerp(K,1-Math.exp(-$*3)),this.swarmSpread+=(Y-this.swarmSpread)*(1-Math.exp(-$*2)),Z.theta+=Q.pair("KeyA","KeyD")*0.6*$,Z.height*=Math.exp(Q.pair("KeyE","KeyQ")*1.2*$),Z.distance*=Math.exp(Q.pair("KeyS","KeyW")*1*$),this.clampSwarm();let G=this.subject.site(new _).add(new _(Math.sin(Z.theta)*Z.distance,Z.height,Math.cos(Z.theta)*Z.distance));J.position.copy(G),J.lookAt(this.swarmTarget),J.fov=s0.clamp(s0.radToDeg(2*Math.atan((this.swarmSpread+70)*Z.zoom/G.distanceTo(this.swarmTarget))),3,70);let H=this.subject.shake();if(H>0.01)J.position.add(new _((Math.random()-0.5)*H,(Math.random()-0.5)*H,0))}wireSite(){this.canvas.addEventListener("wheel",($)=>{let J=this.mode;if(J!=="site"&&J!=="far"&&J!=="bird")return;$.preventDefault(),this.zoomGoal[J]=s0.clamp(this.zoomGoal[J]*wQ($),0.25,4)},{passive:!1})}updateSite($,J,Q){let{camera:Z}=this;Z.position.copy(this.subject.site(this.tmp)).add(new _(...J.offset));let X=this.auto?.shot==="wide",K=this.subject.vehicle(new _),Y=this.subject.site(new _),W=X?K.clone().lerp(Y,0.35):K;this.aim.lerp(W,1-Math.exp(-$*2.5)),Z.lookAt(this.aim);let G=Math.max(Z.position.distanceTo(this.aim),1),H=(X?Math.max(K.distanceTo(Y)*1.5+160,280):J.frame)*Q*this.push;Z.fov=s0.clamp(s0.radToDeg(2*Math.atan(H/2/G)),4,70),this.addShake()}updateBird($){if(this.auto?.shot==="aerial")return this.updateAerial($);let{camera:J}=this,Q=this.subject.site(new _),Z=this.subject.vehicle(this.tmp),X=new _(Q.x+0.35*(Z.x-Q.x),Q.y,Q.z+0.35*(Z.z-Q.z));this.aim.lerp(X,1-Math.exp(-$*2));let K=Math.max(Z.y-Q.y+250,420)*this.zoom.bird,Y=new _(this.aim.x,Q.y+K,this.aim.z+0.12*K);this.birdSpot.lerp(Y,1-Math.exp(-$*1.5)),J.position.copy(this.birdSpot),J.lookAt(this.aim);let W=Math.hypot(Z.x-Q.x,Z.z-Q.z),G=(Math.max(W,70)+60)*this.push*(this.auto?1.8:1);J.fov=s0.clamp(s0.radToDeg(2*Math.atan(G/J.position.distanceTo(this.aim))),10,75),this.addShake()}updateAerial($){let{camera:J}=this,Q=this.subject.site(new _),Z=this.subject.vehicle(new _);this.aerialBearing+=0.025*$;let X=Q.clone().lerp(Z,0.4);this.aim.lerp(X,1-Math.exp(-$*2)),J.position.set(Q.x+Math.cos(this.aerialBearing)*760,Q.y+430,Q.z+Math.sin(this.aerialBearing)*760),J.lookAt(this.aim);let K=Math.max(Z.distanceTo(Q)*1.3,240)*this.push;J.fov=s0.clamp(s0.radToDeg(2*Math.atan(K/J.position.distanceTo(this.aim))),8,60)}addShake(){let $=this.subject.shake();if($>0.01)this.camera.position.add(new _((Math.random()-0.5)*$,(Math.random()-0.5)*$,0))}updateDrone($){let{camera:J,keys:Q,controls:Z}=this,X=this.subject.vehicle(this.tmp);J.position.add(X.clone().sub(this.orbitLast)),this.orbitLast.copy(X);let K=Q.pair("KeyA","KeyD")*1.1*$,Y=Q.pair("KeyE","KeyQ")*0.7*$,W=Q.pair("KeyS","KeyW")*1.3*$;if(K||Y||W){let H=new s6().setFromVector3(J.position.clone().sub(X));H.theta+=K,H.phi=s0.clamp(H.phi-Y,Z.minPolarAngle,Z.maxPolarAngle),H.radius=s0.clamp(H.radius*Math.exp(W),Z.minDistance,Z.maxDistance),J.position.copy(X).add(new _().setFromSpherical(H)),this.lastUserMove=performance.now()}Z.target.copy(X),Z.autoRotate=performance.now()-this.lastUserMove>6000,Z.autoRotateSpeed=0.5,Z.update($);let G=this.subject.floor();if(J.position.y<G)J.position.y=G;this.orbitOffset.copy(J.position).sub(X),J.fov=45}update($){this.updateAutoCut($);for(let Q of["site","far","bird"])this.zoom[Q]=IQ(this.zoom[Q],this.zoomGoal[Q],$);if(this.swarm.zoom=IQ(this.swarm.zoom,this.swarmZoom,$),this.mode==="drone"&&this.swarmShot)this.updateSwarm($);else if(this.mode==="free")this.updateFly($);else if(this.mode==="drone")this.updateDrone($);else if(this.mode==="site"||this.mode==="far")this.updateSite($,this.siteCameras[this.mode],this.zoom[this.mode]);else if(this.mode==="bird")this.updateBird($);let J=this.camera;if(this.mode==="drone"&&!this.swarmShot)J.setViewOffset(J.aspect,1,0,0.19,J.aspect,1);else if(J.view?.enabled)J.clearViewOffset();J.up.set(0,1,0),J.updateProjectionMatrix()}}function Z0($,J){let Q=document.getElementById($);if(!Q)throw Error(`The page has no #${$}`);if(J&&!(Q instanceof J))throw Error(`#${$} is not a ${J.name}`);return Q}function b7($,J=document){return Array.from(J.querySelectorAll($))}function i5($){let J=$.target;return J instanceof HTMLInputElement||J instanceof HTMLSelectElement||J instanceof HTMLTextAreaElement}var j6={get($){try{return localStorage.getItem($)}catch{return null}},set($,J){try{localStorage.setItem($,J)}catch{}}};var _G=`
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
`,CG=`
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
`;class q5{count;points;pos;vel;life;maxLife;size0;size1;alpha0;color;color1;drag;buoy;fadeIn;cooling;sizeAttr;alphaAttr;colorAttr;posAttr;seedAttr;next=0;constructor($,J,Q){this.count=J;this.pos=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J).fill(1),this.size0=new Float32Array(J),this.size1=new Float32Array(J),this.alpha0=new Float32Array(J),this.color=new Float32Array(J*3),this.color1=new Float32Array(J*3),this.drag=new Float32Array(J),this.buoy=new Float32Array(J),this.fadeIn=new Float32Array(J).fill(8),this.cooling=new Float32Array(J).fill(3);let Z=new q1;this.posAttr=new I1(this.pos,3),this.sizeAttr=new I1(new Float32Array(J),1),this.alphaAttr=new I1(new Float32Array(J),1),this.colorAttr=new I1(new Float32Array(J*3),3),Z.setAttribute("position",this.posAttr),Z.setAttribute("aSize",this.sizeAttr),Z.setAttribute("aAlpha",this.alphaAttr),Z.setAttribute("aColor",this.colorAttr),this.seedAttr=new I1(new Float32Array(J),1),Z.setAttribute("aSeed",this.seedAttr),this.points=new i9(Z,new G1({vertexShader:_G,fragmentShader:CG,transparent:!0,depthWrite:!1,blending:Q?O7:EJ})),this.points.frustumCulled=!1,$.add(this.points)}emit($,J,Q={}){let{life:Z=3,size0:X=2,size1:K=12,alpha:Y=0.5,color:W=[0.8,0.8,0.8],color1:G=null,drag:H=0.6,buoy:U=1,instant:q=!1,cooling:V=0.3333333333333333}=Q,F=this.next;this.next=(this.next+1)%this.count,this.pos.set([$.x,$.y,$.z],F*3),this.vel.set([J.x,J.y,J.z],F*3),this.life[F]=Z,this.maxLife[F]=Z,this.size0[F]=X,this.size1[F]=K,this.alpha0[F]=Y,this.color.set(W,F*3),this.color1.set(G??W,F*3),this.drag[F]=H,this.buoy[F]=U,this.fadeIn[F]=q?1000:8,this.cooling[F]=1/V,this.seedAttr.array[F]=Math.random(),this.seedAttr.needsUpdate=!0}clear(){this.life.fill(0)}update($,J){let Q=this.sizeAttr.array,Z=this.alphaAttr.array,X=this.colorAttr.array,K=this.life,Y=this.pos,W=this.vel;for(let G=0;G<this.count;G++){if((K[G]??0)<=0){Z[G]=0;continue}K[G]=(K[G]??0)-$;let H=1-(K[G]??0)/(this.maxLife[G]??1),U=Math.exp(-(this.drag[G]??0)*$);for(let q=0;q<3;q++){let V=q===0?J.x:q===2?J.z:0;W[G*3+q]=V+((W[G*3+q]??0)-V)*U}if(W[G*3+1]=(W[G*3+1]??0)+(this.buoy[G]??0)*$,Y[G*3]=(Y[G*3]??0)+(W[G*3]??0)*$,Y[G*3+1]=Math.max((Y[G*3+1]??0)+(W[G*3+1]??0)*$,0.5),(this.buoy[G]??0)<-5&&(Y[G*3+1]??0)<=0.5)K[G]=0;Y[G*3+2]=(Y[G*3+2]??0)+(W[G*3+2]??0)*$,Q[G]=(this.size0[G]??0)+((this.size1[G]??0)-(this.size0[G]??0))*Math.sqrt(H),Z[G]=(this.alpha0[G]??0)*Math.min(H*(this.fadeIn[G]??8),1)*(1-H)*(1-H);for(let q=0;q<3;q++){let V=this.color[G*3+q]??0;X[G*3+q]=V+((this.color1[G*3+q]??0)-V)*Math.min(H*(this.cooling[G]??3),1)}}this.posAttr.needsUpdate=this.sizeAttr.needsUpdate=this.alphaAttr.needsUpdate=this.colorAttr.needsUpdate=!0}}var LG=()=>({deck:!1,y:0});class F4{scene;surface;fire;smoke;shake=0;debris=[];light=new U5(16742960,0,2000,1.5);constructor($,J=LG){this.scene=$;this.surface=J;this.fire=new q5($,1600,!0),this.smoke=new q5($,6000,!1),$.add(this.light)}setSurface($){this.surface=$}explode($,J,Q=1,Z=Q){let X=()=>new _(Math.random()-0.5,Math.random()-0.3,Math.random()-0.5).normalize();for(let Y=0;Y<700*Q;Y++){let W=X().multiplyScalar((10+Math.random()*45)*Math.sqrt(Q));this.fire.emit($.clone().addScaledVector(X(),Math.random()*6),W.add(J.clone().multiplyScalar(0.2)),{life:0.8+Math.random()*1.6,size0:6,size1:22+Math.random()*18,alpha:0.9,color:[1,0.85,0.5],color1:[0.9,0.25,0.05],drag:2.5,buoy:8})}for(let Y=0;Y<500*Q;Y++)this.smoke.emit($.clone().addScaledVector(X(),Math.random()*10),X().multiplyScalar(5+Math.random()*20),{life:6+Math.random()*8,size0:8,size1:45+Math.random()*40,alpha:0.55,color:[0.12,0.1,0.09],color1:[0.32,0.31,0.3],drag:0.6,buoy:3});let K=new A1({color:2763306,roughness:0.8,metalness:0.4,emissive:4198400});for(let Y=0;Y<40*Q;Y++){let W=new x0(new O1(0.4+Math.random()*2,0.2+Math.random(),0.4+Math.random()*3),K);W.position.copy($),W.castShadow=!0,this.scene.add(W),this.debris.push({mesh:W,v:X().multiplyScalar(15+Math.random()*40).add(new _(0,10,0)),w:X().multiplyScalar(6),state:"flying",age:0})}this.light.position.copy($),this.light.intensity=Math.max(this.light.intensity,3000000*Z),this.shake=Math.max(this.shake,1.6*Q)}splash($,J=1){for(let Q=0;Q<900*J;Q++){let Z=Math.random()*Math.PI*2,X=5+Math.random()*25;this.smoke.emit($.clone(),new _(Math.cos(Z)*X,15+Math.random()*45,Math.sin(Z)*X),{life:2+Math.random()*3,size0:2,size1:14,alpha:0.7,color:[0.92,0.95,0.97],drag:0.4,buoy:-12})}this.shake=Math.max(this.shake,0.6*J)}plop($,J){for(let Q=0;Q<30+30*J;Q++){let Z=Math.random()*Math.PI*2,X=1+Math.random()*3;this.smoke.emit($.clone(),new _(Math.cos(Z)*X,6+Math.random()*10*(0.6+J*0.4),Math.sin(Z)*X),{life:1.1+Math.random()*1,size0:0.6,size1:4+2*J,alpha:0.7,color:[0.93,0.96,0.98],drag:0.5,buoy:-9.8})}for(let Q=0;Q<16+12*J;Q++){let Z=Math.random()*Math.PI*2,X=4+Math.random()*5;this.smoke.emit($.clone(),new _(Math.cos(Z)*X,1+Math.random()*2,Math.sin(Z)*X),{life:1.2+Math.random()*0.8,size0:1,size1:5+2*J,alpha:0.45,color:[0.9,0.94,0.96],drag:1.2,buoy:-3})}}removeDebris($){this.scene.remove($.mesh),$.mesh.geometry.dispose()}clear(){this.fire.clear(),this.smoke.clear();for(let $ of this.debris)this.removeDebris($);this.debris=[],this.light.intensity=0}update($,J){this.fire.update($,J),this.smoke.update($,J),this.light.intensity*=Math.exp(-$*3),this.shake*=Math.exp(-$*2.5);let Q=[];for(let Z of this.debris){Z.age+=$;let X=Z.mesh.position;if(Z.state==="flying"){if(Z.v.y-=9.81*$,X.addScaledVector(Z.v,$),Z.mesh.rotation.x+=Z.w.x*$,Z.mesh.rotation.y+=Z.w.y*$,Math.random()<0.3)this.smoke.emit(X,new _,{life:2.5,size0:1.5,size1:7,alpha:0.35,color:[0.15,0.13,0.12],color1:[0.4,0.4,0.4],drag:1,buoy:2});let K=this.surface(X);if(Z.v.y<0&&X.y<=K.y)if(Z.age=0,K.deck)X.y=K.y+0.15,Z.state="resting";else this.plop(new _(X.x,K.y+0.2,X.z),Math.min(Z.mesh.geometry.parameters.depth,2)),Z.state="sinking",Z.v.set(Z.v.x*0.1,-1.2,Z.v.z*0.1)}else if(Z.state==="sinking"){if(X.addScaledVector(Z.v,$),Z.mesh.scale.setScalar(Math.max(1-Z.age/1.5,0.01)),Z.age>1.5)Q.push(Z)}else if(Z.age>6){if(Z.mesh.scale.setScalar(Math.max(1-(Z.age-6)/1.5,0.01)),Z.age>7.5)Q.push(Z)}}if(Q.length){for(let Z of Q)this.removeDebris(Z);this.debris=this.debris.filter((Z)=>!Q.includes(Z))}}}class o5 extends x0{constructor(){let $=o5.SkyShader,J=new G1({name:$.name,uniforms:u1.clone($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:b5,depthWrite:!1});super(new O1(1,1,1),J);this.isSky=!0}}o5.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:0.005},mieDirectionalG:{value:0.8},sunPosition:{value:new _},up:{value:new _(0,1,0)}},vertexShader:`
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

		}`};var AG=`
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
`,kG=`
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
`;function wG($=128){let Q=12345,X=Array.from({length:256},()=>(Q=Q*16807%2147483647)/2147483647),K=(G,H)=>X[(H+16)%16*16+(G+16)%16]??0,Y=new Uint8Array($*$*4);for(let G=0;G<$;G++)for(let H=0;H<$;H++){let U=H/$*16,q=G/$*16,V=Math.floor(U),F=Math.floor(q),M=(U-V)*(U-V)*(3-2*(U-V)),z=(q-F)*(q-F)*(3-2*(q-F)),N=K(V,F)+(K(V+1,F)-K(V,F))*M,D=K(V,F+1)+(K(V+1,F+1)-K(V,F+1))*M,C=Math.round((N+(D-N)*z)*255);Y.set([C,C,C,255],(G*$+H)*4)}let W=new n9(Y,$,$);return W.wrapS=W.wrapT=v5,W.magFilter=TJ,W.minFilter=PJ,W.generateMipmaps=!0,W.needsUpdate=!0,W}var v7=420;class N4{group=new R1;clouds=[];uniforms={uNoise:{value:wG()},uSun:{value:new _(0,1,0)},uLit:{value:new N0(2.6,2.6,2.6)},uSky:{value:new N0(1,1,1)},uOpacity:{value:0.9},uTime:{value:0},uThickness:{value:v7}};material;tmp=new _;order=[];dist=[];constructor(){this.material=new G1({uniforms:u1.merge([V0.fog,{}]),vertexShader:AG,fragmentShader:kG,transparent:!0,depthWrite:!1,fog:!0}),Object.assign(this.material.uniforms,this.uniforms);let $=new K4;$.setAttribute("position",new o0([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),$.setIndex([0,1,2,0,2,3]);let J=7,Q=()=>(J=J*16807%2147483647)/2147483647;for(let Z=0;Z<120;Z++){let X=Q()*Math.PI*2,K=Z<8?Q()*900:600+Math.sqrt(Q())*17000,Y=500+Q()*1100,W=0.4+Q()*0.6,G=Math.round(14+Y/55),H=new Float32Array(G*4),U=new Float32Array(G*2),q=Q()*Math.PI;for(let M=0;M<G;M++){let z=Q()*2-1,N=(Q()*2-1)*0.5,D=Math.pow(Q(),1.6)*v7*W*(1-0.8*z*z),C=(90+Q()*120)*(1-0.4*(D/v7))*(0.6+Y/1600),R=z*Y/2,A=N*Y/2,S=Math.cos(q)*R-Math.sin(q)*A,k=Math.sin(q)*R+Math.cos(q)*A;H.set([S,D+C*0.35,k,C],M*4),U.set([Q()*10,D/v7],M*2)}let V=$.clone();V.instanceCount=G,V.setAttribute("aPuff",new A7(new Float32Array(H),4)),V.setAttribute("aSeed",new A7(new Float32Array(U),2));let F=new x0(V,this.material);F.frustumCulled=!1,this.group.add(F),this.clouds.push({mesh:F,offset:new _(Math.cos(X)*K,0,Math.sin(X)*K),puffs:H,seeds:U,rank:Q()})}}configure($){this.uniforms.uSun.value.copy($.sun).normalize(),this.uniforms.uLit.value.copy($.lit),this.uniforms.uSky.value.copy($.sky),this.uniforms.uOpacity.value=$.opacity;for(let J of this.clouds)J.mesh.visible=J.rank<$.coverage,J.mesh.position.set(J.offset.x,$.base,J.offset.z),J.mesh.scale.set(1+0.4*$.stretch,1+$.stretch,1+0.4*$.stretch)}update($,J){this.uniforms.uTime.value=$;for(let Q of this.clouds){if(!Q.mesh.visible)continue;let Z=Q.mesh.geometry.instanceCount,X=Q.mesh.worldToLocal(this.tmp.copy(J));this.order.length=this.dist.length=Z;for(let H=0;H<Z;H++){let U=(Q.puffs[H*4]??0)-X.x,q=(Q.puffs[H*4+1]??0)-X.y,V=(Q.puffs[H*4+2]??0)-X.z;this.dist[H]=U*U+q*q+V*V,this.order[H]=H}this.order.sort((H,U)=>(this.dist[U]??0)-(this.dist[H]??0));let K=Q.mesh.geometry.getAttribute("aPuff"),Y=Q.mesh.geometry.getAttribute("aSeed"),W=K.array,G=Y.array;for(let H=0;H<Z;H++){let U=this.order[H]??0;W.set(Q.puffs.subarray(U*4,U*4+4),H*4),G.set(Q.seeds.subarray(U*2,U*2+2),H*2)}K.needsUpdate=Y.needsUpdate=!0}}}class D4 extends x0{constructor($,J={}){super($);this.isWater=!0;let Q=this,Z=J.textureWidth!==void 0?J.textureWidth:512,X=J.textureHeight!==void 0?J.textureHeight:512,K=J.clipBias!==void 0?J.clipBias:0,Y=J.alpha!==void 0?J.alpha:1,W=J.time!==void 0?J.time:0,G=J.waterNormals!==void 0?J.waterNormals:null,H=J.sunDirection!==void 0?J.sunDirection:new _(0.70707,0.70707,0),U=new N0(J.sunColor!==void 0?J.sunColor:16777215),q=new N0(J.waterColor!==void 0?J.waterColor:8355711),V=J.eye!==void 0?J.eye:new _(0,0,0),F=J.distortionScale!==void 0?J.distortionScale:20,M=J.side!==void 0?J.side:RJ,z=J.fog!==void 0?J.fog:!1,N=new Q6,D=new _,C=new _,R=new _,A=new $1,S=new _(0,0,-1),k=new t0,w=new _,x=new _,B=new t0,O=new $1,I=new S1,y=new v1(Z,X),f={name:"MirrorShader",uniforms:u1.merge([V0.fog,V0.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new $1},sunColor:{value:new N0(8355711)},sunDirection:{value:new _(0.70707,0.70707,0)},eye:{value:new _},waterColor:{value:new N0(5592405)}}]),vertexShader:`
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
				}`},h=new G1({name:f.name,uniforms:u1.clone(f.uniforms),vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,lights:!0,side:M,fog:z});h.uniforms.mirrorSampler.value=y.texture,h.uniforms.textureMatrix.value=O,h.uniforms.alpha.value=Y,h.uniforms.time.value=W,h.uniforms.normalSampler.value=G,h.uniforms.sunColor.value=U,h.uniforms.waterColor.value=q,h.uniforms.sunDirection.value=H,h.uniforms.distortionScale.value=F,h.uniforms.eye.value=V,Q.material=h,Q.onBeforeRender=function(m,d,a){if(C.setFromMatrixPosition(Q.matrixWorld),R.setFromMatrixPosition(a.matrixWorld),A.extractRotation(Q.matrixWorld),D.set(0,0,1),D.applyMatrix4(A),w.subVectors(C,R),w.dot(D)>0)return;w.reflect(D).negate(),w.add(C),A.extractRotation(a.matrixWorld),S.set(0,0,-1),S.applyMatrix4(A),S.add(R),x.subVectors(C,S),x.reflect(D).negate(),x.add(C),I.position.copy(w),I.up.set(0,1,0),I.up.applyMatrix4(A),I.up.reflect(D),I.lookAt(x),I.far=a.far,I.updateMatrixWorld(),I.projectionMatrix.copy(a.projectionMatrix),O.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),O.multiply(I.projectionMatrix),O.multiply(I.matrixWorldInverse),N.setFromNormalAndCoplanarPoint(D,C),N.applyMatrix4(I.matrixWorldInverse),k.set(N.normal.x,N.normal.y,N.normal.z,N.constant);let g=I.projectionMatrix;B.x=(Math.sign(k.x)+g.elements[8])/g.elements[0],B.y=(Math.sign(k.y)+g.elements[9])/g.elements[5],B.z=-1,B.w=(1+g.elements[10])/g.elements[14],k.multiplyScalar(2/k.dot(B)),g.elements[2]=k.x,g.elements[6]=k.y,g.elements[10]=k.z+1-K,g.elements[14]=k.w,V.setFromMatrixPosition(a.matrixWorld);let W0=m.getRenderTarget(),t=m.xr.enabled,G0=m.shadowMap.autoUpdate;if(Q.visible=!1,m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(y),m.state.buffers.depth.setMask(!0),m.autoClear===!1)m.clear();m.render(d,I),Q.visible=!0,m.xr.enabled=t,m.shadowMap.autoUpdate=G0,m.setRenderTarget(W0);let E0=a.viewport;if(E0!==void 0)m.state.viewport(E0)}}}var IG="https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/waternormals.jpg",s5=6,TG=`
  uniform float uSimTime;
  uniform vec4 uWaves[6];      // dir.x, dir.y, amplitude, wavenumber (simulator frame)
  uniform float uOmega[6];
  uniform float uPhase[6];
  varying float vCrest;
  varying vec2 vSlope;
`,PG=`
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
`;function SG($){let J=$.uniforms;J.uSimTime={value:0},J.uWaves={value:Array.from({length:s5},()=>new t0(1,0,0,0.1))},J.uOmega={value:Array(s5).fill(0)},J.uPhase={value:Array.from({length:s5},()=>Math.random()*6.283)},J.uFoam={value:0.3},J.uAmp={value:1},J.uHaze={value:new N0(0.7,0.78,0.85)};let Q=$.vertexShader;Q=Q.replace("varying vec4 worldPosition;","varying vec4 worldPosition;"+TG),Q=Q.replace(/mirrorCoord = modelMatrix \* vec4\( position, 1\.0 \);[\s\S]*?gl_Position = projectionMatrix \* mvPosition;/,PG),$.vertexShader=Q;let Z=$.fragmentShader;return Z=Z.replace("varying vec4 worldPosition;",`varying vec4 worldPosition;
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
    vec3 outgoingLight = albedo;`),$.fragmentShader=Z,$.needsUpdate=!0,J}function jG(){let $=[],J=220,Q=256;for(let K=0;K<=220;K++){let Y=K===0?0:Math.pow(K/220,2.6)*30000;for(let W=0;W<256;W++){let G=W/256*Math.PI*2;$.push(Math.cos(G)*Y,Math.sin(G)*Y,0)}}let Z=[];for(let K=0;K<220;K++)for(let Y=0;Y<256;Y++){let W=K*256+Y,G=K*256+(Y+1)%256,H=(K+1)*256+Y,U=(K+1)*256+(Y+1)%256;Z.push(W,H,G,G,H,U)}let X=new q1;return X.setAttribute("position",new o0($,3)),X.setAttribute("normal",new o0(new Float32Array($.length).map((K,Y)=>Y%3===2?1:0),3)),X.setIndex(Z),X}class M4{mesh;u;constructor($){let J=new J4().load(IG,(Q)=>{Q.wrapS=Q.wrapT=v5});this.mesh=new D4(jG(),{textureWidth:1024,textureHeight:1024,waterNormals:J,sunDirection:new _(0.7,0.7,0),sunColor:16777215,waterColor:731702,distortionScale:3.7,fog:!0}),this.mesh.rotation.x=-Math.PI/2,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.u=SG(this.mesh.material),$.add(this.mesh)}look($){let J=this.u;J.sunDirection.value.copy($.sun),J.sunColor.value.set($.sunColor).multiplyScalar($.sunDim),J.waterColor.value.copy($.waterColor),J.uHaze.value.copy($.haze),J.distortionScale.value=$.distortion,J.size.value=$.rippleSize,J.uFoam.value=$.foam}setWaves($,J,Q){let Z=this.u;for(let X=0;X<s5;X++){let[K,Y,W]=$[X]??[0,10,0],G=2*Math.PI/Y;Z.uWaves.value[X]?.set(Math.cos(J+W),Math.sin(J+W),K,G*G/9.81),Z.uOmega.value[X]=G}Z.uAmp.value=Math.max(Q,0.15)}setPhases($){$.forEach((J,Q)=>{if(Q<s5)this.u.uPhase.value[Q]=J})}update($,J){this.u.uSimTime.value=J,this.u.time.value=$*0.6}level($,J){let Q=this.u,Z=Q.uSimTime.value,X=0;for(let K=0;K<s5;K++){let Y=Q.uWaves.value[K];if(!Y)continue;X+=Y.z*Math.cos(Y.w*(Y.x*$+Y.y*J)-(Q.uOmega.value[K]??0)*Z+(Q.uPhase.value[K]??0))}return X}}function PQ($,J,Q){return Math.min(Math.max(($-10)/8,(J-3)/6,(Q-2)/3,0),1)}var xG={storm:0,rain:0,wind:0,waveHeight:0,mars:!1,timeOfDay:0.38,waves:{trains:[],direction:0,crest:0}};function TQ($,J,Q,Z,X,K){let Y=J*6;$[Y]=Q,$[Y+1]=Z,$[Y+2]=X,$[Y+3]=Q-K.x,$[Y+4]=Z-K.y,$[Y+5]=X-K.z}class z4{scene;root=new R1;ocean;sun=new _;onLightning=null;look=xG;sky=new o5;envScene=new L8;envSky=new o5;pmrem;envMap=null;sunLight=new X4(16777215,3);hemi=new Q4(12572927,1714746,0.9);hemiBase=0.9;clouds=new N4;rain;drops;streaks;streakItems;bolt;flashLevel=0;restrike=null;lightningTimer=3;constructor($,J){this.scene=J;this.root.rotation.x=-Math.PI/2,J.add(this.root),this.sky.scale.setScalar(45000),J.add(this.sky),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);let Q=this.sunLight.shadow.camera;Q.left=Q.bottom=-90,Q.right=Q.top=90,Q.near=10,Q.far=1200,this.sunLight.shadow.bias=-0.0005,J.add(this.sunLight,this.sunLight.target),J.add(this.hemi),this.bolt=new A8(new q1,new u5({color:new N0(7,7.5,9),transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.bolt.frustumCulled=!1,this.bolt.visible=!1,J.add(this.bolt),this.pmrem=new R8($),this.envSky.scale.setScalar(1000),this.envScene.add(this.envSky),this.ocean=new M4(J),J.add(this.clouds.group),[this.rain,this.drops]=this.buildRain(),J.add(this.rain),[this.streaks,this.streakItems]=this.buildStreaks(),J.add(this.streaks)}buildRain(){let J=new q1;J.setAttribute("position",new o0(new Float32Array(54000),3));let Q=new A8(J,new u5({color:11188424,transparent:!0,opacity:0.35,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:9000},()=>new _((Math.random()-0.5)*240,Math.random()*160,(Math.random()-0.5)*240));return[Q,Z]}buildStreaks(){let J=new q1;J.setAttribute("position",new o0(new Float32Array(3000),3));let Q=new A8(J,new u5({color:16777215,transparent:!0,opacity:0.12,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:500},()=>new _((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600));return[Q,Z]}configure($){this.look=$;let{storm:J,rain:Q,mars:Z}=$,X=6+40*Math.sin(Math.PI*$.timeOfDay),K=285;this.sun.setFromSphericalCoords(1,s0.degToRad(90-X),s0.degToRad(K));for(let q of[this.sky,this.envSky]){let V=q.material.uniforms;if((V.sunPosition?.value).copy(this.sun),V.turbidity)V.turbidity.value=Z?12:2+14*J;if(V.rayleigh)V.rayleigh.value=Z?0.6:1.2+J*1.5;if(V.mieCoefficient)V.mieCoefficient.value=0.005+0.03*J;if(V.mieDirectionalG)V.mieDirectionalG.value=0.85}this.envMap?.dispose(),this.envMap=this.pmrem.fromScene(this.envScene).texture,this.scene.environment=this.envMap;let Y=1-0.75*J;this.sunLight.intensity=3.2*Y,this.sunLight.color.set(Z?16765608:16773856),this.hemi.intensity=0.5+0.6*Y,this.hemiBase=this.hemi.intensity,this.hemi.color.set(Z?15250572:12572927),this.sunLight.position.copy(this.sun).multiplyScalar(600);let W=Z?new N0(0.78,0.55,0.38):new N0(0.68,0.76,0.84).lerp(new N0(0.28,0.31,0.35),J);this.scene.fog=new L7(W,0.00006+0.0006*J+0.0002*Q);let G=$.wind;this.ocean.look({sun:this.sun,sunColor:Z?16765608:16773336,sunDim:Y,waterColor:new N0(Z?5911584:932685).lerp(new N0(1845806),J*0.7),haze:W,distortion:Z?0.5:2.5+0.35*G,rippleSize:Z?0.5:1.2+0.08*G,foam:Z?0:Math.min(Math.max(G-6,0)*0.05+0.6*J,1)}),this.ocean.setWaves($.waves.trains,$.waves.direction,$.waves.crest);let H=Z?new N0(2.2,1.7,1.25):new N0(3.6,3.45,3.2).multiplyScalar(1-0.85*J),U=Z?new N0(1.1,0.75,0.55):new N0(1.6,1.75,2.05).lerp(new N0(0.6,0.63,0.68),J);this.clouds.configure({coverage:Z?0.12:0.35+0.65*J,base:Z?3200:1500-900*J,stretch:J,lit:H,sky:U,opacity:Z?0.35:0.92,sun:this.sun}),this.rain.visible=Q>0.05&&!Z,this.rain.material.opacity=0.15+0.35*Q}waterLevel($,J){return this.ocean.level($,J)}update($,J,Q,Z,X,K){if(this.ocean.update(J,Q),this.clouds.update(J,Z),this.sunLight.target.position.copy(K),this.sunLight.position.copy(K).addScaledVector(this.sun,600),this.rain.visible){let Y=this.rain.geometry.attributes.position,W=new _(X.x,-28,X.z),G=W.clone().multiplyScalar(0.035);this.drops.forEach((H,U)=>{if(H.addScaledVector(W,$),H.y<-2)H.y+=160,H.x=(Math.random()-0.5)*240,H.z=(Math.random()-0.5)*240;let q=H.x+Z.x,V=H.y+Z.y-60,F=H.z+Z.z;TQ(Y.array,U,q,V,F,G)}),Y.needsUpdate=!0}{let Y=this.streaks.geometry.attributes.position;this.streaks.material.opacity=Math.min(0.02+X.length()*0.006,0.18)*(this.look.mars?2:1);let W=X.clone().multiplyScalar($),G=X.clone().multiplyScalar(0.25);this.streakItems.forEach((H,U)=>{if(H.add(W),Math.abs(H.x)>300||Math.abs(H.z)>300)H.set((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600);let q=H.x+Z.x,V=H.y+Z.y-200,F=H.z+Z.z;TQ(Y.array,U,q,V,F,G)}),Y.needsUpdate=!0}if(this.flashLevel*=Math.exp(-$*9),this.restrike!==null){if(this.restrike-=$,this.restrike<=0)this.flashLevel=Math.max(this.flashLevel,0.7),this.restrike=null}if(this.hemi.intensity=this.hemiBase+1.6*this.flashLevel,this.bolt.material.opacity=this.flashLevel,this.bolt.visible=this.flashLevel>0.03,this.look.storm>0.5){if(this.lightningTimer-=$,this.lightningTimer<0){this.lightningTimer=3+Math.random()*8/this.look.storm;let Y=Math.random()*Math.PI*2,W=2500+Math.random()*4000;this.strike(new _(Z.x+Math.cos(Y)*W,0,Z.z+Math.sin(Y)*W)),this.onLightning?.(W)}}}strike($){let J=900+Math.random()*500,Q=[],Z=new _($.x+(Math.random()-0.5)*300,J,$.z+(Math.random()-0.5)*300),X=26;for(let K=1;K<=X;K++){let Y=K/X,W=new _(s0.lerp(Z.x,$.x,1/(X-K+1))+(Math.random()-0.5)*90,J*(1-Y),s0.lerp(Z.z,$.z,1/(X-K+1))+(Math.random()-0.5)*90);if(Q.push(Z.x,Z.y,Z.z,W.x,W.y,W.z),Math.random()<0.18&&K<X-4){let G=W.clone(),H=new _(Math.random()-0.5,-0.8,Math.random()-0.5).normalize();for(let U=0;U<4;U++){let q=G.clone().addScaledVector(H,40+Math.random()*40).add(new _((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));Q.push(G.x,G.y,G.z,q.x,q.y,q.z),G=q}}Z=W}this.bolt.geometry.dispose(),this.bolt.geometry=new q1,this.bolt.geometry.setAttribute("position",new o0(Q,3)),this.flashLevel=1,this.restrike=0.08+Math.random()*0.12}}class R4{fire;smoke;nozzle=new _;dir=new _;side=new _;other=new _;swirl=0;constructor($){this.fire=new q5($,3000,!0),this.smoke=new q5($,9000,!1),this.fire.points.renderOrder=1}clear(){this.fire.clear(),this.smoke.clear()}update($,J){this.fire.update($,J),this.smoke.update($,J)}emit($,J,Q,Z,X){if(Q.thrust<0.01)return;let K=$.nozzle(this.nozzle),Y=$.exhaustDir(this.dir),W=new _(Q.vx,Q.vz,-Q.vy),G=$.plumeLength,H=s0.clamp(G/20,0.4,3),U=$.exhaustRadius??0,q=this.side.set(1,0,0);if(Math.abs(Y.x)>0.9)q.set(0,0,1);q.cross(Y).normalize();let V=this.other.copy(Y).cross(q);this.swirl+=Z*(4+3*Math.sin(this.swirl*0.37));let F=(X?180:450)*(0.4+0.6*Q.thrust),M=Math.floor(F*Z)+(Math.random()<F*Z%1?1:0);for(let O=0;O<M;O++){let I=Math.random()*Math.PI*2,y=U*Math.sqrt(Math.random()),f=K.clone().addScaledVector(Y,G*(0.72+0.2*Math.random())).addScaledVector(q,Math.cos(I)*y).addScaledVector(V,Math.sin(I)*y),h=4*(0.8+0.4*Math.random()),m=W.clone().addScaledVector(Y,Math.max(-W.dot(Y),0)+80+50*Math.random()).addScaledVector(q,Math.cos(this.swirl)*h+(Math.random()-0.5)*1.5).addScaledVector(V,Math.sin(this.swirl)*h+(Math.random()-0.5)*1.5);this.smoke.emit(f,m,{life:1+Math.random()*0.7,size0:1.6*H+0.5*U,size1:(11+5*Math.random())*H+U,alpha:X?0.08:0.16,instant:!0,cooling:0.35,color:X?[1.8,1.25,0.9]:[2.8,2.2,1.7],color1:X?[1.4,1,0.72]:[2,2.05,2.2],drag:1.5,buoy:X?0.3:2})}let z=J.surfaceAt(K).y,N=K.y-z,D=K.clone();D.y=z+0.5;let C=G*1.6+2;if(N<C){let O=Math.pow(1-Math.max(N,0)/C,1.2)*Q.thrust,I=Math.round(50*O*Z*60);for(let y=0;y<I;y++){let f=Math.random()*Math.PI*2,h=35+Math.random()*40,m=1+Math.random()*2+U;this.fire.emit(D.clone().add(new _(Math.cos(f)*m,1.5,Math.sin(f)*m)),new _(Math.cos(f)*h,0.5+Math.random()*2,Math.sin(f)*h),{life:0.35+Math.random()*0.3,size0:3*H,size1:(10+6*Math.random())*H,alpha:0.4*O,instant:!0,cooling:0.6,color:[3.2,1.6,0.45],color1:[1.8,0.5,0.08],drag:2,buoy:1.5})}}let R=40;if(N>=R)return;let A=Math.pow(1-Math.max(N,0)/R,1.5)*Q.thrust,S=Math.min(N<C?1-N/C:0,1),k=X?[0.75,0.52,0.36]:[2.2+0.6*S,2.2-0.2*S,2.25-0.8*S],w=X?[0.7,0.5,0.36]:[1.75,1.78,1.85],x=Math.round(45*A*Z*60);for(let O=0;O<x;O++){let I=Math.random()*Math.PI*2,y=30+Math.random()*50;this.smoke.emit(D.clone().add(new _(Math.cos(I)*4,0,Math.sin(I)*4)),new _(Math.cos(I)*y,2+Math.random()*6,Math.sin(I)*y),{life:3+Math.random()*3,size0:5,size1:32+Math.random()*18,alpha:0.5*A,color:k,color1:w,drag:1.4,buoy:3})}let B=Math.round(14*A*Z*60);for(let O=0;O<B;O++){let I=Math.random()*Math.PI*2,y=6+Math.random()*14;this.smoke.emit(D.clone().add(new _(Math.cos(I)*y,2,Math.sin(I)*y)),new _(Math.cos(I)*6,8+Math.random()*14,Math.sin(I)*6),{life:4+Math.random()*3,size0:8,size1:40+Math.random()*20,alpha:0.4*A,color:k,color1:w,drag:1.2,buoy:4})}}puffs($,J){let Q=$.thrusterPuffs(J);for(let{position:Z,direction:X}of Q)this.smoke.emit(Z,X.clone().multiplyScalar(18),{life:0.6,size0:0.6,size1:4,alpha:0.6,color:[0.95,0.97,1],drag:2,buoy:0});return Q.length}}class O4{held=new Set;constructor(){window.addEventListener("keydown",($)=>{if(!i5($))this.held.add($.code)}),window.addEventListener("keyup",($)=>this.held.delete($.code)),window.addEventListener("blur",()=>this.held.clear())}axis($){return this.held.has($)?1:0}pair($,J){return this.axis($)-this.axis(J)}shift(){return this.held.has("ShiftLeft")||this.held.has("ShiftRight")}}class E4{simulator;params;policy=null;state=null;obs=[];acc=0;steps=0;out=null;confidence=[];constructor($,J){this.simulator=$;this.params=J}get active(){return this.state!==null}get confidenceSeries(){return this.confidence}launch(){this.state=this.simulator.reset(this.params),this.obs=this.simulator.firstObservation(this.state),this.acc=0,this.steps=0,this.confidence.length=0,this.out=null}stop(){this.state=null}frame($,J,Q){let Z=this.state;if(!Z)return null;let X=this.simulator;if(J&&X.outcome(Z)===J8&&this.policy){this.acc+=$*Q;while(this.acc>=X.controlDt&&X.outcome(Z)===J8)if(this.acc-=X.controlDt,this.out=this.policy.act(this.obs),this.obs=X.step(Z,this.out.action,this.params),this.steps++,this.steps%2===0)this.confidence.push(this.out.confidence)}return X.frameOf(Z,this.params,this.out?.action??null,this.out?.value??0,this.out?.confidence??0.5)}}var yG=1,SQ=($,J,Q,Z)=>$.outcomeOf(J,Q,Z)===yG;function B4($,J,Q,Z){for(let X=Math.min(Z,J.length-1);X>=0;X--){let K=J[X];if(!K)continue;for(let Y=0;Y<K.R;Y++)if(SQ($,K,Q,Y))return{exam:X,attempt:Y}}return null}function jQ($,J,Q,Z){let X=$.bestExam,K=B4($,J,Q,X)??{exam:$.exams.length-1,attempt:0,none:!0},Y=[],W=[];for(let V=0;V<K.exam;V++){let F=J[V];if(!F)continue;for(let M=0;M<F.R;M++)(SQ($,F,Q,M)?W:Y).push({exam:V,attempt:M})}let G=W[0]??null,H=[];if(G){H.push({...G,label:`Checkpoint ${G.exam+1} · first landing ever`});let V=(N)=>{let D=J[N.exam];return D?$.endOf(D,Q,N.attempt):0},F=V(K),M=W.filter((N)=>V(N)<=F),z=M.length>=2?M:W;for(let N of[0.3333333333333333,0.6666666666666666]){let D=G.exam+N*(K.exam-G.exam),C=z.filter((R)=>!H.some((A)=>A.exam===R.exam&&A.attempt===R.attempt)).sort((R,A)=>Math.abs(R.exam-D)-Math.abs(A.exam-D))[0];if(C)H.push({...C,label:`Checkpoint ${C.exam+1} lands`})}}let U=Z-H.length,q=Y.length<=U?Y:[...new Set(Array.from({length:U},(V,F)=>Math.round(F/(U-1)*(Y.length-1))))].map((V)=>Y[V]).filter((V)=>!!V);return{scenario:Q,hero:K,first:G,others:[...q,...H]}}class _4{specs;brand;count=Z0("sc-count");sub=Z0("sc-sub");talliesEl=Z0("sc-tallies");status=Z0("sc-status");tallies={};real=null;ended=0;story={count:0,practice:0,seconds:0,hero:0,landedAt:null};constructor($,J){this.specs=$;this.brand=J}show($,J,Q,Z,X=null){let K=$.exam(J.hero.exam);this.real=X,this.story={count:J.others.length+1,practice:Q,seconds:K.seconds,hero:J.hero.exam,landedAt:null},this.count.textContent=`${this.story.count} attempts`,this.sub.innerHTML=J.hero.none?`No landing yet in ${$.scenario(J.scenario).title.toLowerCase()}`:`Filmed out of <b>~${M6(Q)} practice flights</b> up to the best model<br>`+(J.first?`First landing after ~${M6(Z)} flights (${e1($.exam(J.first.exam).seconds)}) · `:"")+`best model after ${e1(K.seconds)} of training`}reset(){this.tallies=Object.fromEntries(this.specs.map(($)=>[$.key,0])),this.ended=0,this.story.landedAt=null,this.render()}add($){if(this.ended+=1,$)this.tallies[$]=(this.tallies[$]??0)+1;this.render()}heroLanded($){this.story.landedAt=$,this.render()}tally($){if(!this.real)return String(this.tallies[$]??0);let J=this.story.landedAt!==null?1:Math.min(this.ended/Math.max(this.story.count,1),1);return M6((this.real[$]??0)*J)}heroDetail(){return`Best model · checkpoint ${this.story.hero+1} · after ~${M6(this.story.practice)} practice flights · ${e1(this.story.seconds)} of training`}render(){this.talliesEl.innerHTML=this.specs.map(($)=>`<span class="${$.tone}"><b>${this.tally($.key)}</b>${$.label}</span>`).join("")}overlay=($,J,Q)=>{let Z=Math.min(J,Q)/1080,X=44*Z,{landedAt:K,practice:Y,seconds:W,count:G}=this.story;$.save();let H=$.createLinearGradient(0,0,0,220*Z);H.addColorStop(0,"rgba(16,23,19,0.7)"),H.addColorStop(1,"rgba(16,23,19,0)"),$.fillStyle=H,$.fillRect(0,0,J,220*Z),$.fillStyle="#a3aca4",$.font=`500 ${18*Z}px "Geist Mono", monospace`,$.fillText(`✳ ${this.brand}`,X,X+14*Z),$.fillStyle="#f1f2e9",$.font=`400 ${40*Z}px Geist, sans-serif`,$.fillText(K!==null?"Best model lands.":"From the first try to the best model",X,X+62*Z),$.fillStyle="#b5d7b4",$.font=`400 ${24*Z}px Geist, sans-serif`,$.fillText(K!==null?`After ~${M6(Y)} practice flights · ${e1(W)} of training`:`${G} of ~${M6(Y)} practice flights · one AI pilot learning`,X,X+100*Z);let U=$.createLinearGradient(0,Q-160*Z,0,Q);U.addColorStop(0,"rgba(16,23,19,0)"),U.addColorStop(1,"rgba(16,23,19,0.75)"),$.fillStyle=U,$.fillRect(0,Q-160*Z,J,160*Z);let q=Math.min(190*Z,(J-2*X)/Math.max(this.specs.length,1));this.specs.forEach((V,F)=>{let M=X+F*q;$.fillStyle=V.color,$.font=`400 ${44*Z}px Geist, sans-serif`,$.fillText(this.tally(V.key),M,Q-X-28*Z),$.fillStyle="#a3aca4",$.font=`500 ${16*Z}px "Geist Mono", monospace`,$.fillText(V.label.toUpperCase(),M,Q-X)}),$.restore()}}var xQ=["#b5d7b4","#8fb8d8","#c3a6dd","#e9d29a","#e58f7c","#d9a066","#d7a3b8","#7fc8c0","#f1f2e9","#a3aca4"],C4=($)=>xQ[$%xQ.length]??"#ffffff",bG=($)=>({skill:`How often it ${$.itDoes}, in every exam scenario, with the training curriculum behind it`,outcomes:`How each exam attempt ends: watch the ways of failing give way to ${$.nouns}`,strategy:$===L6?"How it flies the scenario: when it lights the engine, how hard it lands, how much fuel it saves":"How it flies the scenario: when it lights the engines, how it arrives, how much propellant it saves"}),yQ=($)=>$==="skill"||$==="outcomes"||$==="strategy",P8='"Geist Mono", ui-monospace, monospace',f7="Geist, system-ui, sans-serif",r1=($)=>`${Math.round(100*$)}%`,B6={get($,J){let Q=j6.get(`hoverslam.lc.${$}`);try{return Q===null?J:JSON.parse(Q)}catch{return J}},set($,J){j6.set(`hoverslam.lc.${$}`,JSON.stringify(J))}};function L4($,J,Q=2){if(!J)return[...$];return $.map((Z,X)=>{if(Z===null)return null;let K=0,Y=0;for(let W=Math.max(0,X-Q);W<=Math.min($.length-1,X+Q);W++){let G=$[W];if(G!==null&&G!==void 0)K+=G,Y++}return K/Y})}class A4{config;onSeek;canvas=Z0("chart-canvas",HTMLCanvasElement);tip=Z0("lc-tip");legend=Z0("lc-legend");kpis=Z0("lc-kpis");caption=Z0("lc-caption");smoothBox=Z0("lc-smooth",HTMLInputElement);view;hidden;curriculum;smooth;hover=null;highlight=null;cells=[];badges=[];maxSteps=1;run=null;exam=0;milestones=[];focus=0;viewerScenario=-1;words;constructor($,J){this.config=$;this.onSeek=J;this.words=$.success??L6;let Q=B6.get("view","skill");this.view=yQ(Q)?Q:"skill",this.hidden={skill:new Set(B6.get("hidden.skill",[])),outcomes:new Set(B6.get("hidden.outcomes",[])),strategy:new Set(B6.get("hidden.strategy",[]))},this.curriculum=B6.get("curriculum",!0),this.smooth=B6.get("smooth",!0);for(let Z of document.querySelectorAll("[data-view]"))Z.onclick=()=>{if(yQ(Z.dataset.view))this.view=Z.dataset.view;B6.set("view",this.view),Z.blur(),this.render()};this.smoothBox.checked=this.smooth,this.smoothBox.onchange=()=>{this.smooth=this.smoothBox.checked,B6.set("smooth",this.smooth),this.smoothBox.blur(),this.draw()},this.canvas.addEventListener("mousemove",(Z)=>this.onMove(Z)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.classList.remove("show"),this.draw()}),this.canvas.addEventListener("click",()=>{if(this.hover!==null)this.onSeek(this.hover)})}kindColor($){return this.config.kinds[$]?.color??"#e9d29a"}update($,J,Q,Z){if($!==this.run||Q!==this.viewerScenario)this.focus=Q;this.run=$,this.exam=J,this.milestones=Z,this.viewerScenario=Q,this.render()}render(){if(!this.run)return;for(let $ of document.querySelectorAll("[data-view]"))$.classList.toggle("on",$.dataset.view===this.view);this.caption.textContent=bG(this.words)[this.view],this.renderKpis(this.run),this.renderLegend(this.run),this.draw()}save($){B6.set(`hidden.${$}`,[...this.hidden[$]])}focusStats($,J){return $.exams[J]?.stats[$.scenario(this.focus).key]??{}}renderKpis($){let J=this.exam,Q=$.scenario(this.focus),Z=$.exam(J),X=(V)=>$.exams[V]?.stats[Q.key]?.[this.words.stat]??0,K=X(J),Y=J>0?K-X(J-1):0,W=0,G=0;for(let V=0;V<=J;V++)if(X(V)>W)W=X(V),G=V;let H=$.scenarios.filter((V)=>V.in_training),U=H.reduce((V,F)=>V+(Z.stats[F.key]?.[this.words.stat]??0),0)/Math.max(H.length,1),q=Math.abs(Y)<0.005?"":`<i class="${Y>0?"up":"down"}">${Y>0?"▲":"▼"} ${Math.round(100*Math.abs(Y))}</i>`;this.kpis.innerHTML=[[`${r1(K)}${q}`,`${Q.title} ${this.words.scenarioDoes}`],[r1(W),W>0?`best so far · ckpt ${G+1}`:"best so far"],[r1(U),"all trained scenarios"],[r1(Z.difficulty),"curriculum level"],[z6(Z.steps),`steps · ${e1(Z.seconds)}`]].map(([V,F])=>`<div class="kpi"><b>${V}</b><span>${F}</span></div>`).join("")}renderLegend($){let J=$.exam(this.exam),Q=this.hidden[this.view],Z=(U,q,V,F,M=!1)=>`<button class="chip${Q.has(U)?" off":""}" data-key="${U}" title="Click to show or hide · double-click to show only this">`+`<em style="${M?`border-top:2px dashed ${q}`:`background:${q}`}"></em><span>${V}</span><b>${F}</b></button>`,X=()=>`<label class="lc-pick">Scenario<select id="lc-scenario">${$.scenarios.map((U,q)=>`<option value="${q}"${q===this.focus?" selected":""}>${U.title}</option>`).join("")}</select></label>`,K="";if(this.view==="skill")K+='<div class="lc-quick"><button data-quick="all">All</button><button data-quick="trained">Trained</button><button data-quick="none">None</button></div>',K+=$.scenarios.map((U,q)=>Z(U.key,C4(q),U.title,r1(J.stats[U.key]?.[this.words.stat]??0),!U.in_training)).join(""),K+=`<button class="chip${this.curriculum?"":" off"}" data-curriculum title="The difficulty the self-paced curriculum trains at"><em class="area"></em><span>Curriculum</span><b>${r1(J.difficulty)}</b></button>`;else if(this.view==="outcomes"){let U=this.focusStats($,this.exam);K+=X()+this.config.outcomes.map((q)=>Z(q.key,q.color,q.title,r1(U[`rate_${q.key}`]??0))).join("")}else{let U=this.focusStats($,this.exam);K+=X()+this.config.metrics.map((q)=>Z(q.key,q.color,q.title,U[q.key]!==void 0?q.format(U[q.key]??0):"–")).join("")}this.legend.innerHTML=K;let Y=Array.from(this.legend.querySelectorAll(".chip[data-key]")),W=Y.map((U)=>U.dataset.key??"");for(let U of Y){let q=U.dataset.key??"";U.onclick=()=>{if(Q.has(q))Q.delete(q);else Q.add(q);this.save(this.view),this.render()},U.ondblclick=()=>{Q.clear();for(let V of W)if(V!==q)Q.add(V);this.save(this.view),this.render()},U.onmouseenter=()=>{this.highlight=q,this.draw()},U.onmouseleave=()=>{this.highlight=null,this.draw()}}for(let U of this.legend.querySelectorAll("[data-quick]"))U.onclick=()=>{if(Q.clear(),U.dataset.quick==="none")for(let q of W)Q.add(q);if(U.dataset.quick==="trained"){for(let q of $.scenarios)if(!q.in_training)Q.add(q.key)}this.save(this.view),this.render()};let G=this.legend.querySelector("[data-curriculum]");if(G)G.onclick=()=>{this.curriculum=!this.curriculum,B6.set("curriculum",this.curriculum),this.render()};let H=this.legend.querySelector("#lc-scenario");if(H)H.onchange=()=>{this.focus=Number(H.value),H.blur(),this.render()}}draw(){let $=this.run,J=this.canvas,Q=J.clientWidth,Z=J.clientHeight;if(!$||!Q||!Z)return;let X=window.devicePixelRatio||1;if(J.width!==Math.round(Q*X)||J.height!==Math.round(Z*X))J.width=Math.round(Q*X),J.height=Math.round(Z*X);let K=J.getContext("2d");if(!K)return;if(K.setTransform(X,0,0,X,0,0),K.clearRect(0,0,Q,Z),this.maxSteps=Math.max($.exams.at(-1)?.steps??1,1),this.cells=[],this.view==="skill")this.drawSkill(K,$,Q,Z);else if(this.view==="outcomes")this.drawOutcomes(K,$,Q,Z);else this.drawStrategy(K,$,Q,Z)}xOf($,J){return $.x+Math.sqrt(J/this.maxSteps)*$.w}grid($,J,Q,Z){$.font=`10px ${P8}`,$.lineWidth=1;for(let X of Q){let K=J.y+J.h-X*J.h;if($.strokeStyle=X===0?"rgba(255,255,255,0.22)":"rgba(255,255,255,0.07)",$.beginPath(),$.moveTo(J.x,K),$.lineTo(J.x+J.w,K),$.stroke(),Z)$.fillStyle="rgba(255,255,255,0.45)",$.textAlign="right",$.fillText(Z(X),J.x-6,K+3)}$.textAlign="left"}stepAxis($,J){$.font=`10px ${P8}`,$.fillStyle="rgba(255,255,255,0.4)";let Q=[1e6,1e7,50000000,1e8,250000000,500000000,1e9,2000000000,4000000000,8000000000,16000000000].filter((X)=>X<this.maxSteps*0.97),Z=-1e9;$.textAlign="center";for(let X of Q){let K=this.xOf(J,X);if(K-Z<52||K<J.x+16||K>J.x+J.w-100)continue;$.fillText(z6(X),K,J.y+J.h+14),Z=K}$.textAlign="right",$.fillText(`${z6(this.maxSteps)} steps`,J.x+J.w,J.y+J.h+14),$.textAlign="left"}markers($,J,Q,Z=[]){let X=J.exams;if(!Q.lane){for(let Y of this.milestones){let W=this.xOf(Q,X[Y.exam]?.steps??0);$.globalAlpha=Y.exam<=this.exam?0.95:0.35,$.fillStyle=this.kindColor(Y.kind),$.beginPath(),$.moveTo(W,Q.y+Q.h+1),$.lineTo(W+4,Q.y+Q.h+7),$.lineTo(W-4,Q.y+Q.h+7),$.fill()}$.globalAlpha=1}let K=(Y,W,G)=>{let H=this.xOf(Q,X[Y]?.steps??0);$.strokeStyle=W,$.setLineDash(G),$.beginPath(),$.moveTo(H,Q.y),$.lineTo(H,Q.y+Q.h),$.stroke(),$.setLineDash([]);for(let[U,q]of Z){let V=U[Y];if(V===null||V===void 0)continue;$.fillStyle=q,$.beginPath(),$.arc(H,Q.y+Q.h-V*Q.h,3,0,Math.PI*2),$.fill(),$.strokeStyle="#101713",$.lineWidth=1.5,$.stroke(),$.lineWidth=1}};if($.lineWidth=1,K(this.exam,"rgba(255,255,255,0.85)",[3,3]),this.hover!==null&&this.hover!==this.exam)K(this.hover,"rgba(181,215,180,0.6)",[])}path($,J,Q,Z,{color:X,width:K=1.6,alpha:Y=1,dash:W=[],fill:G=null}){let H=[];Z.forEach((V,F)=>{if(V!==null)H.push([this.xOf(Q,J.exams[F]?.steps??0),Q.y+Q.h-Math.min(Math.max(V,0),1)*Q.h])});let U=H[0],q=H.at(-1);if(!U||!q)return;if($.globalAlpha=Y,G){$.fillStyle=G,$.beginPath(),$.moveTo(U[0],Q.y+Q.h);for(let[V,F]of H)$.lineTo(V,F);$.lineTo(q[0],Q.y+Q.h),$.closePath(),$.fill()}$.strokeStyle=X,$.lineWidth=K,$.setLineDash(W),$.lineJoin="round",$.beginPath(),H.forEach(([V,F],M)=>M?$.lineTo(V,F):$.moveTo(V,F)),$.stroke(),$.setLineDash([]),$.globalAlpha=1}lane($,J,Q){let Z=[-1e9,-1e9];this.badges=[],this.milestones.forEach((X,K)=>{let Y=this.xOf(Q,J.exams[X.exam]?.steps??0),W=Z.findIndex((q)=>Y-q>=19);if(W<0)W=(Z[0]??0)<=(Z[1]??0)?0:1;Z[W]=Y;let G=Q.y-13-W*19,H=this.kindColor(X.kind),U=X.exam<=this.exam||X.exam===this.hover;$.globalAlpha=U?0.6:0.2,$.strokeStyle=H,$.beginPath(),$.moveTo(Y,G+8),$.lineTo(Y,Q.y),$.stroke(),$.globalAlpha=U?1:0.32,$.fillStyle=H,$.beginPath(),$.arc(Y,G,X.exam===this.hover?9.5:8,0,Math.PI*2),$.fill(),$.fillStyle="#101713",$.font=`600 9px ${P8}`,$.textAlign="center",$.fillText(String(K+1),Y,G+3),$.textAlign="left",$.globalAlpha=1,this.badges.push({x:Y,y:G,exam:X.exam})})}drawSkill($,J,Q,Z){let X={x:40,y:48,w:Q-52,h:Z-72,lane:!0};if(this.cells.push(X),this.lane($,J,X),this.grid($,X,[0,0.25,0.5,0.75,1],(Y)=>Y===0.25||Y===0.75?"":r1(Y)),this.curriculum)this.path($,J,X,J.exams.map((Y)=>Y.difficulty),{color:"rgba(181,215,180,0.35)",width:1,dash:[2,3],fill:"rgba(181,215,180,0.06)"});let K=[];J.scenarios.forEach((Y,W)=>{if(this.hidden.skill.has(Y.key))return;let G=C4(W),H=L4(J.exams.map((q)=>q.stats[Y.key]?.[this.words.stat]??0),this.smooth),U=this.highlight?this.highlight===Y.key:W===this.focus;this.path($,J,X,H,{color:G,width:U?2.6:1.4,alpha:this.highlight&&!U?0.25:U?1:0.7,dash:Y.in_training?[]:[4,3]}),K.push([H,G])}),this.stepAxis($,X),this.markers($,J,X,K)}drawOutcomes($,J,Q,Z){let X=J.scenario(this.focus).key,K={x:40,y:48,w:Q-52,h:Z-72,lane:!0};this.cells.push(K),this.lane($,J,K);let Y=this.config.outcomes.filter((U)=>!this.hidden.outcomes.has(U.key)),W=Y.map((U)=>L4(J.exams.map((q)=>q.stats[X]?.[`rate_${U.key}`]??0),this.smooth)),G=J.exams,H=G.map(()=>0);Y.forEach((U,q)=>{let V=W[q]??[],F=H.map((N,D)=>N+(V[D]??0));$.globalAlpha=this.highlight&&this.highlight!==U.key?0.25:0.88,$.fillStyle=U.color,$.beginPath(),G.forEach((N,D)=>{let C=this.xOf(K,N.steps),R=K.y+K.h-Math.min(F[D]??0,1)*K.h;if(D)$.lineTo(C,R);else $.moveTo(C,R)});for(let N=G.length-1;N>=0;N--)$.lineTo(this.xOf(K,G[N]?.steps??0),K.y+K.h-Math.min(H[N]??0,1)*K.h);$.closePath(),$.fill(),$.globalAlpha=1;let M=-1,z=0;if(G.forEach((N,D)=>{let C=V[D]??0,R=this.xOf(K,N.steps);if(C>M&&R>K.x+30&&R<K.x+K.w-90)M=C,z=D}),M*K.h>16)$.fillStyle="rgba(16,23,19,0.85)",$.font=`500 11px ${f7}`,$.fillText(U.title,this.xOf(K,G[z]?.steps??0)-20,K.y+K.h-((H[z]??0)+M/2)*K.h+4);H=F}),this.grid($,K,[0,0.25,0.5,0.75,1],(U)=>U===0.25||U===0.75?"":r1(U)),this.stepAxis($,K),this.markers($,J,K)}drawStrategy($,J,Q,Z){let X=J.scenario(this.focus).key,K=this.config.metrics.filter((V)=>!this.hidden.strategy.has(V.key));if(!K.length){$.fillStyle="rgba(255,255,255,0.5)",$.font=`12px ${f7}`,$.fillText("Switch a measure on in the legend.",20,30);return}let Y=Math.min(K.length,3),W=Math.ceil(K.length/Y),G=26,H=18,U=(Q-12-G*(Y-1))/Y,q=(Z-6-H*(W-1))/W;K.forEach((V,F)=>{let M={x:F%Y*(U+G)+6,y:Math.floor(F/Y)*(q+H)+30,w:U-6,h:q-44};this.cells.push(M);let z=J.exams.map((R)=>R.stats[X]?.[V.key]??null),N=Math.max(...z.filter((R)=>R!==null),0.000001)*1.12,D=L4(z,this.smooth).map((R)=>R===null?null:R/N);$.globalAlpha=this.highlight&&this.highlight!==V.key?0.3:1,$.font=`500 12px ${f7}`,$.fillStyle="rgba(255,255,255,0.88)",$.fillText(V.title,M.x,M.y-16);let C=z[this.hover??this.exam];if($.font=`500 12px ${P8}`,$.fillStyle=V.color,$.textAlign="right",$.fillText(C!==null&&C!==void 0?V.format(C):"–",M.x+M.w,M.y-16),$.textAlign="left",V.better)$.font=`10px ${f7}`,$.fillStyle="rgba(255,255,255,0.38)",$.fillText(V.better,M.x,M.y-4);this.grid($,M,[0,0.5,1]),this.path($,J,M,D,{color:V.color,width:1.8,fill:`${V.color}1f`}),$.font=`10px ${P8}`,$.fillStyle="rgba(255,255,255,0.35)",$.fillText(V.format(N/1.12),M.x+2,M.y+10),$.globalAlpha=1,this.markers($,J,M,[[D,V.color]])})}onMove($){let J=this.run;if(!J)return;let Q=this.canvas.getBoundingClientRect(),Z=$.clientX-Q.left,X=$.clientY-Q.top,K=this.cells.find((U)=>Z>=U.x-8&&Z<=U.x+U.w+8&&X>=U.y-30&&X<=U.y+U.h+20)??this.cells[0];if(!K)return;let Y=Math.min(Math.max((Z-K.x)/K.w,0),1),W=Y*Y*this.maxSteps,G=0;J.exams.forEach((U,q)=>{if(Math.abs(U.steps-W)<Math.abs((J.exams[G]?.steps??0)-W))G=q});let H=K.lane?this.badges.find((U)=>Math.hypot(U.x-Z,U.y-X)<10):void 0;if(H)G=H.exam;if(G!==this.hover)this.hover=G,this.draw();this.showTip(J,G,Z,X,Q.width)}showTip($,J,Q,Z,X){let K=$.exam(J),Y=(U,q,V)=>`<div class="tr"><em style="background:${U}"></em><span>${q}</span><b>${V}</b></div>`,W="";if(this.view==="skill"){if(W=$.scenarios.map((U,q)=>({s:U,k:q,v:K.stats[U.key]?.[this.words.stat]??0})).filter(({s:U})=>!this.hidden.skill.has(U.key)).sort((U,q)=>q.v-U.v).map(({s:U,k:q,v:V})=>Y(C4(q),U.title,r1(V))).join(""),this.curriculum)W+=Y("rgba(181,215,180,0.4)","Curriculum",r1(K.difficulty))}else if(this.view==="outcomes"){let U=this.focusStats($,J);W=this.config.outcomes.filter((q)=>!this.hidden.outcomes.has(q.key)).map((q)=>Y(q.color,q.title,r1(U[`rate_${q.key}`]??0))).join("")}else{let U=this.focusStats($,J);W=this.config.metrics.filter((q)=>!this.hidden.strategy.has(q.key)).map((q)=>Y(q.color,q.title,U[q.key]!==void 0?q.format(U[q.key]??0):"–")).join(""),W+=Y("#b5d7b4",this.words.title,r1(U[this.words.stat]??0))}let G=this.milestones.map((U,q)=>({m:U,n:q})).filter(({m:U})=>U.exam===J).map(({m:U,n:q})=>`<div class="tm" style="--c:${this.kindColor(U.kind)}"><b>${q+1}</b><span>${U.title}<i>${U.detail}</i></span></div>`).join("");this.tip.innerHTML=`<div class="th"><b>Checkpoint ${J+1}</b><span>${z6(K.steps)} steps · ${e1(K.seconds)}</span></div>`+G+W+`<div class="tf">${J===this.exam?"Shown in 3D now":"Click to watch this checkpoint"}</div>`,this.tip.classList.add("show");let H=this.tip.offsetWidth;this.tip.style.left=`${Q+16+H>X?Q-H-16:Q+16}px`,this.tip.style.top=`${Math.max(4,Z-40)}px`}}class k4{kinds;onSeek;words;slider=Z0("exam",HTMLInputElement);marks=Z0("marks");list=Z0("milestone-list");count=Z0("ms-count");checkpoint=Z0("checkpoint");score=Z0("exam-score");constructor($,J,Q=L6){this.kinds=$;this.onSeek=J;this.words=Q;this.slider.oninput=()=>J(Number(this.slider.value))}color($){return this.kinds[$.kind]?.color??"var(--warn)"}load($,J){this.slider.max=String($.exams.length-1);let Q=$.exams.length;this.marks.innerHTML=J.map((Z,X)=>`<button class="mark" style="left:${100*Z.exam/Math.max(Q-1,1)}%;background:${this.color(Z)}" data-exam="${Z.exam}" title="${X+1}. ${Z.title}: ${Z.detail}"></button>`).join(""),this.list.innerHTML=J.length?J.map((Z,X)=>`<li data-exam="${Z.exam}" style="--c:${this.color(Z)}"><span><em>${X+1}</em>${z6($.exams[Z.exam]?.steps??0)}</span><b>${Z.title}</b><i>${Z.detail}</i></li>`).join(""):"<li><i>No milestones yet: the model is still learning.</i></li>";for(let Z of document.querySelectorAll("#marks [data-exam], #milestone-list [data-exam]"))Z.onclick=()=>this.onSeek(Number(Z.dataset.exam))}show($,J,Q,Z){this.slider.value=String(J);let X=$.exam(J);this.checkpoint.innerHTML=`<b>Checkpoint ${J+1}</b> / ${$.exams.length} · ${z6(X.steps)} steps · `+`${e1(X.seconds)} of training · curriculum ${(100*X.difficulty).toFixed(0)}%`;let K=X.stats[$.scenario(Q).key]??{};this.score.textContent=`${Math.round(100*(K[this.words.stat]??0))}% of ${$.index.seeds} exam attempts ${this.words.attemptsDo}`;let Y=Z.filter((G)=>G.exam<=J),W=Y.at(-1);for(let G of this.list.querySelectorAll("li[data-exam]"))G.classList.toggle("ahead",Number(G.dataset.exam)>J),G.classList.toggle("now",W!==void 0&&Number(G.dataset.exam)===W.exam);for(let G of this.marks.querySelectorAll(".mark"))G.classList.toggle("ahead",Number(G.dataset.exam)>J);this.count.textContent=Z.length?`${Y.length} / ${Z.length} reached`:""}}var a5=($)=>{let J=Math.abs($);return J>=100?$.toFixed(0):J>=10?$.toFixed(1):$.toFixed(2)};function bQ($,J){return $.find(([Q])=>J<Q)?.[1]??$.at(-1)?.[1]??""}function vG($){if($.unit==="deg"&&$.hi>=360)return[0,360];let J=Math.min($.lo,$.nominal,$.easy),Q=Math.max($.hi,$.nominal,$.easy);if(J===Q)return[J*0.5,Q*1.5||1];let Z=Q-J;if(J<0&&Q>0){let X=Math.max(-J,Q)*1.25;return[-X,X]}return[J>=0?Math.max(0,J-Z*0.25):J-Z*0.25,Q+Z*0.5]}var fG=($)=>`
  <svg class="dial" data-dial="${$}" viewBox="-32 -32 64 64" aria-label="Drag to set the direction">
    <circle r="29" class="ring" />
    ${[0,90,180,270].map((J)=>`<line class="tick" x1="0" y1="-29" x2="0" y2="-25" transform="rotate(${J})" />`).join("")}
    <g class="ship"><path d="M -4 7 L -4 -5 L 0 -9 L 4 -5 L 4 7 Z" /></g>
    <g class="arrow"><line x1="0" y1="10" x2="0" y2="-20" /><path d="M -5 -15 L 0 -23 L 5 -15 Z" /></g>
  </svg>`;class w4{root;table;values;vocabulary;hooks;byName;paired;view=0;constructor($,J,Q,Z,X){this.root=$;this.table=J;this.values=Q;this.vocabulary=Z;this.hooks=X;this.byName=new Map(J.map((K)=>[K.name,K])),this.paired=new Set(Object.values(Z.compasses).map((K)=>K.magnitude)),this.render()}value($){return this.values[$]??0}formatParam($,J){let Q=this.vocabulary,Z=Q.words[$.name];if(Z)return`${bQ(Z,J)}${$.unit==="0-1"?"":` · ${a5(J)} ${$.unit}`}`;if(Q.percent.has($.name))return`${Math.round(J*100)}%`;let X=Q.formats?.[$.name];if(X)return X(J);if($.unit==="kg")return`${(J/1000).toFixed(1)} t`;if($.unit==="N")return`${(J/1000).toFixed(J>=1e5?0:1)} kN`;if($.unit==="N/m")return`${(J/1000).toFixed(0)} kN/m`;if($.unit==="N·s/m")return`${(J/1000).toFixed(0)} kN·s/m`;if($.unit==="x")return`×${J.toFixed(2)}`;if($.unit==="-")return a5(J);return`${a5(J)} ${$.unit}`}render(){let $=new Map;for(let Q of this.table)$.set(Q.group,[...$.get(Q.group)??[],Q]);let J=this.root.querySelector("details")?new Set(Array.from(this.root.querySelectorAll("details[open]")).map((Q)=>Q.dataset.group)):new Set(this.vocabulary.openGroups);if(this.root.innerHTML=this.vocabulary.groups.filter((Q)=>$.has(Q)).map((Q)=>{let Z=this.vocabulary.compasses,X=[...$.get(Q)??[]].sort((Y,W)=>Number(!!Z[W.name])-Number(!!Z[Y.name])),K=Q==="planet"&&this.vocabulary.planets?this.planetRow():X.map((Y)=>this.row(Y)).join("");return`<details data-group="${Q}" ${J.has(Q)?"open":""}><summary>${Q}</summary>${K}</details>`}).join(""),this.table.some((Q)=>Q.train))this.root.insertAdjacentHTML("afterbegin",`<div class="trained-legend">
          <span title="Conditions real boosters fly in"><span class="swatch"></span>Realistic</span>
          <span title="No real mission would try this"><span class="swatch beyond"></span>Beyond real limits</span>
        </div>`);this.wire(),this.refresh()}head($,J){let Q=this.hooks.nextLaunch(J)?'<i title="Applies at the next launch">⟲</i>':"";return`<div class="ctl-head"><span class="name">${$}${Q}</span><span class="val" data-val="${J}"></span></div>`}slider($){let[J,Q]=vG($),Z=J<0&&Q>0?"bipolar":"",X=(G)=>Math.min(Math.max((G-J)/(Q-J),0),1),[K=J,Y=Q]=$.train??[],W=$.train?` style="--t0:${X(K).toFixed(4)};--t1:${X(Y).toFixed(4)}"`:"";return`<input type="range" class="${Z}${$.train?" zoned":""}"${W} min="${J}" max="${Q}" step="${(Q-J)/400}" value="${this.value($.name)}" data-param="${$.name}" />`}untrained($,J){if(!$.train)return!1;let[Q=$.lo,Z=$.hi]=$.train,X=Math.max(Math.abs(Z-Q),Math.abs($.hi-$.lo),0.000000001)*0.005;return J<Q-X||J>Z+X}row($){let J=this.vocabulary;if(this.paired.has($.name)||$.name==="gravity"&&J.planets)return"";let Q=J.compasses[$.name];if(Q){let X=this.byName.get(Q.magnitude);if(!X)return"";return`<div class="ctl compass-row" title="${$.help}. Drag the compass; it turns with the camera, so the arrow points the real way on screen.">
        ${fG($.name)}
        <div class="compass-side">${this.head(Q.title,Q.magnitude)}${this.slider(X)}<div class="sub" data-sub="${$.name}"></div></div>
      </div>`}let Z=J.titles[$.name]??$.name.replaceAll("_"," ");if($.unit==="count"){let X=[];for(let Y=Math.min($.lo,$.nominal);Y<=Math.max($.hi,$.nominal);Y++)X.push(Y);let K=J.notes?.[$.name];return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}
        <div class="segmented" data-param="${$.name}">${X.map((Y)=>`<button data-value="${Y}">${Y}</button>`).join("")}</div>${K?`<div class="sub">${K}</div>`:""}</div>`}return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}${this.slider($)}</div>`}planetRow(){let $=this.vocabulary.planets??{},J=["air_density","scale_height"].map((Q)=>this.byName.get(Q)).filter((Q)=>!!Q);return`<div class="ctl" title="Gravity and air of the world it lands on">${this.head("Planet","gravity")}
      <div class="segmented" data-planet>${Object.keys($).map((Q)=>`<button data-value="${Q}">${Q}</button>`).join("")}</div></div>
      ${J.map((Q)=>this.row(Q)).join("")}`}wire(){for(let $ of this.root.querySelectorAll("input[type=range]"))$.oninput=()=>this.set($.dataset.param??"",Number($.value));for(let $ of this.root.querySelectorAll(".segmented[data-param] button"))$.onclick=()=>{this.set($.parentElement?.dataset.param??"",Number($.dataset.value)),$.blur()};for(let $ of this.root.querySelectorAll("[data-planet] button"))$.onclick=()=>{for(let[J,Q]of Object.entries(this.vocabulary.planets?.[$.dataset.value??""]??{}))this.set(J,Q);this.render(),$.blur()};for(let $ of this.root.querySelectorAll("svg.dial")){let J=$.dataset.dial??"",Q=(Z)=>{let X=$.getBoundingClientRect(),K=Z.clientX-(X.left+X.width/2),Y=Z.clientY-(X.top+X.height/2);if(Math.hypot(K,Y)<3)return;let W=Math.atan2(-K,-Y)*180/Math.PI;this.set(J,(Math.round(W+this.view)%360+360)%360)};$.onpointerdown=(Z)=>{$.setPointerCapture(Z.pointerId),$.classList.add("dragging"),Q(Z),$.onpointermove=Q},$.onpointerup=()=>{$.onpointermove=null,$.classList.remove("dragging")}}}set($,J){if(!$)return;this.values[$]=J,this.refresh(),this.hooks.onChange($)}refresh(){let $=this.vocabulary;for(let Q of this.root.querySelectorAll("[data-val]")){let Z=this.byName.get(Q.dataset.val??"");if(!Z)continue;Q.textContent=Z.name==="gravity"?`${this.value("gravity").toFixed(2)} m/s²`:this.paired.has(Z.name)?`${a5(this.value(Z.name))} ${Z.unit}`:this.formatParam(Z,this.value(Z.name));let X=this.untrained(Z,this.value(Z.name));Q.classList.toggle("untrained",X),Q.title=X&&Z.train?`Beyond real limits (realistic: ${a5(Z.train[0]??Z.lo)} to ${a5(Z.train[1]??Z.hi)} ${Z.unit})`:""}for(let Q of this.root.querySelectorAll("input[type=range]")){let Z=this.byName.get(Q.dataset.param??"");if(document.activeElement!==Q)Q.value=String(this.value(Q.dataset.param??""));Q.classList.toggle("beyond",!!Z&&this.untrained(Z,this.value(Z.name)))}for(let Q of this.root.querySelectorAll(".segmented[data-param]")){let Z=this.byName.get(Q.dataset.param??"");for(let X of Q.querySelectorAll("button"))X.classList.toggle("on",Number(X.dataset.value)===this.value(Q.dataset.param??"")),X.classList.toggle("untrained",!!Z&&this.untrained(Z,Number(X.dataset.value)))}let J=Object.entries($.planets??{}).find(([,Q])=>Math.abs((Q.gravity??0)-this.value("gravity"))<0.05)?.[0];for(let Q of this.root.querySelectorAll("[data-planet] button"))Q.classList.toggle("on",Q.dataset.value===J);for(let[Q,Z]of Object.entries($.compasses)){let X=this.root.querySelector(`[data-sub="${Q}"]`);if(!X)continue;let K=this.value(Q)+180,Y=bQ($.words[Z.magnitude]??[],this.value(Z.magnitude)),W=this.value(Z.magnitude)<0.05;X.textContent=W?Y:Z.from?`${Y} from ${$.sideOf(K)}`:`${Y}, rolling in from ${$.sideOf(K)}`}this.turn(this.view,!0)}turn($,J=!1){if(!J&&Math.abs($-this.view)<0.2)return;this.view=$;for(let Q of this.root.querySelectorAll("svg.dial")){let Z=Q.dataset.dial??"",X=this.vocabulary.compasses[Z],K=X?this.byName.get(X.magnitude):void 0;if(!X||!K)continue;let Y=Math.min(this.value(X.magnitude)/Math.max(K.hi,0.000001),1);Q.querySelector(".ship")?.setAttribute("transform",`rotate(${$})`),Q.querySelector(".arrow")?.setAttribute("transform",`rotate(${$-this.value(Z)}) scale(${0.55+0.45*Y})`),Q.classList.toggle("still",Y<0.02)}}}var hG=99,vQ=0.75;class I4{mission;params;services;cameras;landing;model;learning;timeline;supercutView;live;controls=null;mode="watch";run=null;exam=0;scenario=0;attempt=0;t=0;playing=!0;speed=1;flight=null;milestones=[];ghostsOn=!1;ghosts=[];frame={};ghostFrame={};prev=null;lastIndex=-1;happened=new Set;endHold=0;fired=!1;autoRestart=!1;confidence=null;plan=null;lastBoom=0;labelLandedAt=0;elapsed=0;clock=new T8;worldTimer=null;success;constructor($,J,Q){this.mission=$;this.params=J;this.services=Q;let{stage:Z,environment:X,effects:K,sound:Y,keyboard:W,help:G}=Q;this.success=$.success??L6,this.landing=$.createSite(X),this.model=$.createVehicle(X.root),K.setSurface((U)=>this.landing.surfaceAt(U)),X.onLightning=(U)=>Y.thunder(U);let H={vehicle:(U)=>this.model.group.getWorldPosition(U),swarm:()=>this.ghosts.filter((U)=>U.model.group.visible).map((U)=>U.model.group.getWorldPosition(new _)),site:(U)=>this.landing.anchor(U),floor:()=>this.landing.floor(),shake:()=>K.shake};this.cameras=new V4(Z.camera,Z.canvas,W,H,G,$.siteCameras),this.learning=new A4({...$.learning,kinds:$.milestones.kinds,success:this.success},(U)=>void this.setExam(U)),this.timeline=new k4($.milestones.kinds,(U)=>void this.setExam(U),this.success),this.supercutView=new _4($.tallies,$.brand),this.live=new E4($.simulator,J.values()),Z.onResize(()=>this.learning.draw()),this.wire(),this.cameras.set("drone",!0)}async start(){let $=Z0("loading"),J=new URLSearchParams(location.search),Q=await this.services.runs.list(),Z=Q.find((W)=>W.name===J.get("run")),X=J.has("runs")?Q:[Z??Q.find((W)=>W.best)??Q[0]].filter((W)=>W!==void 0),K=Z0("run",HTMLSelectElement);K.innerHTML=X.map((W)=>`<option value="${W.name}">${W.name} · ${W.exams} exams</option>`).join(""),K.style.display=X.length>1?"":"none";let Y=X[0];if(!Y){$.textContent="No runs yet. Fetch one with `bun run fetch NAME`, then reload.";return}K.value=Y.name,K.onchange=()=>{this.loadRun(K.value),K.blur()},this.animate(),await this.loadRun(Y.name)}pickable($){return $.scenarios.map((J,Q)=>[Q,J.title]).filter(([J])=>!this.mission.hiddenScenarios.has($.scenario(J).key))}async loadRun($){let J=Z0("loading");J.style.display="flex",J.textContent=`Loading ${$}…`;let Q=await this.services.runs.open($);this.run=Q,Z0("scenario",HTMLSelectElement).innerHTML=this.pickable(Q).map(([X,K])=>`<option value="${X}">${K}</option>`).join(""),this.milestones=e4(Q,this.mission.milestones.book,Object.keys(this.mission.milestones.kinds),this.success.stat);let Z=Q.bestExam;Z0("model-facts").textContent=`${M6($8.pilotParameters(Q.index.policy_layout))}-parameter neural pilot · `+`~${M6(m8(Q,Z,this.mission.simulator.controlDt))} practice flights · ${e1(Q.exam(Z).seconds)} on one GPU`,this.timeline.load(Q,this.milestones),this.scenario=0,await Q.loadScenario(0),await this.setExam(0),await this.setScenario(0),J.style.display="none",Q.warmUp()}async setExam($){let J=this.run;if(!J)return;if(this.exam=Math.max(0,Math.min(J.exams.length-1,$)),this.flight=await J.flightsOf(this.exam),this.restart(),this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.mode==="watch"){let Q=this.milestones.map((Z,X)=>({milestone:Z,number:X+1})).filter(({milestone:Z})=>Z.exam===this.exam);this.services.announcer.milestones(Q,this.milestones.length,this.mission.milestones.kinds)}if(this.ghostsOn)await this.buildGhosts();if(this.mode==="test")await this.loadPolicy()}scenarioParams(){return this.run?.scenario(this.scenario).params??{}}async setScenario($){let J=this.run;if(!J)return;await J.loadScenario($),this.scenario=$,Z0("scenario",HTMLSelectElement).value=String($);let Q=J.scenario($);this.configureWorld(Q.params);let Z=this.mission.comHeight(null,Q.params);this.model.setComHeight(Z);for(let X of this.ghosts)X.model.setComHeight(Z);Z0("scenario-tag").textContent=Q.in_training?"":"NEVER TRAINED ON",this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.restart()}configureWorld($){this.services.environment.configure(this.mission.look($)),this.landing.configure($)}restart(){if(this.mode==="test"){this.launch();return}this.restartVisuals()}restartVisuals(){let{effects:$,exhaust:J,announcer:Q}=this.services;if(this.t=0,this.landing.resetEffects(),this.endHold=0,this.fired=!1,this.lastIndex=-1,this.happened=new Set,$.clear(),J.clear(),this.model.group.visible=!0,this.model.reset(),Q.clear(),this.prev=null,this.flight&&this.run&&this.mode!=="test")this.confidence=this.run.series(this.flight,this.scenario,this.attempt,"confidence");if(this.plan)this.resetSupercut()}async setMode($){let J=this.mode==="supercut";this.mode=$;for(let Q of["watch","test","supercut"])document.body.classList.toggle(Q,Q===$);for(let Q of b7("[data-mode]"))Q.classList.toggle("on",Q.dataset.mode===$);if(Z0("charts").classList.remove("open"),Z0("charts-toggle").classList.remove("on"),$!=="test")this.live.stop();if($==="supercut"){await this.buildSupercut();return}if(J)this.plan=null,this.cameras.setSwarmShot(!1),await this.setExam(this.exam),await this.buildGhosts();if($==="test")this.fillPilots(!0),this.applyPreset(this.scenario),await this.loadPolicy(),this.launch();else await this.setScenario(this.scenario)}fillPilots($){let J=this.run;if(!J)return;let Q=J.exams.length-1,Z=J.bestExam,X=(W)=>W===Z?"Best model":W===Q?"Final checkpoint":`Checkpoint ${W+1}`,K=Z0("pilot",HTMLSelectElement);if(K.innerHTML=J.exams.map((W,G)=>({e:W,i:G})).filter(({i:W})=>!J.packed||W===Z).reverse().map(({e:W,i:G})=>`<option value="${G}">${X(G)} · ${z6(W.steps)} steps</option>`).join(""),$)this.exam=Z;let Y=K.closest("label");if(Y)Y.style.display=J.packed?"none":"";K.value=String(this.exam)}async loadPolicy(){let $=this.run;if(!$)return;let J=await fetch($.policyUrl(this.exam));if(!J.ok)throw Error(`Cannot load the model: ${J.status}`);this.live.policy=$8.fromBuffer(await J.arrayBuffer(),$.index.policy_layout),Z0("pilot",HTMLSelectElement).value=String(this.exam)}applyPreset($){let J=this.run;if(!J)return;this.live.params=this.params.values(J.scenario($).params),this.controls=new w4(Z0("sandbox-sliders"),this.params.specs,this.live.params,this.mission.controls,{nextLaunch:(Z)=>this.mission.startOnly.has(Z)||this.params.spec(Z)?.group==="start",onChange:(Z)=>{let X=this.params.spec(Z)?.group??"";if(this.mission.worldGroups.has(X)||Z.startsWith("wind"))this.scheduleWorldUpdate()}});let Q=Z0("sandbox-preset",HTMLSelectElement);Q.innerHTML=this.pickable(J).map(([Z,X])=>`<option value="${Z}">${X}</option>`).join(""),Q.value=String($),this.configureWorld(this.live.params)}scheduleWorldUpdate(){if(this.worldTimer)clearTimeout(this.worldTimer);this.worldTimer=setTimeout(()=>this.configureWorld(this.live.params),150)}launch(){this.live.launch(),this.model.setComHeight(this.mission.comHeight(null,this.live.params)),this.restartVisuals()}clearGhosts(){for(let $ of this.ghosts)$.model.dispose();this.ghosts=[]}async buildGhosts(){this.clearGhosts();let $=this.run;if(!this.ghostsOn||!$)return;let J=Math.min(10,this.exam+1),Q=[...new Set(Array.from({length:J},(X,K)=>Math.round(K/Math.max(J-1,1)*this.exam)))],Z=this.mission.comHeight(null,this.scenarioParams());for(let X of Q){if(X===this.exam)continue;let K=this.exam?X/this.exam:0,Y=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:new N0().setHSL(0.33*K,0.9,0.55)});Y.setComHeight(Z),this.ghosts.push({exam:X,attempt:null,label:null,model:Y,flight:await $.flightsOf(X),ended:!1})}}async buildSupercut($=null){let J=this.run;if(!J)return;let Q=Z0("loading");Q.style.display="flex",Q.textContent="Gathering every attempt…";let Z=await Promise.all(J.exams.map((V,F)=>J.flightsOf(F)));Q.style.display="none";let X=J.bestExam,K=(V)=>B4(J,Z,V,X)!==null,Y=$??J.scenarios.findIndex((V)=>V.key===this.mission.supercutScenario);if(Y<0||!K(Y))Y=this.pickable(J).find(([V])=>K(V))?.[0]??Math.max(Y,0);let W=Z0("supercut-scenario",HTMLSelectElement);W.innerHTML=this.pickable(J).map(([V,F])=>`<option value="${V}" ${K(V)?"":"disabled"}>${F}${K(V)?"":" · no landing yet"}</option>`).join(""),W.value=String(Y);let G=jQ(J,Z,Y,hG);await J.loadScenario(Y),this.scenario=Y,this.attempt=G.hero.attempt,this.exam=G.hero.exam,this.flight=Z[G.hero.exam]??null;let H=J.scenario(Y).params;this.configureWorld(H);let U=this.mission.comHeight(null,H);this.model.setComHeight(U),this.clearGhosts();for(let V of G.others){let F=G.hero.exam>1?V.exam/(G.hero.exam-1):0,M=V.label?new N0().setHSL(0.33,0.55,0.62):new N0().setHSL(0.11*F,0.85,0.55),z=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:M,opacity:V.label?0.8:0.55});z.setComHeight(U);let N=Z[V.exam];if(N)this.ghosts.push({exam:V.exam,attempt:V.attempt,label:V.label??null,model:z,flight:N,ended:!1})}this.plan=G;let q=this.mission.simulator.controlDt;this.supercutView.show(J,G,m8(J,G.hero.exam,q),G.first?m8(J,G.first.exam,q):0,this.trainingTallies(J.exams[G.hero.exam]?.totals)),this.speed=1,Z0("speed",HTMLSelectElement).value="1",this.playing=!0,this.cameras.setSwarmShot(!0),this.restart()}trainingTallies($){if(!$)return null;let J={};for(let Q of this.mission.outcomes)if(Q.tally)J[Q.tally]=(J[Q.tally]??0)+($[Q.name]??0);return J}resetSupercut(){this.supercutView.reset();for(let $ of this.ghosts)$.ended=!1,$.model.group.visible=!0}outcome($){return this.mission.outcomes[Math.round($)]}ghostEnded($,J){let Q=this.outcome(J.outcome);if(!Q)return;this.supercutView.add(Q.tally);let{effects:Z,sound:X}=this.services,K=$.model.group.getWorldPosition(new _),Y=performance.now(),W=this.services.stage.camera.position.distanceTo(K);if(Q.effect==="splash"){if(Z.splash(new _(K.x,0.5,K.z),0.35),Y-this.lastBoom>220)X.splash(W*1.5,vQ)}else if(Q.effect!=="none"){if(Z.explode(K,new _(J.vx,J.vz,-J.vy),0.3,0.03),Y-this.lastBoom>220)X.explosion(W*1.5,vQ)}if(this.lastBoom=Y,$.label&&Q.name===this.success.outcome)this.services.announcer.callout($.label,"good"),this.labelLandedAt=Y}async startRecording($){let{recorder:J,sound:Q}=this.services;if(J.active||!this.run)return;let Z=this.recordOptions();if(Z.sound&&!Q.enabled)Z0("sound").click();if(await new Promise((X)=>setTimeout(X,300)),document.body.classList.add("recording"),this.supercutView.status.textContent="Recording… it stops by itself after the landing",J.start($,{audio:Z.sound?Q.recordingStream():null,overlay:Z.titles?this.supercutView.overlay:()=>{return},filename:`${this.mission.brand.split("/").pop()?.trim().toLowerCase()??"video"}-${this.run.name}-${this.run.scenario(this.scenario).key}`,scale:Z.scale}),Z.camera==="auto")this.cameras.setAutoCut(!0);else this.cameras.set(Z.camera);this.playing=!0,this.restart()}recordOptions(){return{camera:Z0("rec-camera",HTMLSelectElement).value,scale:Z0("rec-quality",HTMLSelectElement).value==="2"?2:1,titles:Z0("rec-titles",HTMLInputElement).checked,sound:Z0("rec-sound",HTMLInputElement).checked}}wireRecordOptions(){Z0("rec-landscape").insertAdjacentHTML("afterend",'<button id="rec-square" title="1080×1080 for Instagram and X feeds">● Record 1:1</button>');let $=["drone","site","far","bird"].map((Z)=>`<option value="${Z}">${Z==="drone"?"Wide, every attempt":this.cameras.label(Z)}</option>`);this.supercutView.status.insertAdjacentHTML("beforebegin",`<div id="rec-options">
        <label title="Cut between the cameras by itself like a broadcast, or keep one camera throughout">Camera<select id="rec-camera"><option value="auto">Auto-cut</option>${$.join("")}</select></label>
        <label title="1080p, or 4K (each side doubled; larger files)">Quality<select id="rec-quality"><option value="1">1080p</option><option value="2">4K</option></select></label>
        <label><input type="checkbox" id="rec-titles" />Titles</label>
        <label><input type="checkbox" id="rec-sound" />Sound</label>
      </div>`);let J=[["rec-camera","value","auto"],["rec-quality","value","1"],["rec-titles","checked","1"],["rec-sound","checked","1"]],Q=()=>{let Z=this.recordOptions(),X=[Z.sound?"sound":"",Z.titles?"titles":""].filter(Boolean).join(" and ");this.supercutView.status.textContent=`Records from the start to the landing${X?`, with ${X}`:""}.`};for(let[Z,X,K]of J){let Y=Z0(Z),W=j6.get(`hoverslam.${Z}`)??K;if(X==="checked")Y.checked=W==="1";else if([...Y.options].some((G)=>G.value===W))Y.value=W;Y.onchange=()=>{j6.set(`hoverslam.${Z}`,X==="checked"?Y.checked?"1":"0":Y.value),Q(),Y.blur()}}Q(),Z0("rec-square").onclick=()=>void this.startRecording("square")}async finishRecording(){let $=await this.services.recorder.stop();if(this.cameras.setAutoCut(!1),document.body.classList.remove("recording"),$)this.supercutView.status.textContent=`Saved ${$.name} · ${$.seconds.toFixed(0)} s · ${($.blob.size/1e6).toFixed(1)} MB`}wire(){let{sound:$}=this.services,J=Z0("play"),Q=()=>{this.playing=!this.playing,J.textContent=this.playing?"❚❚":"▶"};J.onclick=Q,Z0("restart").onclick=()=>this.restart();let Z=Z0("scenario",HTMLSelectElement);Z.onchange=()=>{this.setScenario(Number(Z.value)),Z.blur()};let X=Z0("attempt",HTMLSelectElement);X.onchange=()=>{this.attempt=Number(X.value),this.restart()};let K=Z0("speed",HTMLSelectElement);K.onchange=()=>{this.speed=Number(K.value)};let Y=Z0("ghosts",HTMLInputElement);Y.onchange=async()=>{this.ghostsOn=Y.checked,await this.buildGhosts(),this.restart()};let W=Z0("charts"),G=Z0("charts-toggle");G.onclick=()=>{W.classList.toggle("open"),G.classList.toggle("on",W.classList.contains("open")),setTimeout(()=>this.learning.draw(),380)};for(let F of b7("[data-mode]"))F.onclick=()=>void this.setMode(F.dataset.mode??"watch");let H=Z0("supercut-scenario",HTMLSelectElement);H.onchange=()=>{this.buildSupercut(Number(H.value)),H.blur()},Z0("rec-vertical").onclick=()=>void this.startRecording("vertical"),Z0("rec-landscape").onclick=()=>void this.startRecording("landscape"),this.wireRecordOptions();let U=Z0("pilot",HTMLSelectElement);U.onchange=async()=>{await this.setExam(Number(U.value)),this.launch(),U.blur()},Z0("sandbox-launch").onclick=()=>this.launch();let q=Z0("sandbox-preset",HTMLSelectElement);q.onchange=()=>{this.applyPreset(Number(q.value)),q.blur()},window.addEventListener("keydown",(F)=>{if(i5(F))return;let M=y7[Number(F.key)-1];if(/^[1-9]$/.test(F.key)&&M)this.cameras.set(M);if(F.code==="KeyF"&&this.cameras.mode==="free")this.cameras.faceVehicle();if(F.key===" ")F.preventDefault(),Q();if(F.key==="ArrowRight"&&this.mode!=="test")this.setExam(this.exam+1);if(F.key==="ArrowLeft"&&this.mode!=="test")this.setExam(this.exam-1);if(F.key==="r")this.restart();if(F.key==="g")Y.checked=!Y.checked,Y.dispatchEvent(new Event("change"))});let V=Z0("sound");V.onclick=()=>{if($.enabled)$.stop(),V.textContent="\uD83D\uDD07 Sound";else $.start(),V.textContent="\uD83D\uDD0A Sound";V.classList.toggle("on",$.enabled)},Z0("mix").onclick=()=>Z0("mixer").classList.toggle("open");for(let F of b7("#mixer input"))F.oninput=()=>{$.setVolume(F.dataset.bus,Number(F.value));let M=F.nextElementSibling;if(M)M.textContent=`${Math.round(Number(F.value)*100)}%`}}debug(){return{viewer:this,pose:($,J,Q)=>this.cameras.pose($,J,Q),camera:($)=>this.cameras.set($)}}detectEvents($,J,Q){let{announcer:Z,sound:X}=this.services,K=this.cameras.distanceToVehicle();if(!$){let W=this.mission.attemptStart;if(Z.callout(W.callout),!this.autoRestart)W.sound?.(X,K);this.autoRestart=!1;return}let Y={height:Q,happened:(W)=>this.happened.has(W)};for(let W of this.mission.events){if(W.once&&this.happened.has(W.key))continue;if(!W.happens($,J,Y))continue;if(this.happened.add(W.key),W.callout)Z.callout(W.callout,W.tone??"");W.sound?.(X,K,$,J)}}attemptEnded($){let{effects:J,sound:Q,announcer:Z}=this.services,X=this.outcome($.outcome);if(!X)return;if(this.plan){if(this.supercutView.add(X.tally),X.name===this.success.outcome)this.supercutView.heroLanded(this.t)}Z.showBanner(X.banner,X.tone,this.plan&&X.name===this.success.outcome?this.supercutView.heroDetail():void 0);let K=this.model.group.getWorldPosition(new _),Y=new _($.vx,$.vz,-$.vy),W=this.services.stage.camera.position.distanceTo(K);if(X.effect==="none")return;if(this.model.group.visible=!1,X.effect==="splash")J.splash(new _(K.x,0.5,K.z)),Q.splash(W);else J.explode(X.effect==="explode-low"?K.add(new _(0,-8,0)):K,Y),Q.explosion(W)}animate=()=>{requestAnimationFrame(this.animate);let{stage:$,environment:J,effects:Q,exhaust:Z,sound:X,recorder:K,hud:Y}=this.services,W=Math.min(this.clock.getDelta(),0.05);this.elapsed+=W;let G=this.run;if(!G||!this.flight){$.render();return}if(this.playing)this.t+=W*this.speed;let H=this.mode==="test"&&this.live.active,U=H?this.live.frame(W,this.playing,this.speed):G.frame(this.flight,this.scenario,this.attempt,this.t,this.frame);if(!U){$.render();return}let q=H?this.live.params:this.scenarioParams();if(H)this.confidence=this.live.confidenceSeries;this.model.setComHeight(this.mission.comHeight(U,q));let V=this.mission.readout(U,q);this.landing.update(U,this.elapsed);let F=new _(U.wind_x,U.wind_z,-U.wind_y);J.update(W,this.elapsed,U.t+this.endHold,$.camera.position,F,this.landing.anchor(new _));let M=this.mission.airDensity(U,q);if(this.model.update(U,W,this.elapsed,M,q),J.root.updateMatrixWorld(!0),U.index!==this.lastIndex)this.detectEvents(this.prev,U,V.altitude),this.prev={...U},this.lastIndex=U.index;let z=J.look;if(!U.ended&&this.playing){if(Z.emit(this.model,this.landing,U,W*this.speed,z.mars),Z.puffs(this.model,U)&&Math.random()<0.08)X.rcs(this.cameras.distanceToVehicle())}if(U.ended&&!this.fired)this.fired=!0,this.attemptEnded(U);if(U.ended){this.endHold+=W;let N=this.plan!==null&&this.endHold<25&&(this.ghosts.some((D)=>D.label&&!D.ended)||performance.now()-this.labelLandedAt<4000);if(K.active&&this.endHold>4.5&&!N)this.finishRecording();if(this.endHold>(this.plan?7:5)&&!N)this.autoRestart=!0,this.restart()}if(!H)for(let N of this.ghosts){let D=G.frame(N.flight,this.scenario,N.attempt??this.attempt,this.t,this.ghostFrame);if(!D)continue;N.model.update(D,W,this.elapsed,M,q);let C=this.outcome(D.outcome);if(D.ended&&!N.ended){if(N.ended=!0,this.plan)this.ghostEnded(N,D)}N.model.group.visible=!D.ended||C?.name===this.success.outcome}if(this.playing)this.landing.emitEffects(W*this.speed,Z.smoke);if(Z.update(this.playing?W*this.speed:0,F),Q.update(W,F),this.cameras.update(W),H&&this.controls){let N=this.cameras.headingDegrees();if(N!==null)this.controls.turn(N)}Y.update(U,V,this.confidence),X.update({time:this.elapsed,thrust:U.ended?0:U.thrust,distance:this.cameras.distanceToVehicle(),airspeed:U.ended?0:Math.hypot(U.vx-U.wind_x,U.vy-U.wind_y,U.vz-U.wind_z),windSpeed:Math.hypot(U.wind_x,U.wind_y),rain:z.rain,waveHeight:z.waveHeight,sea:z.sea,storm:z.storm,timeScale:this.playing?this.speed:0}),$.render(),K.capture()}}var pG=`
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  void main() {
    vLocal = position;
    // The camera actually rendering this pass (the main view or the water's mirror), in unit space.
    vCamLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,gG=`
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
`;class T4{exitZ;followed;pivot=new R1;length=0;mesh;uniforms={uScale:{value:new _(1,1,10)},uFlame:{value:10},uTime:{value:0},uThrottle:{value:0},uThin:{value:0},uSpread:{value:0.1},uPress:{value:0},uDiamonds:{value:0},uTrail:{value:1},uSteps:{value:40},uTint:{value:new N0(1,1,1)}};constructor($,J,Q=!1){this.exitZ=$;this.followed=Q;if(J)this.uniforms.uTint.value.lerp(J,0.2),this.uniforms.uSteps.value=28;this.uniforms.uTrail.value=Q?0:1;let Z=new a1(1,1,1,24,1,!1);Z.rotateX(Math.PI/2),Z.translate(0,0,-0.5),this.mesh=new x0(Z,new G1({uniforms:this.uniforms,vertexShader:pG,fragmentShader:gG,transparent:!0,depthWrite:!1,blending:BJ,blendSrc:_J,blendDst:CJ,side:b5})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.pivot.add(this.mesh)}update({thrust:$,airDensity:J,airspeed:Q,time:Z,dim:X=1}){let K=Math.min(Math.max(1-J/1.225,0),1),Y=0.5*J*Q*Q,W=$>0.01?(6+20*$)*(1+1.5*K)/(1+Y/20000):0,G=0.07+0.55*K+0.05*Math.min(Y/20000,2),H=0.3*Math.min(Y/20000,2);if(this.length=W,this.mesh.visible=W>0,W>0){let U=W*(this.followed?1.15:1+0.6*(1-K)),V=(Math.max(1.6560000000000001*(1+H)*1.45,K*(0.46+W*G))*2.4+0.8)*1.2+0.07*W;this.mesh.scale.set(V,V,U),this.mesh.position.set(0,0,this.exitZ),this.uniforms.uScale.value.set(V,V,U),this.uniforms.uFlame.value=W,this.uniforms.uThin.value=K,this.uniforms.uSpread.value=G,this.uniforms.uPress.value=H,this.uniforms.uDiamonds.value=(1-K)*$*(J>0.5?1:0)}this.uniforms.uThrottle.value=(0.4+0.6*$)*(1-0.5*K)*X,this.uniforms.uTime.value=Z}direction($=new _){return $.set(0,0,-1).transformDirection(this.pivot.matrixWorld)}}var h7={vertical:{width:1080,height:1920,label:"9:16"},landscape:{width:1920,height:1080,label:"16:9"},square:{width:1080,height:1080,label:"1:1"}};function mG(){return["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find((J)=>typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(J))??"video/webm"}class P4{stage;session=null;constructor($){this.stage=$;$.onResize(()=>{if(this.session)this.fitPreview(this.session.format)})}get active(){return this.session!==null}start($,{audio:J=null,overlay:Q=()=>{return},filename:Z="recording",scale:X=1}={}){let K=h7[$].width*X,Y=h7[$].height*X,W=document.createElement("canvas");W.width=K,W.height=Y;let G=W.getContext("2d");if(!G)throw Error("No 2D canvas for recording");let{renderer:H,composer:U,camera:q}=this.stage;H.setPixelRatio(1),H.setSize(K,Y,!1),U.setPixelRatio(1),U.setSize(K,Y),q.aspect=K/Y,q.updateProjectionMatrix(),this.fitPreview($);let V=W.captureStream(30);if(J)for(let N of J.getAudioTracks())V.addTrack(N);let F=mG(),M=[],z=new MediaRecorder(V,{mimeType:F,videoBitsPerSecond:X===2?45000000:14000000,audioBitsPerSecond:192000});z.ondataavailable=(N)=>{if(N.data.size)M.push(N.data)},z.start(250),this.session={format:$,scale:X,canvas:W,ctx:G,overlay:Q,filename:Z,media:z,mime:F,chunks:M,startedAt:performance.now()}}fitPreview($){let{width:J,height:Q}=h7[$],Z=Math.min(window.innerWidth/J,window.innerHeight/Q),X=this.stage.canvas;X.style.width=`${J*Z}px`,X.style.height=`${Q*Z}px`,X.style.left=`${(window.innerWidth-J*Z)/2}px`,X.style.top=`${(window.innerHeight-Q*Z)/2}px`,X.style.right=X.style.bottom="auto"}capture(){let $=this.session;if(!$)return;$.ctx.drawImage(this.stage.canvas,0,0,$.canvas.width,$.canvas.height),$.overlay($.ctx,$.canvas.width,$.canvas.height,(performance.now()-$.startedAt)/1000)}async stop(){let $=this.session;if(!$)return null;this.session=null;let J=new Promise((W)=>{$.media.onstop=()=>W()});$.media.stop(),await J;let Q=new Blob($.chunks,{type:$.mime.split(";")[0]}),Z=$.mime.startsWith("video/mp4")?"mp4":"webm",X=URL.createObjectURL(Q),K=document.createElement("a");K.href=X,K.download=`${$.filename}-${h7[$.format].label.replace(":","x")}${$.scale===2?"-4k":""}.${Z}`,document.body.appendChild(K),K.click(),K.remove(),setTimeout(()=>URL.revokeObjectURL(X),60000);let Y=this.stage.canvas;return Y.style.width=Y.style.height=Y.style.left=Y.style.top=Y.style.right=Y.style.bottom="",this.stage.fitWindow(),{blob:Q,name:K.download,seconds:(performance.now()-$.startedAt)/1000}}}var p7={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class X6{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var uG=new C8(-1,1,1,-1,0,1);class fQ extends q1{constructor(){super();this.setAttribute("position",new o0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new o0([0,2,0,0,2,0],2))}}var lG=new fQ;class V5{constructor($){this._mesh=new x0(lG,$)}dispose(){this._mesh.geometry.dispose()}render($){$.render(this._mesh,uG)}get material(){return this._mesh.material}set material($){this._mesh.material=$}}class S4 extends X6{constructor($,J){super();if(this.textureID=J!==void 0?J:"tDiffuse",$ instanceof G1)this.uniforms=$.uniforms,this.material=$;else if($)this.uniforms=u1.clone($.uniforms),this.material=new G1({name:$.name!==void 0?$.name:"unspecified",defines:Object.assign({},$.defines),uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader});this.fsQuad=new V5(this.material)}render($,J,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class g7 extends X6{constructor($,J){super();this.scene=$,this.camera=J,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render($,J,Q){let Z=$.getContext(),X=$.state;X.buffers.color.setMask(!1),X.buffers.depth.setMask(!1),X.buffers.color.setLocked(!0),X.buffers.depth.setLocked(!0);let K,Y;if(this.inverse)K=0,Y=1;else K=1,Y=0;if(X.buffers.stencil.setTest(!0),X.buffers.stencil.setOp(Z.REPLACE,Z.REPLACE,Z.REPLACE),X.buffers.stencil.setFunc(Z.ALWAYS,K,4294967295),X.buffers.stencil.setClear(Y),X.buffers.stencil.setLocked(!0),$.setRenderTarget(Q),this.clear)$.clear();if($.render(this.scene,this.camera),$.setRenderTarget(J),this.clear)$.clear();$.render(this.scene,this.camera),X.buffers.color.setLocked(!1),X.buffers.depth.setLocked(!1),X.buffers.color.setMask(!0),X.buffers.depth.setMask(!0),X.buffers.stencil.setLocked(!1),X.buffers.stencil.setFunc(Z.EQUAL,1,4294967295),X.buffers.stencil.setOp(Z.KEEP,Z.KEEP,Z.KEEP),X.buffers.stencil.setLocked(!0)}}class j4 extends X6{constructor(){super();this.needsSwap=!1}render($){$.state.buffers.stencil.setLocked(!1),$.state.buffers.stencil.setTest(!1)}}class x4{constructor($,J){if(this.renderer=$,this._pixelRatio=$.getPixelRatio(),J===void 0){let Q=$.getSize(new o);this._width=Q.width,this._height=Q.height,J=new v1(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:f5}),J.texture.name="EffectComposer.rt1"}else this._width=J.width,this._height=J.height;this.renderTarget1=J,this.renderTarget2=J.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new S4(p7),this.copyPass.material.blending=OJ,this.clock=new T8}swapBuffers(){let $=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=$}addPass($){this.passes.push($),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass($,J){this.passes.splice(J,0,$),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass($){let J=this.passes.indexOf($);if(J!==-1)this.passes.splice(J,1)}isLastEnabledPass($){for(let J=$+1;J<this.passes.length;J++)if(this.passes[J].enabled)return!1;return!0}render($){if($===void 0)$=this.clock.getDelta();let J=this.renderer.getRenderTarget(),Q=!1;for(let Z=0,X=this.passes.length;Z<X;Z++){let K=this.passes[Z];if(K.enabled===!1)continue;if(K.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(Z),K.render(this.renderer,this.writeBuffer,this.readBuffer,$,Q),K.needsSwap){if(Q){let Y=this.renderer.getContext(),W=this.renderer.state.buffers.stencil;W.setFunc(Y.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,$),W.setFunc(Y.EQUAL,1,4294967295)}this.swapBuffers()}if(g7!==void 0){if(K instanceof g7)Q=!0;else if(K instanceof j4)Q=!1}}this.renderer.setRenderTarget(J)}reset($){if($===void 0){let J=this.renderer.getSize(new o);this._pixelRatio=this.renderer.getPixelRatio(),this._width=J.width,this._height=J.height,$=this.renderTarget1.clone(),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=$,this.renderTarget2=$.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize($,J){this._width=$,this._height=J;let Q=this._width*this._pixelRatio,Z=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,Z),this.renderTarget2.setSize(Q,Z);for(let X=0;X<this.passes.length;X++)this.passes[X].setSize(Q,Z)}setPixelRatio($){this._pixelRatio=$,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var hQ={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class y4 extends X6{constructor(){super();let $=hQ;this.uniforms=u1.clone($.uniforms),this.material=new e9({name:$.name,uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader}),this.fsQuad=new V5(this.material),this._outputColorSpace=null,this._toneMapping=null}render($,J,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=$.toneMappingExposure,this._outputColorSpace!==$.outputColorSpace||this._toneMapping!==$.toneMapping){if(this._outputColorSpace=$.outputColorSpace,this._toneMapping=$.toneMapping,this.material.defines={},a0.getTransfer(this._outputColorSpace)===SJ)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===LJ)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===AJ)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===kJ)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===E7)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===wJ)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===IJ)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class b4 extends X6{constructor($,J,Q=null,Z=null,X=null){super();this.scene=$,this.camera=J,this.overrideMaterial=Q,this.clearColor=Z,this.clearAlpha=X,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N0}render($,J,Q){let Z=$.autoClear;$.autoClear=!1;let X,K;if(this.overrideMaterial!==null)K=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)$.getClearColor(this._oldClearColor),$.setClearColor(this.clearColor,$.getClearAlpha());if(this.clearAlpha!==null)X=$.getClearAlpha(),$.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)$.clearDepth();if($.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);if($.render(this.scene,this.camera),this.clearColor!==null)$.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)$.setClearAlpha(X);if(this.overrideMaterial!==null)this.scene.overrideMaterial=K;$.autoClear=Z}}var pQ={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class F5 extends X6{constructor($,J,Q,Z){super();this.strength=J!==void 0?J:1,this.radius=Q,this.threshold=Z,this.resolution=$!==void 0?new o($.x,$.y):new o(256,256),this.clearColor=new N0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let X=Math.round(this.resolution.x/2),K=Math.round(this.resolution.y/2);this.renderTargetBright=new v1(X,K,{type:f5}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let U=0;U<this.nMips;U++){let q=new v1(X,K,{type:f5});q.texture.name="UnrealBloomPass.h"+U,q.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(q);let V=new v1(X,K,{type:f5});V.texture.name="UnrealBloomPass.v"+U,V.texture.generateMipmaps=!1,this.renderTargetsVertical.push(V),X=Math.round(X/2),K=Math.round(K/2)}let Y=pQ;this.highPassUniforms=u1.clone(Y.uniforms),this.highPassUniforms.luminosityThreshold.value=Z,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new G1({uniforms:this.highPassUniforms,vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader}),this.separableBlurMaterials=[];let W=[3,5,7,9,11];X=Math.round(this.resolution.x/2),K=Math.round(this.resolution.y/2);for(let U=0;U<this.nMips;U++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(W[U])),this.separableBlurMaterials[U].uniforms.invSize.value=new o(1/X,1/K),X=Math.round(X/2),K=Math.round(K/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=J,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let G=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=G,this.bloomTintColors=[new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let H=p7;this.copyUniforms=u1.clone(H.uniforms),this.blendMaterial=new G1({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,blending:O7,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N0,this.oldClearAlpha=1,this.basic=new S6,this.fsQuad=new V5(null)}dispose(){for(let $=0;$<this.renderTargetsHorizontal.length;$++)this.renderTargetsHorizontal[$].dispose();for(let $=0;$<this.renderTargetsVertical.length;$++)this.renderTargetsVertical[$].dispose();this.renderTargetBright.dispose();for(let $=0;$<this.separableBlurMaterials.length;$++)this.separableBlurMaterials[$].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize($,J){let Q=Math.round($/2),Z=Math.round(J/2);this.renderTargetBright.setSize(Q,Z);for(let X=0;X<this.nMips;X++)this.renderTargetsHorizontal[X].setSize(Q,Z),this.renderTargetsVertical[X].setSize(Q,Z),this.separableBlurMaterials[X].uniforms.invSize.value=new o(1/Q,1/Z),Q=Math.round(Q/2),Z=Math.round(Z/2)}render($,J,Q,Z,X){$.getClearColor(this._oldClearColor),this.oldClearAlpha=$.getClearAlpha();let K=$.autoClear;if($.autoClear=!1,$.setClearColor(this.clearColor,0),X)$.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,$.setRenderTarget(null),$.clear(),this.fsQuad.render($);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,$.setRenderTarget(this.renderTargetBright),$.clear(),this.fsQuad.render($);let Y=this.renderTargetBright;for(let W=0;W<this.nMips;W++)this.fsQuad.material=this.separableBlurMaterials[W],this.separableBlurMaterials[W].uniforms.colorTexture.value=Y.texture,this.separableBlurMaterials[W].uniforms.direction.value=F5.BlurDirectionX,$.setRenderTarget(this.renderTargetsHorizontal[W]),$.clear(),this.fsQuad.render($),this.separableBlurMaterials[W].uniforms.colorTexture.value=this.renderTargetsHorizontal[W].texture,this.separableBlurMaterials[W].uniforms.direction.value=F5.BlurDirectionY,$.setRenderTarget(this.renderTargetsVertical[W]),$.clear(),this.fsQuad.render($),Y=this.renderTargetsVertical[W];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,$.setRenderTarget(this.renderTargetsHorizontal[0]),$.clear(),this.fsQuad.render($),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,X)$.state.buffers.stencil.setTest(!0);if(this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else $.setRenderTarget(Q),this.fsQuad.render($);$.setClearColor(this._oldClearColor,this.oldClearAlpha),$.autoClear=K}getSeperableBlurMaterial($){let J=[];for(let Q=0;Q<$;Q++)J.push(0.39894*Math.exp(-0.5*Q*Q/($*$))/$);return new G1({defines:{KERNEL_RADIUS:$},uniforms:{colorTexture:{value:null},invSize:{value:new o(0.5,0.5)},direction:{value:new o(0.5,0.5)},gaussianCoefficients:{value:J}},vertexShader:`varying vec2 vUv;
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
				}`})}}F5.BlurDirectionX=new o(1,0);F5.BlurDirectionY=new o(0,1);class v4{renderer;scene=new L8;camera;composer;bloom;resizeListeners=[];constructor($){let J=new c9({antialias:!0,powerPreference:"high-performance"});J.setPixelRatio(Math.min(window.devicePixelRatio,2)),J.setSize(window.innerWidth,window.innerHeight),J.toneMapping=E7,J.toneMappingExposure=0.42,J.shadowMap.enabled=!0,J.shadowMap.type=zJ,$.appendChild(J.domElement),this.renderer=J,this.camera=new S1(40,window.innerWidth/window.innerHeight,0.8,60000),this.composer=new x4(J),this.composer.addPass(new b4(this.scene,this.camera)),this.bloom=new F5(new o(window.innerWidth,window.innerHeight),0.5,0.35,2.5),this.composer.addPass(this.bloom),this.composer.addPass(new y4),window.addEventListener("resize",()=>this.fitWindow())}get canvas(){return this.renderer.domElement}onResize($){this.resizeListeners.push($)}fitWindow(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(window.innerWidth,window.innerHeight);for(let $ of this.resizeListeners)$()}render(){this.composer.render()}}class f4{callouts=Z0("callouts");banner=Z0("banner");card=Z0("milestone-card");cardTimer=null;callout($,J=""){let Q=document.createElement("div");Q.className=`callout ${J}`,Q.textContent=$,this.callouts.prepend(Q),setTimeout(()=>Q.classList.add("fade"),3500),setTimeout(()=>Q.remove(),4500)}showBanner($,J,Q){if(this.banner.textContent=$,Q){let Z=document.createElement("small");Z.textContent=Q,this.banner.append(Z)}this.banner.className=`show ${J}`}clear(){this.banner.className="",this.callouts.innerHTML=""}milestones($,J,Q){if(!$.length)return;let Z=0;if(this.cardTimer)clearTimeout(this.cardTimer);let X=()=>{let K=$[Z++];if(!K){this.card.classList.remove("show");return}let{milestone:Y,number:W}=K,G=Q[Y.kind]??{label:"Milestone",color:"var(--warn)"};this.card.style.setProperty("--c",G.color),this.card.innerHTML=`<div class="num">${W}</div><div class="kind">Milestone ${W} of ${J} · ${G.label}</div><div class="title">${Y.title}</div><div class="detail">${Y.detail}</div>`,this.card.classList.add("show"),this.cardTimer=setTimeout(X,4200)};X()}}var dG={drone:["Drone camera",[["Drag","orbit the booster"],["Scroll","zoom"],["A D","circle around"],["W S","closer / farther"],["Q E","lower / higher"]],"Left alone, it slowly circles."],swarm:["Supercut camera",[["Drag","move around the ship"],["Scroll","zoom in / out"],["A D","circle the ship"],["W S","closer / farther"],["Q E","lower / higher"],["Double-click","default shot"]],"Your shot is what gets recorded."],free:["Free camera",[["W A S D","fly"],["Q E","down / up"],["Shift","fly faster"],["Drag","look around"],["Scroll","flying speed"],["F","face the booster"]],""],site:["Site camera",[["Scroll","zoom in / out"]],"Stands at the landing site and turns to follow the booster."],far:["Far camera",[["Scroll","zoom in / out"]],"A long lens far off, following the booster."],bird:["Bird's-eye view",[["Scroll","higher / lower"]],"From above, coming down with the booster."]},cG=($)=>($.includes(" ")&&$.length<9?$.split(" "):[$]).map((J)=>`<kbd>${J}</kbd>`).join("");class h4{card=Z0("cam-help");title=Z0("cam-help-title");list=Z0("cam-help-list");fold=Z0("cam-help-fold");hint=Z0("cam-hint");hintTimer=null;constructor(){this.setFolded(!!j6.get("hoverslam.camHelpFolded"));let $=Z0("cam-help-head");$.onclick=()=>{this.toggle(),$.blur()},window.addEventListener("keydown",(J)=>{if(J.code==="KeyH"&&!i5(J))this.toggle()})}show($,J,Q=["Drone","Free"]){let[Z,X,K]=dG[$];this.title.textContent=J&&$!=="swarm"&&$!=="drone"&&$!=="free"?`${J} camera`:Z;let Y=Q.map((W,G)=>`<kbd>${G+1}</kbd>`).join("");this.list.innerHTML=X.map(([W,G])=>`<dt>${cG(W)}</dt><dd>${G}</dd>`).join("")+`<dt>${Y}</dt><dd>${Q.join(" / ")}</dd>`+(K?`<div class="note">${K}</div>`:"")}note($){if(this.hint.textContent=$,this.hint.classList.add("show"),this.hintTimer)clearTimeout(this.hintTimer);this.hintTimer=setTimeout(()=>this.hint.classList.remove("show"),2500)}toggle(){this.setFolded(!this.card.classList.contains("folded"))}setFolded($){this.card.classList.toggle("folded",$),this.fold.textContent=$?"Show":"Hide",j6.set("hoverslam.camHelpFolded",$?"1":"")}}class p4{time=Z0("t-time");speed=Z0("t-speed");alt=Z0("t-alt");altUnit=Z0("t-alt-unit");vs=Z0("t-vs");dist=Z0("t-dist");throttleBar=Z0("bar-throttle");fuelBar=Z0("bar-fuel");throttle=Z0("v-throttle");fuel=Z0("v-fuel");gimbalDot=Z0("gimbal-dot");gimbalDeg=Z0("gimbal-deg");wind=Z0("wind");windArrow=Z0("wind-arrow");confFill=Z0("conf-fill");confValue=Z0("conf-value");spark=Z0("spark",HTMLCanvasElement);update($,J,Q){let{altitude:Z}=J;this.time.textContent=`T+ ${String(Math.floor($.t/60)).padStart(2,"0")}:${String(Math.floor($.t%60)).padStart(2,"0")}`,this.speed.textContent=Math.round(Math.hypot($.vx,$.vy,$.vz)*3.6).toLocaleString(),this.alt.textContent=Z>1000?(Z/1000).toFixed(2):String(Math.round(Z)),this.altUnit.textContent=Z>1000?"KM":"M",this.vs.textContent=`${$.vz>=0?"▲":"▼"} ${Math.abs($.vz).toFixed(1)} m/s`,this.dist.textContent=`${J.distanceToTarget.toFixed(1)} m from target`,this.throttleBar.style.width=`${100*$.thrust}%`,this.fuelBar.style.width=`${100*$.fuel}%`,this.throttle.textContent=$.engine_on>0.5?`${Math.round(100*$.thrust)}%`:$.starting>0.5?"IGN":"OFF",this.fuel.textContent=`${Math.round(100*$.fuel)}%`,this.gimbalDot.style.transform=`translate(${$.gimbal_x*26}px, ${-$.gimbal_y*26}px)`,this.gimbalDeg.textContent=`${($.gimbal_x*J.gimbalRange).toFixed(1)}° ${($.gimbal_y*J.gimbalRange).toFixed(1)}°`,this.wind.textContent=`${Math.hypot($.wind_x,$.wind_y).toFixed(0)} m/s`,this.windArrow.style.transform=`rotate(${-Math.atan2($.wind_y,$.wind_x)}rad)`;let X=Math.max(0,Math.min(1,$.confidence));this.confFill.style.height=`${100*X}%`,this.confFill.style.background=X>0.6?"#b5d7b4":X>0.3?"#e9d29a":"#e58f7c",this.confValue.textContent=`${Math.round(100*X)}%`,this.drawSpark(Q,$.index)}drawSpark($,J){let Q=this.spark,Z=Q.getContext("2d");if(!Z)return;let{width:X,height:K}=Q;if(Z.clearRect(0,0,X,K),!$||$.length<2)return;Z.strokeStyle="rgba(255,255,255,0.15)",Z.beginPath(),Z.moveTo(0,K/2),Z.lineTo(X,K/2),Z.stroke(),Z.lineWidth=2,Z.strokeStyle="#b5d7b4",Z.beginPath();let Y=Math.min(J+1,$.length);for(let W=0;W<Y;W++){let G=W/($.length-1)*X,H=K-($[W]??0)*(K-4)-2;if(W)Z.lineTo(G,H);else Z.moveTo(G,H)}Z.stroke()}}var gQ={control:{label:"Control",color:"#c3a6dd"},aim:{label:"Aim",color:"#8fb8d8"},landing:{label:"Landing",color:"#b5d7b4"},weather:{label:"Weather",color:"#7fc8c0"},finesse:{label:"Finesse",color:"#e9d29a"},curriculum:{label:"Curriculum",color:"#a3aca4"}},m7=($)=>($.rate_landed??0)+($.rate_crashed??0)+($.rate_tipped??0),mQ=($)=>{let J=[],Q=(Y,W,G,H,U)=>J.push({kind:Y,key:W,title:G,detail:H,reached:U}),Z=(Y)=>$.stats(Y,"calm"),X=(Y,W)=>$.stats(Y,W).landing_rate??0;Q("control","engine","Discovers the engine","Lights the engine on purpose in calm conditions",(Y)=>(Z(Y).ignitions??0)>=0.9),Q("control","upright","Stays upright","Nine of ten calm attempts end without losing control",(Y)=>(Z(Y).rate_lost??1)<0.1&&(Z(Y).rate_splashed??1)<0.5),Q("control","oneburn","One burn, no relights","Lights the engine once and keeps it lit to the end",(Y)=>Math.abs((Z(Y).ignitions??0)-1)<0.08&&(Z(Y).rate_lost??1)<0.2),Q("control","notimeout","Commits to the descent","Stops hovering until the clock runs out",(Y)=>(Z(Y).ignitions??0)>=0.9&&(Z(Y).rate_timeout??1)===0&&(Z(Y).rate_lost??1)<0.2),Q("aim","firsthit","Hits the droneship","An attempt reaches the deck for the first time, landed or not",(Y)=>m7(Z(Y))>0),Q("aim","deck","Finds the droneship","Most calm attempts reach the deck",(Y)=>(Z(Y).rate_splashed??1)<0.25&&(Z(Y).rate_lost??1)<0.25),Q("aim","aim20","Aims within 20 m","Half of calm attempts reach the deck, within 20 m of the target on average",(Y)=>m7(Z(Y))>=0.5&&(Z(Y).miss_distance??1e9)<20),Q("aim","aim10","Aims within 10 m","Most calm attempts reach the deck, within 10 m of the target on average",(Y)=>m7(Z(Y))>=0.6&&(Z(Y).miss_distance??1e9)<10),Q("aim","bullseye","Bullseye","Calm attempts end within 4 m of the centre of the deck",(Y)=>m7(Z(Y))>=0.7&&(Z(Y).miss_distance??1e9)<4),Q("landing","first","First landing","A landing in any exam scenario",(Y)=>Object.values(Y.stats).some((W)=>(W.landing_rate??0)>0)),Q("landing","calm10","Lands one in ten","10% of calm attempts land",(Y)=>X(Y,"calm")>=0.1),Q("landing","calm25","Lands one in four","25% of calm attempts land",(Y)=>X(Y,"calm")>=0.25),Q("landing","calm50","Lands half the time","50% of calm attempts land",(Y)=>X(Y,"calm")>=0.5),Q("landing","calm75","Lands three in four","75% of calm attempts land",(Y)=>X(Y,"calm")>=0.75),Q("landing","calm90","Reliable in calm weather","90% of calm attempts land",(Y)=>X(Y,"calm")>=0.9),Q("landing","nocrash","Stops crashing","Fewer than one calm attempt in ten hits the deck too hard",(Y)=>X(Y,"calm")>=0.3&&(Z(Y).rate_crashed??1)<0.1),Q("landing","notip","Stops tipping over","Almost no calm landing topples after touchdown",(Y)=>X(Y,"calm")>=0.3&&(Z(Y).rate_tipped??1)<0.05),Q("landing","three","Lands in three conditions","Landings in three different trained scenarios",(Y)=>$.landedIn(Y)>=3),Q("landing","every","Lands in every condition","At least one landing in every trained scenario",(Y)=>$.landedIn(Y)===$.trained.length);let K=[["breezy","First landing in a breeze"],["shear","First landing through wind shear"],["rough_sea","First landing on a rough sea"],["storm","First landing in a storm"],["microburst","Survives a microburst"],["low_fuel","Lands on fumes"],["hot_approach","Saves a hot approach"],["degraded","Lands half-blind"]];for(let[Y,W]of K)if($.has(Y))Q("weather",`first_${Y}`,W,`A landing in the ${$.title(Y).toLowerCase()} exam`,(G)=>$.lands(G,Y));if(Q("weather","waves","Times the waves","80% landings on a rough sea",(Y)=>X(Y,"rough_sea")>=0.8),Q("weather","storm","Masters the storm","Half of the storm attempts land",(Y)=>X(Y,"storm")>=0.5),Q("weather","burst","Rides out microbursts","Half of the microburst attempts land",(Y)=>X(Y,"microburst")>=0.5),Q("weather","blind","Flies half-blind","Half of the degraded-sensor attempts land",(Y)=>X(Y,"degraded")>=0.5),Q("weather","all","Masters every condition","90% landings averaged over all trained scenarios",(Y)=>$.trainedLandingRate(Y)>=0.9),$.has("mars"))Q("weather","mars","Lands on Mars","A landing on Mars, which it never trained for",(Y)=>$.lands(Y,"mars"));Q("finesse","later","Burns later","Lights the landing burn below 2 km and still lands",(Y)=>X(Y,"calm")>=0.2&&(Z(Y).burn_altitude??1e9)<2000),Q("finesse","hoverslam","Learns the hoverslam","Lights the landing burn below 1.2 km and still lands",(Y)=>X(Y,"calm")>=0.5&&(Z(Y).burn_altitude??1e9)<1200),Q("finesse","gentle","Gentle touchdowns","Average touchdown below 5 m/s",(Y)=>X(Y,"calm")>=0.3&&(Z(Y).touchdown_speed??99)<5),Q("finesse","soft","Soft touch","Average touchdown below 3 m/s",(Y)=>X(Y,"calm")>=0.5&&(Z(Y).touchdown_speed??99)<3),Q("finesse","fuel","Saves fuel","Lands with more than a third of the propellant left",(Y)=>X(Y,"calm")>=0.3&&(Z(Y).fuel_left??0)>0.33);for(let Y of[0.25,0.5,0.75,1])Q("curriculum",`level${Y}`,Y<1?`Curriculum at ${Y*100}%`:"Full difficulty",Y<1?`Earned harder training weather: ${Y*100}% of the full range`:"Trains in the full range of weather and faults",(W)=>(W.difficulty??0)>=Y);return J};var f1=47.7,J1=1.83,D5=9,y6=1.2,sQ=3,r5=1.75,nG=9.80665,m4=13.8,uQ=1,iG=1.2,lQ=0.65,aQ=101325,oG=18,sG=1,g4=0.01,rQ=5,dQ=60,aG=10,tQ=5,eQ=[0,5,10,20],cQ=tQ+Math.max(...eQ),nQ=($,J)=>eQ.flatMap((Q)=>$[J+Q]??[]),x6=g4*rQ,rG=new c7({length:f1,axialArea:12,lateralArea:f1*2*J1,crossflowDrag:1.2,crossflowFactor:0.68,baseArea:Math.PI*J1**2,finArea:6,finDrop:1,finMaxDeflection:D1(20),finStallFalloff:D1(4),finDragArea:3,finInducedDrag:1,legDragArea:4,plumeShield:0.8,plumeThrustScale:0.5}),iQ=[[D5,0],[-D5,0],[0,D5],[0,-D5]],tG=[0,2,1,3],F6={FLYING:J8,LANDED:1,CRASHED:2,TIPPED:3,SPLASHED:4,LOST:5,TIMEOUT:6};var oQ=($)=>$.legsBroken>0?-1:$.legs,S8=($,J)=>(J.dry_mass*J.com_height+$.fuel*m4)/(J.dry_mass+$.fuel),eG=($,J)=>aQ*h8($,J)/1.225;function $H($,J,Q){let Z=Q.max_thrust+aQ*lQ;return Math.max($*Z-J*lQ,0)}var JH=($,J)=>$*J.max_thrust/(J.isp*nG);function QH($,J){let{dry_mass:Q,com_height:Z}=J,X=S8($,J),K=Q*(f1/2-Z)/(f1/2-uQ),Y=Q-K,W=Y*(J1**2/2+f1**2/12+(f1/2-X)**2)+K*(uQ-X)**2+$.fuel*(m4-X)**2,G=Y*J1**2+K*iG**2;return[W,W,G]}function ZH($){let{wave_height:J,swell_height:Q,wave_period:Z}=$,X=[0.35*J,0.2*J,0.15*J,0.4*Q],K=[Z,0.77*Z,1.25*Z,$.swell_period],Y=[0,0.4,-0.5,0.6].map((W)=>D1($.wave_direction)+W);return X.map((W,G)=>{let H=2*Math.PI/K[G];return{amp:W,k:H*H/9.81,omega:H,heading:Y[G]}})}function $Z($,J,Q,Z,X){let K=0;return ZH(X).forEach((Y,W)=>{K+=Y.amp*Math.cos(Y.k*($*Math.cos(Y.heading)+J*Math.sin(Y.heading))-Y.omega*Q+Z.phases[W])}),K}function JZ($,J,Q){let Z=J.phases[4],X=J.phases[5],K=Q.ship_station_error,Y=2*Math.PI/47,W=2*Math.PI/61,G=[Q.ship_drift*Math.cos(J.driftDir),Q.ship_drift*Math.sin(J.driftDir)];return{xy:[G[0]*$+K*Math.sin(Y*$+Z),G[1]*$+K*Math.sin(W*$+X)],vxy:[G[0]+K*Y*Math.cos(Y*$+Z),G[1]+K*W*Math.cos(W*$+X)]}}function QZ($,J,Q){let{xy:Z}=JZ($,J,Q),X=Q.deck_half_width,K=r5*X,Y=(q,V)=>$Z(Z[0]+q,Z[1]+V,$,J,Q),W=Y(K,0),G=Y(-K,0),H=Y(0,X),U=Y(0,-X);return[(Y(0,0)+W+G+H+U)/5,Math.atan((H-U)/(2*X)),Math.atan((G-W)/(2*K))]}function XH($,J,Q){let[Z,X,K]=QZ($,J,Q);return[Z,0,X,0,K,0]}function KH($,J,Q){let Z=QZ($.t,$,J),X=J.ship_damping,K=2*Math.PI/J.ship_heave_period,Y=2*Math.PI/J.ship_roll_period,W=[K,Y,K*1.1];for(let G=0;G<3;G++){let H=$.ship[2*G],U=$.ship[2*G+1],q=-(W[G]**2)*(H-Z[G])-2*X*W[G]*U,V=U+q*Q;$.ship[2*G+1]=V,$.ship[2*G]=H+V*Q}}function N5($,J,Q){let{xy:Z,vxy:X}=JZ($,J,Q),[K,Y,W,G,H,U]=J.ship,q=Math.cos(W),V=Math.sin(W),F=Math.cos(H),M=Math.sin(H),z=[[F,M*V,M*q],[0,q,-V],[-M,F*V,F*q]];return{centre:[Z[0],Z[1],sQ+K],velocity:[X[0],X[1],Y],rotation:z,angular:[G*F,U,-G*M],roll:W,pitch:H,halfLength:r5*Q.deck_half_width,halfWidth:Q.deck_half_width}}class u4{rng;controlDt=x6;constructor($=new i7){this.rng=$}reset($){let J=this.rng,Q=J.uniform()*2*Math.PI,Z=($.dry_mass*$.com_height+$.fuel_mass*m4)/($.dry_mass+$.fuel_mass),X=Q+Math.PI+J.gaussian()*0.8,K=[J.gaussian(),J.gaussian(),0],Y=d1(K)+0.000000001,W=D1($.start_tilt),G=[J.gaussian(),J.gaussian(),J.gaussian()],H=d1(G)+0.000000001,U=J.uniform()*6.283,q=J.uniform()*6.283,V=[$.start_offset*Math.cos(Q),$.start_offset*Math.sin(Q),sQ+$.start_altitude+Z+y6],F=[$.start_lateral_speed*Math.cos(X),$.start_lateral_speed*Math.sin(X),-$.start_speed],M=[Math.cos(W/2),Math.sin(W/2)*K[0]/Y,Math.sin(W/2)*K[1]/Y,0],z=Y$($,J),N=[J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283],D=J.uniform()*6.283;return this.place($,{pos:V,vel:F,quat:M,omega:Y6(G,D1($.start_spin)/H),...z,phases:N,driftDir:D,misalign:[D1($.thrust_misalignment)*Math.cos(U),D1($.thrust_misalignment)*Math.sin(U)],comXY:[$.com_offset*Math.cos(q),$.com_offset*Math.sin(q)],micro:W$($,J),bias:[J.gaussian()*D1($.gyro_bias),J.gaussian()*D1($.gyro_bias),J.gaussian()*D1($.gyro_bias),J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias]})}place($,J){let Q={t:0,pos:[...J.pos],vel:[...J.vel],quat:[...J.quat],omega:[...J.omega??[0,0,0]],fuel:J.fuel??$.fuel_mass,rcsGas:$.rcs_gas,throttle:0,engineOn:0,igniteTimer:0,ignitionsLeft:Math.round($.max_ignitions),gimbal:[0,0],fins:[0,0],gust:J.gust??[0,0],turb:J.turb??[0,0,0],updraft:J.updraft??0,phases:J.phases??[0,0,0,0,0,0],driftDir:J.driftDir??0,misalign:J.misalign??[0,0],comXY:J.comXY??[0,0],micro:J.micro??[0,0,0],gpsOut:0,gpsHold:[0,0,0],specificForce:[0,0,0],contacts:0,touched:0,impact:0,sideImpact:0,touchTilt:0,settle:0,outcome:F6.FLYING,slosh:[0,0,0,0],ship:[0,0,0,0,0,0],legs:J.legs??0,legsCmd:(J.legs??0)>0?1:0,legsBroken:0,bias:J.bias??[0,0,0,0,0,0],buffer:[]};Q.ship=XH(0,Q,$),Q.gpsHold=p1(Q.pos,N5(0,Q,$).centre);let Z=this.sense(Q,$);return Q.buffer=Array.from({length:cQ},()=>Z.slice()),Q}firstObservation($){return nQ($.buffer,0)}outcome($){return $.outcome}step($,J,Q){let Z=this.decode(J,Q);this.engineLogic($,J,Q,x6),this.legLogic($,J,Q,x6),K$($,Q,x6,this.rng);for(let K=0;K<rQ;K++)this.physicsStep($,Z,Q);if($.gpsOut>0){if(this.rng.uniform()<0.5*x6)$.gpsOut=0}else if(this.rng.uniform()<Q.gps_dropout*x6)$.gpsOut=1;if(!$.gpsOut)$.gpsHold=p1($.pos,N5($.t,$,Q).centre);$.outcome=this.judge($,Q),$.buffer.unshift(this.sense($,Q).map((K)=>Number.isFinite(K)?K:0)),$.buffer.length=cQ;let X=Q1(Math.round(Q.sensor_latency/x6),0,tQ-1);return nQ($.buffer,X)}frameOf($,J,Q,Z,X){let K=N5($.t,$,J),Y=p8($.pos[2],$.t,$,J),W=Q??[0,0,0,0,0,0,0,0,0],G=$.rcsGas>0?1:0;return{x:$.pos[0],y:$.pos[1],z:$.pos[2],qw:$.quat[0],qx:$.quat[1],qy:$.quat[2],qz:$.quat[3],vx:$.vel[0],vy:$.vel[1],vz:$.vel[2],thrust:$.engineOn*$.throttle,engine_on:$.engineOn,starting:$.igniteTimer>0?1:0,gimbal_x:$.gimbal[0]/D1(J.gimbal_range),gimbal_y:$.gimbal[1]/D1(J.gimbal_range),fin_x:$.fins[0],fin_y:$.fins[1],rcs_x:Q1(W[6]??0,-1,1)*G,rcs_y:Q1(W[7]??0,-1,1)*G,rcs_z:Q1(W[8]??0,-1,1)*G,fuel:$.fuel/Math.max(J.fuel_mass,1),wind_x:Y[0],wind_y:Y[1],wind_z:Y[2],deck_x:K.centre[0],deck_y:K.centre[1],deck_z:K.centre[2],deck_roll:K.roll,deck_pitch:K.pitch,contacts:$.contacts,value:Z,confidence:X,t:$.t,outcome:$.outcome,gps_out:$.gpsOut,com_z:S8($,J),phase0:$.phases[0],phase1:$.phases[1],phase2:$.phases[2],phase3:$.phases[3],slosh_x:$.slosh[0],slosh_y:$.slosh[1],legs:oQ($),ended:$.outcome!==F6.FLYING,index:Math.round($.t/x6)}}decode($,J){let Q=$.map((X)=>Q1(X+J.actuator_noise*this.rng.gaussian(),-1,1)),Z=J.min_throttle;return{throttle:Z+(1-Z)*(Q[1]+1)/2,gimbal:[Q[2]*D1(J.gimbal_range),Q[3]*D1(J.gimbal_range)],fins:[Q[4],Q[5]],rcs:[Q[6],Q[7],Q[8]]}}legLogic($,J,Q,Z){let X=J[9]??(this.legsSafe($,Q)?1:0);$.legsCmd=Math.max($.legsCmd,X>0.3?1:0),$.legs=Math.min($.legs+$.legsCmd*Z/Q.leg_deploy_time,1)}legsSafe($,J){let Q=p1($.vel,p8($.pos[2],$.t,$,J)),Z=0.5*h8($.pos[2],J)*f6(Q,Q);return $.pos[2]-N5($.t,$,J).centre[2]<600&&Z<0.5*J.leg_max_q*1000}engineLogic($,J,Q,Z){let X=$.igniteTimer>0,K=$.engineOn>0,Y=J[0]>0.3,W=J[0]<-0.3,G=Y&&!K&&!X&&$.ignitionsLeft>0&&$.fuel>0&&$.contacts===0,H=G?Q.ignition_delay:$.igniteTimer;if(G)$.ignitionsLeft-=1;let U=H>0&&H-Z<=0.0001;if(H=U?0:Math.max(H-Z,0),U)$.engineOn=1,$.throttle=Q.min_throttle;if(K&&W||$.fuel<=0||$.contacts>0)$.engineOn=0;$.igniteTimer=H}physicsStep($,J,Q){KH($,Q,g4);let Z=g4,K=Q.dry_mass+$.fuel,Y=S8($,Q),W=QH($,Q),G=b8($.quat),H=Q.gravity,[U,q]=$.comXY;$.throttle+=(J.throttle-$.throttle)*(1-Math.exp(-Z/Q.throttle_lag));let V=D1(Q.gimbal_rate)*Z;$.gimbal=[$.gimbal[0]+Q1(J.gimbal[0]-$.gimbal[0],-V,V),$.gimbal[1]+Q1(J.gimbal[1]-$.gimbal[1],-V,V)],$.fins=[$.fins[0]+(J.fins[0]-$.fins[0])*(1-Math.exp(-Z*Q.fin_rate)),$.fins[1]+(J.fins[1]-$.fins[1])*(1-Math.exp(-Z*Q.fin_rate))];let F=[0,0,-K*H],M=[0,0,0],z=$.engineOn*($.fuel>0?1:0)*(1+Q.thrust_noise*this.rng.gaussian()),N=z*$H($.throttle,eG($.pos[2],Q),Q),D=[Math.tan($.gimbal[0])+$.misalign[0],Math.tan($.gimbal[1])+$.misalign[1],1],C=Y6(D,N/d1(D));F=r0(F,$6(G,C)),M=r0(M,P1([-U,-q,-Y],C));let R=Math.min(z*JH($.throttle,Q)*Z,$.fuel),A=h6(G,p1($.vel,p8($.pos[2],$.t,$,Q))),S=h8($.pos[2],Q);if($.legs>0&&0.5*S*f6(A,A)>Q.leg_max_q*1000)$.legsBroken=1;let k=$.legs*(1-$.legsBroken),w=rG.loads({vAir:A,omega:$.omega,air:S,sound:X$($.pos[2]),fins:$.fins,legs:k,thrust:N,h:Y,comXY:$.comXY},Q);F=r0(F,$6(G,w.drag)),M=r0(M,w.dragTorque),F=r0(F,$6(G,w.fins)),M=r0(M,w.finsTorque);let x=Q.rcs_thrust*($.rcsGas>0?1:0),B=[x*J.rcs[1],x*-J.rcs[0],0];F=r0(F,$6(G,B)),M=r0(M,P1([-U,-q,f1-Y-2],B)),M=r0(M,[0,0,x*J.rcs[2]*2*J1]),$.rcsGas=Math.max($.rcsGas-(Math.abs(J.rcs[0])+Math.abs(J.rcs[1])+Math.abs(J.rcs[2]))/3*Z,0);let O=Math.max($.specificForce[2],0.5),I=Math.sqrt(O/sG),y=Q.slosh_damping,f=Q.slosh_fraction*$.fuel,h=[-(I*I)*$.slosh[0]-2*y*I*$.slosh[2]-$.specificForce[0],-(I*I)*$.slosh[1]-2*y*I*$.slosh[3]-$.specificForce[1]],m=[$.slosh[2]+h[0]*Z,$.slosh[3]+h[1]*Z],d=[Q1($.slosh[0]+m[0]*Z,-0.9*J1,0.9*J1),Q1($.slosh[1]+m[1]*Z,-0.9*J1,0.9*J1)],a=[f*(I*I*d[0]+2*y*I*m[0]),f*(I*I*d[1]+2*y*I*m[1]),0];F=r0(F,$6(G,a)),M=r0(M,P1([-U,-q,oG-Y],a)),$.slosh=[d[0],d[1],m[0],m[1]];let g=N5($.t,$,Q),W0=Q.rain,t=Q.deck_friction*(1-0.4*W0),G0=y8(g.rotation,2),E0=$6(G,[$.omega[0],$.omega[1],0]),c=0,J0=0,w0=0;for(let[C0,K0]of iQ){let k0=[C0-U,K0-q,-Y-y6],Q0=$6(G,k0),v0=r0($.pos,Q0),R0=p1(v0,g.centre),L0=h6(g.rotation,R0),T=Math.abs(L0[0])<g.halfLength&&Math.abs(L0[1])<g.halfWidth,E=-L0[2];if(!(T&&E>0&&E<3&&k>=1))continue;let p=p1(r0($.vel,P1(E0,Q0)),r0(g.velocity,P1(g.angular,R0))),i=f6(p,G0),$0=Math.max(Q.leg_stiffness*E-Q.leg_damping*i,0),n=p1(p,Y6(G0,i)),j0=Y6(n,-t*$0/(d1(n)+0.3)),F0=r0(Y6(G0,$0),j0);F=r0(F,F0);let D0=P1(k0,h6(G,F0));if(M=r0(M,[D0[0],D0[1],0]),c+=1,J0=Math.max(J0,Math.max(-i,0)),i<-0.2)w0=Math.max(w0,d1(n))}let B0=h6(G,r0(F,[0,0,K*H])),q0=[B0[0]/(K-f),B0[1]/(K-f),B0[2]/K],y0=r0([0,0,-H],$6(G,q0));$.vel=r0($.vel,Y6(y0,Z)),$.pos=r0($.pos,Y6($.vel,Z));let h0=[$.omega[0]+M[0]/W[0]*Z,$.omega[1]+M[1]/W[1]*Z,$.omega[2]+M[2]/W[2]*Z],b0=(W[2]-W[0])/W[0]*$.omega[2]*Z;$.omega=[Math.cos(b0)*h0[0]-Math.sin(b0)*h0[1],Math.sin(b0)*h0[0]+Math.cos(b0)*h0[1],h0[2]],$.omega[2]*=Math.exp(-Z*8*t*(c/4));let r=$$($.quat,[0,$.omega[0],$.omega[1],$.omega[2]]),X0=[$.quat[0]+0.5*r[0]*Z,$.quat[1]+0.5*r[1]*Z,$.quat[2]+0.5*r[2]*Z,$.quat[3]+0.5*r[3]*Z],P=Math.hypot(X0[0],X0[1],X0[2],X0[3]);if($.quat=[X0[0]/P,X0[1]/P,X0[2]/P,X0[3]/P],$.t=Math.round(($.t+Z)/Z)*Z,$.fuel-=R,$.specificForce=q0,$.contacts=c,$.touched===0&&c>0)$.touchTilt=Math.acos(Q1(f6(y8(G,2),G0),-1,1));if(c>0)$.touched=1;$.impact=Math.max($.impact,J0),$.sideImpact=Math.max($.sideImpact,w0)}sense($,J){let Q=this.rng,Z=J.rain,X=N5($.t,$,J),K=b8($.quat),Y=$.gpsOut>0?$.gpsHold:p1($.pos,X.centre),W=[Y[0]+J.gps_noise*(1+2*Z)*Q.gaussian(),Y[1]+J.gps_noise*(1+2*Z)*Q.gaussian(),Y[2]+J.gps_noise*(1+2*Z)*Q.gaussian()],G=p1($.vel,X.velocity),H=[G[0]+J.velocity_noise*(1+Z)*Q.gaussian(),G[1]+J.velocity_noise*(1+Z)*Q.gaussian(),G[2]+J.velocity_noise*(1+Z)*Q.gaussian()],U=()=>D1(J.attitude_noise)*Q.gaussian(),q=J.dry_mass+$.fuel,V=J.gravity;return[Q1(W[0]/300,-5,5),Q1(W[1]/300,-5,5),Q1(W[2]/1000,-5,5),Q1(W[0]/20,-3,3),Q1(W[1]/20,-3,3),Q1(W[2]/20,-3,3),H[0]/50,H[1]/50,H[2]/150,Q1(H[0]/5,-3,3),Q1(H[1]/5,-3,3),Q1(H[2]/5,-3,3),K[0][2]+U(),K[1][2]+U(),K[2][2]+U(),K[0][0]+U(),K[1][0]+U(),K[2][0]+U(),($.omega[0]+$.bias[0])*2,($.omega[1]+$.bias[1])*2,($.omega[2]+$.bias[2])*2,($.specificForce[0]+$.bias[3])/20,($.specificForce[1]+$.bias[4])/20,($.specificForce[2]+$.bias[5])/20,$.fuel/7000,$.rcsGas/60,$.throttle,$.engineOn,$.igniteTimer>0?1:0,Math.min($.ignitionsLeft,3)/3,$.gimbal[0]/0.1,$.gimbal[1]/0.1,$.fins[0],$.fins[1],X.roll*10,X.pitch*10,X.velocity[2]/2,$.contacts/4,$.t/dQ,J.min_throttle,J.max_thrust/(q*V)/3,V/10,oQ($),X.angular[0]*10,X.angular[1]*10]}judge($,J){let Q=N5($.t,$,J),Z=p1($.pos,Q.centre),X=b8($.quat),K=y8(X,2),Y=Math.acos(Q1(K[2],-1,1)),W=p1($.vel,r0(Q.velocity,P1(Q.angular,Z))),G=p1($6(X,$.omega),Q.angular),H=$.contacts>=3&&d1(W)<0.5&&d1(G)<0.1&&$.engineOn===0&&$.igniteTimer===0;$.settle=H?$.settle+x6:0;let U=S8($,J),[q,V]=$.comXY,F=tG.map((A)=>{let[S,k]=iQ[A];return h6(Q.rotation,p1(r0($.pos,$6(X,[S-q,k-V,-U-y6])),Q.centre))}),M=h6(Q.rotation,Z),z=F.some((A,S)=>{let k=F[(S+1)%F.length];return(k[0]-A[0])*(M[1]-A[1])-(k[1]-A[1])*(M[0]-A[0])<0}),N=r0($.pos,$6(X,[0,0,-S8($,J)])),D=h6(Q.rotation,p1(N,Q.centre)),C=Math.abs(D[0])<Q.halfLength+5&&Math.abs(D[1])<Q.halfWidth+5,R=F6.FLYING;if($.t>=dQ-0.001)R=F6.TIMEOUT;if(Math.hypot(Z[0],Z[1])>2500||Z[2]>6000||Y>1.2||d1($.omega)>aG)R=F6.LOST;if(N[2]<$Z(N[0],N[1],$.t,$,J)+0.3&&!C)R=F6.SPLASHED;if($.touched>0&&z)R=F6.TIPPED;if($.impact>J.leg_crush_speed||$.sideImpact>J.leg_side_speed||$.touchTilt>D1(J.leg_touch_tilt))R=F6.CRASHED;if(D[2]<0.5&&C&&$.contacts===0)R=F6.CRASHED;if($.settle>=1.5)R=F6.LANDED;if(![...$.pos,...$.vel,...$.quat,...$.omega].every(Number.isFinite))R=F6.LOST;return R}}function YH(){let $=document.createElement("canvas");$.width=$.height=1024;let J=$.getContext("2d");if(!J)throw Error("No 2D canvas");J.fillStyle="#2b2d30",J.fillRect(0,0,1024,1024);for(let X=0;X<9000;X++){let K=30+Math.random()*30;J.fillStyle=`rgba(${K},${K+2},${K+5},${Math.random()*0.35})`,J.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*30,2+Math.random()*6)}J.strokeStyle="rgba(0,0,0,0.35)",J.lineWidth=2;for(let X=0;X<=1024;X+=64)J.beginPath(),J.moveTo(X,0),J.lineTo(X,1024),J.stroke(),J.beginPath(),J.moveTo(0,X),J.lineTo(1024,X),J.stroke();let Q=J.createRadialGradient(512,512,30,512,512,330);Q.addColorStop(0,"rgba(10,8,6,0.85)"),Q.addColorStop(1,"rgba(10,8,6,0)"),J.fillStyle=Q,J.fillRect(0,0,1024,1024),J.strokeStyle="rgba(235,235,230,0.92)",J.lineWidth=22,J.beginPath(),J.arc(512,512,300,0,Math.PI*2),J.stroke(),J.lineWidth=46,J.lineCap="butt",J.beginPath(),J.moveTo(330,330),J.lineTo(694,694),J.moveTo(694,330),J.lineTo(330,694),J.stroke();for(let X=0;X<1024;X+=48)J.fillStyle=X/48%2?"#d6b11a":"#151515",J.fillRect(X,0,48,18),J.fillRect(X,1006,48,18),J.fillRect(0,X,18,48),J.fillRect(1006,X,18,48);let Z=new l5($);return Z.anisotropy=8,Z.colorSpace=B7,Z}function WH(){let $=document.createElement("canvas");$.width=$.height=256;let J=$.getContext("2d");if(!J)throw Error("No 2D canvas");for(let Q=0;Q<2500;Q++){let Z=Math.random()*Math.PI*2,X=0.62+Math.pow(Math.random(),2.2)*0.38;J.fillStyle=`rgba(255,255,255,${0.15+Math.random()*0.35*(1-(X-0.62)/0.38)})`,J.beginPath(),J.arc(128+Math.cos(Z)*X*128,128+Math.sin(Z)*X*128,1+Math.random()*3,0,Math.PI*2),J.fill()}return new l5($)}class l4{environment;ship=new R1;deck;hull;foam;walls=[];stern=new R1;beacon=new U5(16724000,0,60,2);halfWidth=26;mars=!1;hullDepth=[];probe=new _;constructor($){this.environment=$;let J=new A1({color:3816770,roughness:0.85,metalness:0.4}),Q=new A1({color:1908772,roughness:0.9,metalness:0.3}),Z=new A1({map:YH(),roughness:0.92,metalness:0.25});this.deck=new x0(new O1(1,1,0.6),[J,J,J,J,Z,J]),this.deck.position.z=-0.3,this.deck.receiveShadow=!0,this.hull=new x0(new O1(1,1,1),Q),this.hull.receiveShadow=this.hull.castShadow=!0,this.ship.add(this.deck,this.hull),this.foam=new x0(new o6(1,1),new S6({map:WH(),color:14542570,transparent:!0,opacity:0.6,depthWrite:!1})),this.ship.add(this.foam);for(let Y of[-1,1]){let W=new x0(new O1(1,0.8,3.5),J);W.castShadow=W.receiveShadow=!0,this.walls.push({mesh:W,side:Y}),this.ship.add(W)}let X=new A1({color:13607708,roughness:0.7});for(let Y=0;Y<5;Y++){let W=new x0(new O1(6,3.2,3),Y%2?J:X);W.position.set(0,(Y-2)*7,1.5),W.castShadow=!0,this.stern.add(W)}let K=new x0(new a1(0.25,0.3,14,8),J);K.rotation.x=Math.PI/2,K.position.set(0,0,7),this.stern.add(K),this.beacon.position.set(0,0,14.5),this.stern.add(this.beacon),this.ship.add(this.stern),this.resize(26),$.root.add(this.ship)}resize($){this.halfWidth=$;let J=$*r5;this.deck.scale.set(J*2,$*2,1),this.hull.scale.set(J*2+4,$*2+2,7),this.hull.position.z=-4.1;for(let{mesh:Q,side:Z}of this.walls)Q.scale.set(J*1.3,1,1),Q.position.set(-J*0.1,Z*($+0.4),1.75);this.stern.position.set(-J-4,0,0),this.foam.scale.set((J+4)*2/0.62,($+3)*2/0.62,1)}configure($){this.mars=($.gravity??9.81)<5,this.resize($.deck_half_width??26)}update($,J){if($.phase0!==void 0&&!Number.isNaN($.phase0))this.environment.ocean.setPhases([$.phase0,$.phase1??0,$.phase2??0,$.phase3??0]);this.ship.position.set($.deck_x,$.deck_y,$.deck_z),this.ship.rotation.set($.deck_roll,$.deck_pitch,0,"YXZ"),this.foam.position.z=-$.deck_z+0.15,this.foam.material.opacity=0.5+0.15*Math.sin(J*1.3),this.beacon.intensity=Math.sin(J*4)>0.6?60:0}anchor($){return this.ship.getWorldPosition($)}floor(){return this.anchor(this.probe).y+10}surfaceAt($){let J=this.ship.worldToLocal(this.probe.copy($)),Q=this.halfWidth,Z=Q*r5;if(Math.abs(J.x)<=Z&&Math.abs(J.y)<=Q&&J.z>-2)return{deck:!0,y:this.ship.localToWorld(this.probe.set(J.x,J.y,0)).y};return{deck:!1,y:this.environment.waterLevel($.x,-$.z)}}resetEffects(){this.hullDepth.length=0}waterline(){let $=this.halfWidth,J=$*r5,Q=[];for(let Z of[-0.6,0,0.6])Q.push([J+1,Z*$],[-J-1,Z*$]);for(let Z of[-0.66,-0.33,0,0.33,0.66])Q.push([Z*J,$+1],[Z*J,-$-1]);return Q.map(([Z,X])=>this.ship.localToWorld(new _(Z,X,-3)))}emitEffects($,J){if(this.mars||$<=0)return;let Q=this.anchor(new _);this.waterline().forEach((Z,X)=>{let K=this.environment.waterLevel(Z.x,-Z.z),Y=K-Z.y,W=this.hullDepth[X];if(this.hullDepth[X]=Y,W===void 0||Math.abs(Y-W)>1)return;let G=Math.min((Y-W)/$,3);if(G<0.5||Y<-0.4)return;let H=Math.min(Math.round((G-0.4)*4*$*60),12),U=Z.clone().sub(Q).setY(0).normalize();for(let q=0;q<H;q++){let V=U.clone().multiplyScalar(1+Math.random()*1.5*G).add(new _((Math.random()-0.5)*2,1.5+G*(1+Math.random()*1.5),(Math.random()-0.5)*2));J.emit(new _(Z.x+(Math.random()-0.5)*6,K+0.2,Z.z+(Math.random()-0.5)*6),V,{life:0.8+Math.random()*0.8,size0:0.6,size1:2.5+G,alpha:Math.min(0.12+0.1*G,0.45),color:[0.92,0.95,0.97],drag:0.8,buoy:-9.8})}})}}var a6=41.2,GH=3;function u7($,J,Q){let Z=document.createElement("canvas");Z.width=$,Z.height=J;let X=Z.getContext("2d");if(!X)throw Error("No 2D canvas");Q(X);let K=new l5(Z);return K.colorSpace=B7,K}function HH(){let $=u7(512,2048,(J)=>{J.fillStyle="#e9ebec",J.fillRect(0,0,512,2048);let Q=J.createLinearGradient(0,2048,0,0);Q.addColorStop(0,"rgba(18,15,12,0.98)"),Q.addColorStop(0.3,"rgba(26,22,18,0.92)"),Q.addColorStop(0.42,"rgba(48,42,36,0.55)"),Q.addColorStop(0.65,"rgba(80,72,64,0.2)"),Q.addColorStop(1,"rgba(90,80,70,0.06)"),J.fillStyle=Q,J.fillRect(0,0,512,2048);for(let Z=0;Z<260;Z++){let X=Math.random()*512,K=200+Math.random()*1200,Y=J.createLinearGradient(0,2048,0,2048-K);Y.addColorStop(0,`rgba(25,20,16,${0.25+Math.random()*0.35})`),Y.addColorStop(1,"rgba(25,20,16,0)"),J.fillStyle=Y,J.fillRect(X,2048-K,2+Math.random()*7,K)}J.strokeStyle="rgba(0,0,0,0.25)",J.lineWidth=2;for(let Z of[420,760,1100,1450,1780])J.beginPath(),J.moveTo(0,Z),J.lineTo(512,Z),J.stroke();for(let Z=0;Z<512;Z+=128)J.beginPath(),J.moveTo(Z,0),J.lineTo(Z,2048),J.stroke()});return $.anisotropy=8,$}function UH(){return u7(128,128,($)=>{$.clearRect(0,0,128,128),$.strokeStyle="#cfd2d4",$.lineWidth=5;for(let J=-128;J<256;J+=18)$.beginPath(),$.moveTo(J,0),$.lineTo(J+128,128),$.stroke(),$.beginPath(),$.moveTo(J+128,0),$.lineTo(J,128),$.stroke();$.lineWidth=10,$.strokeRect(0,0,128,128)})}function qH(){let $=u7(512,256,(J)=>{let Q=J.createLinearGradient(0,0,0,256);Q.addColorStop(0,"#2a2422"),Q.addColorStop(0.35,"#4a3a30"),Q.addColorStop(0.7,"#6b5a4c"),Q.addColorStop(1,"#8a8478"),J.fillStyle=Q,J.fillRect(0,0,512,256);for(let Z=0;Z<512;Z+=4)J.fillStyle=`rgba(0,0,0,${0.18+Math.random()*0.1})`,J.fillRect(Z,0,1,256),J.fillStyle="rgba(255,240,220,0.06)",J.fillRect(Z+2,0,1,256);for(let Z=0;Z<40;Z++)J.fillStyle=`rgba(10,8,6,${Math.random()*0.25})`,J.fillRect(Math.random()*512,0,3+Math.random()*20,60+Math.random()*190)});return $.wrapS=v5,$}function VH(){let $=[],J=0.13,Q=0.46,Z=0.95;for(let H=0;H<=24;H++){let U=H/24;$.push(new o(0.13+0.33*(1-Math.pow(1-U,1.8)),-U*0.95))}let X=new d5($,48);X.rotateX(Math.PI/2);let K=new d5([new o(0.13,0),new o(0.17,0.1),new o(0.2,0.35),new o(0.2,0.55)],32);K.rotateX(Math.PI/2);let Y=[];for(let H=0;H<=10;H++){let U=H/10;Y.push(new o(0.44-0.27*U+(H%2?0.02:0),-0.01-0.22*U))}let W=new d5(Y,40);W.rotateX(Math.PI/2);let G=new a1(0.07,0.08,0.85,14,1,!0);return G.rotateX(Math.PI/2),{bell:X,chamber:K,boot:W,lip:new w8(0.46,0.022,8,48),pipe:G,length:0.95,bellMat:new A1({map:qH(),roughness:0.55,metalness:0.75,side:_8}),innerMat:new A1({color:1709330,roughness:0.8,metalness:0.4,side:b5}),lipMat:new A1({color:9341571,roughness:0.35,metalness:0.9}),bootMat:new A1({color:12104616,roughness:0.95,metalness:0.05,side:_8}),pipeMat:new A1({color:2828326,roughness:0.6,metalness:0.7})}}function ZZ($,J){let Q=new R1,Z=-0.05,X=new x0($.bell,$.bellMat);X.position.z=-0.05;let K=new x0($.bell,$.innerMat);K.position.z=-0.05,K.scale.set(0.985,0.985,1);let Y=new x0($.lip,$.lipMat);Y.position.z=-0.05-$.length;let W=new x0($.chamber,$.lipMat);W.position.z=-0.05;let G=new x0($.boot,$.bootMat);if(Q.add(X,K,Y,W,G),!J){let H=new x0($.pipe,$.pipeMat);H.position.set(0.5,0,-0.45),Q.add(H)}return Q.traverse((H)=>{if(H instanceof x0)H.castShadow=!0}),Q}function FH(){let $=u7(512,512,(J)=>{J.fillStyle="#3a3632",J.fillRect(0,0,512,512);for(let Z=0;Z<6000;Z++){let X=40+Math.random()*40;J.fillStyle=`rgba(${X},${X-3},${X-6},0.35)`,J.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*8,2+Math.random()*8)}J.strokeStyle="rgba(0,0,0,0.5)",J.lineWidth=2;for(let Z=0;Z<16;Z++){let X=Z/16*Math.PI*2;J.beginPath(),J.moveTo(256,256),J.lineTo(256+Math.cos(X)*256,256+Math.sin(X)*256),J.stroke()}let Q=J.createRadialGradient(256,256,20,256,256,256);Q.addColorStop(0,"rgba(10,8,6,0.75)"),Q.addColorStop(1,"rgba(10,8,6,0.2)"),J.fillStyle=Q,J.fillRect(0,0,512,512)});return new x0(new k8(J1*0.99,48),new A1({map:$,roughness:0.95,metalness:0.1,side:_8}))}class d4{group=new R1;model=new R1;plume;fins=[];legs=[];centreBell=null;glow=null;legDeploy=0;comHeight=15;constructor($,{ghost:J=!1,tint:Q=new N0(1,1,1),opacity:Z=0.28}={}){$.add(this.group),this.group.add(this.model);let X=(k)=>J?K:new A1(k),K=J?new S6({color:Q,transparent:!0,opacity:Z,depthWrite:!1}):new A1({map:HH(),roughness:0.55,metalness:0.15}),Y=X({color:1776670,roughness:0.6,metalness:0.5}),W=X({color:1381912,roughness:0.75,metalness:0.2}),G=J?16:64,H=new a1(J1,J1,a6-1.2,G,1,!0);H.rotateX(Math.PI/2);let U=new x0(H,K);U.position.z=(a6+1.2)/2;let q=new a1(J1,J1,f1-a6,G,1,!0);q.rotateX(Math.PI/2);let V=new x0(q,W);V.position.z=(f1+a6)/2;let F=new x0(new k8(J1,32),X({color:328965,roughness:1}));F.position.z=f1-1.2;let M=new x0(new w8(J1-0.03,0.06,8,G),W);M.position.z=f1,this.model.add(U,V,F,M);let z=new x0(new a1(J1*0.99,J1*1.01,1.2,32),Y);if(z.rotation.x=Math.PI/2,z.position.z=0.6,this.model.add(z),!J){this.model.add(FH());let k=VH();this.centreBell=ZZ(k,!0),this.model.add(this.centreBell);for(let O=0;O<8;O++){let I=O/8*Math.PI*2+Math.PI/8,y=ZZ(k,!1);y.position.set(Math.cos(I)*1.28,Math.sin(I)*1.28,0),y.rotation.z=I,this.model.add(y)}let w=Math.PI*0.25,x=new x0(new O1(0.42,0.26,a6-3),new A1({color:14277854,roughness:0.6}));x.position.set(Math.cos(w)*(J1+0.1),Math.sin(w)*(J1+0.1),(a6+3)/2),x.rotation.z=w+Math.PI/2;let B=new x0(new O1(0.42,0.26,f1-a6-0.6),W);B.position.set(x.position.x,x.position.y,(f1+a6)/2-0.3),B.rotation.z=x.rotation.z,this.model.add(x,B);for(let O of[Math.PI*0.75,Math.PI*1.75]){let I=new x0(new O1(0.55,0.45,0.9),W);I.position.set(Math.cos(O)*(J1+0.15),Math.sin(O)*(J1+0.15),f1-2.4),I.rotation.z=O,this.model.add(I)}}let N=X({color:7302764,roughness:0.5,metalness:0.85}),D=J?K:new A1({map:UH(),color:9078916,transparent:!0,alphaTest:0.4,side:_8,metalness:0.8,roughness:0.45});for(let k=0;k<4;k++){let w=k/4*Math.PI*2,x=new R1;x.position.set(Math.cos(w)*J1,Math.sin(w)*J1,f1-1.1),x.rotation.z=w;let B=new x0(new O1(0.35,0.7,0.6),N);B.position.x=0.15,x.add(B);let O=new R1;if(O.position.x=1.1,O.add(new x0(new o6(1.5,1.2),D)),!J){let I=[[1.5,0.08,0,0.6],[1.5,0.08,0,-0.6],[0.08,1.2,0.75,0],[0.08,1.2,-0.75,0]];for(let[y,f,h,m]of I){let d=new x0(new O1(y,f,0.32),N);d.position.set(h,m,0),O.add(d)}}x.add(O),this.model.add(x),this.fins.push(O)}let C=X({color:1842463,roughness:0.55,metalness:0.3}),R=X({color:4868942,roughness:0.6,metalness:0.7}),A=X({color:10132897,roughness:0.3,metalness:0.95}),S=Math.hypot(D5-J1-0.3,1.6+y6);for(let k=0;k<4;k++){let w=k/4*Math.PI*2+Math.PI/4,x=new R1;x.position.set(Math.cos(w)*(J1+0.3),Math.sin(w)*(J1+0.3),1.6),x.rotation.z=w;let B=new R1,O=new w7;O.moveTo(-0.6,0),O.lineTo(0.6,0),O.lineTo(0.22,S),O.lineTo(-0.22,S),O.closePath();let I=new T7(O,{depth:0.45,bevelEnabled:!0,bevelSize:0.05,bevelThickness:0.05,bevelSegments:1});I.translate(0,0,-0.225),I.applyMatrix4(new $1().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1));let y=new x0(I,C),f=new x0(new a1(0.95,1.05,0.22,24),R);f.rotation.x=Math.PI/2,f.position.z=S+0.1;let h=new x0(new O1(0.5,0.5,0.6),R);h.position.z=S-0.2,B.add(y,f,h),x.add(B),this.model.add(x);let m=null;if(!J)m=new x0(new a1(0.09,0.12,1,10),A),this.model.add(m);this.legs.push({arm:B,legLen:S,strut:m,angle:w})}if(!J)this.model.traverse((k)=>{if(k instanceof x0)k.castShadow=!0});if(this.plume=new T4(-1,J?Q:void 0,!J),this.model.add(this.plume.pivot),!J)this.glow=new U5(16752704,0,300,2),this.glow.position.set(0,0,-14),this.model.add(this.glow)}get plumeLength(){return this.plume.length}setComHeight($){this.comHeight=$,this.model.position.z=-$}reset(){this.legDeploy=0;for(let $ of this.legs)if($.arm.visible=!0,$.strut)$.strut.visible=!0}update($,J,Q,Z,X){if(this.group.position.set($.x,$.y,$.z),this.group.quaternion.set($.qx,$.qy,$.qz,$.qw),$.legs!==void 0&&!Number.isNaN($.legs)){this.legDeploy=Math.max($.legs,0);for(let U of this.legs)if(U.arm.visible=$.legs>=0,U.strut)U.strut.visible=$.legs>=0}else{let q=$.z-$.deck_z-this.comHeight-y6<350||$.contacts>0?1:0;this.legDeploy+=(q-this.legDeploy)*Math.min(J*1.6,1)}let K=Math.atan2(D5-J1-0.3,-(1.6+y6));for(let U of this.legs)if(U.arm.rotation.y=this.legDeploy*K,U.strut){let q=new _(Math.cos(U.angle)*J1,Math.sin(U.angle)*J1,10.5),V=U.arm.rotation.y,F=0.82*U.legLen,M=J1+0.3+Math.sin(V)*F,z=new _(Math.cos(U.angle)*M,Math.sin(U.angle)*M,1.6+Math.cos(V)*F);U.strut.position.copy(q.clone().add(z).multiplyScalar(0.5)),U.strut.scale.set(1,Math.max(q.distanceTo(z),0.1),1),U.strut.quaternion.setFromUnitVectors(new _(0,1,0),z.clone().sub(q).normalize())}this.fins.forEach((U,q)=>{U.rotation.x=(q%2===0?$.fin_x:$.fin_y)*0.35*(q<2?1:-1)});let Y=s0.degToRad(X.gimbal_range??5)*GH,W=$.gimbal_x*Y,G=$.gimbal_y*Y;this.centreBell?.rotation.set(-G,W,0),this.plume.pivot.rotation.set(-G,W,0);let H=Math.hypot($.vx-$.wind_x,$.vy-$.wind_y,$.vz-$.wind_z);if(this.plume.update({thrust:$.thrust,airDensity:Z,airspeed:H,time:Q}),this.glow)this.glow.intensity=$.thrust>0.01?2500*(0.6+0.4*$.thrust)*(0.9+0.1*Math.random()):0}nozzle($){return this.model.localToWorld($.set(0,0,-1))}exhaustDir($){return this.plume.direction($)}thrusterPuffs($){let J=[];for(let[Q,Z]of[["x",$.rcs_x],["y",$.rcs_y],["z",$.rcs_z]]){if(Math.abs(Z)<0.3)continue;let X=new _(Q==="y"?Math.sign(Z)*2.2:0,Q==="x"?-Math.sign(Z)*2.2:0,0);if(Q==="z")X.set(2.2,0,0);let K=this.model.localToWorld(new _(0,0,45.3).add(X)),Y=this.model.localToWorld(X.clone().multiplyScalar(3).add(new _(0,0,45.3))).sub(K).normalize();J.push({position:K,direction:Y})}return J}dispose(){this.group.parent?.remove(this.group)}}var l7=["gravity","air_density","scale_height","wind_speed","wind_direction","wind_shear","wind_veer","gust_strength","gust_timescale","turbulence","updraft","microburst_chance","microburst_strength","rain","wave_height","wave_period","wave_direction","swell_height","swell_period","ship_roll_period","ship_heave_period","ship_damping","ship_drift","ship_station_error","deck_half_width","deck_friction","dry_mass","fuel_mass","com_height","com_offset","slosh_fraction","slosh_damping","drag_coefficient","leg_stiffness","leg_damping","leg_deploy_time","leg_max_q","leg_crush_speed","leg_side_speed","leg_touch_tilt","max_thrust","min_throttle","throttle_lag","gimbal_range","gimbal_rate","thrust_misalignment","isp","ignition_delay","max_ignitions","thrust_noise","grid_fin_authority","fin_rate","fin_stall_angle","rcs_thrust","rcs_gas","start_altitude","start_speed","start_offset","start_lateral_speed","start_tilt","start_spin","gps_noise","velocity_noise","attitude_noise","sensor_latency","gps_dropout","gyro_bias","accel_bias","actuator_noise"];var NH=[[0.5,"Calm"],[1.6,"Light air"],[3.4,"Light breeze"],[5.5,"Gentle breeze"],[8,"Moderate breeze"],[10.8,"Fresh breeze"],[13.9,"Strong breeze"],[17.2,"Near gale"],[20.8,"Gale"],[24.5,"Strong gale"],[28.5,"Storm"],[1/0,"Violent storm"]],DH=[[0.05,"Glassy"],[0.1,"Rippled"],[0.5,"Smooth"],[1.25,"Slight"],[2.5,"Moderate"],[4,"Rough"],[6,"Very rough"],[9,"High"],[1/0,"Phenomenal"]],MH=["ahead of the ship","the ship's front-left","the ship's left","the ship's back-left","behind the ship","the ship's back-right","the ship's right","the ship's front-right"],XZ={groups:["wind","weather","sea","booster","engine","controls","sensors","start"],openGroups:["wind","weather","sea"],titles:{rain:"Rain",air_density:"Air density",scale_height:"Atmosphere height",wind_shear:"Wind shear",wind_veer:"Wind turning with height",gust_strength:"Gusts",gust_timescale:"Gust length",turbulence:"Turbulence",updraft:"Updrafts",microburst_chance:"Microburst chance",microburst_strength:"Microburst strength",wave_period:"Wave period",swell_height:"Swell",swell_period:"Swell period",ship_roll_period:"Ship roll period",ship_heave_period:"Ship heave period",ship_damping:"Ship damping",ship_drift:"Ship drift",ship_station_error:"Ship wander",deck_half_width:"Deck half-width",deck_friction:"Deck grip",dry_mass:"Empty mass",fuel_mass:"Fuel at start",com_height:"Centre of mass height",com_offset:"Centre of mass offset",slosh_fraction:"Sloshing fuel",slosh_damping:"Slosh baffles",drag_coefficient:"Drag",leg_stiffness:"Leg stiffness",leg_damping:"Leg shock absorbers",leg_deploy_time:"Leg deployment time",leg_max_q:"Legs survive airflow up to",leg_crush_speed:"Legs crush above",leg_side_speed:"Legs survive sliding up to",leg_touch_tilt:"Legs survive leaning up to",max_thrust:"Engine thrust",min_throttle:"Lowest throttle",throttle_lag:"Throttle lag",gimbal_range:"Engine gimbal",gimbal_rate:"Gimbal speed",thrust_misalignment:"Engine misalignment",isp:"Engine efficiency (Isp)",ignition_delay:"Ignition delay",max_ignitions:"Engine ignitions",thrust_noise:"Thrust jitter",grid_fin_authority:"Grid fin power",fin_rate:"Grid fin speed",fin_stall_angle:"Grid fin stall angle",rcs_thrust:"Thruster force",rcs_gas:"Thruster gas",start_altitude:"Start height",start_speed:"Start descent speed",start_offset:"Start distance from ship",start_lateral_speed:"Start sideways speed",start_tilt:"Start tilt",start_spin:"Start tumble",gps_noise:"GPS noise",velocity_noise:"Velocity noise",attitude_noise:"Attitude noise",sensor_latency:"Sensor delay",gps_dropout:"GPS dropouts",gyro_bias:"Gyro bias",accel_bias:"Accelerometer bias",actuator_noise:"Actuator noise"},compasses:{wind_direction:{title:"Wind",magnitude:"wind_speed",from:!0},wave_direction:{title:"Waves",magnitude:"wave_height",from:!1}},words:{wind_speed:NH,wave_height:DH,swell_height:[[0.05,"None"],[1,"Low"],[2,"Moderate"],[1/0,"Heavy"]],rain:[[0.05,"Dry"],[0.3,"Drizzle"],[0.65,"Rain"],[1/0,"Downpour"]],turbulence:[[0.05,"Smooth"],[1,"Light"],[2,"Moderate"],[1/0,"Severe"]],gust_strength:[[0.05,"None"],[3,"Light"],[6,"Strong"],[1/0,"Violent"]]},percent:new Set(["slosh_fraction","microburst_chance","min_throttle","thrust_noise","actuator_noise","deck_friction","ship_damping"]),formats:{max_ignitions:($)=>$===1?"One shot":`${$-1} relight${$>2?"s":""}`,wind_veer:($)=>Math.abs($)<0.5?"Steady":`${$>0?"↺ left":"↻ right"} ${Math.abs($).toFixed(0)}°/km`,gps_dropout:($)=>$<0.0001?"Never":`Every ~${Math.round(1/$)} s`},notes:{max_ignitions:"How many times the centre engine can be lit: igniter fluid is limited. Only the centre engine of nine fires for the landing, as on Falcon 9."},planets:{Earth:{gravity:9.81,air_density:1.225,scale_height:8500},Mars:{gravity:3.71,air_density:0.02,scale_height:11100},Moon:{gravity:1.62,air_density:0,scale_height:8500}},sideOf:($)=>MH[Math.round(($%360+360)%360/45)%8]??""};var h1=($,J,Q)=>$[J]??Q;function zH($,J){let Q=J?0:h1($,"wave_height",0),Z=J?0:h1($,"swell_height",0),X=h1($,"wave_period",8);return{waveHeight:Q,trains:[[0.35*Q,X,0],[0.2*Q,0.77*X,0.4],[0.15*Q,1.25*X,-0.5],[0.4*Z,h1($,"swell_period",14),0.6],[J?0:0.06+0.05*Q,2.3,1.1],[J?0:0.04+0.03*Q,1.6,-1.3]]}}var KZ={brand:"LABQOAT / HOVERSLAM",simulator:new u4,paramNames:l7,outcomes:[{name:"flying",banner:"",tone:"",effect:"none",tally:""},{name:"landed",banner:"TOUCHDOWN CONFIRMED",tone:"good",effect:"none",tally:"landed"},{name:"crashed",banner:"RAPID UNSCHEDULED DISASSEMBLY",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"tipped",banner:"TIPPED OVER",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"splashed",banner:"SPLASHDOWN — MISSED THE SHIP",tone:"bad",effect:"splash",tally:"splashed"},{name:"lost",banner:"LOSS OF CONTROL",tone:"bad",effect:"explode",tally:"lost"},{name:"timeout",banner:"OUT OF TIME",tone:"bad",effect:"none",tally:""}],tallies:[{key:"exploded",label:"Exploded",tone:"bad",color:"#e58f7c"},{key:"splashed",label:"Splashed",tone:"sea",color:"#8fb8d8"},{key:"lost",label:"Lost control",tone:"warn",color:"#e9d29a"},{key:"landed",label:"Landed",tone:"good",color:"#b5d7b4"}],attemptStart:{callout:"LANDING ATTEMPT START",sound:($,J)=>$.sonicBoom(J)},events:[{key:"startup",callout:"LANDING BURN STARTUP",happens:($,J)=>J.starting>0.5&&$.starting<0.5,sound:($,J)=>$.ignition(J)},{key:"relight",callout:"ENGINE RELIGHT",tone:"warn",happens:($,J,Q)=>J.engine_on>0.5&&$.engine_on<0.5&&Q.happened("cutoff")},{key:"cutoff",callout:"ENGINE CUTOFF",tone:"warn",happens:($,J)=>J.engine_on<0.5&&$.engine_on>0.5&&J.contacts<0.5},{key:"legs",once:!0,callout:"LANDING LEGS DEPLOY",sound:($,J)=>$.legs(J),happens:($,J,Q)=>J.legs!==void 0&&!Number.isNaN(J.legs)?J.legs>0&&($.legs??0)<=0:Q.height<350},{key:"legs-torn",once:!0,callout:"LANDING LEGS TORN OFF",tone:"bad",happens:($,J)=>(J.legs??0)<0&&($.legs??0)>=0},{key:"gps",callout:"GPS SIGNAL LOST",tone:"warn",happens:($,J)=>J.gps_out>0.5&&$.gps_out<0.5},{key:"touchdown",once:!0,callout:"TOUCHDOWN",happens:($,J)=>J.contacts>0.5&&$.contacts<0.5,sound:($,J,Q,Z)=>$.touchdown(Math.abs(Z.vz-Q.vz)+Math.abs(Z.vz),J)}],milestones:{kinds:gQ,book:mQ},learning:{outcomes:[{key:"landed",title:"Landed",color:"#b5d7b4"},{key:"crashed",title:"Crashed",color:"#e58f7c"},{key:"tipped",title:"Tipped over",color:"#d9a066"},{key:"splashed",title:"Missed the ship",color:"#8fb8d8"},{key:"lost",title:"Lost control",color:"#c3a6dd"},{key:"timeout",title:"Out of time",color:"#a3aca4"}],metrics:[{key:"burn_altitude",title:"Landing burn starts",format:($)=>`${Math.round($)} m`,color:"#e9d29a",better:""},{key:"touchdown_speed",title:"Touchdown speed",format:($)=>`${$.toFixed(1)} m/s`,color:"#e58f7c",better:"lower is softer"},{key:"miss_distance",title:"Miss distance",format:($)=>`${$.toFixed(1)} m`,color:"#8fb8d8",better:"lower is better"},{key:"fuel_left",title:"Fuel left",format:($)=>`${Math.round(100*$)}%`,color:"#7fc8c0",better:"higher is better"},{key:"flight_time",title:"Flight time",format:($)=>`${$.toFixed(1)} s`,color:"#f1f2e9",better:""},{key:"ignitions",title:"Engine starts",format:($)=>$.toFixed(2),color:"#c3a6dd",better:"1 is a clean hoverslam"}]},controls:XZ,startOnly:new Set(["fuel_mass","max_ignitions","rcs_gas","thrust_misalignment","com_offset","microburst_chance"]),worldGroups:new Set(["weather","sea","planet"]),hiddenScenarios:new Set(["mars"]),supercutScenario:"calm",siteCameras:{site:{label:"Deck",offset:[40,6,-22],frame:150},far:{label:"Boat",offset:[-320,1,260],frame:120}},createVehicle:($,J)=>new d4($,J),createSite:($)=>new l4($),look($){let J=h1($,"gravity",9.81)<5,{trains:Q,waveHeight:Z}=zH($,J);return{storm:J?0:PQ(h1($,"wind_speed",0),h1($,"gust_strength",0),h1($,"wave_height",0)),rain:h1($,"rain",0),wind:h1($,"wind_speed",0),waveHeight:Z,mars:J,timeOfDay:0.38,waves:{trains:Q,direction:h1($,"wave_direction",0)*Math.PI/180,crest:Z/2}}},readout($,J){return{altitude:Math.max($.z-h1(J,"com_height",15)-y6-$.deck_z,0),distanceToTarget:Math.hypot($.x-$.deck_x,$.y-$.deck_y),gimbalRange:h1(J,"gimbal_range",5)}},airDensity:($,J)=>h1(J,"air_density",1.2)*Math.exp(-Math.max($.z,0)/h1(J,"scale_height",8500)),comHeight:($,J)=>$?.com_z!==void 0&&!Number.isNaN($.com_z)?$.com_z:h1(J,"com_height",15)};async function RH(){let $=await fetch("params.json");if(!$.ok)throw Error(`Cannot load params.json: ${$.status}`);let J=new n7(await $.json(),l7),Q=new v4(Z0("stage")),Z=new z4(Q.renderer,Q.scene),X=new I4(KZ,J,{stage:Q,environment:Z,effects:new F4(Q.scene),exhaust:new R4(Q.scene),sound:new W6("sounds/"),recorder:new P4(Q),runs:new o7("runs"),keyboard:new O4,help:new h4,announcer:new f4,hud:new p4});Object.assign(window,{hoverslam:{stage:Q,environment:Z,...X.debug()}}),await X.start()}RH().catch(($)=>{let J=document.getElementById("loading");if(J)J.textContent=`Failed to load: ${$ instanceof Error?$.message:String($)}`;console.error($)});
