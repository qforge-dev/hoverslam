function R6($){if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1e4)return`${Math.round($/1000)}k`;return`${Math.round($)}`}function O6($){if($>=1e9)return`${($/1e9).toFixed(2)}B`;if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1000)return`${($/1000).toFixed(0)}k`;return`${$}`}function $6($){if($<60)return`${$.toFixed(0)}s`;if($<3600)return`${Math.floor($/60)}m ${String(Math.floor($%60)).padStart(2,"0")}s`;return`${Math.floor($/3600)}h ${String(Math.floor($%3600/60)).padStart(2,"0")}m`}var w6={outcome:"landed",stat:"landing_rate",attemptsDo:"land",itDoes:"lands",scenarioDoes:"lands",title:"Lands",nouns:"landings"};class G${scenarios;stat;trained;constructor($,J=w6.stat){this.scenarios=$;this.stat=J;this.trained=$.filter((Z)=>Z.in_training).map((Z)=>Z.key)}has($){return this.scenarios.some((J)=>J.key===$)}title($){return this.scenarios.find((J)=>J.key===$)?.title??$}stats($,J){return $.stats[J]??{}}lands($,J,Z=0){return this.rate($,J)>Z}rate($,J){return this.stats($,J)[this.stat]??0}landedIn($){return this.trained.filter((J)=>this.lands($,J)).length}trainedLandingRate($){return this.trained.reduce((J,Z)=>J+this.rate($,Z),0)/Math.max(this.trained.length,1)}}function H$($,J,Z,Q=w6.stat){let X=[];for(let K of J(new G$($.scenarios,Q))){let Y=$.exams.findIndex((W)=>{try{return K.reached(W)}catch{return!1}});if(Y>=0)X.push({key:K.key,kind:K.kind,title:K.title,detail:K.detail,exam:Y})}return X.sort((K,Y)=>K.exam-Y.exam||Z.indexOf(K.kind)-Z.indexOf(Y.kind))}var a0=($,J)=>[$[0]+J[0],$[1]+J[1],$[2]+J[2]],g1=($,J)=>[$[0]-J[0],$[1]-J[1],$[2]-J[2]],W6=($,J)=>[$[0]*J,$[1]*J,$[2]*J],m6=($,J)=>$[0]*J[0]+$[1]*J[1]+$[2]*J[2],S1=($,J)=>[$[1]*J[2]-$[2]*J[1],$[2]*J[0]-$[0]*J[2],$[0]*J[1]-$[1]*J[0]],d1=($)=>Math.hypot($[0],$[1],$[2]),J6=($,J)=>[m6($[0],J),m6($[1],J),m6($[2],J)],u6=($,J)=>[$[0][0]*J[0]+$[1][0]*J[1]+$[2][0]*J[2],$[0][1]*J[0]+$[1][1]*J[1]+$[2][1]*J[2],$[0][2]*J[0]+$[1][2]*J[1]+$[2][2]*J[2]],l8=($,J)=>[$[0][J],$[1][J],$[2][J]],Z1=($,J,Z)=>Math.min(Math.max($,J),Z),M1=($)=>$*Math.PI/180;function d8([$,J,Z,Q]){return[[1-2*(Z*Z+Q*Q),2*(J*Z-$*Q),2*(J*Q+$*Z)],[2*(J*Z+$*Q),1-2*(J*J+Q*Q),2*(Z*Q-$*J)],[2*(J*Q-$*Z),2*(Z*Q+$*J),1-2*(J*J+Z*Z)]]}function q$($,J){let[Z,Q,X,K]=$,[Y,W,G,H]=J;return[Z*Y-Q*W-X*G-K*H,Z*W+Q*Y+X*H-K*G,Z*G-Q*H+X*Y+K*W,Z*H+Q*G-X*W+K*Y]}function n8($){let J=Z1($,0,1);return J*J*(3-2*J)}var c8=($)=>1+0.6*n8(($-0.75)/0.35),V$=($)=>1-0.5*n8(($-0.75)/0.15)*(1-n8(($-1.1)/0.2));function F$($,J,Z,Q){let X=1/Z,K=Math.abs($)-J;if(K<=0)return X*$;return Math.sign($)*X*J*(0.6+0.4*Math.exp(-K/Q))*Math.max(Math.cos(K),0)}var U$=8,DQ=($)=>1+0.5*n8(($-0.4)/0.6);class J9{body;constructor($){this.body=$}finLift($,J){return F$($,J,this.body.finMaxDeflection,this.body.finStallFalloff)}loads($,J){let Z=this.body,{vAir:Q,omega:X,air:K,sound:Y,fins:W,legs:G,thrust:H,h:q}=$,[U,V]=$.comXY,F=d1(Q)+0.000001,M=F/Y,z=0.5*K*F**2,N=Z1(4*-Q[2]/F,0,1),D=(Q[0]**2+Q[1]**2)/(F*F),L=J.drag_coefficient*c8(M),R=H/(z*Z.axialArea+1),k=Z.plumeShield*(1-Math.exp(-R/Z.plumeThrustScale))*N,j=L*Z.axialArea*(1-k)+Z.legDragArea*G*c8(M),A=-0.5*K*j*F*Q[2],w,b;if(Z.sideLoad!=="linear")[w,b]=this.slenderBody($,A);else{let x0=L+(Z.crossflowDrag-L)*D,n=[-0.5*K*x0*Z.lateralArea*F*Q[0],-0.5*K*x0*Z.lateralArea*F*Q[1]],$0=Z.cpFraction??0.6,k0=($0+((Z.cpBroadside??0.5)-$0)*D)*Z.length;w=[n[0],n[1],A];let O0=((Z.length-q)**3+q**3)/3,G0=-0.5*K*x0*(Z.lateralArea/Z.length)*F*O0;b=a0(S1([-U,-V,k0-q],w),[G0*X[0],G0*X[1],0])}let B=[-U,-V,Z.length-q-Z.finDrop],E=a0(Q,S1(X,B)),S=d1(E)+0.000001,v=S/Y,h=0.5*K*S**2,p=[-E[0],-E[1],-E[2]],l=M1(J.fin_stall_angle),d=(x0)=>x0-Math.PI*Math.floor((x0+Math.PI/2)/Math.PI),r=[this.finLift(d(W[0]*Z.finMaxDeflection+Math.atan2(p[0],p[2])),l)*Math.sign(p[2]),this.finLift(d(W[1]*Z.finMaxDeflection+Math.atan2(p[1],p[2])),l)*Math.sign(p[2])],g=Z1(4*Math.abs(p[2])/S,0,1),q0=J.grid_fin_authority*h*Z.finArea*g*V$(v),H0=h*Z.finDragArea*c8(v)*(1+Z.finInducedDrag*((r[0]*g)**2+(r[1]*g)**2)),A0=a0([r[0]*q0,r[1]*q0,0],W6(E,-H0/S));return{drag:w,dragTorque:b,fins:A0,finsTorque:S1(B,A0)}}slenderBody($,J){let Z=this.body,{vAir:Q,omega:X,air:K,sound:Y,h:W}=$,[G,H]=$.comXY,q=d1(Q)+0.000001,U=Z.lateralArea/Z.length,{crossflowFactor:V,baseArea:F}=Z,M=[0,0,J],z=S1([-G,-H,0],M),N=(A,w)=>{M[0]+=w[0],M[1]+=w[1],z=a0(z,S1(A,w))},D=[-G,-H,(Q[2]<0?0:Z.length)-W],L=a0(Q,S1(X,D)),R=Math.abs(Q[2])/q,k=-K*F*Math.abs(Q[2])*Math.sqrt((1+R)/2);N(D,[k*L[0],k*L[1],0]);let j=Z.length/U$;for(let A=0;A<U$;A++){let w=[-G,-H,(A+0.5)*j-W],b=a0(Q,S1(X,w)),B=Math.hypot(b[0],b[1]),E=-0.5*K*V*Z.crossflowDrag*DQ(B/Y)*U*j*B;N(w,[E*b[0],E*b[1],0])}return[M,z]}}function i8($,J){return J.air_density*Math.exp(-Math.max($,0)/J.scale_height)}function N$($){return Math.sqrt(401.87*(288.15-0.0065*Z1($,0,11000)))}function o8($,J,Z,Q){let X=Q.wind_speed*Math.min(Math.pow(Math.max($,1)/10,Q.wind_shear),3),K=M1(Q.wind_direction+Q.wind_veer*$/1000),[Y,W,G]=Z.micro,H=Z1((J-W)/8,0,1),q=Q.microburst_strength*Y*Math.sin(Math.PI*H)**2;return[X*Math.cos(K)+Z.gust[0]+Z.turb[0]+0.4*q*Math.cos(G),X*Math.sin(K)+Z.gust[1]+Z.turb[1]+0.4*q*Math.sin(G),Z.updraft+Z.turb[2]-q]}function D$($,J,Z,Q){let X=(K,Y,W)=>{let G=Math.exp(-Z/Y);return K*G+W*Math.sqrt(1-G*G)*Q.gaussian()};$.gust=[X($.gust[0],J.gust_timescale,J.gust_strength),X($.gust[1],J.gust_timescale,J.gust_strength)],$.turb=[X($.turb[0],0.4,J.turbulence),X($.turb[1],0.4,J.turbulence),X($.turb[2],0.4,J.turbulence)],$.updraft=X($.updraft,6,J.updraft)}function M$($,J){let Z=[J.gaussian()*$.gust_strength,J.gaussian()*$.gust_strength],Q=[J.gaussian()*$.turbulence,J.gaussian()*$.turbulence,J.gaussian()*$.turbulence],X=J.gaussian()*$.updraft;return{gust:Z,turb:Q,updraft:X}}function z$($,J){return[J.uniform()<$.microburst_chance?1:0,3+J.uniform()*22,J.uniform()*6.283]}class Z9{specs;byName;constructor($,J){this.specs=$,this.byName=new Map($.map((Q)=>[Q.name,Q]));let Z=J.filter((Q)=>!this.byName.has(Q));if(Z.length)throw Error(`Parameter table lacks ${Z.join(", ")}`)}spec($){return this.byName.get($)}values($={}){return Object.fromEntries(this.specs.map((J)=>[J.name,$[J.name]??J.nominal]))}}class Y8{tensors=new Map;constructor($,J){for(let Z of J){let Q=Z.shape.reduce((X,K)=>X*K,1);this.tensors.set(Z.name,{data:$.subarray(Z.offset,Z.offset+Q),shape:Z.shape})}}static fromBuffer($,J){return new Y8(new Float32Array($),J)}static pilotParameters($){return $.filter((J)=>J.name.startsWith("actor.")).reduce((J,Z)=>J+Z.shape.reduce((Q,X)=>Q*X,1),0)}act($){let J=this.tensor("norm_mean").data,Z=this.tensor("norm_var").data,Q=new Float32Array($.length);for(let G=0;G<$.length;G++)Q[G]=Z1((($[G]??0)-(J[G]??0))/Math.sqrt((Z[G]??1)+0.00000001),-10,10);let X=Array.from(this.mlp("actor",Q)),K=this.mlp("critic",Q),Y=K[0]??0,W=K[1]??0;return{action:X,value:Y,confidence:1/(1+Math.exp(-W))}}tensor($){let J=this.tensors.get($);if(!J)throw Error(`Policy file lacks ${$}`);return J}mlp($,J){let Z=J;for(let Q=0;Q<3;Q++){let X=this.tensor(`${$}.${Q}.w`),K=this.tensor(`${$}.${Q}.b`),Y=X.shape[0]??0,W=X.shape[1]??0,G=new Float32Array(W);for(let H=0;H<W;H++)G[H]=K.data[H]??0;for(let H=0;H<Y;H++){let q=Z[H]??0;if(q===0)continue;let U=H*W;for(let V=0;V<W;V++)G[V]=(G[V]??0)+q*(X.data[U+V]??0)}if(Q<2)for(let H=0;H<W;H++){let q=G[H]??0;G[H]=q/(1+Math.exp(-q))}Z=G}return Z}}class Q9{source;spare=null;constructor($=Math.random){this.source=$}reseed($){this.source=$}uniform(){return this.source()}gaussian(){if(this.spare!==null){let Q=this.spare;return this.spare=null,Q}let $=0;while($===0)$=this.source();let J=this.source(),Z=Math.sqrt(-2*Math.log($));return this.spare=Z*Math.sin(2*Math.PI*J),Z*Math.cos(2*Math.PI*J)}}var W8=0,R$=["x","y","z","qw","qx","qy","qz","vx","vy","vz","thrust","engine_on","starting","gimbal_x","gimbal_y","fin_x","fin_y","rcs_x","rcs_y","rcs_z","fuel","wind_x","wind_y","wind_z","contacts","value","confidence","t","outcome","gps_out"];var X9=["qw","qx","qy","qz"],MQ=["outcome","contacts","engine_on","starting","gps_out"];async function s8($,J){let Z=await fetch($,J);if(!Z.ok)throw Error(`Cannot load ${$}: ${Z.status}`);return Z}class K9{base;constructor($="runs"){this.base=$}async list(){try{return await(await s8(`${this.base}/runs.json`,{cache:"no-store"})).json()}catch{return[]}}async open($){let J=await(await s8(`${this.base}/${$}/index.json`,{cache:"no-store"})).json();return new O$(`${this.base}/${$}`,$,J)}}class O${url;name;index;packed;nf;fields;flights=new Map;pending=new Map;scenarioData=new Map;starts=[];constructor($,J,Z){this.url=$;this.name=J;this.index=Z;this.packed=Z.packed??null,this.nf=this.packed?this.packed.lo.length:Z.exams[0]?.shape[3]??Z.frame_fields.length,this.fields=new Map(Z.frame_fields.slice(0,this.nf).map((X,K)=>[X,K]));let Q=R$.filter((X)=>!this.fields.has(X));if(Q.length)throw Error(`Run ${J} does not record ${Q.join(", ")}`);if(this.packed){let X=this.packed,[K,Y]=Z.exams[0]?.shape??[0,0];for(let W=0;W<K;W++){let G=new Int32Array(Z.exams.length*Y),H=0;for(let q=0;q<Z.exams.length;q++)for(let U=0;U<Y;U++)G[q*Y+U]=H,H+=(X.ends[q]?.[W*Y+U]??0)+1;this.starts.push(G)}}}get exams(){return this.index.exams}get scenarios(){return this.index.scenarios}get hz(){return this.index.frame_hz}get bestExam(){return this.index.best_exam??this.exams.length-1}exam($){let J=this.exams[$];if(!J)throw Error(`Run ${this.name} has no exam ${$}`);return J}scenario($){let J=this.scenarios[$];if(!J)throw Error(`Run ${this.name} has no scenario ${$}`);return J}hasField($){return this.fields.has($)}policyUrl($){return this.packed?`${this.url}/model.bin`:`${this.url}/${this.exam($).name}.policy.bin`}async loadScenario($){if(!this.packed)return;let J=this.scenarioData.get($);if(J){await J;return}let{lo:Z,hi:Q}=this.packed,X=this.nf,K=this.scenario($).key,Y=s8(`${this.url}/training/${K}.bin`).then((W)=>W.arrayBuffer()).then((W)=>{let G=new Uint16Array(W),H=new Float32Array(G.length);for(let q=0;q<G.length;q++){let U=q%X,V=Z[U]??0;H[q]=V+((Q[U]??0)-V)*(G[q]??0)/65535}return this.scenarioData.set($,H),H});this.scenarioData.set($,Y),await Y}async flightsOf($){let J=this.flights.get($);if(J)return J;let Z=this.exam($),[Q,X,K,Y]=Z.shape;if(this.packed){let q={exam:$,S:Q,R:X,F:K,NF:this.nf,ends:Int32Array.from(this.packed.ends[$]??[]),outcomes:Int32Array.from(this.packed.outcomes[$]??[])};return this.flights.set($,q),q}let W=this.pending.get($);if(W)return W;let G=this.field("outcome"),H=s8(`${this.url}/${Z.name}.flights.bin`).then((q)=>q.arrayBuffer()).then((q)=>{let U=new Float32Array(q),V=new Int32Array(Q*X).fill(K-1),F=new Int32Array(Q*X);for(let z=0;z<Q;z++)for(let N=0;N<X;N++)for(let D=0;D<K;D++){let L=U[((z*X+N)*K+D)*Y+G]??0;if(L>0){V[z*X+N]=D,F[z*X+N]=L;break}}let M={exam:$,data:U,S:Q,R:X,F:K,NF:Y,ends:V,outcomes:F};return this.flights.set($,M),this.pending.delete($),M});return this.pending.set($,H),H}warmUp(){if(this.packed)return;for(let $=0;$<this.exams.length;$++)this.flightsOf($).catch(()=>{return})}endOf($,J,Z){return $.ends[J*$.R+Z]??0}outcomeOf($,J,Z){return $.outcomes[J*$.R+Z]??0}frame($,J,Z,Q,X={}){let K=this.locate($,J,Z);if(!K)return null;let[Y,W]=K,{NF:G}=$,H=this.endOf($,J,Z),q=Math.min(Math.max(Q*this.hz,0),H),U=Math.floor(q),V=Math.min(U+1,H),F=q-U,M=W+U*G,z=W+V*G,N=(A,w)=>Y[A+w]??0,D=X;for(let[A,w]of this.fields)D[A]=N(M,w)+(N(z,w)-N(M,w))*F;let L=0;for(let A of X9)L+=N(M,this.field(A))*N(z,this.field(A));let R=L<0?-1:1,k=0,j=X9.map((A)=>{let w=N(M,this.field(A))*(1-F)+R*N(z,this.field(A))*F;return k+=w*w,w});k=Math.sqrt(k)||1,X9.forEach((A,w)=>{D[A]=(j[w]??0)/k});for(let A of MQ)D[A]=N(M,this.field(A));return D.index=U,D.ended=q>=H&&this.outcomeOf($,J,Z)>0,X}series($,J,Z,Q){let X=this.endOf($,J,Z),K=new Float32Array(X+1),Y=this.locate($,J,Z),W=this.fields.get(Q);if(!Y||W===void 0)return K;let[G,H]=Y;for(let q=0;q<=X;q++)K[q]=G[H+q*$.NF+W]??0;return K}field($){let J=this.fields.get($);if(J===void 0)throw Error(`Run ${this.name} does not record ${$}`);return J}locate($,J,Z){if(!this.packed)return $.data?[$.data,(J*$.R+Z)*$.F*$.NF]:null;let Q=this.scenarioData.get(J);if(!(Q instanceof Float32Array))return null;return[Q,(this.starts[J]?.[$.exam*$.R+Z]??0)*this.nf]}}function a8($,J,Z){let Q=$.exams[J]?.totals?.flights;if(Q)return Q;let X=$.scenarios.filter((W)=>W.in_training).map((W)=>W.key),K=0,Y=0;for(let W of $.exams.slice(0,J+1)){let G=X.reduce((H,q)=>H+(W.stats[q]?.flight_time??0),0)/Math.max(X.length,1);K+=(W.steps-Y)/Math.max(G/Z,1),Y=W.steps}return K}var l6=($)=>Math.max($-300,0)/343,x1=($)=>Math.pow(10,$/20),Y1={engine:-4,crackle:-18,throb:-16,ignition:-6,windCalm:-32,windStorm:-12,rush:-14,sea:-26,seaRough:-16,rain:-20,legs:-18,touchdown:-2,rcs:-24,explosion:0,splash:-4,thunder:-8};var Y9={engine_near:{file:"engine_near.mp3",trim:8},engine_far:{file:"engine_far.mp3",trim:8},engine_rumble:{file:"engine_rumble.mp3",trim:4},ignition:{file:"ignition.mp3",trim:2},sonic_boom:{file:"sonic_boom.mp3",trim:0},explosion:{file:"explosion.mp3",trim:0}};function W9($,J,Z){let Q=Math.floor($.sampleRate*J),X=$.createBuffer(1,Q,$.sampleRate),K=X.getChannelData(0),Y=0,W=0,G=0,H=0;for(let F=0;F<Q;F++){let M=Math.random()*2-1;if(Z==="brown")Y=(Y+0.02*M)/1.02,K[F]=Y;else if(Z==="pink")W=0.997*W+0.029591*M,G=0.985*G+0.032534*M,H=0.95*H+0.048056*M,K[F]=W+G+H+M*0.1848;else K[F]=M}let q=0;for(let F=0;F<Q;F++)q+=(K[F]??0)**2;let U=0.25/Math.sqrt(q/Q);for(let F=0;F<Q;F++)K[F]=(K[F]??0)*U;let V=Math.min(2048,Q>>4);for(let F=0;F<V;F++){let M=F/V;K[F]=(K[F]??0)*M,K[Q-1-F]=(K[Q-1-F]??0)*M}return X}class G6{clipBase;enabled=!1;g=null;history=[];volumes={master:1,engine:1,ambience:1,effects:1};constructor($="sounds/"){this.clipBase=$}start(){if(this.g){this.g.ctx.resume(),this.enabled=!0;return}this.enabled=!0;let $=new AudioContext,J=W9($,4,"white"),Z=W9($,4,"pink"),Q=W9($,6,"brown"),X=$.createGain();X.gain.value=this.volumes.master;let K=$.createDynamicsCompressor();K.threshold.value=-3,K.knee.value=0,K.ratio.value=20,K.attack.value=0.002,K.release.value=0.15,X.connect(K).connect($.destination);let Y=(N)=>{let D=$.createGain();return D.gain.value=this.volumes[N],D.connect(X),D},W={engine:Y("engine"),ambience:Y("ambience"),effects:Y("effects")},G=$.createBuffer(2,$.sampleRate*2,$.sampleRate);for(let N=0;N<2;N++){let D=G.getChannelData(N);for(let L=0;L<D.length;L++)D[L]=(Math.random()*2-1)*Math.pow(1-L/D.length,4)*0.25}let H=$.createConvolver();H.buffer=G;let q=$.createGain();q.gain.value=x1(-14),H.connect(q).connect(W.effects);let U=$.createBiquadFilter();U.type="lowpass",U.frequency.value=4000,U.connect(W.engine);let V=$.createOscillator();V.type="sawtooth",V.frequency.value=38;let F=$.createBiquadFilter();F.type="lowpass",F.frequency.value=110;let M=$.createGain();M.gain.value=0,V.connect(F).connect(M).connect(U),V.start();let z=(N,D,L)=>{let R=$.createBufferSource();R.buffer=N,R.loop=!0,R.playbackRate.value=0.95+Math.random()*0.1;let k=R,j=[];for(let[w,b,B]of D){let E=$.createBiquadFilter();E.type=w,E.frequency.value=b,E.Q.value=B,k.connect(E),k=E,j.push(E)}let A=$.createGain();return A.gain.value=0,k.connect(A).connect(L),R.start(0,Math.random()*N.duration),{src:R,filters:j,gain:A}};this.g={ctx:$,white:J,pink:Z,brown:Q,master:X,limiter:K,buses:W,reverb:H,engineAir:U,throb:V,throbGain:M,engine:z(Q,[["lowpass",900,0.5]],U),crackle:z(J,[["bandpass",1400,0.8]],U),wind:z(Z,[["bandpass",500,0.6]],W.ambience),rush:z(Z,[["bandpass",900,0.9]],W.ambience),sea:z(Q,[["lowpass",600,0.5]],W.ambience),rain:z(J,[["highpass",3000,0.6]],W.ambience),clips:{},real:{},streamOut:null},this.loadClips(this.g)}stop(){this.enabled=!1,this.g?.ctx.suspend()}setVolume($,J){this.volumes[$]=J;let Z=this.g;if(!Z)return;($==="master"?Z.master:Z.buses[$]).gain.setTargetAtTime(J,Z.ctx.currentTime,0.05)}recordingStream(){let $=this.g;if(!$)return null;if(!$.streamOut)$.streamOut=$.ctx.createMediaStreamDestination(),$.limiter.connect($.streamOut);return $.streamOut.stream}async loadClips($){await Promise.all(Object.entries(Y9).map(async([J,Z])=>{try{let Q=await(await fetch(this.clipBase+Z.file)).arrayBuffer();$.clips[J]=await $.ctx.decodeAudioData(Q)}catch(Q){console.warn(`sound ${J} unavailable, using synthesis`,Q)}}));for(let J of["engine_near","engine_far","engine_rumble"]){let Z=$.clips[J];if(!Z)continue;let Q=$.ctx.createBufferSource();Q.buffer=Z,Q.loop=!0;let X=$.ctx.createGain();X.gain.value=0,Q.connect(X).connect($.engineAir),Q.start(0,Math.random()*Z.duration),$.real[J]={src:Q,gain:X}}}play($,J,Z=1,Q=0,X=1){let K=this.g,Y=K?.clips[$];if(!K||!this.enabled||!Y)return!1;let W=K.ctx.currentTime+Q,G=K.ctx.createBufferSource();G.buffer=Y,G.playbackRate.value=X;let H=K.ctx.createGain();H.gain.value=x1(J+Y9[$].trim)*Z,G.connect(H).connect(K.buses.effects);let q=K.ctx.createGain();return q.gain.value=0.5,H.connect(q).connect(K.reverb),G.start(W),!0}set($,J,Z=0.08){if(this.g)$.setTargetAtTime(J,this.g.ctx.currentTime,Z)}static distanceGain($,J){return J/Math.max($,J)}update({time:$,thrust:J,distance:Z,airspeed:Q,windSpeed:X,rain:K,waveHeight:Y,sea:W=!0,timeScale:G}){let H=this.g;if(!this.enabled||!H)return;this.history.push([$,J]);let q=$-l6(Z);while(this.history.length>2&&(this.history[1]?.[0]??1/0)<=q)this.history.shift();let U=this.history[0],V=U&&U[0]<=q?U[1]:0,F=G>0?1:0,M=G6.distanceGain(Z,60),z=20*Math.log10(0.35+0.65*V),N=V>0.01?F:0;if(H.real.engine_near||H.real.engine_far){let w=Math.min(Math.max(1-(Z-80)/500,0),1),b=x1(Y1.engine+z)*M*N,B=0.92+0.1*V,E=[["engine_near",Math.sqrt(w)],["engine_far",Math.sqrt(1-w)],["engine_rumble",0.6]];for(let[S,v]of E){let h=H.real[S];if(!h)continue;this.set(h.gain.gain,b*v*x1(Y9[S].trim),0.03),h.src.playbackRate.setTargetAtTime(B,H.ctx.currentTime,0.2)}this.set(H.engine.gain.gain,0),this.set(H.crackle.gain.gain,0),this.set(H.throbGain.gain,x1(Y1.throb-6)*M*N)}else this.set(H.engine.gain.gain,x1(Y1.engine+z)*M*N),this.set(H.crackle.gain.gain,x1(Y1.crackle+z)*M*N),this.set(H.throbGain.gain,x1(Y1.throb)*M*N);H.throb.frequency.setTargetAtTime(32+12*V,H.ctx.currentTime,0.2),this.set(H.engineAir.frequency,600+6000*Math.pow(M,0.7),0.2);let D=Math.min(X/25,1);this.set(H.wind.gain.gain,x1(Y1.windCalm+(Y1.windStorm-Y1.windCalm)*D)*F,0.4);let L=H.wind.filters[0];if(L)this.set(L.frequency,350+500*D,0.4);let R=Math.min(Q/250,1);this.set(H.rush.gain.gain,R>0.05?x1(Y1.rush)*R*M*F:0,0.2);let k=H.rush.filters[0];if(k)this.set(k.frequency,500+1200*R,0.2);let j=0.75+0.25*Math.sin($*0.6)*Math.sin($*0.23),A=Y1.sea+(Y1.seaRough-Y1.sea)*Math.min(Y/5,1);this.set(H.sea.gain.gain,W?x1(A)*j*F:0,0.5),this.set(H.rain.gain.gain,K>0.02?x1(Y1.rain)*Math.sqrt(K)*F:0,0.5)}burst({buffer:$,filter:J="lowpass",from:Z=2000,to:Q=200,q:X=0.7,level:K=-12,attack:Y=0.005,decay:W=1.5,wet:G=!0,gain:H=1}){let q=this.g;if(!this.enabled||!q)return;let U=q.ctx,V=U.currentTime,F=$??q.white,M=U.createBufferSource();M.buffer=F;let z=U.createBiquadFilter();z.type=J,z.Q.value=X,z.frequency.setValueAtTime(Z,V),z.frequency.exponentialRampToValueAtTime(Math.max(Q,20),V+W);let N=U.createGain(),D=Math.max(x1(K)*H,0.0001);if(N.gain.setValueAtTime(0.0001,V),N.gain.exponentialRampToValueAtTime(D,V+Y),N.gain.exponentialRampToValueAtTime(0.0001,V+W),M.connect(z).connect(N).connect(q.buses.effects),G)N.connect(q.reverb);M.start(V,Math.random()*(F.duration-W-0.2)),M.stop(V+W+0.1)}tone({from:$=80,to:J=40,type:Z="sine",level:Q=-12,decay:X=0.4,delay:K=0,gain:Y=1}){let W=this.g;if(!this.enabled||!W)return;let G=W.ctx,H=G.currentTime+K,q=G.createOscillator();q.type=Z,q.frequency.setValueAtTime($,H),q.frequency.exponentialRampToValueAtTime(J,H+X);let U=G.createGain();U.gain.setValueAtTime(0.0001,H),U.gain.exponentialRampToValueAtTime(Math.max(x1(Q)*Y,0.0001),H+0.005),U.gain.exponentialRampToValueAtTime(0.0001,H+X),q.connect(U).connect(W.buses.effects),q.start(H),q.stop(H+X+0.05)}impact({level:$,gain:J=1,delay:Z=0,lowpass:Q=null,bandpass:X=null,q:K=0.8,decay:Y=0.35}){let W=this.g;if(!W)return;let G=W.ctx,H=G.currentTime+Z,q=G.createBufferSource();q.buffer=W.white;let U=G.createBiquadFilter();U.type=X?"bandpass":"lowpass",U.frequency.value=X??Q??1000,U.Q.value=K;let V=G.createGain();V.gain.setValueAtTime(Math.max(x1($)*J,0.0001),H),V.gain.exponentialRampToValueAtTime(0.0001,H+Y),q.connect(U).connect(V).connect(W.buses.effects),V.connect(W.reverb),q.start(H,Math.random()*2),q.stop(H+Y+0.05)}ring($,J,Z=1){let Q=this.g;if(!Q)return;let X=Q.ctx,K=X.currentTime,Y=X.createGain();Y.gain.value=Math.max(x1(J)*Z,0.0001)/Math.sqrt($.length),Y.connect(Q.buses.effects);let W=X.createGain();W.gain.value=0.8,Y.connect(W).connect(Q.reverb);for(let[G,H]of $){let q=X.createOscillator();q.frequency.value=G*(0.98+Math.random()*0.04);let U=X.createGain(),V=0.4+Math.random()*0.6;U.gain.setValueAtTime(0.0001,K),U.gain.exponentialRampToValueAtTime(V,K+0.004),U.gain.exponentialRampToValueAtTime(0.0001,K+H),q.connect(U).connect(Y),q.start(K),q.stop(K+H+0.05)}}ignition($=200){let J=G6.distanceGain($,60);if(this.play("ignition",Y1.ignition,J,l6($)))return;this.burst({buffer:this.g?.brown,from:1800,to:150,level:Y1.ignition,gain:J,decay:1,attack:0.03})}legs($=100){if(l6($)>0){setTimeout(()=>this.legs(300),l6($)*1000);return}let J=G6.distanceGain($,30);this.burst({filter:"highpass",from:3000,to:1800,level:Y1.legs-6,gain:J,decay:0.5,wet:!1});for(let Z=0;Z<4;Z++)this.tone({from:230+Math.random()*40,to:100,type:"triangle",level:Y1.legs,gain:J,decay:0.18,delay:0.45+Z*0.07})}touchdown($=2,J=60){if(l6(J)>0){setTimeout(()=>this.touchdown($,300),l6(J)*1000);return}if(!this.enabled||!this.g)return;let Z=Math.min($/6,1),Q=G6.distanceGain(J,30),X=Y1.touchdown+6*Z;[0,0.028+Math.random()*0.02,0.055+Math.random()*0.03,0.09+Math.random()*0.04].forEach((Y,W)=>{let G=Q*(W===0?1:0.6+Math.random()*0.3);this.tone({from:70-W*4,to:26,level:X-2,gain:G,decay:0.9,delay:Y}),this.impact({level:X-4,gain:G,delay:Y,lowpass:900}),this.impact({level:X-12,gain:G,delay:Y,bandpass:2600,q:4,decay:0.12})}),this.ring([[61,2.4],[97,1.9],[142,1.6],[211,1.2],[287,1],[431,0.7],[613,0.55],[877,0.4],[1243,0.3]],X-8,Q),this.burst({filter:"bandpass",from:3200,to:1400,q:1.2,level:Y1.legs-4,gain:Q,decay:0.7,attack:0.04})}rcs($=60){this.burst({filter:"highpass",from:4500,to:3500,level:Y1.rcs,gain:G6.distanceGain($,30),decay:0.25,attack:0.01,wet:!1})}sonicBoom($=2000){this.play("sonic_boom",Y1.explosion-4,Math.max(G6.distanceGain($,1500),0.4),0.3)}explosion($=150,J=1){let Z=Math.max(G6.distanceGain($,150),0.2)*J;if(this.play("explosion",Y1.explosion,Z,l6($)))return;setTimeout(()=>{this.burst({buffer:this.g?.brown,from:3000,to:40,level:Y1.explosion,gain:Z,decay:4,attack:0.004}),this.burst({filter:"bandpass",from:2500,to:300,q:1,level:Y1.explosion-10,gain:Z,decay:1.4}),this.tone({from:60,to:25,level:Y1.explosion-4,gain:Z,decay:2.2});for(let Q=0;Q<10;Q++)setTimeout(()=>this.burst({filter:"bandpass",from:1800+Math.random()*1500,to:800,q:3,level:Y1.explosion-16,gain:Z,decay:0.15,wet:!1}),200+Math.random()*2500)},l6($)*1000)}splash($=150,J=1){let Z=Math.max(G6.distanceGain($,100),0.2)*J;this.burst({buffer:this.g?.pink,from:5000,to:300,level:Y1.splash,gain:Z,decay:2.5,attack:0.01}),this.tone({from:70,to:30,level:Y1.splash-6,gain:Z,decay:1})}thunder($=3000){setTimeout(()=>{this.burst({buffer:this.g?.brown,from:900,to:50,level:Y1.thunder,decay:4.5,attack:0.25})},Math.min($/343,8)*1000)}}var U5={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},V5={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var IJ=2;var TJ=0,m5=1,P8=2,SJ=0,PJ=1,u5=2;var jJ=1,xJ=2,yJ=3,j7=4;var bJ=6,vJ=7;var x7=1000;var l5=1016;var d5="srgb";var fJ="srgb";class a6{addEventListener($,J){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[$]===void 0)Z[$]=[];if(Z[$].indexOf(J)===-1)Z[$].push(J)}hasEventListener($,J){if(this._listeners===void 0)return!1;let Z=this._listeners;return Z[$]!==void 0&&Z[$].indexOf(J)!==-1}removeEventListener($,J){if(this._listeners===void 0)return;let Q=this._listeners[$];if(Q!==void 0){let X=Q.indexOf(J);if(X!==-1)Q.splice(X,1)}}dispatchEvent($){if(this._listeners===void 0)return;let Z=this._listeners[$.type];if(Z!==void 0){$.target=this;let Q=Z.slice(0);for(let X=0,K=Q.length;X<K;X++)Q[X].call(this,$);$.target=null}}}var y1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],E$=1234567,O8=Math.PI/180,k8=180/Math.PI;function B6(){let $=Math.random()*4294967295|0,J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0;return(y1[$&255]+y1[$>>8&255]+y1[$>>16&255]+y1[$>>24&255]+"-"+y1[J&255]+y1[J>>8&255]+"-"+y1[J>>16&15|64]+y1[J>>24&255]+"-"+y1[Z&63|128]+y1[Z>>8&255]+"-"+y1[Z>>16&255]+y1[Z>>24&255]+y1[Q&255]+y1[Q>>8&255]+y1[Q>>16&255]+y1[Q>>24&255]).toLowerCase()}function C1($,J,Z){return Math.max(J,Math.min(Z,$))}function i9($,J){return($%J+J)%J}function zQ($,J,Z,Q,X){return Q+($-J)*(X-Q)/(Z-J)}function RQ($,J,Z){if($!==J)return(Z-$)/(J-$);else return 0}function E8($,J,Z){return(1-Z)*$+Z*J}function OQ($,J,Z,Q){return E8($,J,1-Math.exp(-Z*Q))}function EQ($,J=1){return J-Math.abs(i9($,J*2)-J)}function BQ($,J,Z){if($<=J)return 0;if($>=Z)return 1;return $=($-J)/(Z-J),$*$*(3-2*$)}function _Q($,J,Z){if($<=J)return 0;if($>=Z)return 1;return $=($-J)/(Z-J),$*$*$*($*($*6-15)+10)}function CQ($,J){return $+Math.floor(Math.random()*(J-$+1))}function LQ($,J){return $+Math.random()*(J-$)}function kQ($){return $*(0.5-Math.random())}function AQ($){if($!==void 0)E$=$;let J=E$+=1831565813;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}function wQ($){return $*O8}function IQ($){return $*k8}function TQ($){return($&$-1)===0&&$!==0}function SQ($){return Math.pow(2,Math.ceil(Math.log($)/Math.LN2))}function PQ($){return Math.pow(2,Math.floor(Math.log($)/Math.LN2))}function jQ($,J,Z,Q,X){let{cos:K,sin:Y}=Math,W=K(Z/2),G=Y(Z/2),H=K((J+Q)/2),q=Y((J+Q)/2),U=K((J-Q)/2),V=Y((J-Q)/2),F=K((Q-J)/2),M=Y((Q-J)/2);switch(X){case"XYX":$.set(W*q,G*U,G*V,W*H);break;case"YZY":$.set(G*V,W*q,G*U,W*H);break;case"ZXZ":$.set(G*U,G*V,W*q,W*H);break;case"XZX":$.set(W*q,G*M,G*F,W*H);break;case"YXY":$.set(G*F,W*q,G*M,W*H);break;case"ZYZ":$.set(G*M,G*F,W*q,W*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+X)}}function V6($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return $/4294967295;case Uint16Array:return $/65535;case Uint8Array:return $/255;case Int32Array:return Math.max($/2147483647,-1);case Int16Array:return Math.max($/32767,-1);case Int8Array:return Math.max($/127,-1);default:throw Error("Invalid component type.")}}function W1($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return Math.round($*4294967295);case Uint16Array:return Math.round($*65535);case Uint8Array:return Math.round($*255);case Int32Array:return Math.round($*2147483647);case Int16Array:return Math.round($*32767);case Int8Array:return Math.round($*127);default:throw Error("Invalid component type.")}}var $1={DEG2RAD:O8,RAD2DEG:k8,generateUUID:B6,clamp:C1,euclideanModulo:i9,mapLinear:zQ,inverseLerp:RQ,lerp:E8,damp:OQ,pingpong:EQ,smoothstep:BQ,smootherstep:_Q,randInt:CQ,randFloat:LQ,randFloatSpread:kQ,seededRandom:AQ,degToRad:wQ,radToDeg:IQ,isPowerOfTwo:TQ,ceilPowerOfTwo:SQ,floorPowerOfTwo:PQ,setQuaternionFromProperEuler:jQ,normalize:W1,denormalize:V6};class i{constructor($=0,J=0){i.prototype.isVector2=!0,this.x=$,this.y=J}get width(){return this.x}set width($){this.x=$}get height(){return this.y}set height($){this.y=$}set($,J){return this.x=$,this.y=J,this}setScalar($){return this.x=$,this.y=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y)}copy($){return this.x=$.x,this.y=$.y,this}add($){return this.x+=$.x,this.y+=$.y,this}addScalar($){return this.x+=$,this.y+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this}sub($){return this.x-=$.x,this.y-=$.y,this}subScalar($){return this.x-=$,this.y-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this}multiply($){return this.x*=$.x,this.y*=$.y,this}multiplyScalar($){return this.x*=$,this.y*=$,this}divide($){return this.x/=$.x,this.y/=$.y,this}divideScalar($){return this.multiplyScalar(1/$)}applyMatrix3($){let J=this.x,Z=this.y,Q=$.elements;return this.x=Q[0]*J+Q[3]*Z+Q[6],this.y=Q[1]*J+Q[4]*Z+Q[7],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this}clampLength($,J){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max($,Math.min(J,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot($){return this.x*$.x+this.y*$.y}cross($){return this.x*$.y-this.y*$.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Z=this.dot($)/J;return Math.acos(C1(Z,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Z=this.y-$.y;return J*J+Z*Z}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this}lerpVectors($,J,Z){return this.x=$.x+(J.x-$.x)*Z,this.y=$.y+(J.y-$.y)*Z,this}equals($){return $.x===this.x&&$.y===this.y}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this}rotateAround($,J){let Z=Math.cos(J),Q=Math.sin(J),X=this.x-$.x,K=this.y-$.y;return this.x=X*Z-K*Q+$.x,this.y=X*Q+K*Z+$.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class l0{constructor($,J,Z,Q,X,K,Y,W,G){if(l0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],$!==void 0)this.set($,J,Z,Q,X,K,Y,W,G)}set($,J,Z,Q,X,K,Y,W,G){let H=this.elements;return H[0]=$,H[1]=Q,H[2]=Y,H[3]=J,H[4]=X,H[5]=W,H[6]=Z,H[7]=K,H[8]=G,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy($){let J=this.elements,Z=$.elements;return J[0]=Z[0],J[1]=Z[1],J[2]=Z[2],J[3]=Z[3],J[4]=Z[4],J[5]=Z[5],J[6]=Z[6],J[7]=Z[7],J[8]=Z[8],this}extractBasis($,J,Z){return $.setFromMatrix3Column(this,0),J.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4($){let J=$.elements;return this.set(J[0],J[4],J[8],J[1],J[5],J[9],J[2],J[6],J[10]),this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Z=$.elements,Q=J.elements,X=this.elements,K=Z[0],Y=Z[3],W=Z[6],G=Z[1],H=Z[4],q=Z[7],U=Z[2],V=Z[5],F=Z[8],M=Q[0],z=Q[3],N=Q[6],D=Q[1],L=Q[4],R=Q[7],k=Q[2],j=Q[5],A=Q[8];return X[0]=K*M+Y*D+W*k,X[3]=K*z+Y*L+W*j,X[6]=K*N+Y*R+W*A,X[1]=G*M+H*D+q*k,X[4]=G*z+H*L+q*j,X[7]=G*N+H*R+q*A,X[2]=U*M+V*D+F*k,X[5]=U*z+V*L+F*j,X[8]=U*N+V*R+F*A,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[3]*=$,J[6]*=$,J[1]*=$,J[4]*=$,J[7]*=$,J[2]*=$,J[5]*=$,J[8]*=$,this}determinant(){let $=this.elements,J=$[0],Z=$[1],Q=$[2],X=$[3],K=$[4],Y=$[5],W=$[6],G=$[7],H=$[8];return J*K*H-J*Y*G-Z*X*H+Z*Y*W+Q*X*G-Q*K*W}invert(){let $=this.elements,J=$[0],Z=$[1],Q=$[2],X=$[3],K=$[4],Y=$[5],W=$[6],G=$[7],H=$[8],q=H*K-Y*G,U=Y*W-H*X,V=G*X-K*W,F=J*q+Z*U+Q*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/F;return $[0]=q*M,$[1]=(Q*G-H*Z)*M,$[2]=(Y*Z-Q*K)*M,$[3]=U*M,$[4]=(H*J-Q*W)*M,$[5]=(Q*X-Y*J)*M,$[6]=V*M,$[7]=(Z*W-G*J)*M,$[8]=(K*J-Z*X)*M,this}transpose(){let $,J=this.elements;return $=J[1],J[1]=J[3],J[3]=$,$=J[2],J[2]=J[6],J[6]=$,$=J[5],J[5]=J[7],J[7]=$,this}getNormalMatrix($){return this.setFromMatrix4($).invert().transpose()}transposeIntoArray($){let J=this.elements;return $[0]=J[0],$[1]=J[3],$[2]=J[6],$[3]=J[1],$[4]=J[4],$[5]=J[7],$[6]=J[2],$[7]=J[5],$[8]=J[8],this}setUvTransform($,J,Z,Q,X,K,Y){let W=Math.cos(X),G=Math.sin(X);return this.set(Z*W,Z*G,-Z*(W*K+G*Y)+K+$,-Q*G,Q*W,-Q*(-G*K+W*Y)+Y+J,0,0,1),this}scale($,J){return this.premultiply(G9.makeScale($,J)),this}rotate($){return this.premultiply(G9.makeRotation(-$)),this}translate($,J){return this.premultiply(G9.makeTranslation($,J)),this}makeTranslation($,J){if($.isVector2)this.set(1,0,$.x,0,1,$.y,0,0,1);else this.set(1,0,$,0,1,J,0,0,1);return this}makeRotation($){let J=Math.cos($),Z=Math.sin($);return this.set(J,-Z,0,Z,J,0,0,0,1),this}makeScale($,J){return this.set($,0,0,0,J,0,0,0,1),this}equals($){let J=this.elements,Z=$.elements;for(let Q=0;Q<9;Q++)if(J[Q]!==Z[Q])return!1;return!0}fromArray($,J=0){for(let Z=0;Z<9;Z++)this.elements[Z]=$[Z+J];return this}toArray($=[],J=0){let Z=this.elements;return $[J]=Z[0],$[J+1]=Z[1],$[J+2]=Z[2],$[J+3]=Z[3],$[J+4]=Z[4],$[J+5]=Z[5],$[J+6]=Z[6],$[J+7]=Z[7],$[J+8]=Z[8],$}clone(){return new this.constructor().fromArray(this.elements)}}var G9=new l0;function hJ($){for(let J=$.length-1;J>=0;--J)if($[J]>=65535)return!0;return!1}function A8($){return document.createElementNS("http://www.w3.org/1999/xhtml",$)}function xQ(){let $=A8("canvas");return $.style.display="block",$}var B$={};function z8($){if($ in B$)return;B$[$]=!0,console.warn($)}function yQ($,J,Z){return new Promise(function(Q,X){function K(){switch($.clientWaitSync(J,$.SYNC_FLUSH_COMMANDS_BIT,0)){case $.WAIT_FAILED:X();break;case $.TIMEOUT_EXPIRED:setTimeout(K,Z);break;default:Q()}}setTimeout(K,Z)})}function bQ($){let J=$.elements;J[2]=0.5*J[2]+0.5*J[3],J[6]=0.5*J[6]+0.5*J[7],J[10]=0.5*J[10]+0.5*J[11],J[14]=0.5*J[14]+0.5*J[15]}function vQ($){let J=$.elements;if(J[11]===-1)J[10]=-J[10]-1,J[14]=-J[14];else J[10]=-J[10],J[14]=-J[14]+1}var o0={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,J,Z){if(this.enabled===!1||J===Z||!J||!Z)return $;if(this.spaces[J].transfer==="srgb")$.r=x6($.r),$.g=x6($.g),$.b=x6($.b);if(this.spaces[J].primaries!==this.spaces[Z].primaries)$.applyMatrix3(this.spaces[J].toXYZ),$.applyMatrix3(this.spaces[Z].fromXYZ);if(this.spaces[Z].transfer==="srgb")$.r=p5($.r),$.g=p5($.g),$.b=p5($.b);return $},fromWorkingColorSpace:function($,J){return this.convert($,this.workingColorSpace,J)},toWorkingColorSpace:function($,J){return this.convert($,J,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,J=this.workingColorSpace){return $.fromArray(this.spaces[J].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,J,Z){return $.copy(this.spaces[J].toXYZ).multiply(this.spaces[Z].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}};function x6($){return $<0.04045?$*0.0773993808:Math.pow($*0.9478672986+0.0521327014,2.4)}function p5($){return $<0.0031308?$*12.92:1.055*Math.pow($,0.41666)-0.055}var _$=[0.64,0.33,0.3,0.6,0.15,0.06],C$=[0.2126,0.7152,0.0722],L$=[0.3127,0.329],k$=new l0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),A$=new l0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);o0.define({["srgb-linear"]:{primaries:_$,whitePoint:L$,transfer:"linear",toXYZ:k$,fromXYZ:A$,luminanceCoefficients:C$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:_$,whitePoint:L$,transfer:"srgb",toXYZ:k$,fromXYZ:A$,luminanceCoefficients:C$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var E5;class pJ{static getDataURL($){if(/^data:/i.test($.src))return $.src;if(typeof HTMLCanvasElement>"u")return $.src;let J;if($ instanceof HTMLCanvasElement)J=$;else{if(E5===void 0)E5=A8("canvas");E5.width=$.width,E5.height=$.height;let Z=E5.getContext("2d");if($ instanceof ImageData)Z.putImageData($,0,0);else Z.drawImage($,0,0,$.width,$.height);J=E5}if(J.width>2048||J.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",$),J.toDataURL("image/jpeg",0.6);else return J.toDataURL("image/png")}static sRGBToLinear($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap){let J=A8("canvas");J.width=$.width,J.height=$.height;let Z=J.getContext("2d");Z.drawImage($,0,0,$.width,$.height);let Q=Z.getImageData(0,0,$.width,$.height),X=Q.data;for(let K=0;K<X.length;K++)X[K]=x6(X[K]/255)*255;return Z.putImageData(Q,0,0),J}else if($.data){let J=$.data.slice(0);for(let Z=0;Z<J.length;Z++)if(J instanceof Uint8Array||J instanceof Uint8ClampedArray)J[Z]=Math.floor(x6(J[Z]/255)*255);else J[Z]=x6(J[Z]);return{data:J,width:$.width,height:$.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),$}}var fQ=0;class o9{constructor($=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fQ++}),this.uuid=B6(),this.data=$,this.dataReady=!0,this.version=0}set needsUpdate($){if($===!0)this.version++}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.images[this.uuid]!==void 0)return $.images[this.uuid];let Z={uuid:this.uuid,url:""},Q=this.data;if(Q!==null){let X;if(Array.isArray(Q)){X=[];for(let K=0,Y=Q.length;K<Y;K++)if(Q[K].isDataTexture)X.push(H9(Q[K].image));else X.push(H9(Q[K]))}else X=H9(Q);Z.url=X}if(!J)$.images[this.uuid]=Z;return Z}}function H9($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap)return pJ.getDataURL($);else if($.data)return{data:Array.from($.data),width:$.width,height:$.height,type:$.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var hQ=0;class v1 extends a6{constructor($=v1.DEFAULT_IMAGE,J=v1.DEFAULT_MAPPING,Z=1001,Q=1001,X=1006,K=1008,Y=1023,W=1009,G=v1.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:hQ++}),this.uuid=B6(),this.name="",this.source=new o9($),this.mipmaps=[],this.mapping=J,this.channel=0,this.wrapS=Z,this.wrapT=Q,this.magFilter=X,this.minFilter=K,this.anisotropy=G,this.format=Y,this.internalFormat=null,this.type=W,this.offset=new i(0,0),this.repeat=new i(1,1),this.center=new i(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new l0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image($=null){this.source.data=$}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy($){return this.name=$.name,this.source=$.source,this.mipmaps=$.mipmaps.slice(0),this.mapping=$.mapping,this.channel=$.channel,this.wrapS=$.wrapS,this.wrapT=$.wrapT,this.magFilter=$.magFilter,this.minFilter=$.minFilter,this.anisotropy=$.anisotropy,this.format=$.format,this.internalFormat=$.internalFormat,this.type=$.type,this.offset.copy($.offset),this.repeat.copy($.repeat),this.center.copy($.center),this.rotation=$.rotation,this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrix.copy($.matrix),this.generateMipmaps=$.generateMipmaps,this.premultiplyAlpha=$.premultiplyAlpha,this.flipY=$.flipY,this.unpackAlignment=$.unpackAlignment,this.colorSpace=$.colorSpace,this.userData=JSON.parse(JSON.stringify($.userData)),this.needsUpdate=!0,this}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.textures[this.uuid]!==void 0)return $.textures[this.uuid];let Z={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON($).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!J)$.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv($){if(this.mapping!==300)return $;if($.applyMatrix3(this.matrix),$.x<0||$.x>1)switch(this.wrapS){case 1000:$.x=$.x-Math.floor($.x);break;case 1001:$.x=$.x<0?0:1;break;case 1002:if(Math.abs(Math.floor($.x)%2)===1)$.x=Math.ceil($.x)-$.x;else $.x=$.x-Math.floor($.x);break}if($.y<0||$.y>1)switch(this.wrapT){case 1000:$.y=$.y-Math.floor($.y);break;case 1001:$.y=$.y<0?0:1;break;case 1002:if(Math.abs(Math.floor($.y)%2)===1)$.y=Math.ceil($.y)-$.y;else $.y=$.y-Math.floor($.y);break}if(this.flipY)$.y=1-$.y;return $}set needsUpdate($){if($===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate($){if($===!0)this.pmremVersion++}}v1.DEFAULT_IMAGE=null;v1.DEFAULT_MAPPING=300;v1.DEFAULT_ANISOTROPY=1;class r0{constructor($=0,J=0,Z=0,Q=1){r0.prototype.isVector4=!0,this.x=$,this.y=J,this.z=Z,this.w=Q}get width(){return this.z}set width($){this.z=$}get height(){return this.w}set height($){this.w=$}set($,J,Z,Q){return this.x=$,this.y=J,this.z=Z,this.w=Q,this}setScalar($){return this.x=$,this.y=$,this.z=$,this.w=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setW($){return this.w=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;case 3:this.w=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this.w=$.w!==void 0?$.w:1,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this.w+=$.w,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this.w+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this.w=$.w+J.w,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this.w+=$.w*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this.w-=$.w,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this.w-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this.w=$.w-J.w,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this.w*=$.w,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this.w*=$,this}applyMatrix4($){let J=this.x,Z=this.y,Q=this.z,X=this.w,K=$.elements;return this.x=K[0]*J+K[4]*Z+K[8]*Q+K[12]*X,this.y=K[1]*J+K[5]*Z+K[9]*Q+K[13]*X,this.z=K[2]*J+K[6]*Z+K[10]*Q+K[14]*X,this.w=K[3]*J+K[7]*Z+K[11]*Q+K[15]*X,this}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this.w/=$.w,this}divideScalar($){return this.multiplyScalar(1/$)}setAxisAngleFromQuaternion($){this.w=2*Math.acos($.w);let J=Math.sqrt(1-$.w*$.w);if(J<0.0001)this.x=1,this.y=0,this.z=0;else this.x=$.x/J,this.y=$.y/J,this.z=$.z/J;return this}setAxisAngleFromRotationMatrix($){let J,Z,Q,X,K=0.01,Y=0.1,W=$.elements,G=W[0],H=W[4],q=W[8],U=W[1],V=W[5],F=W[9],M=W[2],z=W[6],N=W[10];if(Math.abs(H-U)<0.01&&Math.abs(q-M)<0.01&&Math.abs(F-z)<0.01){if(Math.abs(H+U)<0.1&&Math.abs(q+M)<0.1&&Math.abs(F+z)<0.1&&Math.abs(G+V+N-3)<0.1)return this.set(1,0,0,0),this;J=Math.PI;let L=(G+1)/2,R=(V+1)/2,k=(N+1)/2,j=(H+U)/4,A=(q+M)/4,w=(F+z)/4;if(L>R&&L>k)if(L<0.01)Z=0,Q=0.707106781,X=0.707106781;else Z=Math.sqrt(L),Q=j/Z,X=A/Z;else if(R>k)if(R<0.01)Z=0.707106781,Q=0,X=0.707106781;else Q=Math.sqrt(R),Z=j/Q,X=w/Q;else if(k<0.01)Z=0.707106781,Q=0.707106781,X=0;else X=Math.sqrt(k),Z=A/X,Q=w/X;return this.set(Z,Q,X,J),this}let D=Math.sqrt((z-F)*(z-F)+(q-M)*(q-M)+(U-H)*(U-H));if(Math.abs(D)<0.001)D=1;return this.x=(z-F)/D,this.y=(q-M)/D,this.z=(U-H)/D,this.w=Math.acos((G+V+N-1)/2),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this.w=J[15],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this.w=Math.min(this.w,$.w),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this.w=Math.max(this.w,$.w),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this.w=Math.max($.w,Math.min(J.w,this.w)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this.w=Math.max($,Math.min(J,this.w)),this}clampLength($,J){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max($,Math.min(J,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z+this.w*$.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this.w+=($.w-this.w)*J,this}lerpVectors($,J,Z){return this.x=$.x+(J.x-$.x)*Z,this.y=$.y+(J.y-$.y)*Z,this.z=$.z+(J.z-$.z)*Z,this.w=$.w+(J.w-$.w)*Z,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z&&$.w===this.w}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this.w=$[J+3],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$[J+3]=this.w,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this.w=$.getW(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gJ extends a6{constructor($=1,J=1,Z={}){super();this.isRenderTarget=!0,this.width=$,this.height=J,this.depth=1,this.scissor=new r0(0,0,$,J),this.scissorTest=!1,this.viewport=new r0(0,0,$,J);let Q={width:$,height:J,depth:1};Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Z);let X=new v1(Q,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace);X.flipY=!1,X.generateMipmaps=Z.generateMipmaps,X.internalFormat=Z.internalFormat,this.textures=[];let K=Z.count;for(let Y=0;Y<K;Y++)this.textures[Y]=X.clone(),this.textures[Y].isRenderTargetTexture=!0;this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.depthTexture=Z.depthTexture,this.samples=Z.samples}get texture(){return this.textures[0]}set texture($){this.textures[0]=$}setSize($,J,Z=1){if(this.width!==$||this.height!==J||this.depth!==Z){this.width=$,this.height=J,this.depth=Z;for(let Q=0,X=this.textures.length;Q<X;Q++)this.textures[Q].image.width=$,this.textures[Q].image.height=J,this.textures[Q].image.depth=Z;this.dispose()}this.viewport.set(0,0,$,J),this.scissor.set(0,0,$,J)}clone(){return new this.constructor().copy(this)}copy($){this.width=$.width,this.height=$.height,this.depth=$.depth,this.scissor.copy($.scissor),this.scissorTest=$.scissorTest,this.viewport.copy($.viewport),this.textures.length=0;for(let Z=0,Q=$.textures.length;Z<Q;Z++)this.textures[Z]=$.textures[Z].clone(),this.textures[Z].isRenderTargetTexture=!0;let J=Object.assign({},$.texture.image);if(this.texture.source=new o9(J),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,$.depthTexture!==null)this.depthTexture=$.depthTexture.clone();return this.samples=$.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class f1 extends gJ{constructor($=1,J=1,Z={}){super($,J,Z);this.isWebGLRenderTarget=!0}}class s9 extends v1{constructor($=null,J=1,Z=1,Q=1){super(null);this.isDataArrayTexture=!0,this.image={data:$,width:J,height:Z,depth:Q},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate($){this.layerUpdates.add($)}clearLayerUpdates(){this.layerUpdates.clear()}}class mJ extends v1{constructor($=null,J=1,Z=1,Q=1){super(null);this.isData3DTexture=!0,this.image={data:$,width:J,height:Z,depth:Q},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _6{constructor($=0,J=0,Z=0,Q=1){this.isQuaternion=!0,this._x=$,this._y=J,this._z=Z,this._w=Q}static slerpFlat($,J,Z,Q,X,K,Y){let W=Z[Q+0],G=Z[Q+1],H=Z[Q+2],q=Z[Q+3],U=X[K+0],V=X[K+1],F=X[K+2],M=X[K+3];if(Y===0){$[J+0]=W,$[J+1]=G,$[J+2]=H,$[J+3]=q;return}if(Y===1){$[J+0]=U,$[J+1]=V,$[J+2]=F,$[J+3]=M;return}if(q!==M||W!==U||G!==V||H!==F){let z=1-Y,N=W*U+G*V+H*F+q*M,D=N>=0?1:-1,L=1-N*N;if(L>Number.EPSILON){let k=Math.sqrt(L),j=Math.atan2(k,N*D);z=Math.sin(z*j)/k,Y=Math.sin(Y*j)/k}let R=Y*D;if(W=W*z+U*R,G=G*z+V*R,H=H*z+F*R,q=q*z+M*R,z===1-Y){let k=1/Math.sqrt(W*W+G*G+H*H+q*q);W*=k,G*=k,H*=k,q*=k}}$[J]=W,$[J+1]=G,$[J+2]=H,$[J+3]=q}static multiplyQuaternionsFlat($,J,Z,Q,X,K){let Y=Z[Q],W=Z[Q+1],G=Z[Q+2],H=Z[Q+3],q=X[K],U=X[K+1],V=X[K+2],F=X[K+3];return $[J]=Y*F+H*q+W*V-G*U,$[J+1]=W*F+H*U+G*q-Y*V,$[J+2]=G*F+H*V+Y*U-W*q,$[J+3]=H*F-Y*q-W*U-G*V,$}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get w(){return this._w}set w($){this._w=$,this._onChangeCallback()}set($,J,Z,Q){return this._x=$,this._y=J,this._z=Z,this._w=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy($){return this._x=$.x,this._y=$.y,this._z=$.z,this._w=$.w,this._onChangeCallback(),this}setFromEuler($,J=!0){let{_x:Z,_y:Q,_z:X,_order:K}=$,Y=Math.cos,W=Math.sin,G=Y(Z/2),H=Y(Q/2),q=Y(X/2),U=W(Z/2),V=W(Q/2),F=W(X/2);switch(K){case"XYZ":this._x=U*H*q+G*V*F,this._y=G*V*q-U*H*F,this._z=G*H*F+U*V*q,this._w=G*H*q-U*V*F;break;case"YXZ":this._x=U*H*q+G*V*F,this._y=G*V*q-U*H*F,this._z=G*H*F-U*V*q,this._w=G*H*q+U*V*F;break;case"ZXY":this._x=U*H*q-G*V*F,this._y=G*V*q+U*H*F,this._z=G*H*F+U*V*q,this._w=G*H*q-U*V*F;break;case"ZYX":this._x=U*H*q-G*V*F,this._y=G*V*q+U*H*F,this._z=G*H*F-U*V*q,this._w=G*H*q+U*V*F;break;case"YZX":this._x=U*H*q+G*V*F,this._y=G*V*q+U*H*F,this._z=G*H*F-U*V*q,this._w=G*H*q-U*V*F;break;case"XZY":this._x=U*H*q-G*V*F,this._y=G*V*q-U*H*F,this._z=G*H*F+U*V*q,this._w=G*H*q+U*V*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(J===!0)this._onChangeCallback();return this}setFromAxisAngle($,J){let Z=J/2,Q=Math.sin(Z);return this._x=$.x*Q,this._y=$.y*Q,this._z=$.z*Q,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix($){let J=$.elements,Z=J[0],Q=J[4],X=J[8],K=J[1],Y=J[5],W=J[9],G=J[2],H=J[6],q=J[10],U=Z+Y+q;if(U>0){let V=0.5/Math.sqrt(U+1);this._w=0.25/V,this._x=(H-W)*V,this._y=(X-G)*V,this._z=(K-Q)*V}else if(Z>Y&&Z>q){let V=2*Math.sqrt(1+Z-Y-q);this._w=(H-W)/V,this._x=0.25*V,this._y=(Q+K)/V,this._z=(X+G)/V}else if(Y>q){let V=2*Math.sqrt(1+Y-Z-q);this._w=(X-G)/V,this._x=(Q+K)/V,this._y=0.25*V,this._z=(W+H)/V}else{let V=2*Math.sqrt(1+q-Z-Y);this._w=(K-Q)/V,this._x=(X+G)/V,this._y=(W+H)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors($,J){let Z=$.dot(J)+1;if(Z<Number.EPSILON)if(Z=0,Math.abs($.x)>Math.abs($.z))this._x=-$.y,this._y=$.x,this._z=0,this._w=Z;else this._x=0,this._y=-$.z,this._z=$.y,this._w=Z;else this._x=$.y*J.z-$.z*J.y,this._y=$.z*J.x-$.x*J.z,this._z=$.x*J.y-$.y*J.x,this._w=Z;return this.normalize()}angleTo($){return 2*Math.acos(Math.abs(C1(this.dot($),-1,1)))}rotateTowards($,J){let Z=this.angleTo($);if(Z===0)return this;let Q=Math.min(1,J/Z);return this.slerp($,Q),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot($){return this._x*$._x+this._y*$._y+this._z*$._z+this._w*$._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let $=this.length();if($===0)this._x=0,this._y=0,this._z=0,this._w=1;else $=1/$,this._x=this._x*$,this._y=this._y*$,this._z=this._z*$,this._w=this._w*$;return this._onChangeCallback(),this}multiply($){return this.multiplyQuaternions(this,$)}premultiply($){return this.multiplyQuaternions($,this)}multiplyQuaternions($,J){let{_x:Z,_y:Q,_z:X,_w:K}=$,Y=J._x,W=J._y,G=J._z,H=J._w;return this._x=Z*H+K*Y+Q*G-X*W,this._y=Q*H+K*W+X*Y-Z*G,this._z=X*H+K*G+Z*W-Q*Y,this._w=K*H-Z*Y-Q*W-X*G,this._onChangeCallback(),this}slerp($,J){if(J===0)return this;if(J===1)return this.copy($);let Z=this._x,Q=this._y,X=this._z,K=this._w,Y=K*$._w+Z*$._x+Q*$._y+X*$._z;if(Y<0)this._w=-$._w,this._x=-$._x,this._y=-$._y,this._z=-$._z,Y=-Y;else this.copy($);if(Y>=1)return this._w=K,this._x=Z,this._y=Q,this._z=X,this;let W=1-Y*Y;if(W<=Number.EPSILON){let V=1-J;return this._w=V*K+J*this._w,this._x=V*Z+J*this._x,this._y=V*Q+J*this._y,this._z=V*X+J*this._z,this.normalize(),this}let G=Math.sqrt(W),H=Math.atan2(G,Y),q=Math.sin((1-J)*H)/G,U=Math.sin(J*H)/G;return this._w=K*q+this._w*U,this._x=Z*q+this._x*U,this._y=Q*q+this._y*U,this._z=X*q+this._z*U,this._onChangeCallback(),this}slerpQuaternions($,J,Z){return this.copy($).slerp(J,Z)}random(){let $=2*Math.PI*Math.random(),J=2*Math.PI*Math.random(),Z=Math.random(),Q=Math.sqrt(1-Z),X=Math.sqrt(Z);return this.set(Q*Math.sin($),Q*Math.cos($),X*Math.sin(J),X*Math.cos(J))}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._w===this._w}fromArray($,J=0){return this._x=$[J],this._y=$[J+1],this._z=$[J+2],this._w=$[J+3],this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._w,$}fromBufferAttribute($,J){return this._x=$.getX(J),this._y=$.getY(J),this._z=$.getZ(J),this._w=$.getW(J),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class _{constructor($=0,J=0,Z=0){_.prototype.isVector3=!0,this.x=$,this.y=J,this.z=Z}set($,J,Z){if(Z===void 0)Z=this.z;return this.x=$,this.y=J,this.z=Z,this}setScalar($){return this.x=$,this.y=$,this.z=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this}multiplyVectors($,J){return this.x=$.x*J.x,this.y=$.y*J.y,this.z=$.z*J.z,this}applyEuler($){return this.applyQuaternion(w$.setFromEuler($))}applyAxisAngle($,J){return this.applyQuaternion(w$.setFromAxisAngle($,J))}applyMatrix3($){let J=this.x,Z=this.y,Q=this.z,X=$.elements;return this.x=X[0]*J+X[3]*Z+X[6]*Q,this.y=X[1]*J+X[4]*Z+X[7]*Q,this.z=X[2]*J+X[5]*Z+X[8]*Q,this}applyNormalMatrix($){return this.applyMatrix3($).normalize()}applyMatrix4($){let J=this.x,Z=this.y,Q=this.z,X=$.elements,K=1/(X[3]*J+X[7]*Z+X[11]*Q+X[15]);return this.x=(X[0]*J+X[4]*Z+X[8]*Q+X[12])*K,this.y=(X[1]*J+X[5]*Z+X[9]*Q+X[13])*K,this.z=(X[2]*J+X[6]*Z+X[10]*Q+X[14])*K,this}applyQuaternion($){let J=this.x,Z=this.y,Q=this.z,X=$.x,K=$.y,Y=$.z,W=$.w,G=2*(K*Q-Y*Z),H=2*(Y*J-X*Q),q=2*(X*Z-K*J);return this.x=J+W*G+K*q-Y*H,this.y=Z+W*H+Y*G-X*q,this.z=Q+W*q+X*H-K*G,this}project($){return this.applyMatrix4($.matrixWorldInverse).applyMatrix4($.projectionMatrix)}unproject($){return this.applyMatrix4($.projectionMatrixInverse).applyMatrix4($.matrixWorld)}transformDirection($){let J=this.x,Z=this.y,Q=this.z,X=$.elements;return this.x=X[0]*J+X[4]*Z+X[8]*Q,this.y=X[1]*J+X[5]*Z+X[9]*Q,this.z=X[2]*J+X[6]*Z+X[10]*Q,this.normalize()}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this}divideScalar($){return this.multiplyScalar(1/$)}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this}clampLength($,J){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max($,Math.min(J,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this}lerpVectors($,J,Z){return this.x=$.x+(J.x-$.x)*Z,this.y=$.y+(J.y-$.y)*Z,this.z=$.z+(J.z-$.z)*Z,this}cross($){return this.crossVectors(this,$)}crossVectors($,J){let{x:Z,y:Q,z:X}=$,K=J.x,Y=J.y,W=J.z;return this.x=Q*W-X*Y,this.y=X*K-Z*W,this.z=Z*Y-Q*K,this}projectOnVector($){let J=$.lengthSq();if(J===0)return this.set(0,0,0);let Z=$.dot(this)/J;return this.copy($).multiplyScalar(Z)}projectOnPlane($){return q9.copy(this).projectOnVector($),this.sub(q9)}reflect($){return this.sub(q9.copy($).multiplyScalar(2*this.dot($)))}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Z=this.dot($)/J;return Math.acos(C1(Z,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Z=this.y-$.y,Q=this.z-$.z;return J*J+Z*Z+Q*Q}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)+Math.abs(this.z-$.z)}setFromSpherical($){return this.setFromSphericalCoords($.radius,$.phi,$.theta)}setFromSphericalCoords($,J,Z){let Q=Math.sin(J)*$;return this.x=Q*Math.sin(Z),this.y=Math.cos(J)*$,this.z=Q*Math.cos(Z),this}setFromCylindrical($){return this.setFromCylindricalCoords($.radius,$.theta,$.y)}setFromCylindricalCoords($,J,Z){return this.x=$*Math.sin(J),this.y=Z,this.z=$*Math.cos(J),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this}setFromMatrixScale($){let J=this.setFromMatrixColumn($,0).length(),Z=this.setFromMatrixColumn($,1).length(),Q=this.setFromMatrixColumn($,2).length();return this.x=J,this.y=Z,this.z=Q,this}setFromMatrixColumn($,J){return this.fromArray($.elements,J*4)}setFromMatrix3Column($,J){return this.fromArray($.elements,J*3)}setFromEuler($){return this.x=$._x,this.y=$._y,this.z=$._z,this}setFromColor($){return this.x=$.r,this.y=$.g,this.z=$.b,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let $=Math.random()*Math.PI*2,J=Math.random()*2-1,Z=Math.sqrt(1-J*J);return this.x=Z*Math.cos($),this.y=J,this.z=Z*Math.sin($),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var q9=new _,w$=new _6;class c5{constructor($=new _(1/0,1/0,1/0),J=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=$,this.max=J}set($,J){return this.min.copy($),this.max.copy(J),this}setFromArray($){this.makeEmpty();for(let J=0,Z=$.length;J<Z;J+=3)this.expandByPoint(H6.fromArray($,J));return this}setFromBufferAttribute($){this.makeEmpty();for(let J=0,Z=$.count;J<Z;J++)this.expandByPoint(H6.fromBufferAttribute($,J));return this}setFromPoints($){this.makeEmpty();for(let J=0,Z=$.length;J<Z;J++)this.expandByPoint($[J]);return this}setFromCenterAndSize($,J){let Z=H6.copy(J).multiplyScalar(0.5);return this.min.copy($).sub(Z),this.max.copy($).add(Z),this}setFromObject($,J=!1){return this.makeEmpty(),this.expandByObject($,J)}clone(){return new this.constructor().copy(this)}copy($){return this.min.copy($.min),this.max.copy($.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter($){return this.isEmpty()?$.set(0,0,0):$.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize($){return this.isEmpty()?$.set(0,0,0):$.subVectors(this.max,this.min)}expandByPoint($){return this.min.min($),this.max.max($),this}expandByVector($){return this.min.sub($),this.max.add($),this}expandByScalar($){return this.min.addScalar(-$),this.max.addScalar($),this}expandByObject($,J=!1){$.updateWorldMatrix(!1,!1);let Z=$.geometry;if(Z!==void 0){let X=Z.getAttribute("position");if(J===!0&&X!==void 0&&$.isInstancedMesh!==!0)for(let K=0,Y=X.count;K<Y;K++){if($.isMesh===!0)$.getVertexPosition(K,H6);else H6.fromBufferAttribute(X,K);H6.applyMatrix4($.matrixWorld),this.expandByPoint(H6)}else{if($.boundingBox!==void 0){if($.boundingBox===null)$.computeBoundingBox();r8.copy($.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();r8.copy(Z.boundingBox)}r8.applyMatrix4($.matrixWorld),this.union(r8)}}let Q=$.children;for(let X=0,K=Q.length;X<K;X++)this.expandByObject(Q[X],J);return this}containsPoint($){return $.x>=this.min.x&&$.x<=this.max.x&&$.y>=this.min.y&&$.y<=this.max.y&&$.z>=this.min.z&&$.z<=this.max.z}containsBox($){return this.min.x<=$.min.x&&$.max.x<=this.max.x&&this.min.y<=$.min.y&&$.max.y<=this.max.y&&this.min.z<=$.min.z&&$.max.z<=this.max.z}getParameter($,J){return J.set(($.x-this.min.x)/(this.max.x-this.min.x),($.y-this.min.y)/(this.max.y-this.min.y),($.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox($){return $.max.x>=this.min.x&&$.min.x<=this.max.x&&$.max.y>=this.min.y&&$.min.y<=this.max.y&&$.max.z>=this.min.z&&$.min.z<=this.max.z}intersectsSphere($){return this.clampPoint($.center,H6),H6.distanceToSquared($.center)<=$.radius*$.radius}intersectsPlane($){let J,Z;if($.normal.x>0)J=$.normal.x*this.min.x,Z=$.normal.x*this.max.x;else J=$.normal.x*this.max.x,Z=$.normal.x*this.min.x;if($.normal.y>0)J+=$.normal.y*this.min.y,Z+=$.normal.y*this.max.y;else J+=$.normal.y*this.max.y,Z+=$.normal.y*this.min.y;if($.normal.z>0)J+=$.normal.z*this.min.z,Z+=$.normal.z*this.max.z;else J+=$.normal.z*this.max.z,Z+=$.normal.z*this.min.z;return J<=-$.constant&&Z>=-$.constant}intersectsTriangle($){if(this.isEmpty())return!1;this.getCenter(G8),t8.subVectors(this.max,G8),B5.subVectors($.a,G8),_5.subVectors($.b,G8),C5.subVectors($.c,G8),d6.subVectors(_5,B5),c6.subVectors(C5,_5),Z5.subVectors(B5,C5);let J=[0,-d6.z,d6.y,0,-c6.z,c6.y,0,-Z5.z,Z5.y,d6.z,0,-d6.x,c6.z,0,-c6.x,Z5.z,0,-Z5.x,-d6.y,d6.x,0,-c6.y,c6.x,0,-Z5.y,Z5.x,0];if(!U9(J,B5,_5,C5,t8))return!1;if(J=[1,0,0,0,1,0,0,0,1],!U9(J,B5,_5,C5,t8))return!1;return e8.crossVectors(d6,c6),J=[e8.x,e8.y,e8.z],U9(J,B5,_5,C5,t8)}clampPoint($,J){return J.copy($).clamp(this.min,this.max)}distanceToPoint($){return this.clampPoint($,H6).distanceTo($)}getBoundingSphere($){if(this.isEmpty())$.makeEmpty();else this.getCenter($.center),$.radius=this.getSize(H6).length()*0.5;return $}intersect($){if(this.min.max($.min),this.max.min($.max),this.isEmpty())this.makeEmpty();return this}union($){return this.min.min($.min),this.max.max($.max),this}applyMatrix4($){if(this.isEmpty())return this;return I6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4($),I6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4($),I6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4($),I6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4($),I6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4($),I6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4($),I6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4($),I6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4($),this.setFromPoints(I6),this}translate($){return this.min.add($),this.max.add($),this}equals($){return $.min.equals(this.min)&&$.max.equals(this.max)}}var I6=[new _,new _,new _,new _,new _,new _,new _,new _],H6=new _,r8=new c5,B5=new _,_5=new _,C5=new _,d6=new _,c6=new _,Z5=new _,G8=new _,t8=new _,e8=new _,Q5=new _;function U9($,J,Z,Q,X){for(let K=0,Y=$.length-3;K<=Y;K+=3){Q5.fromArray($,K);let W=X.x*Math.abs(Q5.x)+X.y*Math.abs(Q5.y)+X.z*Math.abs(Q5.z),G=J.dot(Q5),H=Z.dot(Q5),q=Q.dot(Q5);if(Math.max(-Math.max(G,H,q),Math.min(G,H,q))>W)return!1}return!0}var pQ=new c5,H8=new _,V9=new _;class n5{constructor($=new _,J=-1){this.isSphere=!0,this.center=$,this.radius=J}set($,J){return this.center.copy($),this.radius=J,this}setFromPoints($,J){let Z=this.center;if(J!==void 0)Z.copy(J);else pQ.setFromPoints($).getCenter(Z);let Q=0;for(let X=0,K=$.length;X<K;X++)Q=Math.max(Q,Z.distanceToSquared($[X]));return this.radius=Math.sqrt(Q),this}copy($){return this.center.copy($.center),this.radius=$.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint($){return $.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint($){return $.distanceTo(this.center)-this.radius}intersectsSphere($){let J=this.radius+$.radius;return $.center.distanceToSquared(this.center)<=J*J}intersectsBox($){return $.intersectsSphere(this)}intersectsPlane($){return Math.abs($.distanceToPoint(this.center))<=this.radius}clampPoint($,J){let Z=this.center.distanceToSquared($);if(J.copy($),Z>this.radius*this.radius)J.sub(this.center).normalize(),J.multiplyScalar(this.radius).add(this.center);return J}getBoundingBox($){if(this.isEmpty())return $.makeEmpty(),$;return $.set(this.center,this.center),$.expandByScalar(this.radius),$}applyMatrix4($){return this.center.applyMatrix4($),this.radius=this.radius*$.getMaxScaleOnAxis(),this}translate($){return this.center.add($),this}expandByPoint($){if(this.isEmpty())return this.center.copy($),this.radius=0,this;H8.subVectors($,this.center);let J=H8.lengthSq();if(J>this.radius*this.radius){let Z=Math.sqrt(J),Q=(Z-this.radius)*0.5;this.center.addScaledVector(H8,Q/Z),this.radius+=Q}return this}union($){if($.isEmpty())return this;if(this.isEmpty())return this.copy($),this;if(this.center.equals($.center)===!0)this.radius=Math.max(this.radius,$.radius);else V9.subVectors($.center,this.center).setLength($.radius),this.expandByPoint(H8.copy($.center).add(V9)),this.expandByPoint(H8.copy($.center).sub(V9));return this}equals($){return $.center.equals(this.center)&&$.radius===this.radius}clone(){return new this.constructor().copy(this)}}var T6=new _,F9=new _,$7=new _,n6=new _,N9=new _,J7=new _,D9=new _;class i5{constructor($=new _,J=new _(0,0,-1)){this.origin=$,this.direction=J}set($,J){return this.origin.copy($),this.direction.copy(J),this}copy($){return this.origin.copy($.origin),this.direction.copy($.direction),this}at($,J){return J.copy(this.origin).addScaledVector(this.direction,$)}lookAt($){return this.direction.copy($).sub(this.origin).normalize(),this}recast($){return this.origin.copy(this.at($,T6)),this}closestPointToPoint($,J){J.subVectors($,this.origin);let Z=J.dot(this.direction);if(Z<0)return J.copy(this.origin);return J.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint($){return Math.sqrt(this.distanceSqToPoint($))}distanceSqToPoint($){let J=T6.subVectors($,this.origin).dot(this.direction);if(J<0)return this.origin.distanceToSquared($);return T6.copy(this.origin).addScaledVector(this.direction,J),T6.distanceToSquared($)}distanceSqToSegment($,J,Z,Q){F9.copy($).add(J).multiplyScalar(0.5),$7.copy(J).sub($).normalize(),n6.copy(this.origin).sub(F9);let X=$.distanceTo(J)*0.5,K=-this.direction.dot($7),Y=n6.dot(this.direction),W=-n6.dot($7),G=n6.lengthSq(),H=Math.abs(1-K*K),q,U,V,F;if(H>0)if(q=K*W-Y,U=K*Y-W,F=X*H,q>=0)if(U>=-F)if(U<=F){let M=1/H;q*=M,U*=M,V=q*(q+K*U+2*Y)+U*(K*q+U+2*W)+G}else U=X,q=Math.max(0,-(K*U+Y)),V=-q*q+U*(U+2*W)+G;else U=-X,q=Math.max(0,-(K*U+Y)),V=-q*q+U*(U+2*W)+G;else if(U<=-F)q=Math.max(0,-(-K*X+Y)),U=q>0?-X:Math.min(Math.max(-X,-W),X),V=-q*q+U*(U+2*W)+G;else if(U<=F)q=0,U=Math.min(Math.max(-X,-W),X),V=U*(U+2*W)+G;else q=Math.max(0,-(K*X+Y)),U=q>0?X:Math.min(Math.max(-X,-W),X),V=-q*q+U*(U+2*W)+G;else U=K>0?-X:X,q=Math.max(0,-(K*U+Y)),V=-q*q+U*(U+2*W)+G;if(Z)Z.copy(this.origin).addScaledVector(this.direction,q);if(Q)Q.copy(F9).addScaledVector($7,U);return V}intersectSphere($,J){T6.subVectors($.center,this.origin);let Z=T6.dot(this.direction),Q=T6.dot(T6)-Z*Z,X=$.radius*$.radius;if(Q>X)return null;let K=Math.sqrt(X-Q),Y=Z-K,W=Z+K;if(W<0)return null;if(Y<0)return this.at(W,J);return this.at(Y,J)}intersectsSphere($){return this.distanceSqToPoint($.center)<=$.radius*$.radius}distanceToPlane($){let J=$.normal.dot(this.direction);if(J===0){if($.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot($.normal)+$.constant)/J;return Z>=0?Z:null}intersectPlane($,J){let Z=this.distanceToPlane($);if(Z===null)return null;return this.at(Z,J)}intersectsPlane($){let J=$.distanceToPoint(this.origin);if(J===0)return!0;if($.normal.dot(this.direction)*J<0)return!0;return!1}intersectBox($,J){let Z,Q,X,K,Y,W,G=1/this.direction.x,H=1/this.direction.y,q=1/this.direction.z,U=this.origin;if(G>=0)Z=($.min.x-U.x)*G,Q=($.max.x-U.x)*G;else Z=($.max.x-U.x)*G,Q=($.min.x-U.x)*G;if(H>=0)X=($.min.y-U.y)*H,K=($.max.y-U.y)*H;else X=($.max.y-U.y)*H,K=($.min.y-U.y)*H;if(Z>K||X>Q)return null;if(X>Z||isNaN(Z))Z=X;if(K<Q||isNaN(Q))Q=K;if(q>=0)Y=($.min.z-U.z)*q,W=($.max.z-U.z)*q;else Y=($.max.z-U.z)*q,W=($.min.z-U.z)*q;if(Z>W||Y>Q)return null;if(Y>Z||Z!==Z)Z=Y;if(W<Q||Q!==Q)Q=W;if(Q<0)return null;return this.at(Z>=0?Z:Q,J)}intersectsBox($){return this.intersectBox($,T6)!==null}intersectTriangle($,J,Z,Q,X){N9.subVectors(J,$),J7.subVectors(Z,$),D9.crossVectors(N9,J7);let K=this.direction.dot(D9),Y;if(K>0){if(Q)return null;Y=1}else if(K<0)Y=-1,K=-K;else return null;n6.subVectors(this.origin,$);let W=Y*this.direction.dot(J7.crossVectors(n6,J7));if(W<0)return null;let G=Y*this.direction.dot(N9.cross(n6));if(G<0)return null;if(W+G>K)return null;let H=-Y*n6.dot(D9);if(H<0)return null;return this.at(H/K,X)}applyMatrix4($){return this.origin.applyMatrix4($),this.direction.transformDirection($),this}equals($){return $.origin.equals(this.origin)&&$.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class t0{constructor($,J,Z,Q,X,K,Y,W,G,H,q,U,V,F,M,z){if(t0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],$!==void 0)this.set($,J,Z,Q,X,K,Y,W,G,H,q,U,V,F,M,z)}set($,J,Z,Q,X,K,Y,W,G,H,q,U,V,F,M,z){let N=this.elements;return N[0]=$,N[4]=J,N[8]=Z,N[12]=Q,N[1]=X,N[5]=K,N[9]=Y,N[13]=W,N[2]=G,N[6]=H,N[10]=q,N[14]=U,N[3]=V,N[7]=F,N[11]=M,N[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t0().fromArray(this.elements)}copy($){let J=this.elements,Z=$.elements;return J[0]=Z[0],J[1]=Z[1],J[2]=Z[2],J[3]=Z[3],J[4]=Z[4],J[5]=Z[5],J[6]=Z[6],J[7]=Z[7],J[8]=Z[8],J[9]=Z[9],J[10]=Z[10],J[11]=Z[11],J[12]=Z[12],J[13]=Z[13],J[14]=Z[14],J[15]=Z[15],this}copyPosition($){let J=this.elements,Z=$.elements;return J[12]=Z[12],J[13]=Z[13],J[14]=Z[14],this}setFromMatrix3($){let J=$.elements;return this.set(J[0],J[3],J[6],0,J[1],J[4],J[7],0,J[2],J[5],J[8],0,0,0,0,1),this}extractBasis($,J,Z){return $.setFromMatrixColumn(this,0),J.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis($,J,Z){return this.set($.x,J.x,Z.x,0,$.y,J.y,Z.y,0,$.z,J.z,Z.z,0,0,0,0,1),this}extractRotation($){let J=this.elements,Z=$.elements,Q=1/L5.setFromMatrixColumn($,0).length(),X=1/L5.setFromMatrixColumn($,1).length(),K=1/L5.setFromMatrixColumn($,2).length();return J[0]=Z[0]*Q,J[1]=Z[1]*Q,J[2]=Z[2]*Q,J[3]=0,J[4]=Z[4]*X,J[5]=Z[5]*X,J[6]=Z[6]*X,J[7]=0,J[8]=Z[8]*K,J[9]=Z[9]*K,J[10]=Z[10]*K,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromEuler($){let J=this.elements,Z=$.x,Q=$.y,X=$.z,K=Math.cos(Z),Y=Math.sin(Z),W=Math.cos(Q),G=Math.sin(Q),H=Math.cos(X),q=Math.sin(X);if($.order==="XYZ"){let U=K*H,V=K*q,F=Y*H,M=Y*q;J[0]=W*H,J[4]=-W*q,J[8]=G,J[1]=V+F*G,J[5]=U-M*G,J[9]=-Y*W,J[2]=M-U*G,J[6]=F+V*G,J[10]=K*W}else if($.order==="YXZ"){let U=W*H,V=W*q,F=G*H,M=G*q;J[0]=U+M*Y,J[4]=F*Y-V,J[8]=K*G,J[1]=K*q,J[5]=K*H,J[9]=-Y,J[2]=V*Y-F,J[6]=M+U*Y,J[10]=K*W}else if($.order==="ZXY"){let U=W*H,V=W*q,F=G*H,M=G*q;J[0]=U-M*Y,J[4]=-K*q,J[8]=F+V*Y,J[1]=V+F*Y,J[5]=K*H,J[9]=M-U*Y,J[2]=-K*G,J[6]=Y,J[10]=K*W}else if($.order==="ZYX"){let U=K*H,V=K*q,F=Y*H,M=Y*q;J[0]=W*H,J[4]=F*G-V,J[8]=U*G+M,J[1]=W*q,J[5]=M*G+U,J[9]=V*G-F,J[2]=-G,J[6]=Y*W,J[10]=K*W}else if($.order==="YZX"){let U=K*W,V=K*G,F=Y*W,M=Y*G;J[0]=W*H,J[4]=M-U*q,J[8]=F*q+V,J[1]=q,J[5]=K*H,J[9]=-Y*H,J[2]=-G*H,J[6]=V*q+F,J[10]=U-M*q}else if($.order==="XZY"){let U=K*W,V=K*G,F=Y*W,M=Y*G;J[0]=W*H,J[4]=-q,J[8]=G*H,J[1]=U*q+M,J[5]=K*H,J[9]=V*q-F,J[2]=F*q-V,J[6]=Y*H,J[10]=M*q+U}return J[3]=0,J[7]=0,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromQuaternion($){return this.compose(gQ,$,mQ)}lookAt($,J,Z){let Q=this.elements;if(i1.subVectors($,J),i1.lengthSq()===0)i1.z=1;if(i1.normalize(),i6.crossVectors(Z,i1),i6.lengthSq()===0){if(Math.abs(Z.z)===1)i1.x+=0.0001;else i1.z+=0.0001;i1.normalize(),i6.crossVectors(Z,i1)}return i6.normalize(),Z7.crossVectors(i1,i6),Q[0]=i6.x,Q[4]=Z7.x,Q[8]=i1.x,Q[1]=i6.y,Q[5]=Z7.y,Q[9]=i1.y,Q[2]=i6.z,Q[6]=Z7.z,Q[10]=i1.z,this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Z=$.elements,Q=J.elements,X=this.elements,K=Z[0],Y=Z[4],W=Z[8],G=Z[12],H=Z[1],q=Z[5],U=Z[9],V=Z[13],F=Z[2],M=Z[6],z=Z[10],N=Z[14],D=Z[3],L=Z[7],R=Z[11],k=Z[15],j=Q[0],A=Q[4],w=Q[8],b=Q[12],B=Q[1],E=Q[5],S=Q[9],v=Q[13],h=Q[2],p=Q[6],l=Q[10],d=Q[14],r=Q[3],g=Q[7],q0=Q[11],H0=Q[15];return X[0]=K*j+Y*B+W*h+G*r,X[4]=K*A+Y*E+W*p+G*g,X[8]=K*w+Y*S+W*l+G*q0,X[12]=K*b+Y*v+W*d+G*H0,X[1]=H*j+q*B+U*h+V*r,X[5]=H*A+q*E+U*p+V*g,X[9]=H*w+q*S+U*l+V*q0,X[13]=H*b+q*v+U*d+V*H0,X[2]=F*j+M*B+z*h+N*r,X[6]=F*A+M*E+z*p+N*g,X[10]=F*w+M*S+z*l+N*q0,X[14]=F*b+M*v+z*d+N*H0,X[3]=D*j+L*B+R*h+k*r,X[7]=D*A+L*E+R*p+k*g,X[11]=D*w+L*S+R*l+k*q0,X[15]=D*b+L*v+R*d+k*H0,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[4]*=$,J[8]*=$,J[12]*=$,J[1]*=$,J[5]*=$,J[9]*=$,J[13]*=$,J[2]*=$,J[6]*=$,J[10]*=$,J[14]*=$,J[3]*=$,J[7]*=$,J[11]*=$,J[15]*=$,this}determinant(){let $=this.elements,J=$[0],Z=$[4],Q=$[8],X=$[12],K=$[1],Y=$[5],W=$[9],G=$[13],H=$[2],q=$[6],U=$[10],V=$[14],F=$[3],M=$[7],z=$[11],N=$[15];return F*(+X*W*q-Q*G*q-X*Y*U+Z*G*U+Q*Y*V-Z*W*V)+M*(+J*W*V-J*G*U+X*K*U-Q*K*V+Q*G*H-X*W*H)+z*(+J*G*q-J*Y*V-X*K*q+Z*K*V+X*Y*H-Z*G*H)+N*(-Q*Y*H-J*W*q+J*Y*U+Q*K*q-Z*K*U+Z*W*H)}transpose(){let $=this.elements,J;return J=$[1],$[1]=$[4],$[4]=J,J=$[2],$[2]=$[8],$[8]=J,J=$[6],$[6]=$[9],$[9]=J,J=$[3],$[3]=$[12],$[12]=J,J=$[7],$[7]=$[13],$[13]=J,J=$[11],$[11]=$[14],$[14]=J,this}setPosition($,J,Z){let Q=this.elements;if($.isVector3)Q[12]=$.x,Q[13]=$.y,Q[14]=$.z;else Q[12]=$,Q[13]=J,Q[14]=Z;return this}invert(){let $=this.elements,J=$[0],Z=$[1],Q=$[2],X=$[3],K=$[4],Y=$[5],W=$[6],G=$[7],H=$[8],q=$[9],U=$[10],V=$[11],F=$[12],M=$[13],z=$[14],N=$[15],D=q*z*G-M*U*G+M*W*V-Y*z*V-q*W*N+Y*U*N,L=F*U*G-H*z*G-F*W*V+K*z*V+H*W*N-K*U*N,R=H*M*G-F*q*G+F*Y*V-K*M*V-H*Y*N+K*q*N,k=F*q*W-H*M*W-F*Y*U+K*M*U+H*Y*z-K*q*z,j=J*D+Z*L+Q*R+X*k;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/j;return $[0]=D*A,$[1]=(M*U*X-q*z*X-M*Q*V+Z*z*V+q*Q*N-Z*U*N)*A,$[2]=(Y*z*X-M*W*X+M*Q*G-Z*z*G-Y*Q*N+Z*W*N)*A,$[3]=(q*W*X-Y*U*X-q*Q*G+Z*U*G+Y*Q*V-Z*W*V)*A,$[4]=L*A,$[5]=(H*z*X-F*U*X+F*Q*V-J*z*V-H*Q*N+J*U*N)*A,$[6]=(F*W*X-K*z*X-F*Q*G+J*z*G+K*Q*N-J*W*N)*A,$[7]=(K*U*X-H*W*X+H*Q*G-J*U*G-K*Q*V+J*W*V)*A,$[8]=R*A,$[9]=(F*q*X-H*M*X-F*Z*V+J*M*V+H*Z*N-J*q*N)*A,$[10]=(K*M*X-F*Y*X+F*Z*G-J*M*G-K*Z*N+J*Y*N)*A,$[11]=(H*Y*X-K*q*X-H*Z*G+J*q*G+K*Z*V-J*Y*V)*A,$[12]=k*A,$[13]=(H*M*Q-F*q*Q+F*Z*U-J*M*U-H*Z*z+J*q*z)*A,$[14]=(F*Y*Q-K*M*Q-F*Z*W+J*M*W+K*Z*z-J*Y*z)*A,$[15]=(K*q*Q-H*Y*Q+H*Z*W-J*q*W-K*Z*U+J*Y*U)*A,this}scale($){let J=this.elements,Z=$.x,Q=$.y,X=$.z;return J[0]*=Z,J[4]*=Q,J[8]*=X,J[1]*=Z,J[5]*=Q,J[9]*=X,J[2]*=Z,J[6]*=Q,J[10]*=X,J[3]*=Z,J[7]*=Q,J[11]*=X,this}getMaxScaleOnAxis(){let $=this.elements,J=$[0]*$[0]+$[1]*$[1]+$[2]*$[2],Z=$[4]*$[4]+$[5]*$[5]+$[6]*$[6],Q=$[8]*$[8]+$[9]*$[9]+$[10]*$[10];return Math.sqrt(Math.max(J,Z,Q))}makeTranslation($,J,Z){if($.isVector3)this.set(1,0,0,$.x,0,1,0,$.y,0,0,1,$.z,0,0,0,1);else this.set(1,0,0,$,0,1,0,J,0,0,1,Z,0,0,0,1);return this}makeRotationX($){let J=Math.cos($),Z=Math.sin($);return this.set(1,0,0,0,0,J,-Z,0,0,Z,J,0,0,0,0,1),this}makeRotationY($){let J=Math.cos($),Z=Math.sin($);return this.set(J,0,Z,0,0,1,0,0,-Z,0,J,0,0,0,0,1),this}makeRotationZ($){let J=Math.cos($),Z=Math.sin($);return this.set(J,-Z,0,0,Z,J,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis($,J){let Z=Math.cos(J),Q=Math.sin(J),X=1-Z,K=$.x,Y=$.y,W=$.z,G=X*K,H=X*Y;return this.set(G*K+Z,G*Y-Q*W,G*W+Q*Y,0,G*Y+Q*W,H*Y+Z,H*W-Q*K,0,G*W-Q*Y,H*W+Q*K,X*W*W+Z,0,0,0,0,1),this}makeScale($,J,Z){return this.set($,0,0,0,0,J,0,0,0,0,Z,0,0,0,0,1),this}makeShear($,J,Z,Q,X,K){return this.set(1,Z,X,0,$,1,K,0,J,Q,1,0,0,0,0,1),this}compose($,J,Z){let Q=this.elements,X=J._x,K=J._y,Y=J._z,W=J._w,G=X+X,H=K+K,q=Y+Y,U=X*G,V=X*H,F=X*q,M=K*H,z=K*q,N=Y*q,D=W*G,L=W*H,R=W*q,k=Z.x,j=Z.y,A=Z.z;return Q[0]=(1-(M+N))*k,Q[1]=(V+R)*k,Q[2]=(F-L)*k,Q[3]=0,Q[4]=(V-R)*j,Q[5]=(1-(U+N))*j,Q[6]=(z+D)*j,Q[7]=0,Q[8]=(F+L)*A,Q[9]=(z-D)*A,Q[10]=(1-(U+M))*A,Q[11]=0,Q[12]=$.x,Q[13]=$.y,Q[14]=$.z,Q[15]=1,this}decompose($,J,Z){let Q=this.elements,X=L5.set(Q[0],Q[1],Q[2]).length(),K=L5.set(Q[4],Q[5],Q[6]).length(),Y=L5.set(Q[8],Q[9],Q[10]).length();if(this.determinant()<0)X=-X;$.x=Q[12],$.y=Q[13],$.z=Q[14],q6.copy(this);let G=1/X,H=1/K,q=1/Y;return q6.elements[0]*=G,q6.elements[1]*=G,q6.elements[2]*=G,q6.elements[4]*=H,q6.elements[5]*=H,q6.elements[6]*=H,q6.elements[8]*=q,q6.elements[9]*=q,q6.elements[10]*=q,J.setFromRotationMatrix(q6),Z.x=X,Z.y=K,Z.z=Y,this}makePerspective($,J,Z,Q,X,K,Y=2000){let W=this.elements,G=2*X/(J-$),H=2*X/(Z-Q),q=(J+$)/(J-$),U=(Z+Q)/(Z-Q),V,F;if(Y===2000)V=-(K+X)/(K-X),F=-2*K*X/(K-X);else if(Y===2001)V=-K/(K-X),F=-K*X/(K-X);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return W[0]=G,W[4]=0,W[8]=q,W[12]=0,W[1]=0,W[5]=H,W[9]=U,W[13]=0,W[2]=0,W[6]=0,W[10]=V,W[14]=F,W[3]=0,W[7]=0,W[11]=-1,W[15]=0,this}makeOrthographic($,J,Z,Q,X,K,Y=2000){let W=this.elements,G=1/(J-$),H=1/(Z-Q),q=1/(K-X),U=(J+$)*G,V=(Z+Q)*H,F,M;if(Y===2000)F=(K+X)*q,M=-2*q;else if(Y===2001)F=X*q,M=-1*q;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return W[0]=2*G,W[4]=0,W[8]=0,W[12]=-U,W[1]=0,W[5]=2*H,W[9]=0,W[13]=-V,W[2]=0,W[6]=0,W[10]=M,W[14]=-F,W[3]=0,W[7]=0,W[11]=0,W[15]=1,this}equals($){let J=this.elements,Z=$.elements;for(let Q=0;Q<16;Q++)if(J[Q]!==Z[Q])return!1;return!0}fromArray($,J=0){for(let Z=0;Z<16;Z++)this.elements[Z]=$[Z+J];return this}toArray($=[],J=0){let Z=this.elements;return $[J]=Z[0],$[J+1]=Z[1],$[J+2]=Z[2],$[J+3]=Z[3],$[J+4]=Z[4],$[J+5]=Z[5],$[J+6]=Z[6],$[J+7]=Z[7],$[J+8]=Z[8],$[J+9]=Z[9],$[J+10]=Z[10],$[J+11]=Z[11],$[J+12]=Z[12],$[J+13]=Z[13],$[J+14]=Z[14],$[J+15]=Z[15],$}}var L5=new _,q6=new t0,gQ=new _(0,0,0),mQ=new _(1,1,1),i6=new _,Z7=new _,i1=new _,I$=new t0,T$=new _6;class s1{constructor($=0,J=0,Z=0,Q=s1.DEFAULT_ORDER){this.isEuler=!0,this._x=$,this._y=J,this._z=Z,this._order=Q}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get order(){return this._order}set order($){this._order=$,this._onChangeCallback()}set($,J,Z,Q=this._order){return this._x=$,this._y=J,this._z=Z,this._order=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy($){return this._x=$._x,this._y=$._y,this._z=$._z,this._order=$._order,this._onChangeCallback(),this}setFromRotationMatrix($,J=this._order,Z=!0){let Q=$.elements,X=Q[0],K=Q[4],Y=Q[8],W=Q[1],G=Q[5],H=Q[9],q=Q[2],U=Q[6],V=Q[10];switch(J){case"XYZ":if(this._y=Math.asin(C1(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,V),this._z=Math.atan2(-K,X);else this._x=Math.atan2(U,G),this._z=0;break;case"YXZ":if(this._x=Math.asin(-C1(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(Y,V),this._z=Math.atan2(W,G);else this._y=Math.atan2(-q,X),this._z=0;break;case"ZXY":if(this._x=Math.asin(C1(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(-q,V),this._z=Math.atan2(-K,G);else this._y=0,this._z=Math.atan2(W,X);break;case"ZYX":if(this._y=Math.asin(-C1(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(U,V),this._z=Math.atan2(W,X);else this._x=0,this._z=Math.atan2(-K,G);break;case"YZX":if(this._z=Math.asin(C1(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-H,G),this._y=Math.atan2(-q,X);else this._x=0,this._y=Math.atan2(Y,V);break;case"XZY":if(this._z=Math.asin(-C1(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(U,G),this._y=Math.atan2(Y,X);else this._x=Math.atan2(-H,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+J)}if(this._order=J,Z===!0)this._onChangeCallback();return this}setFromQuaternion($,J,Z){return I$.makeRotationFromQuaternion($),this.setFromRotationMatrix(I$,J,Z)}setFromVector3($,J=this._order){return this.set($.x,$.y,$.z,J)}reorder($){return T$.setFromEuler(this),this.setFromQuaternion(T$,$)}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._order===this._order}fromArray($){if(this._x=$[0],this._y=$[1],this._z=$[2],$[3]!==void 0)this._order=$[3];return this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._order,$}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}s1.DEFAULT_ORDER="XYZ";class a9{constructor(){this.mask=1}set($){this.mask=(1<<$|0)>>>0}enable($){this.mask|=1<<$|0}enableAll(){this.mask=-1}toggle($){this.mask^=1<<$|0}disable($){this.mask&=~(1<<$|0)}disableAll(){this.mask=0}test($){return(this.mask&$.mask)!==0}isEnabled($){return(this.mask&(1<<$|0))!==0}}var uQ=0,S$=new _,k5=new _6,S6=new t0,Q7=new _,q8=new _,lQ=new _,dQ=new _6,P$=new _(1,0,0),j$=new _(0,1,0),x$=new _(0,0,1),y$={type:"added"},cQ={type:"removed"},A5={type:"childadded",child:null},M9={type:"childremoved",child:null};class _1 extends a6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:uQ++}),this.uuid=B6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_1.DEFAULT_UP.clone();let $=new _,J=new s1,Z=new _6,Q=new _(1,1,1);function X(){Z.setFromEuler(J,!1)}function K(){J.setFromQuaternion(Z,void 0,!1)}J._onChange(X),Z._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:$},rotation:{configurable:!0,enumerable:!0,value:J},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:Q},modelViewMatrix:{value:new t0},normalMatrix:{value:new l0}}),this.matrix=new t0,this.matrixWorld=new t0,this.matrixAutoUpdate=_1.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new a9,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4($){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply($),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion($){return this.quaternion.premultiply($),this}setRotationFromAxisAngle($,J){this.quaternion.setFromAxisAngle($,J)}setRotationFromEuler($){this.quaternion.setFromEuler($,!0)}setRotationFromMatrix($){this.quaternion.setFromRotationMatrix($)}setRotationFromQuaternion($){this.quaternion.copy($)}rotateOnAxis($,J){return k5.setFromAxisAngle($,J),this.quaternion.multiply(k5),this}rotateOnWorldAxis($,J){return k5.setFromAxisAngle($,J),this.quaternion.premultiply(k5),this}rotateX($){return this.rotateOnAxis(P$,$)}rotateY($){return this.rotateOnAxis(j$,$)}rotateZ($){return this.rotateOnAxis(x$,$)}translateOnAxis($,J){return S$.copy($).applyQuaternion(this.quaternion),this.position.add(S$.multiplyScalar(J)),this}translateX($){return this.translateOnAxis(P$,$)}translateY($){return this.translateOnAxis(j$,$)}translateZ($){return this.translateOnAxis(x$,$)}localToWorld($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(this.matrixWorld)}worldToLocal($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(S6.copy(this.matrixWorld).invert())}lookAt($,J,Z){if($.isVector3)Q7.copy($);else Q7.set($,J,Z);let Q=this.parent;if(this.updateWorldMatrix(!0,!1),q8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)S6.lookAt(q8,Q7,this.up);else S6.lookAt(Q7,q8,this.up);if(this.quaternion.setFromRotationMatrix(S6),Q)S6.extractRotation(Q.matrixWorld),k5.setFromRotationMatrix(S6),this.quaternion.premultiply(k5.invert())}add($){if(arguments.length>1){for(let J=0;J<arguments.length;J++)this.add(arguments[J]);return this}if($===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",$),this;if($&&$.isObject3D)$.removeFromParent(),$.parent=this,this.children.push($),$.dispatchEvent(y$),A5.child=$,this.dispatchEvent(A5),A5.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",$);return this}remove($){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let J=this.children.indexOf($);if(J!==-1)$.parent=null,this.children.splice(J,1),$.dispatchEvent(cQ),M9.child=$,this.dispatchEvent(M9),M9.child=null;return this}removeFromParent(){let $=this.parent;if($!==null)$.remove(this);return this}clear(){return this.remove(...this.children)}attach($){if(this.updateWorldMatrix(!0,!1),S6.copy(this.matrixWorld).invert(),$.parent!==null)$.parent.updateWorldMatrix(!0,!1),S6.multiply($.parent.matrixWorld);return $.applyMatrix4(S6),$.removeFromParent(),$.parent=this,this.children.push($),$.updateWorldMatrix(!1,!0),$.dispatchEvent(y$),A5.child=$,this.dispatchEvent(A5),A5.child=null,this}getObjectById($){return this.getObjectByProperty("id",$)}getObjectByName($){return this.getObjectByProperty("name",$)}getObjectByProperty($,J){if(this[$]===J)return this;for(let Z=0,Q=this.children.length;Z<Q;Z++){let K=this.children[Z].getObjectByProperty($,J);if(K!==void 0)return K}return}getObjectsByProperty($,J,Z=[]){if(this[$]===J)Z.push(this);let Q=this.children;for(let X=0,K=Q.length;X<K;X++)Q[X].getObjectsByProperty($,J,Z);return Z}getWorldPosition($){return this.updateWorldMatrix(!0,!1),$.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(q8,$,lQ),$}getWorldScale($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(q8,dQ,$),$}getWorldDirection($){this.updateWorldMatrix(!0,!1);let J=this.matrixWorld.elements;return $.set(J[8],J[9],J[10]).normalize()}raycast(){}traverse($){$(this);let J=this.children;for(let Z=0,Q=J.length;Z<Q;Z++)J[Z].traverse($)}traverseVisible($){if(this.visible===!1)return;$(this);let J=this.children;for(let Z=0,Q=J.length;Z<Q;Z++)J[Z].traverseVisible($)}traverseAncestors($){let J=this.parent;if(J!==null)$(J),J.traverseAncestors($)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld($){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}let J=this.children;for(let Z=0,Q=J.length;Z<Q;Z++)J[Z].updateMatrixWorld($)}updateWorldMatrix($,J){let Z=this.parent;if($===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(J===!0){let Q=this.children;for(let X=0,K=Q.length;X<K;X++)Q[X].updateWorldMatrix(!1,!0)}}toJSON($){let J=$===void 0||typeof $==="string",Z={};if(J)$={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Q={};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.castShadow===!0)Q.castShadow=!0;if(this.receiveShadow===!0)Q.receiveShadow=!0;if(this.visible===!1)Q.visible=!1;if(this.frustumCulled===!1)Q.frustumCulled=!1;if(this.renderOrder!==0)Q.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(Q.layers=this.layers.mask,Q.matrix=this.matrix.toArray(),Q.up=this.up.toArray(),this.matrixAutoUpdate===!1)Q.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Q.type="InstancedMesh",Q.count=this.count,Q.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Q.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Q.type="BatchedMesh",Q.perObjectFrustumCulled=this.perObjectFrustumCulled,Q.sortObjects=this.sortObjects,Q.drawRanges=this._drawRanges,Q.reservedRanges=this._reservedRanges,Q.visibility=this._visibility,Q.active=this._active,Q.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Q.maxInstanceCount=this._maxInstanceCount,Q.maxVertexCount=this._maxVertexCount,Q.maxIndexCount=this._maxIndexCount,Q.geometryInitialized=this._geometryInitialized,Q.geometryCount=this._geometryCount,Q.matricesTexture=this._matricesTexture.toJSON($),this._colorsTexture!==null)Q.colorsTexture=this._colorsTexture.toJSON($);if(this.boundingSphere!==null)Q.boundingSphere={center:Q.boundingSphere.center.toArray(),radius:Q.boundingSphere.radius};if(this.boundingBox!==null)Q.boundingBox={min:Q.boundingBox.min.toArray(),max:Q.boundingBox.max.toArray()}}function X(Y,W){if(Y[W.uuid]===void 0)Y[W.uuid]=W.toJSON($);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Q.background=this.background.toJSON();else if(this.background.isTexture)Q.background=this.background.toJSON($).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Q.environment=this.environment.toJSON($).uuid}else if(this.isMesh||this.isLine||this.isPoints){Q.geometry=X($.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let W=Y.shapes;if(Array.isArray(W))for(let G=0,H=W.length;G<H;G++){let q=W[G];X($.shapes,q)}else X($.shapes,W)}}if(this.isSkinnedMesh){if(Q.bindMode=this.bindMode,Q.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)X($.skeletons,this.skeleton),Q.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let W=0,G=this.material.length;W<G;W++)Y.push(X($.materials,this.material[W]));Q.material=Y}else Q.material=X($.materials,this.material);if(this.children.length>0){Q.children=[];for(let Y=0;Y<this.children.length;Y++)Q.children.push(this.children[Y].toJSON($).object)}if(this.animations.length>0){Q.animations=[];for(let Y=0;Y<this.animations.length;Y++){let W=this.animations[Y];Q.animations.push(X($.animations,W))}}if(J){let Y=K($.geometries),W=K($.materials),G=K($.textures),H=K($.images),q=K($.shapes),U=K($.skeletons),V=K($.animations),F=K($.nodes);if(Y.length>0)Z.geometries=Y;if(W.length>0)Z.materials=W;if(G.length>0)Z.textures=G;if(H.length>0)Z.images=H;if(q.length>0)Z.shapes=q;if(U.length>0)Z.skeletons=U;if(V.length>0)Z.animations=V;if(F.length>0)Z.nodes=F}return Z.object=Q,Z;function K(Y){let W=[];for(let G in Y){let H=Y[G];delete H.metadata,W.push(H)}return W}}clone($){return new this.constructor().copy(this,$)}copy($,J=!0){if(this.name=$.name,this.up.copy($.up),this.position.copy($.position),this.rotation.order=$.rotation.order,this.quaternion.copy($.quaternion),this.scale.copy($.scale),this.matrix.copy($.matrix),this.matrixWorld.copy($.matrixWorld),this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrixWorldAutoUpdate=$.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=$.matrixWorldNeedsUpdate,this.layers.mask=$.layers.mask,this.visible=$.visible,this.castShadow=$.castShadow,this.receiveShadow=$.receiveShadow,this.frustumCulled=$.frustumCulled,this.renderOrder=$.renderOrder,this.animations=$.animations.slice(),this.userData=JSON.parse(JSON.stringify($.userData)),J===!0)for(let Z=0;Z<$.children.length;Z++){let Q=$.children[Z];this.add(Q.clone())}return this}}_1.DEFAULT_UP=new _(0,1,0);_1.DEFAULT_MATRIX_AUTO_UPDATE=!0;_1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U6=new _,P6=new _,z9=new _,j6=new _,w5=new _,I5=new _,b$=new _,R9=new _,O9=new _,E9=new _,B9=new r0,_9=new r0,C9=new r0;class X6{constructor($=new _,J=new _,Z=new _){this.a=$,this.b=J,this.c=Z}static getNormal($,J,Z,Q){Q.subVectors(Z,J),U6.subVectors($,J),Q.cross(U6);let X=Q.lengthSq();if(X>0)return Q.multiplyScalar(1/Math.sqrt(X));return Q.set(0,0,0)}static getBarycoord($,J,Z,Q,X){U6.subVectors(Q,J),P6.subVectors(Z,J),z9.subVectors($,J);let K=U6.dot(U6),Y=U6.dot(P6),W=U6.dot(z9),G=P6.dot(P6),H=P6.dot(z9),q=K*G-Y*Y;if(q===0)return X.set(0,0,0),null;let U=1/q,V=(G*W-Y*H)*U,F=(K*H-Y*W)*U;return X.set(1-V-F,F,V)}static containsPoint($,J,Z,Q){if(this.getBarycoord($,J,Z,Q,j6)===null)return!1;return j6.x>=0&&j6.y>=0&&j6.x+j6.y<=1}static getInterpolation($,J,Z,Q,X,K,Y,W){if(this.getBarycoord($,J,Z,Q,j6)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(X,j6.x),W.addScaledVector(K,j6.y),W.addScaledVector(Y,j6.z),W}static getInterpolatedAttribute($,J,Z,Q,X,K){return B9.setScalar(0),_9.setScalar(0),C9.setScalar(0),B9.fromBufferAttribute($,J),_9.fromBufferAttribute($,Z),C9.fromBufferAttribute($,Q),K.setScalar(0),K.addScaledVector(B9,X.x),K.addScaledVector(_9,X.y),K.addScaledVector(C9,X.z),K}static isFrontFacing($,J,Z,Q){return U6.subVectors(Z,J),P6.subVectors($,J),U6.cross(P6).dot(Q)<0?!0:!1}set($,J,Z){return this.a.copy($),this.b.copy(J),this.c.copy(Z),this}setFromPointsAndIndices($,J,Z,Q){return this.a.copy($[J]),this.b.copy($[Z]),this.c.copy($[Q]),this}setFromAttributeAndIndices($,J,Z,Q){return this.a.fromBufferAttribute($,J),this.b.fromBufferAttribute($,Z),this.c.fromBufferAttribute($,Q),this}clone(){return new this.constructor().copy(this)}copy($){return this.a.copy($.a),this.b.copy($.b),this.c.copy($.c),this}getArea(){return U6.subVectors(this.c,this.b),P6.subVectors(this.a,this.b),U6.cross(P6).length()*0.5}getMidpoint($){return $.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal($){return X6.getNormal(this.a,this.b,this.c,$)}getPlane($){return $.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord($,J){return X6.getBarycoord($,this.a,this.b,this.c,J)}getInterpolation($,J,Z,Q,X){return X6.getInterpolation($,this.a,this.b,this.c,J,Z,Q,X)}containsPoint($){return X6.containsPoint($,this.a,this.b,this.c)}isFrontFacing($){return X6.isFrontFacing(this.a,this.b,this.c,$)}intersectsBox($){return $.intersectsTriangle(this)}closestPointToPoint($,J){let Z=this.a,Q=this.b,X=this.c,K,Y;w5.subVectors(Q,Z),I5.subVectors(X,Z),R9.subVectors($,Z);let W=w5.dot(R9),G=I5.dot(R9);if(W<=0&&G<=0)return J.copy(Z);O9.subVectors($,Q);let H=w5.dot(O9),q=I5.dot(O9);if(H>=0&&q<=H)return J.copy(Q);let U=W*q-H*G;if(U<=0&&W>=0&&H<=0)return K=W/(W-H),J.copy(Z).addScaledVector(w5,K);E9.subVectors($,X);let V=w5.dot(E9),F=I5.dot(E9);if(F>=0&&V<=F)return J.copy(X);let M=V*G-W*F;if(M<=0&&G>=0&&F<=0)return Y=G/(G-F),J.copy(Z).addScaledVector(I5,Y);let z=H*F-V*q;if(z<=0&&q-H>=0&&V-F>=0)return b$.subVectors(X,Q),Y=(q-H)/(q-H+(V-F)),J.copy(Q).addScaledVector(b$,Y);let N=1/(z+M+U);return K=M*N,Y=U*N,J.copy(Z).addScaledVector(w5,K).addScaledVector(I5,Y)}equals($){return $.a.equals(this.a)&&$.b.equals(this.b)&&$.c.equals(this.c)}}var uJ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},o6={h:0,s:0,l:0},X7={h:0,s:0,l:0};function L9($,J,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return $+(J-$)*6*Z;if(Z<0.5)return J;if(Z<0.6666666666666666)return $+(J-$)*6*(0.6666666666666666-Z);return $}class R0{constructor($,J,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set($,J,Z)}set($,J,Z){if(J===void 0&&Z===void 0){let Q=$;if(Q&&Q.isColor)this.copy(Q);else if(typeof Q==="number")this.setHex(Q);else if(typeof Q==="string")this.setStyle(Q)}else this.setRGB($,J,Z);return this}setScalar($){return this.r=$,this.g=$,this.b=$,this}setHex($,J="srgb"){return $=Math.floor($),this.r=($>>16&255)/255,this.g=($>>8&255)/255,this.b=($&255)/255,o0.toWorkingColorSpace(this,J),this}setRGB($,J,Z,Q=o0.workingColorSpace){return this.r=$,this.g=J,this.b=Z,o0.toWorkingColorSpace(this,Q),this}setHSL($,J,Z,Q=o0.workingColorSpace){if($=i9($,1),J=C1(J,0,1),Z=C1(Z,0,1),J===0)this.r=this.g=this.b=Z;else{let X=Z<=0.5?Z*(1+J):Z+J-Z*J,K=2*Z-X;this.r=L9(K,X,$+0.3333333333333333),this.g=L9(K,X,$),this.b=L9(K,X,$-0.3333333333333333)}return o0.toWorkingColorSpace(this,Q),this}setStyle($,J="srgb"){function Z(X){if(X===void 0)return;if(parseFloat(X)<1)console.warn("THREE.Color: Alpha component of "+$+" will be ignored.")}let Q;if(Q=/^(\w+)\(([^\)]*)\)/.exec($)){let X,K=Q[1],Y=Q[2];switch(K){case"rgb":case"rgba":if(X=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(X[4]),this.setRGB(Math.min(255,parseInt(X[1],10))/255,Math.min(255,parseInt(X[2],10))/255,Math.min(255,parseInt(X[3],10))/255,J);if(X=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(X[4]),this.setRGB(Math.min(100,parseInt(X[1],10))/100,Math.min(100,parseInt(X[2],10))/100,Math.min(100,parseInt(X[3],10))/100,J);break;case"hsl":case"hsla":if(X=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(X[4]),this.setHSL(parseFloat(X[1])/360,parseFloat(X[2])/100,parseFloat(X[3])/100,J);break;default:console.warn("THREE.Color: Unknown color model "+$)}}else if(Q=/^\#([A-Fa-f\d]+)$/.exec($)){let X=Q[1],K=X.length;if(K===3)return this.setRGB(parseInt(X.charAt(0),16)/15,parseInt(X.charAt(1),16)/15,parseInt(X.charAt(2),16)/15,J);else if(K===6)return this.setHex(parseInt(X,16),J);else console.warn("THREE.Color: Invalid hex color "+$)}else if($&&$.length>0)return this.setColorName($,J);return this}setColorName($,J="srgb"){let Z=uJ[$.toLowerCase()];if(Z!==void 0)this.setHex(Z,J);else console.warn("THREE.Color: Unknown color "+$);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy($){return this.r=$.r,this.g=$.g,this.b=$.b,this}copySRGBToLinear($){return this.r=x6($.r),this.g=x6($.g),this.b=x6($.b),this}copyLinearToSRGB($){return this.r=p5($.r),this.g=p5($.g),this.b=p5($.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex($="srgb"){return o0.fromWorkingColorSpace(b1.copy(this),$),Math.round(C1(b1.r*255,0,255))*65536+Math.round(C1(b1.g*255,0,255))*256+Math.round(C1(b1.b*255,0,255))}getHexString($="srgb"){return("000000"+this.getHex($).toString(16)).slice(-6)}getHSL($,J=o0.workingColorSpace){o0.fromWorkingColorSpace(b1.copy(this),J);let{r:Z,g:Q,b:X}=b1,K=Math.max(Z,Q,X),Y=Math.min(Z,Q,X),W,G,H=(Y+K)/2;if(Y===K)W=0,G=0;else{let q=K-Y;switch(G=H<=0.5?q/(K+Y):q/(2-K-Y),K){case Z:W=(Q-X)/q+(Q<X?6:0);break;case Q:W=(X-Z)/q+2;break;case X:W=(Z-Q)/q+4;break}W/=6}return $.h=W,$.s=G,$.l=H,$}getRGB($,J=o0.workingColorSpace){return o0.fromWorkingColorSpace(b1.copy(this),J),$.r=b1.r,$.g=b1.g,$.b=b1.b,$}getStyle($="srgb"){o0.fromWorkingColorSpace(b1.copy(this),$);let{r:J,g:Z,b:Q}=b1;if($!=="srgb")return`color(${$} ${J.toFixed(3)} ${Z.toFixed(3)} ${Q.toFixed(3)})`;return`rgb(${Math.round(J*255)},${Math.round(Z*255)},${Math.round(Q*255)})`}offsetHSL($,J,Z){return this.getHSL(o6),this.setHSL(o6.h+$,o6.s+J,o6.l+Z)}add($){return this.r+=$.r,this.g+=$.g,this.b+=$.b,this}addColors($,J){return this.r=$.r+J.r,this.g=$.g+J.g,this.b=$.b+J.b,this}addScalar($){return this.r+=$,this.g+=$,this.b+=$,this}sub($){return this.r=Math.max(0,this.r-$.r),this.g=Math.max(0,this.g-$.g),this.b=Math.max(0,this.b-$.b),this}multiply($){return this.r*=$.r,this.g*=$.g,this.b*=$.b,this}multiplyScalar($){return this.r*=$,this.g*=$,this.b*=$,this}lerp($,J){return this.r+=($.r-this.r)*J,this.g+=($.g-this.g)*J,this.b+=($.b-this.b)*J,this}lerpColors($,J,Z){return this.r=$.r+(J.r-$.r)*Z,this.g=$.g+(J.g-$.g)*Z,this.b=$.b+(J.b-$.b)*Z,this}lerpHSL($,J){this.getHSL(o6),$.getHSL(X7);let Z=E8(o6.h,X7.h,J),Q=E8(o6.s,X7.s,J),X=E8(o6.l,X7.l,J);return this.setHSL(Z,Q,X),this}setFromVector3($){return this.r=$.x,this.g=$.y,this.b=$.z,this}applyMatrix3($){let J=this.r,Z=this.g,Q=this.b,X=$.elements;return this.r=X[0]*J+X[3]*Z+X[6]*Q,this.g=X[1]*J+X[4]*Z+X[7]*Q,this.b=X[2]*J+X[5]*Z+X[8]*Q,this}equals($){return $.r===this.r&&$.g===this.g&&$.b===this.b}fromArray($,J=0){return this.r=$[J],this.g=$[J+1],this.b=$[J+2],this}toArray($=[],J=0){return $[J]=this.r,$[J+1]=this.g,$[J+2]=this.b,$}fromBufferAttribute($,J){return this.r=$.getX(J),this.g=$.getY(J),this.b=$.getZ(J),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var b1=new R0;R0.NAMES=uJ;var nQ=0;class y6 extends a6{static get type(){return"Material"}get type(){return this.constructor.type}set type($){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:nQ++}),this.uuid=B6(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest($){if(this._alphaTest>0!==$>0)this.version++;this._alphaTest=$}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues($){if($===void 0)return;for(let J in $){let Z=$[J];if(Z===void 0){console.warn(`THREE.Material: parameter '${J}' has value of undefined.`);continue}let Q=this[J];if(Q===void 0){console.warn(`THREE.Material: '${J}' is not a property of THREE.${this.type}.`);continue}if(Q&&Q.isColor)Q.set(Z);else if(Q&&Q.isVector3&&(Z&&Z.isVector3))Q.copy(Z);else this[J]=Z}}toJSON($){let J=$===void 0||typeof $==="string";if(J)$={textures:{},images:{}};let Z={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON($).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON($).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON($).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON($).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON($).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON($).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON($).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON($).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON($).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON($).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON($).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON($).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON($).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON($).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON($).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON($).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON($).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON($).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON($).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON($).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON($).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON($).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON($).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON($).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function Q(X){let K=[];for(let Y in X){let W=X[Y];delete W.metadata,K.push(W)}return K}if(J){let X=Q($.textures),K=Q($.images);if(X.length>0)Z.textures=X;if(K.length>0)Z.images=K}return Z}clone(){return new this.constructor().copy(this)}copy($){this.name=$.name,this.blending=$.blending,this.side=$.side,this.vertexColors=$.vertexColors,this.opacity=$.opacity,this.transparent=$.transparent,this.blendSrc=$.blendSrc,this.blendDst=$.blendDst,this.blendEquation=$.blendEquation,this.blendSrcAlpha=$.blendSrcAlpha,this.blendDstAlpha=$.blendDstAlpha,this.blendEquationAlpha=$.blendEquationAlpha,this.blendColor.copy($.blendColor),this.blendAlpha=$.blendAlpha,this.depthFunc=$.depthFunc,this.depthTest=$.depthTest,this.depthWrite=$.depthWrite,this.stencilWriteMask=$.stencilWriteMask,this.stencilFunc=$.stencilFunc,this.stencilRef=$.stencilRef,this.stencilFuncMask=$.stencilFuncMask,this.stencilFail=$.stencilFail,this.stencilZFail=$.stencilZFail,this.stencilZPass=$.stencilZPass,this.stencilWrite=$.stencilWrite;let J=$.clippingPlanes,Z=null;if(J!==null){let Q=J.length;Z=Array(Q);for(let X=0;X!==Q;++X)Z[X]=J[X].clone()}return this.clippingPlanes=Z,this.clipIntersection=$.clipIntersection,this.clipShadows=$.clipShadows,this.shadowSide=$.shadowSide,this.colorWrite=$.colorWrite,this.precision=$.precision,this.polygonOffset=$.polygonOffset,this.polygonOffsetFactor=$.polygonOffsetFactor,this.polygonOffsetUnits=$.polygonOffsetUnits,this.dithering=$.dithering,this.alphaTest=$.alphaTest,this.alphaHash=$.alphaHash,this.alphaToCoverage=$.alphaToCoverage,this.premultipliedAlpha=$.premultipliedAlpha,this.forceSinglePass=$.forceSinglePass,this.visible=$.visible,this.toneMapped=$.toneMapped,this.userData=JSON.parse(JSON.stringify($.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate($){if($===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class b6 extends y6{static get type(){return"MeshBasicMaterial"}constructor($){super();this.isMeshBasicMaterial=!0,this.color=new R0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s1,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.specularMap=$.specularMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.combine=$.combine,this.reflectivity=$.reflectivity,this.refractionRatio=$.refractionRatio,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.fog=$.fog,this}}var B1=new _,K7=new i;class j1{constructor($,J,Z=!1){if(Array.isArray($))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=$,this.itemSize=J,this.count=$!==void 0?$.length/J:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate($){if($===!0)this.version++}setUsage($){return this.usage=$,this}addUpdateRange($,J){this.updateRanges.push({start:$,count:J})}clearUpdateRanges(){this.updateRanges.length=0}copy($){return this.name=$.name,this.array=new $.array.constructor($.array),this.itemSize=$.itemSize,this.count=$.count,this.normalized=$.normalized,this.usage=$.usage,this.gpuType=$.gpuType,this}copyAt($,J,Z){$*=this.itemSize,Z*=J.itemSize;for(let Q=0,X=this.itemSize;Q<X;Q++)this.array[$+Q]=J.array[Z+Q];return this}copyArray($){return this.array.set($),this}applyMatrix3($){if(this.itemSize===2)for(let J=0,Z=this.count;J<Z;J++)K7.fromBufferAttribute(this,J),K7.applyMatrix3($),this.setXY(J,K7.x,K7.y);else if(this.itemSize===3)for(let J=0,Z=this.count;J<Z;J++)B1.fromBufferAttribute(this,J),B1.applyMatrix3($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}applyMatrix4($){for(let J=0,Z=this.count;J<Z;J++)B1.fromBufferAttribute(this,J),B1.applyMatrix4($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}applyNormalMatrix($){for(let J=0,Z=this.count;J<Z;J++)B1.fromBufferAttribute(this,J),B1.applyNormalMatrix($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}transformDirection($){for(let J=0,Z=this.count;J<Z;J++)B1.fromBufferAttribute(this,J),B1.transformDirection($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}set($,J=0){return this.array.set($,J),this}getComponent($,J){let Z=this.array[$*this.itemSize+J];if(this.normalized)Z=V6(Z,this.array);return Z}setComponent($,J,Z){if(this.normalized)Z=W1(Z,this.array);return this.array[$*this.itemSize+J]=Z,this}getX($){let J=this.array[$*this.itemSize];if(this.normalized)J=V6(J,this.array);return J}setX($,J){if(this.normalized)J=W1(J,this.array);return this.array[$*this.itemSize]=J,this}getY($){let J=this.array[$*this.itemSize+1];if(this.normalized)J=V6(J,this.array);return J}setY($,J){if(this.normalized)J=W1(J,this.array);return this.array[$*this.itemSize+1]=J,this}getZ($){let J=this.array[$*this.itemSize+2];if(this.normalized)J=V6(J,this.array);return J}setZ($,J){if(this.normalized)J=W1(J,this.array);return this.array[$*this.itemSize+2]=J,this}getW($){let J=this.array[$*this.itemSize+3];if(this.normalized)J=V6(J,this.array);return J}setW($,J){if(this.normalized)J=W1(J,this.array);return this.array[$*this.itemSize+3]=J,this}setXY($,J,Z){if($*=this.itemSize,this.normalized)J=W1(J,this.array),Z=W1(Z,this.array);return this.array[$+0]=J,this.array[$+1]=Z,this}setXYZ($,J,Z,Q){if($*=this.itemSize,this.normalized)J=W1(J,this.array),Z=W1(Z,this.array),Q=W1(Q,this.array);return this.array[$+0]=J,this.array[$+1]=Z,this.array[$+2]=Q,this}setXYZW($,J,Z,Q,X){if($*=this.itemSize,this.normalized)J=W1(J,this.array),Z=W1(Z,this.array),Q=W1(Q,this.array),X=W1(X,this.array);return this.array[$+0]=J,this.array[$+1]=Z,this.array[$+2]=Q,this.array[$+3]=X,this}onUpload($){return this.onUploadCallback=$,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let $={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")$.name=this.name;if(this.usage!==35044)$.usage=this.usage;return $}}class r9 extends j1{constructor($,J,Z){super(new Uint16Array($),J,Z)}}class t9 extends j1{constructor($,J,Z){super(new Uint32Array($),J,Z)}}class s0 extends j1{constructor($,J,Z){super(new Float32Array($),J,Z)}}var iQ=0,Z6=new t0,k9=new _1,T5=new _,o1=new c5,U8=new c5,I1=new _;class V1 extends a6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iQ++}),this.uuid=B6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex($){if(Array.isArray($))this.index=new((hJ($))?t9:r9)($,1);else this.index=$;return this}setIndirect($){return this.indirect=$,this}getIndirect(){return this.indirect}getAttribute($){return this.attributes[$]}setAttribute($,J){return this.attributes[$]=J,this}deleteAttribute($){return delete this.attributes[$],this}hasAttribute($){return this.attributes[$]!==void 0}addGroup($,J,Z=0){this.groups.push({start:$,count:J,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange($,J){this.drawRange.start=$,this.drawRange.count=J}applyMatrix4($){let J=this.attributes.position;if(J!==void 0)J.applyMatrix4($),J.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let X=new l0().getNormalMatrix($);Z.applyNormalMatrix(X),Z.needsUpdate=!0}let Q=this.attributes.tangent;if(Q!==void 0)Q.transformDirection($),Q.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion($){return Z6.makeRotationFromQuaternion($),this.applyMatrix4(Z6),this}rotateX($){return Z6.makeRotationX($),this.applyMatrix4(Z6),this}rotateY($){return Z6.makeRotationY($),this.applyMatrix4(Z6),this}rotateZ($){return Z6.makeRotationZ($),this.applyMatrix4(Z6),this}translate($,J,Z){return Z6.makeTranslation($,J,Z),this.applyMatrix4(Z6),this}scale($,J,Z){return Z6.makeScale($,J,Z),this.applyMatrix4(Z6),this}lookAt($){return k9.lookAt($),k9.updateMatrix(),this.applyMatrix4(k9.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(T5).negate(),this.translate(T5.x,T5.y,T5.z),this}setFromPoints($){let J=this.getAttribute("position");if(J===void 0){let Z=[];for(let Q=0,X=$.length;Q<X;Q++){let K=$[Q];Z.push(K.x,K.y,K.z||0)}this.setAttribute("position",new s0(Z,3))}else{for(let Z=0,Q=J.count;Z<Q;Z++){let X=$[Z];J.setXYZ(Z,X.x,X.y,X.z||0)}if($.length>J.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");J.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new c5;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if($!==void 0){if(this.boundingBox.setFromBufferAttribute($),J)for(let Z=0,Q=J.length;Z<Q;Z++){let X=J[Z];if(o1.setFromBufferAttribute(X),this.morphTargetsRelative)I1.addVectors(this.boundingBox.min,o1.min),this.boundingBox.expandByPoint(I1),I1.addVectors(this.boundingBox.max,o1.max),this.boundingBox.expandByPoint(I1);else this.boundingBox.expandByPoint(o1.min),this.boundingBox.expandByPoint(o1.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new n5;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if($){let Z=this.boundingSphere.center;if(o1.setFromBufferAttribute($),J)for(let X=0,K=J.length;X<K;X++){let Y=J[X];if(U8.setFromBufferAttribute(Y),this.morphTargetsRelative)I1.addVectors(o1.min,U8.min),o1.expandByPoint(I1),I1.addVectors(o1.max,U8.max),o1.expandByPoint(I1);else o1.expandByPoint(U8.min),o1.expandByPoint(U8.max)}o1.getCenter(Z);let Q=0;for(let X=0,K=$.count;X<K;X++)I1.fromBufferAttribute($,X),Q=Math.max(Q,Z.distanceToSquared(I1));if(J)for(let X=0,K=J.length;X<K;X++){let Y=J[X],W=this.morphTargetsRelative;for(let G=0,H=Y.count;G<H;G++){if(I1.fromBufferAttribute(Y,G),W)T5.fromBufferAttribute($,G),I1.add(T5);Q=Math.max(Q,Z.distanceToSquared(I1))}}if(this.boundingSphere.radius=Math.sqrt(Q),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let $=this.index,J=this.attributes;if($===null||J.position===void 0||J.normal===void 0||J.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:Q,uv:X}=J;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new j1(new Float32Array(4*Z.count),4));let K=this.getAttribute("tangent"),Y=[],W=[];for(let w=0;w<Z.count;w++)Y[w]=new _,W[w]=new _;let G=new _,H=new _,q=new _,U=new i,V=new i,F=new i,M=new _,z=new _;function N(w,b,B){G.fromBufferAttribute(Z,w),H.fromBufferAttribute(Z,b),q.fromBufferAttribute(Z,B),U.fromBufferAttribute(X,w),V.fromBufferAttribute(X,b),F.fromBufferAttribute(X,B),H.sub(G),q.sub(G),V.sub(U),F.sub(U);let E=1/(V.x*F.y-F.x*V.y);if(!isFinite(E))return;M.copy(H).multiplyScalar(F.y).addScaledVector(q,-V.y).multiplyScalar(E),z.copy(q).multiplyScalar(V.x).addScaledVector(H,-F.x).multiplyScalar(E),Y[w].add(M),Y[b].add(M),Y[B].add(M),W[w].add(z),W[b].add(z),W[B].add(z)}let D=this.groups;if(D.length===0)D=[{start:0,count:$.count}];for(let w=0,b=D.length;w<b;++w){let B=D[w],E=B.start,S=B.count;for(let v=E,h=E+S;v<h;v+=3)N($.getX(v+0),$.getX(v+1),$.getX(v+2))}let L=new _,R=new _,k=new _,j=new _;function A(w){k.fromBufferAttribute(Q,w),j.copy(k);let b=Y[w];L.copy(b),L.sub(k.multiplyScalar(k.dot(b))).normalize(),R.crossVectors(j,b);let E=R.dot(W[w])<0?-1:1;K.setXYZW(w,L.x,L.y,L.z,E)}for(let w=0,b=D.length;w<b;++w){let B=D[w],E=B.start,S=B.count;for(let v=E,h=E+S;v<h;v+=3)A($.getX(v+0)),A($.getX(v+1)),A($.getX(v+2))}}computeVertexNormals(){let $=this.index,J=this.getAttribute("position");if(J!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new j1(new Float32Array(J.count*3),3),this.setAttribute("normal",Z);else for(let U=0,V=Z.count;U<V;U++)Z.setXYZ(U,0,0,0);let Q=new _,X=new _,K=new _,Y=new _,W=new _,G=new _,H=new _,q=new _;if($)for(let U=0,V=$.count;U<V;U+=3){let F=$.getX(U+0),M=$.getX(U+1),z=$.getX(U+2);Q.fromBufferAttribute(J,F),X.fromBufferAttribute(J,M),K.fromBufferAttribute(J,z),H.subVectors(K,X),q.subVectors(Q,X),H.cross(q),Y.fromBufferAttribute(Z,F),W.fromBufferAttribute(Z,M),G.fromBufferAttribute(Z,z),Y.add(H),W.add(H),G.add(H),Z.setXYZ(F,Y.x,Y.y,Y.z),Z.setXYZ(M,W.x,W.y,W.z),Z.setXYZ(z,G.x,G.y,G.z)}else for(let U=0,V=J.count;U<V;U+=3)Q.fromBufferAttribute(J,U+0),X.fromBufferAttribute(J,U+1),K.fromBufferAttribute(J,U+2),H.subVectors(K,X),q.subVectors(Q,X),H.cross(q),Z.setXYZ(U+0,H.x,H.y,H.z),Z.setXYZ(U+1,H.x,H.y,H.z),Z.setXYZ(U+2,H.x,H.y,H.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let $=this.attributes.normal;for(let J=0,Z=$.count;J<Z;J++)I1.fromBufferAttribute($,J),I1.normalize(),$.setXYZ(J,I1.x,I1.y,I1.z)}toNonIndexed(){function $(Y,W){let{array:G,itemSize:H,normalized:q}=Y,U=new G.constructor(W.length*H),V=0,F=0;for(let M=0,z=W.length;M<z;M++){if(Y.isInterleavedBufferAttribute)V=W[M]*Y.data.stride+Y.offset;else V=W[M]*H;for(let N=0;N<H;N++)U[F++]=G[V++]}return new j1(U,H,q)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let J=new V1,Z=this.index.array,Q=this.attributes;for(let Y in Q){let W=Q[Y],G=$(W,Z);J.setAttribute(Y,G)}let X=this.morphAttributes;for(let Y in X){let W=[],G=X[Y];for(let H=0,q=G.length;H<q;H++){let U=G[H],V=$(U,Z);W.push(V)}J.morphAttributes[Y]=W}J.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let Y=0,W=K.length;Y<W;Y++){let G=K[Y];J.addGroup(G.start,G.count,G.materialIndex)}return J}toJSON(){let $={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(Object.keys(this.userData).length>0)$.userData=this.userData;if(this.parameters!==void 0){let W=this.parameters;for(let G in W)if(W[G]!==void 0)$[G]=W[G];return $}$.data={attributes:{}};let J=this.index;if(J!==null)$.data.index={type:J.array.constructor.name,array:Array.prototype.slice.call(J.array)};let Z=this.attributes;for(let W in Z){let G=Z[W];$.data.attributes[W]=G.toJSON($.data)}let Q={},X=!1;for(let W in this.morphAttributes){let G=this.morphAttributes[W],H=[];for(let q=0,U=G.length;q<U;q++){let V=G[q];H.push(V.toJSON($.data))}if(H.length>0)Q[W]=H,X=!0}if(X)$.data.morphAttributes=Q,$.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)$.data.groups=JSON.parse(JSON.stringify(K));let Y=this.boundingSphere;if(Y!==null)$.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return $}clone(){return new this.constructor().copy(this)}copy($){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let J={};this.name=$.name;let Z=$.index;if(Z!==null)this.setIndex(Z.clone(J));let Q=$.attributes;for(let G in Q){let H=Q[G];this.setAttribute(G,H.clone(J))}let X=$.morphAttributes;for(let G in X){let H=[],q=X[G];for(let U=0,V=q.length;U<V;U++)H.push(q[U].clone(J));this.morphAttributes[G]=H}this.morphTargetsRelative=$.morphTargetsRelative;let K=$.groups;for(let G=0,H=K.length;G<H;G++){let q=K[G];this.addGroup(q.start,q.count,q.materialIndex)}let Y=$.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let W=$.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=$.drawRange.start,this.drawRange.count=$.drawRange.count,this.userData=$.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var v$=new t0,X5=new i5,Y7=new n5,f$=new _,W7=new _,G7=new _,H7=new _,A9=new _,q7=new _,h$=new _,U7=new _;class j0 extends _1{constructor($=new V1,J=new b6){super();this.isMesh=!0,this.type="Mesh",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){if(super.copy($,J),$.morphTargetInfluences!==void 0)this.morphTargetInfluences=$.morphTargetInfluences.slice();if($.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},$.morphTargetDictionary);return this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}updateMorphTargets(){let J=this.geometry.morphAttributes,Z=Object.keys(J);if(Z.length>0){let Q=J[Z[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Q.length;X<K;X++){let Y=Q[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=X}}}}getVertexPosition($,J){let Z=this.geometry,Q=Z.attributes.position,X=Z.morphAttributes.position,K=Z.morphTargetsRelative;J.fromBufferAttribute(Q,$);let Y=this.morphTargetInfluences;if(X&&Y){q7.set(0,0,0);for(let W=0,G=X.length;W<G;W++){let H=Y[W],q=X[W];if(H===0)continue;if(A9.fromBufferAttribute(q,$),K)q7.addScaledVector(A9,H);else q7.addScaledVector(A9.sub(J),H)}J.add(q7)}return J}raycast($,J){let Z=this.geometry,Q=this.material,X=this.matrixWorld;if(Q===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(Y7.copy(Z.boundingSphere),Y7.applyMatrix4(X),X5.copy($.ray).recast($.near),Y7.containsPoint(X5.origin)===!1){if(X5.intersectSphere(Y7,f$)===null)return;if(X5.origin.distanceToSquared(f$)>($.far-$.near)**2)return}if(v$.copy(X).invert(),X5.copy($.ray).applyMatrix4(v$),Z.boundingBox!==null){if(X5.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections($,J,X5)}_computeIntersections($,J,Z){let Q,X=this.geometry,K=this.material,Y=X.index,W=X.attributes.position,G=X.attributes.uv,H=X.attributes.uv1,q=X.attributes.normal,U=X.groups,V=X.drawRange;if(Y!==null)if(Array.isArray(K))for(let F=0,M=U.length;F<M;F++){let z=U[F],N=K[z.materialIndex],D=Math.max(z.start,V.start),L=Math.min(Y.count,Math.min(z.start+z.count,V.start+V.count));for(let R=D,k=L;R<k;R+=3){let j=Y.getX(R),A=Y.getX(R+1),w=Y.getX(R+2);if(Q=V7(this,N,$,Z,G,H,q,j,A,w),Q)Q.faceIndex=Math.floor(R/3),Q.face.materialIndex=z.materialIndex,J.push(Q)}}else{let F=Math.max(0,V.start),M=Math.min(Y.count,V.start+V.count);for(let z=F,N=M;z<N;z+=3){let D=Y.getX(z),L=Y.getX(z+1),R=Y.getX(z+2);if(Q=V7(this,K,$,Z,G,H,q,D,L,R),Q)Q.faceIndex=Math.floor(z/3),J.push(Q)}}else if(W!==void 0)if(Array.isArray(K))for(let F=0,M=U.length;F<M;F++){let z=U[F],N=K[z.materialIndex],D=Math.max(z.start,V.start),L=Math.min(W.count,Math.min(z.start+z.count,V.start+V.count));for(let R=D,k=L;R<k;R+=3){let j=R,A=R+1,w=R+2;if(Q=V7(this,N,$,Z,G,H,q,j,A,w),Q)Q.faceIndex=Math.floor(R/3),Q.face.materialIndex=z.materialIndex,J.push(Q)}}else{let F=Math.max(0,V.start),M=Math.min(W.count,V.start+V.count);for(let z=F,N=M;z<N;z+=3){let D=z,L=z+1,R=z+2;if(Q=V7(this,K,$,Z,G,H,q,D,L,R),Q)Q.faceIndex=Math.floor(z/3),J.push(Q)}}}}function oQ($,J,Z,Q,X,K,Y,W){let G;if(J.side===1)G=Q.intersectTriangle(Y,K,X,!0,W);else G=Q.intersectTriangle(X,K,Y,J.side===0,W);if(G===null)return null;U7.copy(W),U7.applyMatrix4($.matrixWorld);let H=Z.ray.origin.distanceTo(U7);if(H<Z.near||H>Z.far)return null;return{distance:H,point:U7.clone(),object:$}}function V7($,J,Z,Q,X,K,Y,W,G,H){$.getVertexPosition(W,W7),$.getVertexPosition(G,G7),$.getVertexPosition(H,H7);let q=oQ($,J,Z,Q,W7,G7,H7,h$);if(q){let U=new _;if(X6.getBarycoord(h$,W7,G7,H7,U),X)q.uv=X6.getInterpolatedAttribute(X,W,G,H,U,new i);if(K)q.uv1=X6.getInterpolatedAttribute(K,W,G,H,U,new i);if(Y){if(q.normal=X6.getInterpolatedAttribute(Y,W,G,H,U,new _),q.normal.dot(Q.direction)>0)q.normal.multiplyScalar(-1)}let V={a:W,b:G,c:H,normal:new _,materialIndex:0};X6.getNormal(W7,G7,H7,V.normal),q.face=V,q.barycoord=U}return q}class E1 extends V1{constructor($=1,J=1,Z=1,Q=1,X=1,K=1){super();this.type="BoxGeometry",this.parameters={width:$,height:J,depth:Z,widthSegments:Q,heightSegments:X,depthSegments:K};let Y=this;Q=Math.floor(Q),X=Math.floor(X),K=Math.floor(K);let W=[],G=[],H=[],q=[],U=0,V=0;F("z","y","x",-1,-1,Z,J,$,K,X,0),F("z","y","x",1,-1,Z,J,-$,K,X,1),F("x","z","y",1,1,$,Z,J,Q,K,2),F("x","z","y",1,-1,$,Z,-J,Q,K,3),F("x","y","z",1,-1,$,J,Z,Q,X,4),F("x","y","z",-1,-1,$,J,-Z,Q,X,5),this.setIndex(W),this.setAttribute("position",new s0(G,3)),this.setAttribute("normal",new s0(H,3)),this.setAttribute("uv",new s0(q,2));function F(M,z,N,D,L,R,k,j,A,w,b){let B=R/A,E=k/w,S=R/2,v=k/2,h=j/2,p=A+1,l=w+1,d=0,r=0,g=new _;for(let q0=0;q0<l;q0++){let H0=q0*E-v;for(let A0=0;A0<p;A0++){let x0=A0*B-S;g[M]=x0*D,g[z]=H0*L,g[N]=h,G.push(g.x,g.y,g.z),g[M]=0,g[z]=0,g[N]=j>0?1:-1,H.push(g.x,g.y,g.z),q.push(A0/A),q.push(1-q0/w),d+=1}}for(let q0=0;q0<w;q0++)for(let H0=0;H0<A;H0++){let A0=U+H0+p*q0,x0=U+H0+p*(q0+1),n=U+(H0+1)+p*(q0+1),$0=U+(H0+1)+p*q0;W.push(A0,x0,$0),W.push(x0,n,$0),r+=6}Y.addGroup(V,r,b),V+=r,U+=d}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new E1($.width,$.height,$.depth,$.widthSegments,$.heightSegments,$.depthSegments)}}function g5($){let J={};for(let Z in $){J[Z]={};for(let Q in $[Z]){let X=$[Z][Q];if(X&&(X.isColor||X.isMatrix3||X.isMatrix4||X.isVector2||X.isVector3||X.isVector4||X.isTexture||X.isQuaternion))if(X.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),J[Z][Q]=null;else J[Z][Q]=X.clone();else if(Array.isArray(X))J[Z][Q]=X.slice();else J[Z][Q]=X}}return J}function u1($){let J={};for(let Z=0;Z<$.length;Z++){let Q=g5($[Z]);for(let X in Q)J[X]=Q[X]}return J}function sQ($){let J=[];for(let Z=0;Z<$.length;Z++)J.push($[Z].clone());return J}function lJ($){let J=$.getRenderTarget();if(J===null)return $.outputColorSpace;if(J.isXRRenderTarget===!0)return J.texture.colorSpace;return o0.workingColorSpace}var a1={clone:g5,merge:u1},aQ=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rQ=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class U1 extends y6{static get type(){return"ShaderMaterial"}constructor($){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aQ,this.fragmentShader=rQ,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,$!==void 0)this.setValues($)}copy($){return super.copy($),this.fragmentShader=$.fragmentShader,this.vertexShader=$.vertexShader,this.uniforms=g5($.uniforms),this.uniformsGroups=sQ($.uniformsGroups),this.defines=Object.assign({},$.defines),this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.fog=$.fog,this.lights=$.lights,this.clipping=$.clipping,this.extensions=Object.assign({},$.extensions),this.glslVersion=$.glslVersion,this}toJSON($){let J=super.toJSON($);J.glslVersion=this.glslVersion,J.uniforms={};for(let Q in this.uniforms){let K=this.uniforms[Q].value;if(K&&K.isTexture)J.uniforms[Q]={type:"t",value:K.toJSON($).uuid};else if(K&&K.isColor)J.uniforms[Q]={type:"c",value:K.getHex()};else if(K&&K.isVector2)J.uniforms[Q]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)J.uniforms[Q]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)J.uniforms[Q]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)J.uniforms[Q]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)J.uniforms[Q]={type:"m4",value:K.toArray()};else J.uniforms[Q]={value:K}}if(Object.keys(this.defines).length>0)J.defines=this.defines;J.vertexShader=this.vertexShader,J.fragmentShader=this.fragmentShader,J.lights=this.lights,J.clipping=this.clipping;let Z={};for(let Q in this.extensions)if(this.extensions[Q]===!0)Z[Q]=!0;if(Object.keys(Z).length>0)J.extensions=Z;return J}}class e9 extends _1{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new t0,this.projectionMatrix=new t0,this.projectionMatrixInverse=new t0,this.coordinateSystem=2000}copy($,J){return super.copy($,J),this.matrixWorldInverse.copy($.matrixWorldInverse),this.projectionMatrix.copy($.projectionMatrix),this.projectionMatrixInverse.copy($.projectionMatrixInverse),this.coordinateSystem=$.coordinateSystem,this}getWorldDirection($){return super.getWorldDirection($).negate()}updateMatrixWorld($){super.updateMatrixWorld($),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix($,J){super.updateWorldMatrix($,J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var s6=new _,p$=new i,g$=new i;class P1 extends e9{constructor($=50,J=1,Z=0.1,Q=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=$,this.zoom=1,this.near=Z,this.far=Q,this.focus=10,this.aspect=J,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.fov=$.fov,this.zoom=$.zoom,this.near=$.near,this.far=$.far,this.focus=$.focus,this.aspect=$.aspect,this.view=$.view===null?null:Object.assign({},$.view),this.filmGauge=$.filmGauge,this.filmOffset=$.filmOffset,this}setFocalLength($){let J=0.5*this.getFilmHeight()/$;this.fov=k8*2*Math.atan(J),this.updateProjectionMatrix()}getFocalLength(){let $=Math.tan(O8*0.5*this.fov);return 0.5*this.getFilmHeight()/$}getEffectiveFOV(){return k8*2*Math.atan(Math.tan(O8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds($,J,Z){s6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),J.set(s6.x,s6.y).multiplyScalar(-$/s6.z),s6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(s6.x,s6.y).multiplyScalar(-$/s6.z)}getViewSize($,J){return this.getViewBounds($,p$,g$),J.subVectors(g$,p$)}setViewOffset($,J,Z,Q,X,K){if(this.aspect=$/J,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Z,this.view.offsetY=Q,this.view.width=X,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=this.near,J=$*Math.tan(O8*0.5*this.fov)/this.zoom,Z=2*J,Q=this.aspect*Z,X=-0.5*Q,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:G}=K;X+=K.offsetX*Q/W,J-=K.offsetY*Z/G,Q*=K.width/W,Z*=K.height/G}let Y=this.filmOffset;if(Y!==0)X+=$*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(X,X+Q,J,J-Z,$,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.fov=this.fov,J.object.zoom=this.zoom,J.object.near=this.near,J.object.far=this.far,J.object.focus=this.focus,J.object.aspect=this.aspect,this.view!==null)J.object.view=Object.assign({},this.view);return J.object.filmGauge=this.filmGauge,J.object.filmOffset=this.filmOffset,J}}var S5=-90,P5=1;class dJ extends _1{constructor($,J,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let Q=new P1(S5,P5,$,J);Q.layers=this.layers,this.add(Q);let X=new P1(S5,P5,$,J);X.layers=this.layers,this.add(X);let K=new P1(S5,P5,$,J);K.layers=this.layers,this.add(K);let Y=new P1(S5,P5,$,J);Y.layers=this.layers,this.add(Y);let W=new P1(S5,P5,$,J);W.layers=this.layers,this.add(W);let G=new P1(S5,P5,$,J);G.layers=this.layers,this.add(G)}updateCoordinateSystem(){let $=this.coordinateSystem,J=this.children.concat(),[Z,Q,X,K,Y,W]=J;for(let G of J)this.remove(G);if($===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),Q.up.set(0,1,0),Q.lookAt(-1,0,0),X.up.set(0,0,-1),X.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if($===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),Q.up.set(0,-1,0),Q.lookAt(1,0,0),X.up.set(0,0,1),X.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+$);for(let G of J)this.add(G),G.updateMatrixWorld()}update($,J){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:Q}=this;if(this.coordinateSystem!==$.coordinateSystem)this.coordinateSystem=$.coordinateSystem,this.updateCoordinateSystem();let[X,K,Y,W,G,H]=this.children,q=$.getRenderTarget(),U=$.getActiveCubeFace(),V=$.getActiveMipmapLevel(),F=$.xr.enabled;$.xr.enabled=!1;let M=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,$.setRenderTarget(Z,0,Q),$.render(J,X),$.setRenderTarget(Z,1,Q),$.render(J,K),$.setRenderTarget(Z,2,Q),$.render(J,Y),$.setRenderTarget(Z,3,Q),$.render(J,W),$.setRenderTarget(Z,4,Q),$.render(J,G),Z.texture.generateMipmaps=M,$.setRenderTarget(Z,5,Q),$.render(J,H),$.setRenderTarget(q,U,V),$.xr.enabled=F,Z.texture.needsPMREMUpdate=!0}}class $4 extends v1{constructor($,J,Z,Q,X,K,Y,W,G,H){$=$!==void 0?$:[],J=J!==void 0?J:301;super($,J,Z,Q,X,K,Y,W,G,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images($){this.image=$}}class cJ extends f1{constructor($=1,J={}){super($,$,J);this.isWebGLCubeRenderTarget=!0;let Z={width:$,height:$,depth:1},Q=[Z,Z,Z,Z,Z,Z];this.texture=new $4(Q,J.mapping,J.wrapS,J.wrapT,J.magFilter,J.minFilter,J.format,J.type,J.anisotropy,J.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=J.generateMipmaps!==void 0?J.generateMipmaps:!1,this.texture.minFilter=J.minFilter!==void 0?J.minFilter:1006}fromEquirectangularTexture($,J){this.texture.type=J.type,this.texture.colorSpace=J.colorSpace,this.texture.generateMipmaps=J.generateMipmaps,this.texture.minFilter=J.minFilter,this.texture.magFilter=J.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Q=new E1(5,5,5),X=new U1({name:"CubemapFromEquirect",uniforms:g5(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});X.uniforms.tEquirect.value=J;let K=new j0(Q,X),Y=J.minFilter;if(J.minFilter===1008)J.minFilter=1006;return new dJ(1,10,this).update($,K),J.minFilter=Y,K.geometry.dispose(),K.material.dispose(),this}clear($,J,Z,Q){let X=$.getRenderTarget();for(let K=0;K<6;K++)$.setRenderTarget(this,K),$.clear(J,Z,Q);$.setRenderTarget(X)}}var w9=new _,tQ=new _,eQ=new l0;class Q6{constructor($=new _(1,0,0),J=0){this.isPlane=!0,this.normal=$,this.constant=J}set($,J){return this.normal.copy($),this.constant=J,this}setComponents($,J,Z,Q){return this.normal.set($,J,Z),this.constant=Q,this}setFromNormalAndCoplanarPoint($,J){return this.normal.copy($),this.constant=-J.dot(this.normal),this}setFromCoplanarPoints($,J,Z){let Q=w9.subVectors(Z,J).cross(tQ.subVectors($,J)).normalize();return this.setFromNormalAndCoplanarPoint(Q,$),this}copy($){return this.normal.copy($.normal),this.constant=$.constant,this}normalize(){let $=1/this.normal.length();return this.normal.multiplyScalar($),this.constant*=$,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint($){return this.normal.dot($)+this.constant}distanceToSphere($){return this.distanceToPoint($.center)-$.radius}projectPoint($,J){return J.copy($).addScaledVector(this.normal,-this.distanceToPoint($))}intersectLine($,J){let Z=$.delta(w9),Q=this.normal.dot(Z);if(Q===0){if(this.distanceToPoint($.start)===0)return J.copy($.start);return null}let X=-($.start.dot(this.normal)+this.constant)/Q;if(X<0||X>1)return null;return J.copy($.start).addScaledVector(Z,X)}intersectsLine($){let J=this.distanceToPoint($.start),Z=this.distanceToPoint($.end);return J<0&&Z>0||Z<0&&J>0}intersectsBox($){return $.intersectsPlane(this)}intersectsSphere($){return $.intersectsPlane(this)}coplanarPoint($){return $.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4($,J){let Z=J||eQ.getNormalMatrix($),Q=this.coplanarPoint(w9).applyMatrix4($),X=this.normal.applyMatrix3(Z).normalize();return this.constant=-Q.dot(X),this}translate($){return this.constant-=$.dot(this.normal),this}equals($){return $.normal.equals(this.normal)&&$.constant===this.constant}clone(){return new this.constructor().copy(this)}}var K5=new n5,F7=new _;class y7{constructor($=new Q6,J=new Q6,Z=new Q6,Q=new Q6,X=new Q6,K=new Q6){this.planes=[$,J,Z,Q,X,K]}set($,J,Z,Q,X,K){let Y=this.planes;return Y[0].copy($),Y[1].copy(J),Y[2].copy(Z),Y[3].copy(Q),Y[4].copy(X),Y[5].copy(K),this}copy($){let J=this.planes;for(let Z=0;Z<6;Z++)J[Z].copy($.planes[Z]);return this}setFromProjectionMatrix($,J=2000){let Z=this.planes,Q=$.elements,X=Q[0],K=Q[1],Y=Q[2],W=Q[3],G=Q[4],H=Q[5],q=Q[6],U=Q[7],V=Q[8],F=Q[9],M=Q[10],z=Q[11],N=Q[12],D=Q[13],L=Q[14],R=Q[15];if(Z[0].setComponents(W-X,U-G,z-V,R-N).normalize(),Z[1].setComponents(W+X,U+G,z+V,R+N).normalize(),Z[2].setComponents(W+K,U+H,z+F,R+D).normalize(),Z[3].setComponents(W-K,U-H,z-F,R-D).normalize(),Z[4].setComponents(W-Y,U-q,z-M,R-L).normalize(),J===2000)Z[5].setComponents(W+Y,U+q,z+M,R+L).normalize();else if(J===2001)Z[5].setComponents(Y,q,M,L).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+J);return this}intersectsObject($){if($.boundingSphere!==void 0){if($.boundingSphere===null)$.computeBoundingSphere();K5.copy($.boundingSphere).applyMatrix4($.matrixWorld)}else{let J=$.geometry;if(J.boundingSphere===null)J.computeBoundingSphere();K5.copy(J.boundingSphere).applyMatrix4($.matrixWorld)}return this.intersectsSphere(K5)}intersectsSprite($){return K5.center.set(0,0,0),K5.radius=0.7071067811865476,K5.applyMatrix4($.matrixWorld),this.intersectsSphere(K5)}intersectsSphere($){let J=this.planes,Z=$.center,Q=-$.radius;for(let X=0;X<6;X++)if(J[X].distanceToPoint(Z)<Q)return!1;return!0}intersectsBox($){let J=this.planes;for(let Z=0;Z<6;Z++){let Q=J[Z];if(F7.x=Q.normal.x>0?$.max.x:$.min.x,F7.y=Q.normal.y>0?$.max.y:$.min.y,F7.z=Q.normal.z>0?$.max.z:$.min.z,Q.distanceToPoint(F7)<0)return!1}return!0}containsPoint($){let J=this.planes;for(let Z=0;Z<6;Z++)if(J[Z].distanceToPoint($)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nJ(){let $=null,J=!1,Z=null,Q=null;function X(K,Y){Z(K,Y),Q=$.requestAnimationFrame(X)}return{start:function(){if(J===!0)return;if(Z===null)return;Q=$.requestAnimationFrame(X),J=!0},stop:function(){$.cancelAnimationFrame(Q),J=!1},setAnimationLoop:function(K){Z=K},setContext:function(K){$=K}}}function $X($){let J=new WeakMap;function Z(W,G){let{array:H,usage:q}=W,U=H.byteLength,V=$.createBuffer();$.bindBuffer(G,V),$.bufferData(G,H,q),W.onUploadCallback();let F;if(H instanceof Float32Array)F=$.FLOAT;else if(H instanceof Uint16Array)if(W.isFloat16BufferAttribute)F=$.HALF_FLOAT;else F=$.UNSIGNED_SHORT;else if(H instanceof Int16Array)F=$.SHORT;else if(H instanceof Uint32Array)F=$.UNSIGNED_INT;else if(H instanceof Int32Array)F=$.INT;else if(H instanceof Int8Array)F=$.BYTE;else if(H instanceof Uint8Array)F=$.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)F=$.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:V,type:F,bytesPerElement:H.BYTES_PER_ELEMENT,version:W.version,size:U}}function Q(W,G,H){let{array:q,updateRanges:U}=G;if($.bindBuffer(H,W),U.length===0)$.bufferSubData(H,0,q);else{U.sort((F,M)=>F.start-M.start);let V=0;for(let F=1;F<U.length;F++){let M=U[V],z=U[F];if(z.start<=M.start+M.count+1)M.count=Math.max(M.count,z.start+z.count-M.start);else++V,U[V]=z}U.length=V+1;for(let F=0,M=U.length;F<M;F++){let z=U[F];$.bufferSubData(H,z.start*q.BYTES_PER_ELEMENT,q,z.start,z.count)}G.clearUpdateRanges()}G.onUploadCallback()}function X(W){if(W.isInterleavedBufferAttribute)W=W.data;return J.get(W)}function K(W){if(W.isInterleavedBufferAttribute)W=W.data;let G=J.get(W);if(G)$.deleteBuffer(G.buffer),J.delete(W)}function Y(W,G){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let q=J.get(W);if(!q||q.version<W.version)J.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let H=J.get(W);if(H===void 0)J.set(W,Z(W,G));else if(H.version<W.version){if(H.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Q(H.buffer,W,G),H.version=W.version}}return{get:X,remove:K,update:Y}}class r6 extends V1{constructor($=1,J=1,Z=1,Q=1){super();this.type="PlaneGeometry",this.parameters={width:$,height:J,widthSegments:Z,heightSegments:Q};let X=$/2,K=J/2,Y=Math.floor(Z),W=Math.floor(Q),G=Y+1,H=W+1,q=$/Y,U=J/W,V=[],F=[],M=[],z=[];for(let N=0;N<H;N++){let D=N*U-K;for(let L=0;L<G;L++){let R=L*q-X;F.push(R,-D,0),M.push(0,0,1),z.push(L/Y),z.push(1-N/W)}}for(let N=0;N<W;N++)for(let D=0;D<Y;D++){let L=D+G*N,R=D+G*(N+1),k=D+1+G*(N+1),j=D+1+G*N;V.push(L,R,j),V.push(R,k,j)}this.setIndex(V),this.setAttribute("position",new s0(F,3)),this.setAttribute("normal",new s0(M,3)),this.setAttribute("uv",new s0(z,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new r6($.width,$.height,$.widthSegments,$.heightSegments)}}var JX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZX=`#ifdef USE_ALPHAHASH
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
#endif`,XX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YX=`#ifdef USE_ALPHATEST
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
#endif`,GX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HX=`#ifdef USE_BATCHING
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
#endif`,qX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NX=`#ifdef USE_IRIDESCENCE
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
#endif`,DX=`#ifdef USE_BUMPMAP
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
#endif`,MX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,BX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_X=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,CX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,LX=`#define PI 3.141592653589793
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
} // validated`,kX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,AX=`vec3 transformedNormal = objectNormal;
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
#endif`,wX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PX="gl_FragColor = linearToOutputTexel( gl_FragColor );",jX=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,yX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bX=`#ifdef USE_ENVMAP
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
#endif`,vX=`#ifdef USE_ENVMAP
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
#endif`,hX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uX=`#ifdef USE_GRADIENTMAP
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
#endif`,dX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nX=`uniform bool receiveShadow;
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
#endif`,iX=`#ifdef USE_ENVMAP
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
#endif`,oX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tX=`PhysicalMaterial material;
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
#endif`,eX=`struct PhysicalMaterial {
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
}`,$K=`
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
#endif`,JK=`#if defined( RE_IndirectDiffuse )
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
#endif`,ZK=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QK=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XK=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KK=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YK=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qK=`#if defined( USE_POINTS_UV )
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
#endif`,VK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FK=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NK=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DK=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MK=`#ifdef USE_MORPHTARGETS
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
#endif`,zK=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RK=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OK=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EK=`#ifndef FLAT_SHADED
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
#endif`,_K=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,CK=`#ifdef USE_NORMALMAP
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
#endif`,LK=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kK=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AK=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wK=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,IK=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TK=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SK=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PK=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jK=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xK=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yK=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bK=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vK=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hK=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pK=`float getShadowMask() {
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
}`,gK=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mK=`#ifdef USE_SKINNING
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
#endif`,uK=`#ifdef USE_SKINNING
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
#endif`,dK=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cK=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nK=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iK=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oK=`#ifdef USE_TRANSMISSION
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
#endif`,sK=`#ifdef USE_TRANSMISSION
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
#endif`,aK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tK=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eK=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$Y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JY=`uniform sampler2D t2D;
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
}`,ZY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QY=`#ifdef ENVMAP_TYPE_CUBE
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
}`,XY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YY=`#include <common>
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
}`,WY=`#if DEPTH_PACKING == 3200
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
}`,GY=`#define DISTANCE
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
}`,HY=`#define DISTANCE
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
}`,qY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VY=`uniform float scale;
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
}`,FY=`uniform vec3 diffuse;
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
}`,NY=`#include <common>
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
}`,DY=`uniform vec3 diffuse;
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
}`,MY=`#define LAMBERT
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
}`,zY=`#define LAMBERT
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
}`,RY=`#define MATCAP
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
}`,OY=`#define MATCAP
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
}`,EY=`#define NORMAL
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
}`,BY=`#define NORMAL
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
}`,_Y=`#define PHONG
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
}`,CY=`#define PHONG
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
}`,LY=`#define STANDARD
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
}`,kY=`#define STANDARD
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
}`,AY=`#define TOON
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
}`,wY=`#define TOON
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
}`,IY=`uniform float size;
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
}`,TY=`uniform vec3 diffuse;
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
}`,SY=`#include <common>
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
}`,PY=`uniform vec3 color;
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
}`,jY=`uniform float rotation;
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
}`,xY=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:JX,alphahash_pars_fragment:ZX,alphamap_fragment:QX,alphamap_pars_fragment:XX,alphatest_fragment:KX,alphatest_pars_fragment:YX,aomap_fragment:WX,aomap_pars_fragment:GX,batching_pars_vertex:HX,batching_vertex:qX,begin_vertex:UX,beginnormal_vertex:VX,bsdfs:FX,iridescence_fragment:NX,bumpmap_pars_fragment:DX,clipping_planes_fragment:MX,clipping_planes_pars_fragment:zX,clipping_planes_pars_vertex:RX,clipping_planes_vertex:OX,color_fragment:EX,color_pars_fragment:BX,color_pars_vertex:_X,color_vertex:CX,common:LX,cube_uv_reflection_fragment:kX,defaultnormal_vertex:AX,displacementmap_pars_vertex:wX,displacementmap_vertex:IX,emissivemap_fragment:TX,emissivemap_pars_fragment:SX,colorspace_fragment:PX,colorspace_pars_fragment:jX,envmap_fragment:xX,envmap_common_pars_fragment:yX,envmap_pars_fragment:bX,envmap_pars_vertex:vX,envmap_physical_pars_fragment:iX,envmap_vertex:fX,fog_vertex:hX,fog_pars_vertex:pX,fog_fragment:gX,fog_pars_fragment:mX,gradientmap_pars_fragment:uX,lightmap_pars_fragment:lX,lights_lambert_fragment:dX,lights_lambert_pars_fragment:cX,lights_pars_begin:nX,lights_toon_fragment:oX,lights_toon_pars_fragment:sX,lights_phong_fragment:aX,lights_phong_pars_fragment:rX,lights_physical_fragment:tX,lights_physical_pars_fragment:eX,lights_fragment_begin:$K,lights_fragment_maps:JK,lights_fragment_end:ZK,logdepthbuf_fragment:QK,logdepthbuf_pars_fragment:XK,logdepthbuf_pars_vertex:KK,logdepthbuf_vertex:YK,map_fragment:WK,map_pars_fragment:GK,map_particle_fragment:HK,map_particle_pars_fragment:qK,metalnessmap_fragment:UK,metalnessmap_pars_fragment:VK,morphinstance_vertex:FK,morphcolor_vertex:NK,morphnormal_vertex:DK,morphtarget_pars_vertex:MK,morphtarget_vertex:zK,normal_fragment_begin:RK,normal_fragment_maps:OK,normal_pars_fragment:EK,normal_pars_vertex:BK,normal_vertex:_K,normalmap_pars_fragment:CK,clearcoat_normal_fragment_begin:LK,clearcoat_normal_fragment_maps:kK,clearcoat_pars_fragment:AK,iridescence_pars_fragment:wK,opaque_fragment:IK,packing:TK,premultiplied_alpha_fragment:SK,project_vertex:PK,dithering_fragment:jK,dithering_pars_fragment:xK,roughnessmap_fragment:yK,roughnessmap_pars_fragment:bK,shadowmap_pars_fragment:vK,shadowmap_pars_vertex:fK,shadowmap_vertex:hK,shadowmask_pars_fragment:pK,skinbase_vertex:gK,skinning_pars_vertex:mK,skinning_vertex:uK,skinnormal_vertex:lK,specularmap_fragment:dK,specularmap_pars_fragment:cK,tonemapping_fragment:nK,tonemapping_pars_fragment:iK,transmission_fragment:oK,transmission_pars_fragment:sK,uv_pars_fragment:aK,uv_pars_vertex:rK,uv_vertex:tK,worldpos_vertex:eK,background_vert:$Y,background_frag:JY,backgroundCube_vert:ZY,backgroundCube_frag:QY,cube_vert:XY,cube_frag:KY,depth_vert:YY,depth_frag:WY,distanceRGBA_vert:GY,distanceRGBA_frag:HY,equirect_vert:qY,equirect_frag:UY,linedashed_vert:VY,linedashed_frag:FY,meshbasic_vert:NY,meshbasic_frag:DY,meshlambert_vert:MY,meshlambert_frag:zY,meshmatcap_vert:RY,meshmatcap_frag:OY,meshnormal_vert:EY,meshnormal_frag:BY,meshphong_vert:_Y,meshphong_frag:CY,meshphysical_vert:LY,meshphysical_frag:kY,meshtoon_vert:AY,meshtoon_frag:wY,points_vert:IY,points_frag:TY,shadow_vert:SY,shadow_frag:PY,sprite_vert:jY,sprite_frag:xY},U0={common:{diffuse:{value:new R0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l0}},envmap:{envMap:{value:null},envMapRotation:{value:new l0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l0},normalScale:{value:new i(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new R0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new R0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0},uvTransform:{value:new l0}},sprite:{diffuse:{value:new R0(16777215)},opacity:{value:1},center:{value:new i(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}}},E6={basic:{uniforms:u1([U0.common,U0.specularmap,U0.envmap,U0.aomap,U0.lightmap,U0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:u1([U0.common,U0.specularmap,U0.envmap,U0.aomap,U0.lightmap,U0.emissivemap,U0.bumpmap,U0.normalmap,U0.displacementmap,U0.fog,U0.lights,{emissive:{value:new R0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:u1([U0.common,U0.specularmap,U0.envmap,U0.aomap,U0.lightmap,U0.emissivemap,U0.bumpmap,U0.normalmap,U0.displacementmap,U0.fog,U0.lights,{emissive:{value:new R0(0)},specular:{value:new R0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:u1([U0.common,U0.envmap,U0.aomap,U0.lightmap,U0.emissivemap,U0.bumpmap,U0.normalmap,U0.displacementmap,U0.roughnessmap,U0.metalnessmap,U0.fog,U0.lights,{emissive:{value:new R0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:u1([U0.common,U0.aomap,U0.lightmap,U0.emissivemap,U0.bumpmap,U0.normalmap,U0.displacementmap,U0.gradientmap,U0.fog,U0.lights,{emissive:{value:new R0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:u1([U0.common,U0.bumpmap,U0.normalmap,U0.displacementmap,U0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:u1([U0.points,U0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:u1([U0.common,U0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:u1([U0.common,U0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:u1([U0.common,U0.bumpmap,U0.normalmap,U0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:u1([U0.sprite,U0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new l0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:u1([U0.common,U0.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:u1([U0.lights,U0.fog,{color:{value:new R0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};E6.physical={uniforms:u1([E6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l0},clearcoatNormalScale:{value:new i(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l0},sheen:{value:0},sheenColor:{value:new R0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l0},transmissionSamplerSize:{value:new i},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l0},attenuationDistance:{value:0},attenuationColor:{value:new R0(0)},specularColor:{value:new R0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l0},anisotropyVector:{value:new i},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var N7={r:0,b:0,g:0},Y5=new s1,yY=new t0;function bY($,J,Z,Q,X,K,Y){let W=new R0(0),G=K===!0?0:1,H,q,U=null,V=0,F=null;function M(L){let R=L.isScene===!0?L.background:null;if(R&&R.isTexture)R=(L.backgroundBlurriness>0?Z:J).get(R);return R}function z(L){let R=!1,k=M(L);if(k===null)D(W,G);else if(k&&k.isColor)D(k,1),R=!0;let j=$.xr.getEnvironmentBlendMode();if(j==="additive")Q.buffers.color.setClear(0,0,0,1,Y);else if(j==="alpha-blend")Q.buffers.color.setClear(0,0,0,0,Y);if($.autoClear||R)Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil)}function N(L,R){let k=M(R);if(k&&(k.isCubeTexture||k.mapping===306)){if(q===void 0)q=new j0(new E1(1,1,1),new U1({name:"BackgroundCubeMaterial",uniforms:g5(E6.backgroundCube.uniforms),vertexShader:E6.backgroundCube.vertexShader,fragmentShader:E6.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(j,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(q);if(Y5.copy(R.backgroundRotation),Y5.x*=-1,Y5.y*=-1,Y5.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1)Y5.y*=-1,Y5.z*=-1;if(q.material.uniforms.envMap.value=k,q.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,q.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(yY.makeRotationFromEuler(Y5)),q.material.toneMapped=o0.getTransfer(k.colorSpace)!=="srgb",U!==k||V!==k.version||F!==$.toneMapping)q.material.needsUpdate=!0,U=k,V=k.version,F=$.toneMapping;q.layers.enableAll(),L.unshift(q,q.geometry,q.material,0,0,null)}else if(k&&k.isTexture){if(H===void 0)H=new j0(new r6(2,2),new U1({name:"BackgroundMaterial",uniforms:g5(E6.background.uniforms),vertexShader:E6.background.vertexShader,fragmentShader:E6.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(H);if(H.material.uniforms.t2D.value=k,H.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,H.material.toneMapped=o0.getTransfer(k.colorSpace)!=="srgb",k.matrixAutoUpdate===!0)k.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(k.matrix),U!==k||V!==k.version||F!==$.toneMapping)H.material.needsUpdate=!0,U=k,V=k.version,F=$.toneMapping;H.layers.enableAll(),L.unshift(H,H.geometry,H.material,0,0,null)}}function D(L,R){L.getRGB(N7,lJ($)),Q.buffers.color.setClear(N7.r,N7.g,N7.b,R,Y)}return{getClearColor:function(){return W},setClearColor:function(L,R=1){W.set(L),G=R,D(W,G)},getClearAlpha:function(){return G},setClearAlpha:function(L){G=L,D(W,G)},render:z,addToRenderList:N}}function vY($,J){let Z=$.getParameter($.MAX_VERTEX_ATTRIBS),Q={},X=V(null),K=X,Y=!1;function W(E,S,v,h,p){let l=!1,d=U(h,v,S);if(K!==d)K=d,H(K.object);if(l=F(E,h,v,p),l)M(E,h,v,p);if(p!==null)J.update(p,$.ELEMENT_ARRAY_BUFFER);if(l||Y){if(Y=!1,k(E,S,v,h),p!==null)$.bindBuffer($.ELEMENT_ARRAY_BUFFER,J.get(p).buffer)}}function G(){return $.createVertexArray()}function H(E){return $.bindVertexArray(E)}function q(E){return $.deleteVertexArray(E)}function U(E,S,v){let h=v.wireframe===!0,p=Q[E.id];if(p===void 0)p={},Q[E.id]=p;let l=p[S.id];if(l===void 0)l={},p[S.id]=l;let d=l[h];if(d===void 0)d=V(G()),l[h]=d;return d}function V(E){let S=[],v=[],h=[];for(let p=0;p<Z;p++)S[p]=0,v[p]=0,h[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:v,attributeDivisors:h,object:E,attributes:{},index:null}}function F(E,S,v,h){let p=K.attributes,l=S.attributes,d=0,r=v.getAttributes();for(let g in r)if(r[g].location>=0){let H0=p[g],A0=l[g];if(A0===void 0){if(g==="instanceMatrix"&&E.instanceMatrix)A0=E.instanceMatrix;if(g==="instanceColor"&&E.instanceColor)A0=E.instanceColor}if(H0===void 0)return!0;if(H0.attribute!==A0)return!0;if(A0&&H0.data!==A0.data)return!0;d++}if(K.attributesNum!==d)return!0;if(K.index!==h)return!0;return!1}function M(E,S,v,h){let p={},l=S.attributes,d=0,r=v.getAttributes();for(let g in r)if(r[g].location>=0){let H0=l[g];if(H0===void 0){if(g==="instanceMatrix"&&E.instanceMatrix)H0=E.instanceMatrix;if(g==="instanceColor"&&E.instanceColor)H0=E.instanceColor}let A0={};if(A0.attribute=H0,H0&&H0.data)A0.data=H0.data;p[g]=A0,d++}K.attributes=p,K.attributesNum=d,K.index=h}function z(){let E=K.newAttributes;for(let S=0,v=E.length;S<v;S++)E[S]=0}function N(E){D(E,0)}function D(E,S){let{newAttributes:v,enabledAttributes:h,attributeDivisors:p}=K;if(v[E]=1,h[E]===0)$.enableVertexAttribArray(E),h[E]=1;if(p[E]!==S)$.vertexAttribDivisor(E,S),p[E]=S}function L(){let{newAttributes:E,enabledAttributes:S}=K;for(let v=0,h=S.length;v<h;v++)if(S[v]!==E[v])$.disableVertexAttribArray(v),S[v]=0}function R(E,S,v,h,p,l,d){if(d===!0)$.vertexAttribIPointer(E,S,v,p,l);else $.vertexAttribPointer(E,S,v,h,p,l)}function k(E,S,v,h){z();let p=h.attributes,l=v.getAttributes(),d=S.defaultAttributeValues;for(let r in l){let g=l[r];if(g.location>=0){let q0=p[r];if(q0===void 0){if(r==="instanceMatrix"&&E.instanceMatrix)q0=E.instanceMatrix;if(r==="instanceColor"&&E.instanceColor)q0=E.instanceColor}if(q0!==void 0){let{normalized:H0,itemSize:A0}=q0,x0=J.get(q0);if(x0===void 0)continue;let{buffer:n,type:$0,bytesPerElement:k0}=x0,O0=$0===$.INT||$0===$.UNSIGNED_INT||q0.gpuType===1013;if(q0.isInterleavedBufferAttribute){let G0=q0.data,y0=G0.stride,h0=q0.offset;if(G0.isInstancedInterleavedBuffer){for(let b0=0;b0<g.locationSize;b0++)D(g.location+b0,G0.meshPerAttribute);if(E.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=G0.meshPerAttribute*G0.count}else for(let b0=0;b0<g.locationSize;b0++)N(g.location+b0);$.bindBuffer($.ARRAY_BUFFER,n);for(let b0=0;b0<g.locationSize;b0++)R(g.location+b0,A0/g.locationSize,$0,H0,y0*k0,(h0+A0/g.locationSize*b0)*k0,O0)}else{if(q0.isInstancedBufferAttribute){for(let G0=0;G0<g.locationSize;G0++)D(g.location+G0,q0.meshPerAttribute);if(E.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=q0.meshPerAttribute*q0.count}else for(let G0=0;G0<g.locationSize;G0++)N(g.location+G0);$.bindBuffer($.ARRAY_BUFFER,n);for(let G0=0;G0<g.locationSize;G0++)R(g.location+G0,A0/g.locationSize,$0,H0,A0*k0,A0/g.locationSize*G0*k0,O0)}}else if(d!==void 0){let H0=d[r];if(H0!==void 0)switch(H0.length){case 2:$.vertexAttrib2fv(g.location,H0);break;case 3:$.vertexAttrib3fv(g.location,H0);break;case 4:$.vertexAttrib4fv(g.location,H0);break;default:$.vertexAttrib1fv(g.location,H0)}}}}L()}function j(){b();for(let E in Q){let S=Q[E];for(let v in S){let h=S[v];for(let p in h)q(h[p].object),delete h[p];delete S[v]}delete Q[E]}}function A(E){if(Q[E.id]===void 0)return;let S=Q[E.id];for(let v in S){let h=S[v];for(let p in h)q(h[p].object),delete h[p];delete S[v]}delete Q[E.id]}function w(E){for(let S in Q){let v=Q[S];if(v[E.id]===void 0)continue;let h=v[E.id];for(let p in h)q(h[p].object),delete h[p];delete v[E.id]}}function b(){if(B(),Y=!0,K===X)return;K=X,H(K.object)}function B(){X.geometry=null,X.program=null,X.wireframe=!1}return{setup:W,reset:b,resetDefaultState:B,dispose:j,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:z,enableAttribute:N,disableUnusedAttributes:L}}function fY($,J,Z){let Q;function X(H){Q=H}function K(H,q){$.drawArrays(Q,H,q),Z.update(q,Q,1)}function Y(H,q,U){if(U===0)return;$.drawArraysInstanced(Q,H,q,U),Z.update(q,Q,U)}function W(H,q,U){if(U===0)return;J.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Q,H,0,q,0,U);let F=0;for(let M=0;M<U;M++)F+=q[M];Z.update(F,Q,1)}function G(H,q,U,V){if(U===0)return;let F=J.get("WEBGL_multi_draw");if(F===null)for(let M=0;M<H.length;M++)Y(H[M],q[M],V[M]);else{F.multiDrawArraysInstancedWEBGL(Q,H,0,q,0,V,0,U);let M=0;for(let z=0;z<U;z++)M+=q[z]*V[z];Z.update(M,Q,1)}}this.setMode=X,this.render=K,this.renderInstances=Y,this.renderMultiDraw=W,this.renderMultiDrawInstances=G}function hY($,J,Z,Q){let X;function K(){if(X!==void 0)return X;if(J.has("EXT_texture_filter_anisotropic")===!0){let w=J.get("EXT_texture_filter_anisotropic");X=$.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else X=0;return X}function Y(w){if(w!==1023&&Q.convert(w)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(w){let b=w===1016&&(J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float"));if(w!==1009&&Q.convert(w)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==1015&&!b)return!1;return!0}function G(w){if(w==="highp"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.HIGH_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.MEDIUM_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=Z.precision!==void 0?Z.precision:"highp",q=G(H);if(q!==H)console.warn("THREE.WebGLRenderer:",H,"not supported, using",q,"instead."),H=q;let U=Z.logarithmicDepthBuffer===!0,V=Z.reverseDepthBuffer===!0&&J.has("EXT_clip_control"),F=$.getParameter($.MAX_TEXTURE_IMAGE_UNITS),M=$.getParameter($.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=$.getParameter($.MAX_TEXTURE_SIZE),N=$.getParameter($.MAX_CUBE_MAP_TEXTURE_SIZE),D=$.getParameter($.MAX_VERTEX_ATTRIBS),L=$.getParameter($.MAX_VERTEX_UNIFORM_VECTORS),R=$.getParameter($.MAX_VARYING_VECTORS),k=$.getParameter($.MAX_FRAGMENT_UNIFORM_VECTORS),j=M>0,A=$.getParameter($.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:G,textureFormatReadable:Y,textureTypeReadable:W,precision:H,logarithmicDepthBuffer:U,reverseDepthBuffer:V,maxTextures:F,maxVertexTextures:M,maxTextureSize:z,maxCubemapSize:N,maxAttributes:D,maxVertexUniforms:L,maxVaryings:R,maxFragmentUniforms:k,vertexTextures:j,maxSamples:A}}function pY($){let J=this,Z=null,Q=0,X=!1,K=!1,Y=new Q6,W=new l0,G={value:null,needsUpdate:!1};this.uniform=G,this.numPlanes=0,this.numIntersection=0,this.init=function(U,V){let F=U.length!==0||V||Q!==0||X;return X=V,Q=U.length,F},this.beginShadows=function(){K=!0,q(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(U,V){Z=q(U,V,0)},this.setState=function(U,V,F){let{clippingPlanes:M,clipIntersection:z,clipShadows:N}=U,D=$.get(U);if(!X||M===null||M.length===0||K&&!N)if(K)q(null);else H();else{let L=K?0:Q,R=L*4,k=D.clippingState||null;G.value=k,k=q(M,V,R,F);for(let j=0;j!==R;++j)k[j]=Z[j];D.clippingState=k,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=L}};function H(){if(G.value!==Z)G.value=Z,G.needsUpdate=Q>0;J.numPlanes=Q,J.numIntersection=0}function q(U,V,F,M){let z=U!==null?U.length:0,N=null;if(z!==0){if(N=G.value,M!==!0||N===null){let D=F+z*4,L=V.matrixWorldInverse;if(W.getNormalMatrix(L),N===null||N.length<D)N=new Float32Array(D);for(let R=0,k=F;R!==z;++R,k+=4)Y.copy(U[R]).applyMatrix4(L,W),Y.normal.toArray(N,k),N[k+3]=Y.constant}G.value=N,G.needsUpdate=!0}return J.numPlanes=z,J.numIntersection=0,N}}function gY($){let J=new WeakMap;function Z(Y,W){if(W===303)Y.mapping=301;else if(W===304)Y.mapping=302;return Y}function Q(Y){if(Y&&Y.isTexture){let W=Y.mapping;if(W===303||W===304)if(J.has(Y)){let G=J.get(Y).texture;return Z(G,Y.mapping)}else{let G=Y.image;if(G&&G.height>0){let H=new cJ(G.height);return H.fromEquirectangularTexture($,Y),J.set(Y,H),Y.addEventListener("dispose",X),Z(H.texture,Y.mapping)}else return null}}return Y}function X(Y){let W=Y.target;W.removeEventListener("dispose",X);let G=J.get(W);if(G!==void 0)J.delete(W),G.dispose()}function K(){J=new WeakMap}return{get:Q,dispose:K}}class j8 extends e9{constructor($=-1,J=1,Z=1,Q=-1,X=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=$,this.right=J,this.top=Z,this.bottom=Q,this.near=X,this.far=K,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.left=$.left,this.right=$.right,this.top=$.top,this.bottom=$.bottom,this.near=$.near,this.far=$.far,this.zoom=$.zoom,this.view=$.view===null?null:Object.assign({},$.view),this}setViewOffset($,J,Z,Q,X,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Z,this.view.offsetY=Q,this.view.width=X,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=(this.right-this.left)/(2*this.zoom),J=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,Q=(this.top+this.bottom)/2,X=Z-$,K=Z+$,Y=Q+J,W=Q-J;if(this.view!==null&&this.view.enabled){let G=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;X+=G*this.view.offsetX,K=X+G*this.view.width,Y-=H*this.view.offsetY,W=Y-H*this.view.height}this.projectionMatrix.makeOrthographic(X,K,Y,W,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.zoom=this.zoom,J.object.left=this.left,J.object.right=this.right,J.object.top=this.top,J.object.bottom=this.bottom,J.object.near=this.near,J.object.far=this.far,this.view!==null)J.object.view=Object.assign({},this.view);return J}}var f5=4,m$=[0.125,0.215,0.35,0.446,0.526,0.582],H5=20,I9=new j8,u$=new R0,T9=null,S9=0,P9=0,j9=!1,G5=(1+Math.sqrt(5))/2,j5=1/G5,l$=[new _(-G5,j5,0),new _(G5,j5,0),new _(-j5,0,G5),new _(j5,0,G5),new _(0,G5,-j5),new _(0,G5,j5),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];class w8{constructor($){this._renderer=$,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene($,J=0,Z=0.1,Q=100){T9=this._renderer.getRenderTarget(),S9=this._renderer.getActiveCubeFace(),P9=this._renderer.getActiveMipmapLevel(),j9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let X=this._allocateTargets();if(X.depthBuffer=!0,this._sceneToCubeUV($,Z,Q,X),J>0)this._blur(X,0,0,J);return this._applyPMREM(X),this._cleanup(X),X}fromEquirectangular($,J=null){return this._fromTexture($,J)}fromCubemap($,J=null){return this._fromTexture($,J)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=n$(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=c$(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize($){this._lodMax=Math.floor(Math.log2($)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let $=0;$<this._lodPlanes.length;$++)this._lodPlanes[$].dispose()}_cleanup($){this._renderer.setRenderTarget(T9,S9,P9),this._renderer.xr.enabled=j9,$.scissorTest=!1,D7($,0,0,$.width,$.height)}_fromTexture($,J){if($.mapping===301||$.mapping===302)this._setSize($.image.length===0?16:$.image[0].width||$.image[0].image.width);else this._setSize($.image.width/4);T9=this._renderer.getRenderTarget(),S9=this._renderer.getActiveCubeFace(),P9=this._renderer.getActiveMipmapLevel(),j9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=J||this._allocateTargets();return this._textureToCubeUV($,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let $=3*Math.max(this._cubeSize,112),J=4*this._cubeSize,Z={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},Q=d$($,J,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==$||this._pingPongRenderTarget.height!==J){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=d$($,J,Z);let{_lodMax:X}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mY(X)),this._blurMaterial=uY(X,$,J)}return Q}_compileMaterial($){let J=new j0(this._lodPlanes[0],$);this._renderer.compile(J,I9)}_sceneToCubeUV($,J,Z,Q){let Y=new P1(90,1,J,Z),W=[1,-1,1,1,1,1],G=[1,1,1,-1,-1,-1],H=this._renderer,q=H.autoClear,U=H.toneMapping;H.getClearColor(u$),H.toneMapping=0,H.autoClear=!1;let V=new b6({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),F=new j0(new E1,V),M=!1,z=$.background;if(z){if(z.isColor)V.color.copy(z),$.background=null,M=!0}else V.color.copy(u$),M=!0;for(let N=0;N<6;N++){let D=N%3;if(D===0)Y.up.set(0,W[N],0),Y.lookAt(G[N],0,0);else if(D===1)Y.up.set(0,0,W[N]),Y.lookAt(0,G[N],0);else Y.up.set(0,W[N],0),Y.lookAt(0,0,G[N]);let L=this._cubeSize;if(D7(Q,D*L,N>2?L:0,L,L),H.setRenderTarget(Q),M)H.render(F,Y);H.render($,Y)}F.geometry.dispose(),F.material.dispose(),H.toneMapping=U,H.autoClear=q,$.background=z}_textureToCubeUV($,J){let Z=this._renderer,Q=$.mapping===301||$.mapping===302;if(Q){if(this._cubemapMaterial===null)this._cubemapMaterial=n$();this._cubemapMaterial.uniforms.flipEnvMap.value=$.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=c$();let X=Q?this._cubemapMaterial:this._equirectMaterial,K=new j0(this._lodPlanes[0],X),Y=X.uniforms;Y.envMap.value=$;let W=this._cubeSize;D7(J,0,0,3*W,2*W),Z.setRenderTarget(J),Z.render(K,I9)}_applyPMREM($){let J=this._renderer,Z=J.autoClear;J.autoClear=!1;let Q=this._lodPlanes.length;for(let X=1;X<Q;X++){let K=Math.sqrt(this._sigmas[X]*this._sigmas[X]-this._sigmas[X-1]*this._sigmas[X-1]),Y=l$[(Q-X-1)%l$.length];this._blur($,X-1,X,K,Y)}J.autoClear=Z}_blur($,J,Z,Q,X){let K=this._pingPongRenderTarget;this._halfBlur($,K,J,Z,Q,"latitudinal",X),this._halfBlur(K,$,Z,Z,Q,"longitudinal",X)}_halfBlur($,J,Z,Q,X,K,Y){let W=this._renderer,G=this._blurMaterial;if(K!=="latitudinal"&&K!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let H=3,q=new j0(this._lodPlanes[Q],G),U=G.uniforms,V=this._sizeLods[Z]-1,F=isFinite(X)?Math.PI/(2*V):2*Math.PI/(2*H5-1),M=X/F,z=isFinite(X)?1+Math.floor(H*M):H5;if(z>H5)console.warn(`sigmaRadians, ${X}, is too large and will clip, as it requested ${z} samples when the maximum is set to ${H5}`);let N=[],D=0;for(let A=0;A<H5;++A){let w=A/M,b=Math.exp(-w*w/2);if(N.push(b),A===0)D+=b;else if(A<z)D+=2*b}for(let A=0;A<N.length;A++)N[A]=N[A]/D;if(U.envMap.value=$.texture,U.samples.value=z,U.weights.value=N,U.latitudinal.value=K==="latitudinal",Y)U.poleAxis.value=Y;let{_lodMax:L}=this;U.dTheta.value=F,U.mipInt.value=L-Z;let R=this._sizeLods[Q],k=3*R*(Q>L-f5?Q-L+f5:0),j=4*(this._cubeSize-R);D7(J,k,j,3*R,2*R),W.setRenderTarget(J),W.render(q,I9)}}function mY($){let J=[],Z=[],Q=[],X=$,K=$-f5+1+m$.length;for(let Y=0;Y<K;Y++){let W=Math.pow(2,X);Z.push(W);let G=1/W;if(Y>$-f5)G=m$[Y-$+f5-1];else if(Y===0)G=0;Q.push(G);let H=1/(W-2),q=-H,U=1+H,V=[q,q,U,q,U,U,q,q,U,U,q,U],F=6,M=6,z=3,N=2,D=1,L=new Float32Array(z*M*F),R=new Float32Array(N*M*F),k=new Float32Array(D*M*F);for(let A=0;A<F;A++){let w=A%3*2/3-1,b=A>2?0:-1,B=[w,b,0,w+0.6666666666666666,b,0,w+0.6666666666666666,b+1,0,w,b,0,w+0.6666666666666666,b+1,0,w,b+1,0];L.set(B,z*M*A),R.set(V,N*M*A);let E=[A,A,A,A,A,A];k.set(E,D*M*A)}let j=new V1;if(j.setAttribute("position",new j1(L,z)),j.setAttribute("uv",new j1(R,N)),j.setAttribute("faceIndex",new j1(k,D)),J.push(j),X>f5)X--}return{lodPlanes:J,sizeLods:Z,sigmas:Q}}function d$($,J,Z){let Q=new f1($,J,Z);return Q.texture.mapping=306,Q.texture.name="PMREM.cubeUv",Q.scissorTest=!0,Q}function D7($,J,Z,Q,X){$.viewport.set(J,Z,Q,X),$.scissor.set(J,Z,Q,X)}function uY($,J,Z){let Q=new Float32Array(H5),X=new _(0,1,0);return new U1({name:"SphericalGaussianBlur",defines:{n:H5,CUBEUV_TEXEL_WIDTH:1/J,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${$}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Q},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:X}},vertexShader:J4(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function c$(){return new U1({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:J4(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function n$(){return new U1({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:J4(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function J4(){return`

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
	`}function lY($){let J=new WeakMap,Z=null;function Q(W){if(W&&W.isTexture){let G=W.mapping,H=G===303||G===304,q=G===301||G===302;if(H||q){let U=J.get(W),V=U!==void 0?U.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==V){if(Z===null)Z=new w8($);return U=H?Z.fromEquirectangular(W,U):Z.fromCubemap(W,U),U.texture.pmremVersion=W.pmremVersion,J.set(W,U),U.texture}else if(U!==void 0)return U.texture;else{let F=W.image;if(H&&F&&F.height>0||q&&F&&X(F)){if(Z===null)Z=new w8($);return U=H?Z.fromEquirectangular(W):Z.fromCubemap(W),U.texture.pmremVersion=W.pmremVersion,J.set(W,U),W.addEventListener("dispose",K),U.texture}else return null}}}return W}function X(W){let G=0,H=6;for(let q=0;q<H;q++)if(W[q]!==void 0)G++;return G===H}function K(W){let G=W.target;G.removeEventListener("dispose",K);let H=J.get(G);if(H!==void 0)J.delete(G),H.dispose()}function Y(){if(J=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:Q,dispose:Y}}function dY($){let J={};function Z(Q){if(J[Q]!==void 0)return J[Q];let X;switch(Q){case"WEBGL_depth_texture":X=$.getExtension("WEBGL_depth_texture")||$.getExtension("MOZ_WEBGL_depth_texture")||$.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":X=$.getExtension("EXT_texture_filter_anisotropic")||$.getExtension("MOZ_EXT_texture_filter_anisotropic")||$.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":X=$.getExtension("WEBGL_compressed_texture_s3tc")||$.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":X=$.getExtension("WEBGL_compressed_texture_pvrtc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:X=$.getExtension(Q)}return J[Q]=X,X}return{has:function(Q){return Z(Q)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(Q){let X=Z(Q);if(X===null)z8("THREE.WebGLRenderer: "+Q+" extension not supported.");return X}}}function cY($,J,Z,Q){let X={},K=new WeakMap;function Y(U){let V=U.target;if(V.index!==null)J.remove(V.index);for(let M in V.attributes)J.remove(V.attributes[M]);for(let M in V.morphAttributes){let z=V.morphAttributes[M];for(let N=0,D=z.length;N<D;N++)J.remove(z[N])}V.removeEventListener("dispose",Y),delete X[V.id];let F=K.get(V);if(F)J.remove(F),K.delete(V);if(Q.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Z.memory.geometries--}function W(U,V){if(X[V.id]===!0)return V;return V.addEventListener("dispose",Y),X[V.id]=!0,Z.memory.geometries++,V}function G(U){let V=U.attributes;for(let M in V)J.update(V[M],$.ARRAY_BUFFER);let F=U.morphAttributes;for(let M in F){let z=F[M];for(let N=0,D=z.length;N<D;N++)J.update(z[N],$.ARRAY_BUFFER)}}function H(U){let V=[],F=U.index,M=U.attributes.position,z=0;if(F!==null){let L=F.array;z=F.version;for(let R=0,k=L.length;R<k;R+=3){let j=L[R+0],A=L[R+1],w=L[R+2];V.push(j,A,A,w,w,j)}}else if(M!==void 0){let L=M.array;z=M.version;for(let R=0,k=L.length/3-1;R<k;R+=3){let j=R+0,A=R+1,w=R+2;V.push(j,A,A,w,w,j)}}else return;let N=new((hJ(V))?t9:r9)(V,1);N.version=z;let D=K.get(U);if(D)J.remove(D);K.set(U,N)}function q(U){let V=K.get(U);if(V){let F=U.index;if(F!==null){if(V.version<F.version)H(U)}}else H(U);return K.get(U)}return{get:W,update:G,getWireframeAttribute:q}}function nY($,J,Z){let Q;function X(V){Q=V}let K,Y;function W(V){K=V.type,Y=V.bytesPerElement}function G(V,F){$.drawElements(Q,F,K,V*Y),Z.update(F,Q,1)}function H(V,F,M){if(M===0)return;$.drawElementsInstanced(Q,F,K,V*Y,M),Z.update(F,Q,M)}function q(V,F,M){if(M===0)return;J.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Q,F,0,K,V,0,M);let N=0;for(let D=0;D<M;D++)N+=F[D];Z.update(N,Q,1)}function U(V,F,M,z){if(M===0)return;let N=J.get("WEBGL_multi_draw");if(N===null)for(let D=0;D<V.length;D++)H(V[D]/Y,F[D],z[D]);else{N.multiDrawElementsInstancedWEBGL(Q,F,0,K,V,0,z,0,M);let D=0;for(let L=0;L<M;L++)D+=F[L]*z[L];Z.update(D,Q,1)}}this.setMode=X,this.setIndex=W,this.render=G,this.renderInstances=H,this.renderMultiDraw=q,this.renderMultiDrawInstances=U}function iY($){let J={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function Q(K,Y,W){switch(Z.calls++,Y){case $.TRIANGLES:Z.triangles+=W*(K/3);break;case $.LINES:Z.lines+=W*(K/2);break;case $.LINE_STRIP:Z.lines+=W*(K-1);break;case $.LINE_LOOP:Z.lines+=W*K;break;case $.POINTS:Z.points+=W*K;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function X(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:J,render:Z,programs:null,autoReset:!0,reset:X,update:Q}}function oY($,J,Z){let Q=new WeakMap,X=new r0;function K(Y,W,G){let H=Y.morphTargetInfluences,q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,U=q!==void 0?q.length:0,V=Q.get(W);if(V===void 0||V.count!==U){let B=function(){w.dispose(),Q.delete(W),W.removeEventListener("dispose",B)};if(V!==void 0)V.texture.dispose();let F=W.morphAttributes.position!==void 0,M=W.morphAttributes.normal!==void 0,z=W.morphAttributes.color!==void 0,N=W.morphAttributes.position||[],D=W.morphAttributes.normal||[],L=W.morphAttributes.color||[],R=0;if(F===!0)R=1;if(M===!0)R=2;if(z===!0)R=3;let k=W.attributes.position.count*R,j=1;if(k>J.maxTextureSize)j=Math.ceil(k/J.maxTextureSize),k=J.maxTextureSize;let A=new Float32Array(k*j*4*U),w=new s9(A,k,j,U);w.type=1015,w.needsUpdate=!0;let b=R*4;for(let E=0;E<U;E++){let S=N[E],v=D[E],h=L[E],p=k*j*4*E;for(let l=0;l<S.count;l++){let d=l*b;if(F===!0)X.fromBufferAttribute(S,l),A[p+d+0]=X.x,A[p+d+1]=X.y,A[p+d+2]=X.z,A[p+d+3]=0;if(M===!0)X.fromBufferAttribute(v,l),A[p+d+4]=X.x,A[p+d+5]=X.y,A[p+d+6]=X.z,A[p+d+7]=0;if(z===!0)X.fromBufferAttribute(h,l),A[p+d+8]=X.x,A[p+d+9]=X.y,A[p+d+10]=X.z,A[p+d+11]=h.itemSize===4?X.w:1}}V={count:U,texture:w,size:new i(k,j)},Q.set(W,V),W.addEventListener("dispose",B)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)G.getUniforms().setValue($,"morphTexture",Y.morphTexture,Z);else{let F=0;for(let z=0;z<H.length;z++)F+=H[z];let M=W.morphTargetsRelative?1:1-F;G.getUniforms().setValue($,"morphTargetBaseInfluence",M),G.getUniforms().setValue($,"morphTargetInfluences",H)}G.getUniforms().setValue($,"morphTargetsTexture",V.texture,Z),G.getUniforms().setValue($,"morphTargetsTextureSize",V.size)}return{update:K}}function sY($,J,Z,Q){let X=new WeakMap;function K(G){let H=Q.render.frame,q=G.geometry,U=J.get(G,q);if(X.get(U)!==H)J.update(U),X.set(U,H);if(G.isInstancedMesh){if(G.hasEventListener("dispose",W)===!1)G.addEventListener("dispose",W);if(X.get(G)!==H){if(Z.update(G.instanceMatrix,$.ARRAY_BUFFER),G.instanceColor!==null)Z.update(G.instanceColor,$.ARRAY_BUFFER);X.set(G,H)}}if(G.isSkinnedMesh){let V=G.skeleton;if(X.get(V)!==H)V.update(),X.set(V,H)}return U}function Y(){X=new WeakMap}function W(G){let H=G.target;if(H.removeEventListener("dispose",W),Z.remove(H.instanceMatrix),H.instanceColor!==null)Z.remove(H.instanceColor)}return{update:K,dispose:Y}}class Z4 extends v1{constructor($,J,Z,Q,X,K,Y,W,G,H=1026){if(H!==1026&&H!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Z===void 0&&H===1026)Z=1014;if(Z===void 0&&H===1027)Z=1020;super(null,Q,X,K,Y,W,H,Z,G);this.isDepthTexture=!0,this.image={width:$,height:J},this.magFilter=Y!==void 0?Y:1003,this.minFilter=W!==void 0?W:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy($){return super.copy($),this.compareFunction=$.compareFunction,this}toJSON($){let J=super.toJSON($);if(this.compareFunction!==null)J.compareFunction=this.compareFunction;return J}}var iJ=new v1,i$=new Z4(1,1),oJ=new s9,sJ=new mJ,aJ=new $4,o$=[],s$=[],a$=new Float32Array(16),r$=new Float32Array(9),t$=new Float32Array(4);function o5($,J,Z){let Q=$[0];if(Q<=0||Q>0)return $;let X=J*Z,K=o$[X];if(K===void 0)K=new Float32Array(X),o$[X]=K;if(J!==0){Q.toArray(K,0);for(let Y=1,W=0;Y!==J;++Y)W+=Z,$[Y].toArray(K,W)}return K}function L1($,J){if($.length!==J.length)return!1;for(let Z=0,Q=$.length;Z<Q;Z++)if($[Z]!==J[Z])return!1;return!0}function k1($,J){for(let Z=0,Q=J.length;Z<Q;Z++)$[Z]=J[Z]}function b7($,J){let Z=s$[J];if(Z===void 0)Z=new Int32Array(J),s$[J]=Z;for(let Q=0;Q!==J;++Q)Z[Q]=$.allocateTextureUnit();return Z}function aY($,J){let Z=this.cache;if(Z[0]===J)return;$.uniform1f(this.addr,J),Z[0]=J}function rY($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y)$.uniform2f(this.addr,J.x,J.y),Z[0]=J.x,Z[1]=J.y}else{if(L1(Z,J))return;$.uniform2fv(this.addr,J),k1(Z,J)}}function tY($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y||Z[2]!==J.z)$.uniform3f(this.addr,J.x,J.y,J.z),Z[0]=J.x,Z[1]=J.y,Z[2]=J.z}else if(J.r!==void 0){if(Z[0]!==J.r||Z[1]!==J.g||Z[2]!==J.b)$.uniform3f(this.addr,J.r,J.g,J.b),Z[0]=J.r,Z[1]=J.g,Z[2]=J.b}else{if(L1(Z,J))return;$.uniform3fv(this.addr,J),k1(Z,J)}}function eY($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y||Z[2]!==J.z||Z[3]!==J.w)$.uniform4f(this.addr,J.x,J.y,J.z,J.w),Z[0]=J.x,Z[1]=J.y,Z[2]=J.z,Z[3]=J.w}else{if(L1(Z,J))return;$.uniform4fv(this.addr,J),k1(Z,J)}}function $W($,J){let Z=this.cache,Q=J.elements;if(Q===void 0){if(L1(Z,J))return;$.uniformMatrix2fv(this.addr,!1,J),k1(Z,J)}else{if(L1(Z,Q))return;t$.set(Q),$.uniformMatrix2fv(this.addr,!1,t$),k1(Z,Q)}}function JW($,J){let Z=this.cache,Q=J.elements;if(Q===void 0){if(L1(Z,J))return;$.uniformMatrix3fv(this.addr,!1,J),k1(Z,J)}else{if(L1(Z,Q))return;r$.set(Q),$.uniformMatrix3fv(this.addr,!1,r$),k1(Z,Q)}}function ZW($,J){let Z=this.cache,Q=J.elements;if(Q===void 0){if(L1(Z,J))return;$.uniformMatrix4fv(this.addr,!1,J),k1(Z,J)}else{if(L1(Z,Q))return;a$.set(Q),$.uniformMatrix4fv(this.addr,!1,a$),k1(Z,Q)}}function QW($,J){let Z=this.cache;if(Z[0]===J)return;$.uniform1i(this.addr,J),Z[0]=J}function XW($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y)$.uniform2i(this.addr,J.x,J.y),Z[0]=J.x,Z[1]=J.y}else{if(L1(Z,J))return;$.uniform2iv(this.addr,J),k1(Z,J)}}function KW($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y||Z[2]!==J.z)$.uniform3i(this.addr,J.x,J.y,J.z),Z[0]=J.x,Z[1]=J.y,Z[2]=J.z}else{if(L1(Z,J))return;$.uniform3iv(this.addr,J),k1(Z,J)}}function YW($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y||Z[2]!==J.z||Z[3]!==J.w)$.uniform4i(this.addr,J.x,J.y,J.z,J.w),Z[0]=J.x,Z[1]=J.y,Z[2]=J.z,Z[3]=J.w}else{if(L1(Z,J))return;$.uniform4iv(this.addr,J),k1(Z,J)}}function WW($,J){let Z=this.cache;if(Z[0]===J)return;$.uniform1ui(this.addr,J),Z[0]=J}function GW($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y)$.uniform2ui(this.addr,J.x,J.y),Z[0]=J.x,Z[1]=J.y}else{if(L1(Z,J))return;$.uniform2uiv(this.addr,J),k1(Z,J)}}function HW($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y||Z[2]!==J.z)$.uniform3ui(this.addr,J.x,J.y,J.z),Z[0]=J.x,Z[1]=J.y,Z[2]=J.z}else{if(L1(Z,J))return;$.uniform3uiv(this.addr,J),k1(Z,J)}}function qW($,J){let Z=this.cache;if(J.x!==void 0){if(Z[0]!==J.x||Z[1]!==J.y||Z[2]!==J.z||Z[3]!==J.w)$.uniform4ui(this.addr,J.x,J.y,J.z,J.w),Z[0]=J.x,Z[1]=J.y,Z[2]=J.z,Z[3]=J.w}else{if(L1(Z,J))return;$.uniform4uiv(this.addr,J),k1(Z,J)}}function UW($,J,Z){let Q=this.cache,X=Z.allocateTextureUnit();if(Q[0]!==X)$.uniform1i(this.addr,X),Q[0]=X;let K;if(this.type===$.SAMPLER_2D_SHADOW)i$.compareFunction=515,K=i$;else K=iJ;Z.setTexture2D(J||K,X)}function VW($,J,Z){let Q=this.cache,X=Z.allocateTextureUnit();if(Q[0]!==X)$.uniform1i(this.addr,X),Q[0]=X;Z.setTexture3D(J||sJ,X)}function FW($,J,Z){let Q=this.cache,X=Z.allocateTextureUnit();if(Q[0]!==X)$.uniform1i(this.addr,X),Q[0]=X;Z.setTextureCube(J||aJ,X)}function NW($,J,Z){let Q=this.cache,X=Z.allocateTextureUnit();if(Q[0]!==X)$.uniform1i(this.addr,X),Q[0]=X;Z.setTexture2DArray(J||oJ,X)}function DW($){switch($){case 5126:return aY;case 35664:return rY;case 35665:return tY;case 35666:return eY;case 35674:return $W;case 35675:return JW;case 35676:return ZW;case 5124:case 35670:return QW;case 35667:case 35671:return XW;case 35668:case 35672:return KW;case 35669:case 35673:return YW;case 5125:return WW;case 36294:return GW;case 36295:return HW;case 36296:return qW;case 35678:case 36198:case 36298:case 36306:case 35682:return UW;case 35679:case 36299:case 36307:return VW;case 35680:case 36300:case 36308:case 36293:return FW;case 36289:case 36303:case 36311:case 36292:return NW}}function MW($,J){$.uniform1fv(this.addr,J)}function zW($,J){let Z=o5(J,this.size,2);$.uniform2fv(this.addr,Z)}function RW($,J){let Z=o5(J,this.size,3);$.uniform3fv(this.addr,Z)}function OW($,J){let Z=o5(J,this.size,4);$.uniform4fv(this.addr,Z)}function EW($,J){let Z=o5(J,this.size,4);$.uniformMatrix2fv(this.addr,!1,Z)}function BW($,J){let Z=o5(J,this.size,9);$.uniformMatrix3fv(this.addr,!1,Z)}function _W($,J){let Z=o5(J,this.size,16);$.uniformMatrix4fv(this.addr,!1,Z)}function CW($,J){$.uniform1iv(this.addr,J)}function LW($,J){$.uniform2iv(this.addr,J)}function kW($,J){$.uniform3iv(this.addr,J)}function AW($,J){$.uniform4iv(this.addr,J)}function wW($,J){$.uniform1uiv(this.addr,J)}function IW($,J){$.uniform2uiv(this.addr,J)}function TW($,J){$.uniform3uiv(this.addr,J)}function SW($,J){$.uniform4uiv(this.addr,J)}function PW($,J,Z){let Q=this.cache,X=J.length,K=b7(Z,X);if(!L1(Q,K))$.uniform1iv(this.addr,K),k1(Q,K);for(let Y=0;Y!==X;++Y)Z.setTexture2D(J[Y]||iJ,K[Y])}function jW($,J,Z){let Q=this.cache,X=J.length,K=b7(Z,X);if(!L1(Q,K))$.uniform1iv(this.addr,K),k1(Q,K);for(let Y=0;Y!==X;++Y)Z.setTexture3D(J[Y]||sJ,K[Y])}function xW($,J,Z){let Q=this.cache,X=J.length,K=b7(Z,X);if(!L1(Q,K))$.uniform1iv(this.addr,K),k1(Q,K);for(let Y=0;Y!==X;++Y)Z.setTextureCube(J[Y]||aJ,K[Y])}function yW($,J,Z){let Q=this.cache,X=J.length,K=b7(Z,X);if(!L1(Q,K))$.uniform1iv(this.addr,K),k1(Q,K);for(let Y=0;Y!==X;++Y)Z.setTexture2DArray(J[Y]||oJ,K[Y])}function bW($){switch($){case 5126:return MW;case 35664:return zW;case 35665:return RW;case 35666:return OW;case 35674:return EW;case 35675:return BW;case 35676:return _W;case 5124:case 35670:return CW;case 35667:case 35671:return LW;case 35668:case 35672:return kW;case 35669:case 35673:return AW;case 5125:return wW;case 36294:return IW;case 36295:return TW;case 36296:return SW;case 35678:case 36198:case 36298:case 36306:case 35682:return PW;case 35679:case 36299:case 36307:return jW;case 35680:case 36300:case 36308:case 36293:return xW;case 36289:case 36303:case 36311:case 36292:return yW}}class rJ{constructor($,J,Z){this.id=$,this.addr=Z,this.cache=[],this.type=J.type,this.setValue=DW(J.type)}}class tJ{constructor($,J,Z){this.id=$,this.addr=Z,this.cache=[],this.type=J.type,this.size=J.size,this.setValue=bW(J.type)}}class eJ{constructor($){this.id=$,this.seq=[],this.map={}}setValue($,J,Z){let Q=this.seq;for(let X=0,K=Q.length;X!==K;++X){let Y=Q[X];Y.setValue($,J[Y.id],Z)}}}var x9=/(\w+)(\])?(\[|\.)?/g;function e$($,J){$.seq.push(J),$.map[J.id]=J}function vW($,J,Z){let Q=$.name,X=Q.length;x9.lastIndex=0;while(!0){let K=x9.exec(Q),Y=x9.lastIndex,W=K[1],G=K[2]==="]",H=K[3];if(G)W=W|0;if(H===void 0||H==="["&&Y+2===X){e$(Z,H===void 0?new rJ(W,$,J):new tJ(W,$,J));break}else{let U=Z.map[W];if(U===void 0)U=new eJ(W),e$(Z,U);Z=U}}}class B8{constructor($,J){this.seq=[],this.map={};let Z=$.getProgramParameter(J,$.ACTIVE_UNIFORMS);for(let Q=0;Q<Z;++Q){let X=$.getActiveUniform(J,Q),K=$.getUniformLocation(J,X.name);vW(X,K,this)}}setValue($,J,Z,Q){let X=this.map[J];if(X!==void 0)X.setValue($,Z,Q)}setOptional($,J,Z){let Q=J[Z];if(Q!==void 0)this.setValue($,Z,Q)}static upload($,J,Z,Q){for(let X=0,K=J.length;X!==K;++X){let Y=J[X],W=Z[Y.id];if(W.needsUpdate!==!1)Y.setValue($,W.value,Q)}}static seqWithValue($,J){let Z=[];for(let Q=0,X=$.length;Q!==X;++Q){let K=$[Q];if(K.id in J)Z.push(K)}return Z}}function $J($,J,Z){let Q=$.createShader(J);return $.shaderSource(Q,Z),$.compileShader(Q),Q}var fW=37297,hW=0;function pW($,J){let Z=$.split(`
`),Q=[],X=Math.max(J-6,0),K=Math.min(J+6,Z.length);for(let Y=X;Y<K;Y++){let W=Y+1;Q.push(`${W===J?">":" "} ${W}: ${Z[Y]}`)}return Q.join(`
`)}var JJ=new l0;function gW($){o0._getMatrix(JJ,o0.workingColorSpace,$);let J=`mat3( ${JJ.elements.map((Z)=>Z.toFixed(4))} )`;switch(o0.getTransfer($)){case"linear":return[J,"LinearTransferOETF"];case"srgb":return[J,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",$),[J,"LinearTransferOETF"]}}function ZJ($,J,Z){let Q=$.getShaderParameter(J,$.COMPILE_STATUS),X=$.getShaderInfoLog(J).trim();if(Q&&X==="")return"";let K=/ERROR: 0:(\d+)/.exec(X);if(K){let Y=parseInt(K[1]);return Z.toUpperCase()+`

`+X+`

`+pW($.getShaderSource(J),Y)}else return X}function mW($,J){let Z=gW(J);return[`vec4 ${$}( vec4 value ) {`,`	return ${Z[1]}( vec4( value.rgb * ${Z[0]}, value.a ) );`,"}"].join(`
`)}function uW($,J){let Z;switch(J){case 1:Z="Linear";break;case 2:Z="Reinhard";break;case 3:Z="Cineon";break;case 4:Z="ACESFilmic";break;case 6:Z="AgX";break;case 7:Z="Neutral";break;case 5:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",J),Z="Linear"}return"vec3 "+$+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var M7=new _;function lW(){o0.getLuminanceCoefficients(M7);let $=M7.x.toFixed(4),J=M7.y.toFixed(4),Z=M7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$}, ${J}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function dW($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(R8).join(`
`)}function cW($){let J=[];for(let Z in $){let Q=$[Z];if(Q===!1)continue;J.push("#define "+Z+" "+Q)}return J.join(`
`)}function nW($,J){let Z={},Q=$.getProgramParameter(J,$.ACTIVE_ATTRIBUTES);for(let X=0;X<Q;X++){let K=$.getActiveAttrib(J,X),Y=K.name,W=1;if(K.type===$.FLOAT_MAT2)W=2;if(K.type===$.FLOAT_MAT3)W=3;if(K.type===$.FLOAT_MAT4)W=4;Z[Y]={type:K.type,location:$.getAttribLocation(J,Y),locationSize:W}}return Z}function R8($){return $!==""}function QJ($,J){let Z=J.numSpotLightShadows+J.numSpotLightMaps-J.numSpotLightShadowsWithMaps;return $.replace(/NUM_DIR_LIGHTS/g,J.numDirLights).replace(/NUM_SPOT_LIGHTS/g,J.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,J.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,J.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,J.numPointLights).replace(/NUM_HEMI_LIGHTS/g,J.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,J.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,J.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,J.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,J.numPointLightShadows)}function XJ($,J){return $.replace(/NUM_CLIPPING_PLANES/g,J.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,J.numClippingPlanes-J.numClipIntersection)}var iW=/^[ \t]*#include +<([\w\d./]+)>/gm;function m9($){return $.replace(iW,sW)}var oW=new Map;function sW($,J){let Z=c0[J];if(Z===void 0){let Q=oW.get(J);if(Q!==void 0)Z=c0[Q],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',J,Q);else throw Error("Can not resolve #include <"+J+">")}return m9(Z)}var aW=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function KJ($){return $.replace(aW,rW)}function rW($,J,Z,Q){let X="";for(let K=parseInt(J);K<parseInt(Z);K++)X+=Q.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return X}function YJ($){let J=`precision ${$.precision} float;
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
#define LOW_PRECISION`;return J}function tW($){let J="SHADOWMAP_TYPE_BASIC";if($.shadowMapType===1)J="SHADOWMAP_TYPE_PCF";else if($.shadowMapType===2)J="SHADOWMAP_TYPE_PCF_SOFT";else if($.shadowMapType===3)J="SHADOWMAP_TYPE_VSM";return J}function eW($){let J="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case 301:case 302:J="ENVMAP_TYPE_CUBE";break;case 306:J="ENVMAP_TYPE_CUBE_UV";break}return J}function $2($){let J="ENVMAP_MODE_REFLECTION";if($.envMap)switch($.envMapMode){case 302:J="ENVMAP_MODE_REFRACTION";break}return J}function J2($){let J="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case 0:J="ENVMAP_BLENDING_MULTIPLY";break;case 1:J="ENVMAP_BLENDING_MIX";break;case 2:J="ENVMAP_BLENDING_ADD";break}return J}function Z2($){let J=$.envMapCubeUVHeight;if(J===null)return null;let Z=Math.log2(J)-2,Q=1/J;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:Q,maxMip:Z}}function Q2($,J,Z,Q){let X=$.getContext(),K=Z.defines,Y=Z.vertexShader,W=Z.fragmentShader,G=tW(Z),H=eW(Z),q=$2(Z),U=J2(Z),V=Z2(Z),F=dW(Z),M=cW(K),z=X.createProgram(),N,D,L=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(N=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,M].filter(R8).join(`
`),N.length>0)N+=`
`;if(D=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,M].filter(R8).join(`
`),D.length>0)D+=`
`}else N=[YJ(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,M,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+q:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+G:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(R8).join(`
`),D=[YJ(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,M,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+H:"",Z.envMap?"#define "+q:"",Z.envMap?"#define "+U:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor||Z.batchingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+G:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==0?"#define TONE_MAPPING":"",Z.toneMapping!==0?c0.tonemapping_pars_fragment:"",Z.toneMapping!==0?uW("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,mW("linearToOutputTexel",Z.outputColorSpace),lW(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(R8).join(`
`);if(Y=m9(Y),Y=QJ(Y,Z),Y=XJ(Y,Z),W=m9(W),W=QJ(W,Z),W=XJ(W,Z),Y=KJ(Y),W=KJ(W),Z.isRawShaderMaterial!==!0)L=`#version 300 es
`,N=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,D=["#define varying in",Z.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let R=L+N+Y,k=L+D+W,j=$J(X,X.VERTEX_SHADER,R),A=$J(X,X.FRAGMENT_SHADER,k);if(X.attachShader(z,j),X.attachShader(z,A),Z.index0AttributeName!==void 0)X.bindAttribLocation(z,0,Z.index0AttributeName);else if(Z.morphTargets===!0)X.bindAttribLocation(z,0,"position");X.linkProgram(z);function w(S){if($.debug.checkShaderErrors){let v=X.getProgramInfoLog(z).trim(),h=X.getShaderInfoLog(j).trim(),p=X.getShaderInfoLog(A).trim(),l=!0,d=!0;if(X.getProgramParameter(z,X.LINK_STATUS)===!1)if(l=!1,typeof $.debug.onShaderError==="function")$.debug.onShaderError(X,z,j,A);else{let r=ZJ(X,j,"vertex"),g=ZJ(X,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+X.getError()+" - VALIDATE_STATUS "+X.getProgramParameter(z,X.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+v+`
`+r+`
`+g)}else if(v!=="")console.warn("THREE.WebGLProgram: Program Info Log:",v);else if(h===""||p==="")d=!1;if(d)S.diagnostics={runnable:l,programLog:v,vertexShader:{log:h,prefix:N},fragmentShader:{log:p,prefix:D}}}X.deleteShader(j),X.deleteShader(A),b=new B8(X,z),B=nW(X,z)}let b;this.getUniforms=function(){if(b===void 0)w(this);return b};let B;this.getAttributes=function(){if(B===void 0)w(this);return B};let E=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=X.getProgramParameter(z,fW);return E},this.destroy=function(){Q.releaseStatesOfProgram(this),X.deleteProgram(z),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=hW++,this.cacheKey=J,this.usedTimes=1,this.program=z,this.vertexShader=j,this.fragmentShader=A,this}var X2=0;class $Z{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update($){let{vertexShader:J,fragmentShader:Z}=$,Q=this._getShaderStage(J),X=this._getShaderStage(Z),K=this._getShaderCacheForMaterial($);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has(X)===!1)K.add(X),X.usedTimes++;return this}remove($){let J=this.materialCache.get($);for(let Z of J)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete($),this}getVertexShaderID($){return this._getShaderStage($.vertexShader).id}getFragmentShaderID($){return this._getShaderStage($.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial($){let J=this.materialCache,Z=J.get($);if(Z===void 0)Z=new Set,J.set($,Z);return Z}_getShaderStage($){let J=this.shaderCache,Z=J.get($);if(Z===void 0)Z=new JZ($),J.set($,Z);return Z}}class JZ{constructor($){this.id=X2++,this.code=$,this.usedTimes=0}}function K2($,J,Z,Q,X,K,Y){let W=new a9,G=new $Z,H=new Set,q=[],U=X.logarithmicDepthBuffer,V=X.vertexTextures,F=X.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function z(B){if(H.add(B),B===0)return"uv";return`uv${B}`}function N(B,E,S,v,h){let p=v.fog,l=h.geometry,d=B.isMeshStandardMaterial?v.environment:null,r=(B.isMeshStandardMaterial?Z:J).get(B.envMap||d),g=!!r&&r.mapping===306?r.image.height:null,q0=M[B.type];if(B.precision!==null){if(F=X.getMaxPrecision(B.precision),F!==B.precision)console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",F,"instead.")}let H0=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,A0=H0!==void 0?H0.length:0,x0=0;if(l.morphAttributes.position!==void 0)x0=1;if(l.morphAttributes.normal!==void 0)x0=2;if(l.morphAttributes.color!==void 0)x0=3;let n,$0,k0,O0;if(q0){let Q1=E6[q0];n=Q1.vertexShader,$0=Q1.fragmentShader}else n=B.vertexShader,$0=B.fragmentShader,G.update(B),k0=G.getVertexShaderID(B),O0=G.getFragmentShaderID(B);let G0=$.getRenderTarget(),y0=$.state.buffers.depth.getReversed(),h0=h.isInstancedMesh===!0,b0=h.isBatchedMesh===!0,a=!!B.map,Q0=!!B.matcap,T=!!r,B0=!!B.aoMap,X0=!!B.lightMap,L0=!!B.bumpMap,J0=!!B.normalMap,v0=!!B.displacementMap,M0=!!B.emissiveMap,_0=!!B.metalnessMap,I=!!B.roughnessMap,O=B.anisotropy>0,f=B.clearcoat>0,o=B.dispersion>0,e=B.iridescence>0,c=B.sheen>0,P0=B.transmission>0,V0=O&&!!B.anisotropyMap,F0=f&&!!B.clearcoatMap,p0=f&&!!B.clearcoatNormalMap,Y0=f&&!!B.clearcoatRoughnessMap,E0=e&&!!B.iridescenceMap,i0=e&&!!B.iridescenceThicknessMap,f0=c&&!!B.sheenColorMap,C0=c&&!!B.sheenRoughnessMap,m0=!!B.specularMap,n0=!!B.specularColorMap,D1=!!B.specularIntensityMap,P=P0&&!!B.transmissionMap,K0=P0&&!!B.thicknessMap,s=!!B.gradientMap,t=!!B.alphaMap,z0=B.alphaTest>0,N0=!!B.alphaHash,d0=!!B.extensions,R1=0;if(B.toneMapped){if(G0===null||G0.isXRRenderTarget===!0)R1=$.toneMapping}let T1={shaderID:q0,shaderType:B.type,shaderName:B.name,vertexShader:n,fragmentShader:$0,defines:B.defines,customVertexShaderID:k0,customFragmentShaderID:O0,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:F,batching:b0,batchingColor:b0&&h._colorsTexture!==null,instancing:h0,instancingColor:h0&&h.instanceColor!==null,instancingMorph:h0&&h.morphTexture!==null,supportsVertexTextures:V,outputColorSpace:G0===null?$.outputColorSpace:G0.isXRRenderTarget===!0?G0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!B.alphaToCoverage,map:a,matcap:Q0,envMap:T,envMapMode:T&&r.mapping,envMapCubeUVHeight:g,aoMap:B0,lightMap:X0,bumpMap:L0,normalMap:J0,displacementMap:V&&v0,emissiveMap:M0,normalMapObjectSpace:J0&&B.normalMapType===1,normalMapTangentSpace:J0&&B.normalMapType===0,metalnessMap:_0,roughnessMap:I,anisotropy:O,anisotropyMap:V0,clearcoat:f,clearcoatMap:F0,clearcoatNormalMap:p0,clearcoatRoughnessMap:Y0,dispersion:o,iridescence:e,iridescenceMap:E0,iridescenceThicknessMap:i0,sheen:c,sheenColorMap:f0,sheenRoughnessMap:C0,specularMap:m0,specularColorMap:n0,specularIntensityMap:D1,transmission:P0,transmissionMap:P,thicknessMap:K0,gradientMap:s,opaque:B.transparent===!1&&B.blending===1&&B.alphaToCoverage===!1,alphaMap:t,alphaTest:z0,alphaHash:N0,combine:B.combine,mapUv:a&&z(B.map.channel),aoMapUv:B0&&z(B.aoMap.channel),lightMapUv:X0&&z(B.lightMap.channel),bumpMapUv:L0&&z(B.bumpMap.channel),normalMapUv:J0&&z(B.normalMap.channel),displacementMapUv:v0&&z(B.displacementMap.channel),emissiveMapUv:M0&&z(B.emissiveMap.channel),metalnessMapUv:_0&&z(B.metalnessMap.channel),roughnessMapUv:I&&z(B.roughnessMap.channel),anisotropyMapUv:V0&&z(B.anisotropyMap.channel),clearcoatMapUv:F0&&z(B.clearcoatMap.channel),clearcoatNormalMapUv:p0&&z(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y0&&z(B.clearcoatRoughnessMap.channel),iridescenceMapUv:E0&&z(B.iridescenceMap.channel),iridescenceThicknessMapUv:i0&&z(B.iridescenceThicknessMap.channel),sheenColorMapUv:f0&&z(B.sheenColorMap.channel),sheenRoughnessMapUv:C0&&z(B.sheenRoughnessMap.channel),specularMapUv:m0&&z(B.specularMap.channel),specularColorMapUv:n0&&z(B.specularColorMap.channel),specularIntensityMapUv:D1&&z(B.specularIntensityMap.channel),transmissionMapUv:P&&z(B.transmissionMap.channel),thicknessMapUv:K0&&z(B.thicknessMap.channel),alphaMapUv:t&&z(B.alphaMap.channel),vertexTangents:!!l.attributes.tangent&&(J0||O),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!l.attributes.uv&&(a||t),fog:!!p,useFog:B.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:U,reverseDepthBuffer:y0,skinning:h.isSkinnedMesh===!0,morphTargets:l.morphAttributes.position!==void 0,morphNormals:l.morphAttributes.normal!==void 0,morphColors:l.morphAttributes.color!==void 0,morphTargetsCount:A0,morphTextureStride:x0,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:B.dithering,shadowMapEnabled:$.shadowMap.enabled&&S.length>0,shadowMapType:$.shadowMap.type,toneMapping:R1,decodeVideoTexture:a&&B.map.isVideoTexture===!0&&o0.getTransfer(B.map.colorSpace)==="srgb",decodeVideoTextureEmissive:M0&&B.emissiveMap.isVideoTexture===!0&&o0.getTransfer(B.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===2,flipSided:B.side===1,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:d0&&B.extensions.clipCullDistance===!0&&Q.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(d0&&B.extensions.multiDraw===!0||b0)&&Q.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Q.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return T1.vertexUv1s=H.has(1),T1.vertexUv2s=H.has(2),T1.vertexUv3s=H.has(3),H.clear(),T1}function D(B){let E=[];if(B.shaderID)E.push(B.shaderID);else E.push(B.customVertexShaderID),E.push(B.customFragmentShaderID);if(B.defines!==void 0)for(let S in B.defines)E.push(S),E.push(B.defines[S]);if(B.isRawShaderMaterial===!1)L(E,B),R(E,B),E.push($.outputColorSpace);return E.push(B.customProgramCacheKey),E.join()}function L(B,E){B.push(E.precision),B.push(E.outputColorSpace),B.push(E.envMapMode),B.push(E.envMapCubeUVHeight),B.push(E.mapUv),B.push(E.alphaMapUv),B.push(E.lightMapUv),B.push(E.aoMapUv),B.push(E.bumpMapUv),B.push(E.normalMapUv),B.push(E.displacementMapUv),B.push(E.emissiveMapUv),B.push(E.metalnessMapUv),B.push(E.roughnessMapUv),B.push(E.anisotropyMapUv),B.push(E.clearcoatMapUv),B.push(E.clearcoatNormalMapUv),B.push(E.clearcoatRoughnessMapUv),B.push(E.iridescenceMapUv),B.push(E.iridescenceThicknessMapUv),B.push(E.sheenColorMapUv),B.push(E.sheenRoughnessMapUv),B.push(E.specularMapUv),B.push(E.specularColorMapUv),B.push(E.specularIntensityMapUv),B.push(E.transmissionMapUv),B.push(E.thicknessMapUv),B.push(E.combine),B.push(E.fogExp2),B.push(E.sizeAttenuation),B.push(E.morphTargetsCount),B.push(E.morphAttributeCount),B.push(E.numDirLights),B.push(E.numPointLights),B.push(E.numSpotLights),B.push(E.numSpotLightMaps),B.push(E.numHemiLights),B.push(E.numRectAreaLights),B.push(E.numDirLightShadows),B.push(E.numPointLightShadows),B.push(E.numSpotLightShadows),B.push(E.numSpotLightShadowsWithMaps),B.push(E.numLightProbes),B.push(E.shadowMapType),B.push(E.toneMapping),B.push(E.numClippingPlanes),B.push(E.numClipIntersection),B.push(E.depthPacking)}function R(B,E){if(W.disableAll(),E.supportsVertexTextures)W.enable(0);if(E.instancing)W.enable(1);if(E.instancingColor)W.enable(2);if(E.instancingMorph)W.enable(3);if(E.matcap)W.enable(4);if(E.envMap)W.enable(5);if(E.normalMapObjectSpace)W.enable(6);if(E.normalMapTangentSpace)W.enable(7);if(E.clearcoat)W.enable(8);if(E.iridescence)W.enable(9);if(E.alphaTest)W.enable(10);if(E.vertexColors)W.enable(11);if(E.vertexAlphas)W.enable(12);if(E.vertexUv1s)W.enable(13);if(E.vertexUv2s)W.enable(14);if(E.vertexUv3s)W.enable(15);if(E.vertexTangents)W.enable(16);if(E.anisotropy)W.enable(17);if(E.alphaHash)W.enable(18);if(E.batching)W.enable(19);if(E.dispersion)W.enable(20);if(E.batchingColor)W.enable(21);if(B.push(W.mask),W.disableAll(),E.fog)W.enable(0);if(E.useFog)W.enable(1);if(E.flatShading)W.enable(2);if(E.logarithmicDepthBuffer)W.enable(3);if(E.reverseDepthBuffer)W.enable(4);if(E.skinning)W.enable(5);if(E.morphTargets)W.enable(6);if(E.morphNormals)W.enable(7);if(E.morphColors)W.enable(8);if(E.premultipliedAlpha)W.enable(9);if(E.shadowMapEnabled)W.enable(10);if(E.doubleSided)W.enable(11);if(E.flipSided)W.enable(12);if(E.useDepthPacking)W.enable(13);if(E.dithering)W.enable(14);if(E.transmission)W.enable(15);if(E.sheen)W.enable(16);if(E.opaque)W.enable(17);if(E.pointsUvs)W.enable(18);if(E.decodeVideoTexture)W.enable(19);if(E.decodeVideoTextureEmissive)W.enable(20);if(E.alphaToCoverage)W.enable(21);B.push(W.mask)}function k(B){let E=M[B.type],S;if(E){let v=E6[E];S=a1.clone(v.uniforms)}else S=B.uniforms;return S}function j(B,E){let S;for(let v=0,h=q.length;v<h;v++){let p=q[v];if(p.cacheKey===E){S=p,++S.usedTimes;break}}if(S===void 0)S=new Q2($,E,B,K),q.push(S);return S}function A(B){if(--B.usedTimes===0){let E=q.indexOf(B);q[E]=q[q.length-1],q.pop(),B.destroy()}}function w(B){G.remove(B)}function b(){G.dispose()}return{getParameters:N,getProgramCacheKey:D,getUniforms:k,acquireProgram:j,releaseProgram:A,releaseShaderCache:w,programs:q,dispose:b}}function Y2(){let $=new WeakMap;function J(Y){return $.has(Y)}function Z(Y){let W=$.get(Y);if(W===void 0)W={},$.set(Y,W);return W}function Q(Y){$.delete(Y)}function X(Y,W,G){$.get(Y)[W]=G}function K(){$=new WeakMap}return{has:J,get:Z,remove:Q,update:X,dispose:K}}function W2($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.material.id!==J.material.id)return $.material.id-J.material.id;else if($.z!==J.z)return $.z-J.z;else return $.id-J.id}function WJ($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.z!==J.z)return J.z-$.z;else return $.id-J.id}function GJ(){let $=[],J=0,Z=[],Q=[],X=[];function K(){J=0,Z.length=0,Q.length=0,X.length=0}function Y(U,V,F,M,z,N){let D=$[J];if(D===void 0)D={id:U.id,object:U,geometry:V,material:F,groupOrder:M,renderOrder:U.renderOrder,z,group:N},$[J]=D;else D.id=U.id,D.object=U,D.geometry=V,D.material=F,D.groupOrder=M,D.renderOrder=U.renderOrder,D.z=z,D.group=N;return J++,D}function W(U,V,F,M,z,N){let D=Y(U,V,F,M,z,N);if(F.transmission>0)Q.push(D);else if(F.transparent===!0)X.push(D);else Z.push(D)}function G(U,V,F,M,z,N){let D=Y(U,V,F,M,z,N);if(F.transmission>0)Q.unshift(D);else if(F.transparent===!0)X.unshift(D);else Z.unshift(D)}function H(U,V){if(Z.length>1)Z.sort(U||W2);if(Q.length>1)Q.sort(V||WJ);if(X.length>1)X.sort(V||WJ)}function q(){for(let U=J,V=$.length;U<V;U++){let F=$[U];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Z,transmissive:Q,transparent:X,init:K,push:W,unshift:G,finish:q,sort:H}}function G2(){let $=new WeakMap;function J(Q,X){let K=$.get(Q),Y;if(K===void 0)Y=new GJ,$.set(Q,[Y]);else if(X>=K.length)Y=new GJ,K.push(Y);else Y=K[X];return Y}function Z(){$=new WeakMap}return{get:J,dispose:Z}}function H2(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Z;switch(J.type){case"DirectionalLight":Z={direction:new _,color:new R0};break;case"SpotLight":Z={position:new _,direction:new _,color:new R0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new _,color:new R0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new _,skyColor:new R0,groundColor:new R0};break;case"RectAreaLight":Z={color:new R0,position:new _,halfWidth:new _,halfHeight:new _};break}return $[J.id]=Z,Z}}}function q2(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Z;switch(J.type){case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i,shadowCameraNear:1,shadowCameraFar:1000};break}return $[J.id]=Z,Z}}}var U2=0;function V2($,J){return(J.castShadow?2:0)-($.castShadow?2:0)+(J.map?1:0)-($.map?1:0)}function F2($){let J=new H2,Z=q2(),Q={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)Q.probe.push(new _);let X=new _,K=new t0,Y=new t0;function W(H){let q=0,U=0,V=0;for(let B=0;B<9;B++)Q.probe[B].set(0,0,0);let F=0,M=0,z=0,N=0,D=0,L=0,R=0,k=0,j=0,A=0,w=0;H.sort(V2);for(let B=0,E=H.length;B<E;B++){let S=H[B],v=S.color,h=S.intensity,p=S.distance,l=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)q+=v.r*h,U+=v.g*h,V+=v.b*h;else if(S.isLightProbe){for(let d=0;d<9;d++)Q.probe[d].addScaledVector(S.sh.coefficients[d],h);w++}else if(S.isDirectionalLight){let d=J.get(S);if(d.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let r=S.shadow,g=Z.get(S);g.shadowIntensity=r.intensity,g.shadowBias=r.bias,g.shadowNormalBias=r.normalBias,g.shadowRadius=r.radius,g.shadowMapSize=r.mapSize,Q.directionalShadow[F]=g,Q.directionalShadowMap[F]=l,Q.directionalShadowMatrix[F]=S.shadow.matrix,L++}Q.directional[F]=d,F++}else if(S.isSpotLight){let d=J.get(S);d.position.setFromMatrixPosition(S.matrixWorld),d.color.copy(v).multiplyScalar(h),d.distance=p,d.coneCos=Math.cos(S.angle),d.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),d.decay=S.decay,Q.spot[z]=d;let r=S.shadow;if(S.map){if(Q.spotLightMap[j]=S.map,j++,r.updateMatrices(S),S.castShadow)A++}if(Q.spotLightMatrix[z]=r.matrix,S.castShadow){let g=Z.get(S);g.shadowIntensity=r.intensity,g.shadowBias=r.bias,g.shadowNormalBias=r.normalBias,g.shadowRadius=r.radius,g.shadowMapSize=r.mapSize,Q.spotShadow[z]=g,Q.spotShadowMap[z]=l,k++}z++}else if(S.isRectAreaLight){let d=J.get(S);d.color.copy(v).multiplyScalar(h),d.halfWidth.set(S.width*0.5,0,0),d.halfHeight.set(0,S.height*0.5,0),Q.rectArea[N]=d,N++}else if(S.isPointLight){let d=J.get(S);if(d.color.copy(S.color).multiplyScalar(S.intensity),d.distance=S.distance,d.decay=S.decay,S.castShadow){let r=S.shadow,g=Z.get(S);g.shadowIntensity=r.intensity,g.shadowBias=r.bias,g.shadowNormalBias=r.normalBias,g.shadowRadius=r.radius,g.shadowMapSize=r.mapSize,g.shadowCameraNear=r.camera.near,g.shadowCameraFar=r.camera.far,Q.pointShadow[M]=g,Q.pointShadowMap[M]=l,Q.pointShadowMatrix[M]=S.shadow.matrix,R++}Q.point[M]=d,M++}else if(S.isHemisphereLight){let d=J.get(S);d.skyColor.copy(S.color).multiplyScalar(h),d.groundColor.copy(S.groundColor).multiplyScalar(h),Q.hemi[D]=d,D++}}if(N>0)if($.has("OES_texture_float_linear")===!0)Q.rectAreaLTC1=U0.LTC_FLOAT_1,Q.rectAreaLTC2=U0.LTC_FLOAT_2;else Q.rectAreaLTC1=U0.LTC_HALF_1,Q.rectAreaLTC2=U0.LTC_HALF_2;Q.ambient[0]=q,Q.ambient[1]=U,Q.ambient[2]=V;let b=Q.hash;if(b.directionalLength!==F||b.pointLength!==M||b.spotLength!==z||b.rectAreaLength!==N||b.hemiLength!==D||b.numDirectionalShadows!==L||b.numPointShadows!==R||b.numSpotShadows!==k||b.numSpotMaps!==j||b.numLightProbes!==w)Q.directional.length=F,Q.spot.length=z,Q.rectArea.length=N,Q.point.length=M,Q.hemi.length=D,Q.directionalShadow.length=L,Q.directionalShadowMap.length=L,Q.pointShadow.length=R,Q.pointShadowMap.length=R,Q.spotShadow.length=k,Q.spotShadowMap.length=k,Q.directionalShadowMatrix.length=L,Q.pointShadowMatrix.length=R,Q.spotLightMatrix.length=k+j-A,Q.spotLightMap.length=j,Q.numSpotLightShadowsWithMaps=A,Q.numLightProbes=w,b.directionalLength=F,b.pointLength=M,b.spotLength=z,b.rectAreaLength=N,b.hemiLength=D,b.numDirectionalShadows=L,b.numPointShadows=R,b.numSpotShadows=k,b.numSpotMaps=j,b.numLightProbes=w,Q.version=U2++}function G(H,q){let U=0,V=0,F=0,M=0,z=0,N=q.matrixWorldInverse;for(let D=0,L=H.length;D<L;D++){let R=H[D];if(R.isDirectionalLight){let k=Q.directional[U];k.direction.setFromMatrixPosition(R.matrixWorld),X.setFromMatrixPosition(R.target.matrixWorld),k.direction.sub(X),k.direction.transformDirection(N),U++}else if(R.isSpotLight){let k=Q.spot[F];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(N),k.direction.setFromMatrixPosition(R.matrixWorld),X.setFromMatrixPosition(R.target.matrixWorld),k.direction.sub(X),k.direction.transformDirection(N),F++}else if(R.isRectAreaLight){let k=Q.rectArea[M];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(N),Y.identity(),K.copy(R.matrixWorld),K.premultiply(N),Y.extractRotation(K),k.halfWidth.set(R.width*0.5,0,0),k.halfHeight.set(0,R.height*0.5,0),k.halfWidth.applyMatrix4(Y),k.halfHeight.applyMatrix4(Y),M++}else if(R.isPointLight){let k=Q.point[V];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(N),V++}else if(R.isHemisphereLight){let k=Q.hemi[z];k.direction.setFromMatrixPosition(R.matrixWorld),k.direction.transformDirection(N),z++}}}return{setup:W,setupView:G,state:Q}}function HJ($){let J=new F2($),Z=[],Q=[];function X(q){H.camera=q,Z.length=0,Q.length=0}function K(q){Z.push(q)}function Y(q){Q.push(q)}function W(){J.setup(Z)}function G(q){J.setupView(Z,q)}let H={lightsArray:Z,shadowsArray:Q,camera:null,lights:J,transmissionRenderTarget:{}};return{init:X,state:H,setupLights:W,setupLightsView:G,pushLight:K,pushShadow:Y}}function N2($){let J=new WeakMap;function Z(X,K=0){let Y=J.get(X),W;if(Y===void 0)W=new HJ($),J.set(X,[W]);else if(K>=Y.length)W=new HJ($),Y.push(W);else W=Y[K];return W}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}class ZZ extends y6{static get type(){return"MeshDepthMaterial"}constructor($){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues($)}copy($){return super.copy($),this.depthPacking=$.depthPacking,this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this}}class QZ extends y6{static get type(){return"MeshDistanceMaterial"}constructor($){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues($)}copy($){return super.copy($),this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M2=`uniform sampler2D shadow_pass;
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
}`;function z2($,J,Z){let Q=new y7,X=new i,K=new i,Y=new r0,W=new ZZ({depthPacking:3201}),G=new QZ,H={},q=Z.maxTextureSize,U={[0]:1,[1]:0,[2]:2},V=new U1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i},radius:{value:4}},vertexShader:D2,fragmentShader:M2}),F=V.clone();F.defines.HORIZONTAL_PASS=1;let M=new V1;M.setAttribute("position",new j1(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new j0(M,V),N=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let D=this.type;this.render=function(A,w,b){if(N.enabled===!1)return;if(N.autoUpdate===!1&&N.needsUpdate===!1)return;if(A.length===0)return;let B=$.getRenderTarget(),E=$.getActiveCubeFace(),S=$.getActiveMipmapLevel(),v=$.state;v.setBlending(0),v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let h=D!==3&&this.type===3,p=D===3&&this.type!==3;for(let l=0,d=A.length;l<d;l++){let r=A[l],g=r.shadow;if(g===void 0){console.warn("THREE.WebGLShadowMap:",r,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;X.copy(g.mapSize);let q0=g.getFrameExtents();if(X.multiply(q0),K.copy(g.mapSize),X.x>q||X.y>q){if(X.x>q)K.x=Math.floor(q/q0.x),X.x=K.x*q0.x,g.mapSize.x=K.x;if(X.y>q)K.y=Math.floor(q/q0.y),X.y=K.y*q0.y,g.mapSize.y=K.y}if(g.map===null||h===!0||p===!0){let A0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(g.map!==null)g.map.dispose();g.map=new f1(X.x,X.y,A0),g.map.texture.name=r.name+".shadowMap",g.camera.updateProjectionMatrix()}$.setRenderTarget(g.map),$.clear();let H0=g.getViewportCount();for(let A0=0;A0<H0;A0++){let x0=g.getViewport(A0);Y.set(K.x*x0.x,K.y*x0.y,K.x*x0.z,K.y*x0.w),v.viewport(Y),g.updateMatrices(r,A0),Q=g.getFrustum(),k(w,b,g.camera,r,this.type)}if(g.isPointLightShadow!==!0&&this.type===3)L(g,b);g.needsUpdate=!1}D=this.type,N.needsUpdate=!1,$.setRenderTarget(B,E,S)};function L(A,w){let b=J.update(z);if(V.defines.VSM_SAMPLES!==A.blurSamples)V.defines.VSM_SAMPLES=A.blurSamples,F.defines.VSM_SAMPLES=A.blurSamples,V.needsUpdate=!0,F.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new f1(X.x,X.y);V.uniforms.shadow_pass.value=A.map.texture,V.uniforms.resolution.value=A.mapSize,V.uniforms.radius.value=A.radius,$.setRenderTarget(A.mapPass),$.clear(),$.renderBufferDirect(w,null,b,V,z,null),F.uniforms.shadow_pass.value=A.mapPass.texture,F.uniforms.resolution.value=A.mapSize,F.uniforms.radius.value=A.radius,$.setRenderTarget(A.map),$.clear(),$.renderBufferDirect(w,null,b,F,z,null)}function R(A,w,b,B){let E=null,S=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)E=S;else if(E=b.isPointLight===!0?G:W,$.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let v=E.uuid,h=w.uuid,p=H[v];if(p===void 0)p={},H[v]=p;let l=p[h];if(l===void 0)l=E.clone(),p[h]=l,w.addEventListener("dispose",j);E=l}if(E.visible=w.visible,E.wireframe=w.wireframe,B===3)E.side=w.shadowSide!==null?w.shadowSide:w.side;else E.side=w.shadowSide!==null?w.shadowSide:U[w.side];if(E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let v=$.properties.get(E);v.light=b}return E}function k(A,w,b,B,E){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&E===3)&&(!A.frustumCulled||Q.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let h=J.update(A),p=A.material;if(Array.isArray(p)){let l=h.groups;for(let d=0,r=l.length;d<r;d++){let g=l[d],q0=p[g.materialIndex];if(q0&&q0.visible){let H0=R(A,q0,B,E);A.onBeforeShadow($,A,w,b,h,H0,g),$.renderBufferDirect(b,null,h,H0,A,g),A.onAfterShadow($,A,w,b,h,H0,g)}}}else if(p.visible){let l=R(A,p,B,E);A.onBeforeShadow($,A,w,b,h,l,null),$.renderBufferDirect(b,null,h,l,A,null),A.onAfterShadow($,A,w,b,h,l,null)}}}let v=A.children;for(let h=0,p=v.length;h<p;h++)k(v[h],w,b,B,E)}function j(A){A.target.removeEventListener("dispose",j);for(let b in H){let B=H[b],E=A.target.uuid;if(E in B)B[E].dispose(),delete B[E]}}}var R2={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function O2($,J){function Z(){let P=!1,K0=new r0,s=null,t=new r0(0,0,0,0);return{setMask:function(z0){if(s!==z0&&!P)$.colorMask(z0,z0,z0,z0),s=z0},setLocked:function(z0){P=z0},setClear:function(z0,N0,d0,R1,T1){if(T1===!0)z0*=R1,N0*=R1,d0*=R1;if(K0.set(z0,N0,d0,R1),t.equals(K0)===!1)$.clearColor(z0,N0,d0,R1),t.copy(K0)},reset:function(){P=!1,s=null,t.set(-1,0,0,0)}}}function Q(){let P=!1,K0=!1,s=null,t=null,z0=null;return{setReversed:function(N0){if(K0!==N0){let d0=J.get("EXT_clip_control");if(K0)d0.clipControlEXT(d0.LOWER_LEFT_EXT,d0.ZERO_TO_ONE_EXT);else d0.clipControlEXT(d0.LOWER_LEFT_EXT,d0.NEGATIVE_ONE_TO_ONE_EXT);let R1=z0;z0=null,this.setClear(R1)}K0=N0},getReversed:function(){return K0},setTest:function(N0){if(N0)G0($.DEPTH_TEST);else y0($.DEPTH_TEST)},setMask:function(N0){if(s!==N0&&!P)$.depthMask(N0),s=N0},setFunc:function(N0){if(K0)N0=R2[N0];if(t!==N0){switch(N0){case 0:$.depthFunc($.NEVER);break;case 1:$.depthFunc($.ALWAYS);break;case 2:$.depthFunc($.LESS);break;case 3:$.depthFunc($.LEQUAL);break;case 4:$.depthFunc($.EQUAL);break;case 5:$.depthFunc($.GEQUAL);break;case 6:$.depthFunc($.GREATER);break;case 7:$.depthFunc($.NOTEQUAL);break;default:$.depthFunc($.LEQUAL)}t=N0}},setLocked:function(N0){P=N0},setClear:function(N0){if(z0!==N0){if(K0)N0=1-N0;$.clearDepth(N0),z0=N0}},reset:function(){P=!1,s=null,t=null,z0=null,K0=!1}}}function X(){let P=!1,K0=null,s=null,t=null,z0=null,N0=null,d0=null,R1=null,T1=null;return{setTest:function(Q1){if(!P)if(Q1)G0($.STENCIL_TEST);else y0($.STENCIL_TEST)},setMask:function(Q1){if(K0!==Q1&&!P)$.stencilMask(Q1),K0=Q1},setFunc:function(Q1,k6,M6){if(s!==Q1||t!==k6||z0!==M6)$.stencilFunc(Q1,k6,M6),s=Q1,t=k6,z0=M6},setOp:function(Q1,k6,M6){if(N0!==Q1||d0!==k6||R1!==M6)$.stencilOp(Q1,k6,M6),N0=Q1,d0=k6,R1=M6},setLocked:function(Q1){P=Q1},setClear:function(Q1){if(T1!==Q1)$.clearStencil(Q1),T1=Q1},reset:function(){P=!1,K0=null,s=null,t=null,z0=null,N0=null,d0=null,R1=null,T1=null}}}let K=new Z,Y=new Q,W=new X,G=new WeakMap,H=new WeakMap,q={},U={},V=new WeakMap,F=[],M=null,z=!1,N=null,D=null,L=null,R=null,k=null,j=null,A=null,w=new R0(0,0,0),b=0,B=!1,E=null,S=null,v=null,h=null,p=null,l=$.getParameter($.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,r=0,g=$.getParameter($.VERSION);if(g.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(g)[1]),d=r>=1;else if(g.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),d=r>=2;let q0=null,H0={},A0=$.getParameter($.SCISSOR_BOX),x0=$.getParameter($.VIEWPORT),n=new r0().fromArray(A0),$0=new r0().fromArray(x0);function k0(P,K0,s,t){let z0=new Uint8Array(4),N0=$.createTexture();$.bindTexture(P,N0),$.texParameteri(P,$.TEXTURE_MIN_FILTER,$.NEAREST),$.texParameteri(P,$.TEXTURE_MAG_FILTER,$.NEAREST);for(let d0=0;d0<s;d0++)if(P===$.TEXTURE_3D||P===$.TEXTURE_2D_ARRAY)$.texImage3D(K0,0,$.RGBA,1,1,t,0,$.RGBA,$.UNSIGNED_BYTE,z0);else $.texImage2D(K0+d0,0,$.RGBA,1,1,0,$.RGBA,$.UNSIGNED_BYTE,z0);return N0}let O0={};O0[$.TEXTURE_2D]=k0($.TEXTURE_2D,$.TEXTURE_2D,1),O0[$.TEXTURE_CUBE_MAP]=k0($.TEXTURE_CUBE_MAP,$.TEXTURE_CUBE_MAP_POSITIVE_X,6),O0[$.TEXTURE_2D_ARRAY]=k0($.TEXTURE_2D_ARRAY,$.TEXTURE_2D_ARRAY,1,1),O0[$.TEXTURE_3D]=k0($.TEXTURE_3D,$.TEXTURE_3D,1,1),K.setClear(0,0,0,1),Y.setClear(1),W.setClear(0),G0($.DEPTH_TEST),Y.setFunc(3),L0(!1),J0(1),G0($.CULL_FACE),B0(0);function G0(P){if(q[P]!==!0)$.enable(P),q[P]=!0}function y0(P){if(q[P]!==!1)$.disable(P),q[P]=!1}function h0(P,K0){if(U[P]!==K0){if($.bindFramebuffer(P,K0),U[P]=K0,P===$.DRAW_FRAMEBUFFER)U[$.FRAMEBUFFER]=K0;if(P===$.FRAMEBUFFER)U[$.DRAW_FRAMEBUFFER]=K0;return!0}return!1}function b0(P,K0){let s=F,t=!1;if(P){if(s=V.get(K0),s===void 0)s=[],V.set(K0,s);let z0=P.textures;if(s.length!==z0.length||s[0]!==$.COLOR_ATTACHMENT0){for(let N0=0,d0=z0.length;N0<d0;N0++)s[N0]=$.COLOR_ATTACHMENT0+N0;s.length=z0.length,t=!0}}else if(s[0]!==$.BACK)s[0]=$.BACK,t=!0;if(t)$.drawBuffers(s)}function a(P){if(M!==P)return $.useProgram(P),M=P,!0;return!1}let Q0={[100]:$.FUNC_ADD,[101]:$.FUNC_SUBTRACT,[102]:$.FUNC_REVERSE_SUBTRACT};Q0[103]=$.MIN,Q0[104]=$.MAX;let T={[200]:$.ZERO,[201]:$.ONE,[202]:$.SRC_COLOR,[204]:$.SRC_ALPHA,[210]:$.SRC_ALPHA_SATURATE,[208]:$.DST_COLOR,[206]:$.DST_ALPHA,[203]:$.ONE_MINUS_SRC_COLOR,[205]:$.ONE_MINUS_SRC_ALPHA,[209]:$.ONE_MINUS_DST_COLOR,[207]:$.ONE_MINUS_DST_ALPHA,[211]:$.CONSTANT_COLOR,[212]:$.ONE_MINUS_CONSTANT_COLOR,[213]:$.CONSTANT_ALPHA,[214]:$.ONE_MINUS_CONSTANT_ALPHA};function B0(P,K0,s,t,z0,N0,d0,R1,T1,Q1){if(P===0){if(z===!0)y0($.BLEND),z=!1;return}if(z===!1)G0($.BLEND),z=!0;if(P!==5){if(P!==N||Q1!==B){if(D!==100||k!==100)$.blendEquation($.FUNC_ADD),D=100,k=100;if(Q1)switch(P){case 1:$.blendFuncSeparate($.ONE,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.ONE,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFuncSeparate($.ZERO,$.SRC_COLOR,$.ZERO,$.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case 1:$.blendFuncSeparate($.SRC_ALPHA,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.SRC_ALPHA,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFunc($.ZERO,$.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}L=null,R=null,j=null,A=null,w.set(0,0,0),b=0,N=P,B=Q1}return}if(z0=z0||K0,N0=N0||s,d0=d0||t,K0!==D||z0!==k)$.blendEquationSeparate(Q0[K0],Q0[z0]),D=K0,k=z0;if(s!==L||t!==R||N0!==j||d0!==A)$.blendFuncSeparate(T[s],T[t],T[N0],T[d0]),L=s,R=t,j=N0,A=d0;if(R1.equals(w)===!1||T1!==b)$.blendColor(R1.r,R1.g,R1.b,T1),w.copy(R1),b=T1;N=P,B=!1}function X0(P,K0){P.side===2?y0($.CULL_FACE):G0($.CULL_FACE);let s=P.side===1;if(K0)s=!s;L0(s),P.blending===1&&P.transparent===!1?B0(0):B0(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),Y.setFunc(P.depthFunc),Y.setTest(P.depthTest),Y.setMask(P.depthWrite),K.setMask(P.colorWrite);let t=P.stencilWrite;if(W.setTest(t),t)W.setMask(P.stencilWriteMask),W.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),W.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);M0(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?G0($.SAMPLE_ALPHA_TO_COVERAGE):y0($.SAMPLE_ALPHA_TO_COVERAGE)}function L0(P){if(E!==P){if(P)$.frontFace($.CW);else $.frontFace($.CCW);E=P}}function J0(P){if(P!==0){if(G0($.CULL_FACE),P!==S)if(P===1)$.cullFace($.BACK);else if(P===2)$.cullFace($.FRONT);else $.cullFace($.FRONT_AND_BACK)}else y0($.CULL_FACE);S=P}function v0(P){if(P!==v){if(d)$.lineWidth(P);v=P}}function M0(P,K0,s){if(P){if(G0($.POLYGON_OFFSET_FILL),h!==K0||p!==s)$.polygonOffset(K0,s),h=K0,p=s}else y0($.POLYGON_OFFSET_FILL)}function _0(P){if(P)G0($.SCISSOR_TEST);else y0($.SCISSOR_TEST)}function I(P){if(P===void 0)P=$.TEXTURE0+l-1;if(q0!==P)$.activeTexture(P),q0=P}function O(P,K0,s){if(s===void 0)if(q0===null)s=$.TEXTURE0+l-1;else s=q0;let t=H0[s];if(t===void 0)t={type:void 0,texture:void 0},H0[s]=t;if(t.type!==P||t.texture!==K0){if(q0!==s)$.activeTexture(s),q0=s;$.bindTexture(P,K0||O0[P]),t.type=P,t.texture=K0}}function f(){let P=H0[q0];if(P!==void 0&&P.type!==void 0)$.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function o(){try{$.compressedTexImage2D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function e(){try{$.compressedTexImage3D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function c(){try{$.texSubImage2D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function P0(){try{$.texSubImage3D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function V0(){try{$.compressedTexSubImage2D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function F0(){try{$.compressedTexSubImage3D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function p0(){try{$.texStorage2D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y0(){try{$.texStorage3D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function E0(){try{$.texImage2D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function i0(){try{$.texImage3D.apply($,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function f0(P){if(n.equals(P)===!1)$.scissor(P.x,P.y,P.z,P.w),n.copy(P)}function C0(P){if($0.equals(P)===!1)$.viewport(P.x,P.y,P.z,P.w),$0.copy(P)}function m0(P,K0){let s=H.get(K0);if(s===void 0)s=new WeakMap,H.set(K0,s);let t=s.get(P);if(t===void 0)t=$.getUniformBlockIndex(K0,P.name),s.set(P,t)}function n0(P,K0){let t=H.get(K0).get(P);if(G.get(K0)!==t)$.uniformBlockBinding(K0,t,P.__bindingPointIndex),G.set(K0,t)}function D1(){$.disable($.BLEND),$.disable($.CULL_FACE),$.disable($.DEPTH_TEST),$.disable($.POLYGON_OFFSET_FILL),$.disable($.SCISSOR_TEST),$.disable($.STENCIL_TEST),$.disable($.SAMPLE_ALPHA_TO_COVERAGE),$.blendEquation($.FUNC_ADD),$.blendFunc($.ONE,$.ZERO),$.blendFuncSeparate($.ONE,$.ZERO,$.ONE,$.ZERO),$.blendColor(0,0,0,0),$.colorMask(!0,!0,!0,!0),$.clearColor(0,0,0,0),$.depthMask(!0),$.depthFunc($.LESS),Y.setReversed(!1),$.clearDepth(1),$.stencilMask(4294967295),$.stencilFunc($.ALWAYS,0,4294967295),$.stencilOp($.KEEP,$.KEEP,$.KEEP),$.clearStencil(0),$.cullFace($.BACK),$.frontFace($.CCW),$.polygonOffset(0,0),$.activeTexture($.TEXTURE0),$.bindFramebuffer($.FRAMEBUFFER,null),$.bindFramebuffer($.DRAW_FRAMEBUFFER,null),$.bindFramebuffer($.READ_FRAMEBUFFER,null),$.useProgram(null),$.lineWidth(1),$.scissor(0,0,$.canvas.width,$.canvas.height),$.viewport(0,0,$.canvas.width,$.canvas.height),q={},q0=null,H0={},U={},V=new WeakMap,F=[],M=null,z=!1,N=null,D=null,L=null,R=null,k=null,j=null,A=null,w=new R0(0,0,0),b=0,B=!1,E=null,S=null,v=null,h=null,p=null,n.set(0,0,$.canvas.width,$.canvas.height),$0.set(0,0,$.canvas.width,$.canvas.height),K.reset(),Y.reset(),W.reset()}return{buffers:{color:K,depth:Y,stencil:W},enable:G0,disable:y0,bindFramebuffer:h0,drawBuffers:b0,useProgram:a,setBlending:B0,setMaterial:X0,setFlipSided:L0,setCullFace:J0,setLineWidth:v0,setPolygonOffset:M0,setScissorTest:_0,activeTexture:I,bindTexture:O,unbindTexture:f,compressedTexImage2D:o,compressedTexImage3D:e,texImage2D:E0,texImage3D:i0,updateUBOMapping:m0,uniformBlockBinding:n0,texStorage2D:p0,texStorage3D:Y0,texSubImage2D:c,texSubImage3D:P0,compressedTexSubImage2D:V0,compressedTexSubImage3D:F0,scissor:f0,viewport:C0,reset:D1}}function qJ($,J,Z,Q){let X=E2(Q);switch(Z){case 1021:return $*J;case 1024:return $*J;case 1025:return $*J*2;case 1028:return $*J/X.components*X.byteLength;case 1029:return $*J/X.components*X.byteLength;case 1030:return $*J*2/X.components*X.byteLength;case 1031:return $*J*2/X.components*X.byteLength;case 1022:return $*J*3/X.components*X.byteLength;case 1023:return $*J*4/X.components*X.byteLength;case 1033:return $*J*4/X.components*X.byteLength;case 33776:case 33777:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 33778:case 33779:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 35841:case 35843:return Math.max($,16)*Math.max(J,8)/4;case 35840:case 35842:return Math.max($,8)*Math.max(J,8)/2;case 36196:case 37492:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 37496:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37808:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37809:return Math.floor(($+4)/5)*Math.floor((J+3)/4)*16;case 37810:return Math.floor(($+4)/5)*Math.floor((J+4)/5)*16;case 37811:return Math.floor(($+5)/6)*Math.floor((J+4)/5)*16;case 37812:return Math.floor(($+5)/6)*Math.floor((J+5)/6)*16;case 37813:return Math.floor(($+7)/8)*Math.floor((J+4)/5)*16;case 37814:return Math.floor(($+7)/8)*Math.floor((J+5)/6)*16;case 37815:return Math.floor(($+7)/8)*Math.floor((J+7)/8)*16;case 37816:return Math.floor(($+9)/10)*Math.floor((J+4)/5)*16;case 37817:return Math.floor(($+9)/10)*Math.floor((J+5)/6)*16;case 37818:return Math.floor(($+9)/10)*Math.floor((J+7)/8)*16;case 37819:return Math.floor(($+9)/10)*Math.floor((J+9)/10)*16;case 37820:return Math.floor(($+11)/12)*Math.floor((J+9)/10)*16;case 37821:return Math.floor(($+11)/12)*Math.floor((J+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil($/4)*Math.ceil(J/4)*16;case 36283:case 36284:return Math.ceil($/4)*Math.ceil(J/4)*8;case 36285:case 36286:return Math.ceil($/4)*Math.ceil(J/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function E2($){switch($){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${$}.`)}function B2($,J,Z,Q,X,K,Y){let W=J.has("WEBGL_multisampled_render_to_texture")?J.get("WEBGL_multisampled_render_to_texture"):null,G=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new i,q=new WeakMap,U,V=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function M(I,O){return F?new OffscreenCanvas(I,O):A8("canvas")}function z(I,O,f){let o=1,e=_0(I);if(e.width>f||e.height>f)o=f/Math.max(e.width,e.height);if(o<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let c=Math.floor(o*e.width),P0=Math.floor(o*e.height);if(U===void 0)U=M(c,P0);let V0=O?M(c,P0):U;return V0.width=c,V0.height=P0,V0.getContext("2d").drawImage(I,0,0,c,P0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+c+"x"+P0+")."),V0}else{if("data"in I)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return I}return I}function N(I){return I.generateMipmaps}function D(I){$.generateMipmap(I)}function L(I){if(I.isWebGLCubeRenderTarget)return $.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return $.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return $.TEXTURE_2D_ARRAY;return $.TEXTURE_2D}function R(I,O,f,o,e=!1){if(I!==null){if($[I]!==void 0)return $[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let c=O;if(O===$.RED){if(f===$.FLOAT)c=$.R32F;if(f===$.HALF_FLOAT)c=$.R16F;if(f===$.UNSIGNED_BYTE)c=$.R8}if(O===$.RED_INTEGER){if(f===$.UNSIGNED_BYTE)c=$.R8UI;if(f===$.UNSIGNED_SHORT)c=$.R16UI;if(f===$.UNSIGNED_INT)c=$.R32UI;if(f===$.BYTE)c=$.R8I;if(f===$.SHORT)c=$.R16I;if(f===$.INT)c=$.R32I}if(O===$.RG){if(f===$.FLOAT)c=$.RG32F;if(f===$.HALF_FLOAT)c=$.RG16F;if(f===$.UNSIGNED_BYTE)c=$.RG8}if(O===$.RG_INTEGER){if(f===$.UNSIGNED_BYTE)c=$.RG8UI;if(f===$.UNSIGNED_SHORT)c=$.RG16UI;if(f===$.UNSIGNED_INT)c=$.RG32UI;if(f===$.BYTE)c=$.RG8I;if(f===$.SHORT)c=$.RG16I;if(f===$.INT)c=$.RG32I}if(O===$.RGB_INTEGER){if(f===$.UNSIGNED_BYTE)c=$.RGB8UI;if(f===$.UNSIGNED_SHORT)c=$.RGB16UI;if(f===$.UNSIGNED_INT)c=$.RGB32UI;if(f===$.BYTE)c=$.RGB8I;if(f===$.SHORT)c=$.RGB16I;if(f===$.INT)c=$.RGB32I}if(O===$.RGBA_INTEGER){if(f===$.UNSIGNED_BYTE)c=$.RGBA8UI;if(f===$.UNSIGNED_SHORT)c=$.RGBA16UI;if(f===$.UNSIGNED_INT)c=$.RGBA32UI;if(f===$.BYTE)c=$.RGBA8I;if(f===$.SHORT)c=$.RGBA16I;if(f===$.INT)c=$.RGBA32I}if(O===$.RGB){if(f===$.UNSIGNED_INT_5_9_9_9_REV)c=$.RGB9_E5}if(O===$.RGBA){let P0=e?"linear":o0.getTransfer(o);if(f===$.FLOAT)c=$.RGBA32F;if(f===$.HALF_FLOAT)c=$.RGBA16F;if(f===$.UNSIGNED_BYTE)c=P0==="srgb"?$.SRGB8_ALPHA8:$.RGBA8;if(f===$.UNSIGNED_SHORT_4_4_4_4)c=$.RGBA4;if(f===$.UNSIGNED_SHORT_5_5_5_1)c=$.RGB5_A1}if(c===$.R16F||c===$.R32F||c===$.RG16F||c===$.RG32F||c===$.RGBA16F||c===$.RGBA32F)J.get("EXT_color_buffer_float");return c}function k(I,O){let f;if(I){if(O===null||O===1014||O===1020)f=$.DEPTH24_STENCIL8;else if(O===1015)f=$.DEPTH32F_STENCIL8;else if(O===1012)f=$.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(O===null||O===1014||O===1020)f=$.DEPTH_COMPONENT24;else if(O===1015)f=$.DEPTH_COMPONENT32F;else if(O===1012)f=$.DEPTH_COMPONENT16;return f}function j(I,O){if(N(I)===!0||I.isFramebufferTexture&&I.minFilter!==1003&&I.minFilter!==1006)return Math.log2(Math.max(O.width,O.height))+1;else if(I.mipmaps!==void 0&&I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return O.mipmaps.length;else return 1}function A(I){let O=I.target;if(O.removeEventListener("dispose",A),b(O),O.isVideoTexture)q.delete(O)}function w(I){let O=I.target;O.removeEventListener("dispose",w),E(O)}function b(I){let O=Q.get(I);if(O.__webglInit===void 0)return;let f=I.source,o=V.get(f);if(o){let e=o[O.__cacheKey];if(e.usedTimes--,e.usedTimes===0)B(I);if(Object.keys(o).length===0)V.delete(f)}Q.remove(I)}function B(I){let O=Q.get(I);$.deleteTexture(O.__webglTexture);let f=I.source,o=V.get(f);delete o[O.__cacheKey],Y.memory.textures--}function E(I){let O=Q.get(I);if(I.depthTexture)I.depthTexture.dispose(),Q.remove(I.depthTexture);if(I.isWebGLCubeRenderTarget)for(let o=0;o<6;o++){if(Array.isArray(O.__webglFramebuffer[o]))for(let e=0;e<O.__webglFramebuffer[o].length;e++)$.deleteFramebuffer(O.__webglFramebuffer[o][e]);else $.deleteFramebuffer(O.__webglFramebuffer[o]);if(O.__webglDepthbuffer)$.deleteRenderbuffer(O.__webglDepthbuffer[o])}else{if(Array.isArray(O.__webglFramebuffer))for(let o=0;o<O.__webglFramebuffer.length;o++)$.deleteFramebuffer(O.__webglFramebuffer[o]);else $.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer)$.deleteRenderbuffer(O.__webglDepthbuffer);if(O.__webglMultisampledFramebuffer)$.deleteFramebuffer(O.__webglMultisampledFramebuffer);if(O.__webglColorRenderbuffer){for(let o=0;o<O.__webglColorRenderbuffer.length;o++)if(O.__webglColorRenderbuffer[o])$.deleteRenderbuffer(O.__webglColorRenderbuffer[o])}if(O.__webglDepthRenderbuffer)$.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let f=I.textures;for(let o=0,e=f.length;o<e;o++){let c=Q.get(f[o]);if(c.__webglTexture)$.deleteTexture(c.__webglTexture),Y.memory.textures--;Q.remove(f[o])}Q.remove(I)}let S=0;function v(){S=0}function h(){let I=S;if(I>=X.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+X.maxTextures);return S+=1,I}function p(I){let O=[];return O.push(I.wrapS),O.push(I.wrapT),O.push(I.wrapR||0),O.push(I.magFilter),O.push(I.minFilter),O.push(I.anisotropy),O.push(I.internalFormat),O.push(I.format),O.push(I.type),O.push(I.generateMipmaps),O.push(I.premultiplyAlpha),O.push(I.flipY),O.push(I.unpackAlignment),O.push(I.colorSpace),O.join()}function l(I,O){let f=Q.get(I);if(I.isVideoTexture)v0(I);if(I.isRenderTargetTexture===!1&&I.version>0&&f.__version!==I.version){let o=I.image;if(o===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(o.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$0(f,I,O);return}}Z.bindTexture($.TEXTURE_2D,f.__webglTexture,$.TEXTURE0+O)}function d(I,O){let f=Q.get(I);if(I.version>0&&f.__version!==I.version){$0(f,I,O);return}Z.bindTexture($.TEXTURE_2D_ARRAY,f.__webglTexture,$.TEXTURE0+O)}function r(I,O){let f=Q.get(I);if(I.version>0&&f.__version!==I.version){$0(f,I,O);return}Z.bindTexture($.TEXTURE_3D,f.__webglTexture,$.TEXTURE0+O)}function g(I,O){let f=Q.get(I);if(I.version>0&&f.__version!==I.version){k0(f,I,O);return}Z.bindTexture($.TEXTURE_CUBE_MAP,f.__webglTexture,$.TEXTURE0+O)}let q0={[1000]:$.REPEAT,[1001]:$.CLAMP_TO_EDGE,[1002]:$.MIRRORED_REPEAT},H0={[1003]:$.NEAREST,[1004]:$.NEAREST_MIPMAP_NEAREST,[1005]:$.NEAREST_MIPMAP_LINEAR,[1006]:$.LINEAR,[1007]:$.LINEAR_MIPMAP_NEAREST,[1008]:$.LINEAR_MIPMAP_LINEAR},A0={[512]:$.NEVER,[519]:$.ALWAYS,[513]:$.LESS,[515]:$.LEQUAL,[514]:$.EQUAL,[518]:$.GEQUAL,[516]:$.GREATER,[517]:$.NOTEQUAL};function x0(I,O){if(O.type===1015&&J.has("OES_texture_float_linear")===!1&&(O.magFilter===1006||O.magFilter===1007||O.magFilter===1005||O.magFilter===1008||O.minFilter===1006||O.minFilter===1007||O.minFilter===1005||O.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if($.texParameteri(I,$.TEXTURE_WRAP_S,q0[O.wrapS]),$.texParameteri(I,$.TEXTURE_WRAP_T,q0[O.wrapT]),I===$.TEXTURE_3D||I===$.TEXTURE_2D_ARRAY)$.texParameteri(I,$.TEXTURE_WRAP_R,q0[O.wrapR]);if($.texParameteri(I,$.TEXTURE_MAG_FILTER,H0[O.magFilter]),$.texParameteri(I,$.TEXTURE_MIN_FILTER,H0[O.minFilter]),O.compareFunction)$.texParameteri(I,$.TEXTURE_COMPARE_MODE,$.COMPARE_REF_TO_TEXTURE),$.texParameteri(I,$.TEXTURE_COMPARE_FUNC,A0[O.compareFunction]);if(J.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===1003)return;if(O.minFilter!==1005&&O.minFilter!==1008)return;if(O.type===1015&&J.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||Q.get(O).__currentAnisotropy){let f=J.get("EXT_texture_filter_anisotropic");$.texParameterf(I,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,X.getMaxAnisotropy())),Q.get(O).__currentAnisotropy=O.anisotropy}}}function n(I,O){let f=!1;if(I.__webglInit===void 0)I.__webglInit=!0,O.addEventListener("dispose",A);let o=O.source,e=V.get(o);if(e===void 0)e={},V.set(o,e);let c=p(O);if(c!==I.__cacheKey){if(e[c]===void 0)e[c]={texture:$.createTexture(),usedTimes:0},Y.memory.textures++,f=!0;e[c].usedTimes++;let P0=e[I.__cacheKey];if(P0!==void 0){if(e[I.__cacheKey].usedTimes--,P0.usedTimes===0)B(O)}I.__cacheKey=c,I.__webglTexture=e[c].texture}return f}function $0(I,O,f){let o=$.TEXTURE_2D;if(O.isDataArrayTexture||O.isCompressedArrayTexture)o=$.TEXTURE_2D_ARRAY;if(O.isData3DTexture)o=$.TEXTURE_3D;let e=n(I,O),c=O.source;Z.bindTexture(o,I.__webglTexture,$.TEXTURE0+f);let P0=Q.get(c);if(c.version!==P0.__version||e===!0){Z.activeTexture($.TEXTURE0+f);let V0=o0.getPrimaries(o0.workingColorSpace),F0=O.colorSpace===""?null:o0.getPrimaries(O.colorSpace),p0=O.colorSpace===""||V0===F0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,O.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,O.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,p0);let Y0=z(O.image,!1,X.maxTextureSize);Y0=M0(O,Y0);let E0=K.convert(O.format,O.colorSpace),i0=K.convert(O.type),f0=R(O.internalFormat,E0,i0,O.colorSpace,O.isVideoTexture);x0(o,O);let C0,m0=O.mipmaps,n0=O.isVideoTexture!==!0,D1=P0.__version===void 0||e===!0,P=c.dataReady,K0=j(O,Y0);if(O.isDepthTexture){if(f0=k(O.format===1027,O.type),D1)if(n0)Z.texStorage2D($.TEXTURE_2D,1,f0,Y0.width,Y0.height);else Z.texImage2D($.TEXTURE_2D,0,f0,Y0.width,Y0.height,0,E0,i0,null)}else if(O.isDataTexture)if(m0.length>0){if(n0&&D1)Z.texStorage2D($.TEXTURE_2D,K0,f0,m0[0].width,m0[0].height);for(let s=0,t=m0.length;s<t;s++)if(C0=m0[s],n0){if(P)Z.texSubImage2D($.TEXTURE_2D,s,0,0,C0.width,C0.height,E0,i0,C0.data)}else Z.texImage2D($.TEXTURE_2D,s,f0,C0.width,C0.height,0,E0,i0,C0.data);O.generateMipmaps=!1}else if(n0){if(D1)Z.texStorage2D($.TEXTURE_2D,K0,f0,Y0.width,Y0.height);if(P)Z.texSubImage2D($.TEXTURE_2D,0,0,0,Y0.width,Y0.height,E0,i0,Y0.data)}else Z.texImage2D($.TEXTURE_2D,0,f0,Y0.width,Y0.height,0,E0,i0,Y0.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){if(n0&&D1)Z.texStorage3D($.TEXTURE_2D_ARRAY,K0,f0,m0[0].width,m0[0].height,Y0.depth);for(let s=0,t=m0.length;s<t;s++)if(C0=m0[s],O.format!==1023)if(E0!==null)if(n0){if(P)if(O.layerUpdates.size>0){let z0=qJ(C0.width,C0.height,O.format,O.type);for(let N0 of O.layerUpdates){let d0=C0.data.subarray(N0*z0/C0.data.BYTES_PER_ELEMENT,(N0+1)*z0/C0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,N0,C0.width,C0.height,1,E0,d0)}O.clearLayerUpdates()}else Z.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,0,C0.width,C0.height,Y0.depth,E0,C0.data)}else Z.compressedTexImage3D($.TEXTURE_2D_ARRAY,s,f0,C0.width,C0.height,Y0.depth,0,C0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(P)Z.texSubImage3D($.TEXTURE_2D_ARRAY,s,0,0,0,C0.width,C0.height,Y0.depth,E0,i0,C0.data)}else Z.texImage3D($.TEXTURE_2D_ARRAY,s,f0,C0.width,C0.height,Y0.depth,0,E0,i0,C0.data)}else{if(n0&&D1)Z.texStorage2D($.TEXTURE_2D,K0,f0,m0[0].width,m0[0].height);for(let s=0,t=m0.length;s<t;s++)if(C0=m0[s],O.format!==1023)if(E0!==null)if(n0){if(P)Z.compressedTexSubImage2D($.TEXTURE_2D,s,0,0,C0.width,C0.height,E0,C0.data)}else Z.compressedTexImage2D($.TEXTURE_2D,s,f0,C0.width,C0.height,0,C0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(P)Z.texSubImage2D($.TEXTURE_2D,s,0,0,C0.width,C0.height,E0,i0,C0.data)}else Z.texImage2D($.TEXTURE_2D,s,f0,C0.width,C0.height,0,E0,i0,C0.data)}else if(O.isDataArrayTexture)if(n0){if(D1)Z.texStorage3D($.TEXTURE_2D_ARRAY,K0,f0,Y0.width,Y0.height,Y0.depth);if(P)if(O.layerUpdates.size>0){let s=qJ(Y0.width,Y0.height,O.format,O.type);for(let t of O.layerUpdates){let z0=Y0.data.subarray(t*s/Y0.data.BYTES_PER_ELEMENT,(t+1)*s/Y0.data.BYTES_PER_ELEMENT);Z.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,t,Y0.width,Y0.height,1,E0,i0,z0)}O.clearLayerUpdates()}else Z.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,0,Y0.width,Y0.height,Y0.depth,E0,i0,Y0.data)}else Z.texImage3D($.TEXTURE_2D_ARRAY,0,f0,Y0.width,Y0.height,Y0.depth,0,E0,i0,Y0.data);else if(O.isData3DTexture)if(n0){if(D1)Z.texStorage3D($.TEXTURE_3D,K0,f0,Y0.width,Y0.height,Y0.depth);if(P)Z.texSubImage3D($.TEXTURE_3D,0,0,0,0,Y0.width,Y0.height,Y0.depth,E0,i0,Y0.data)}else Z.texImage3D($.TEXTURE_3D,0,f0,Y0.width,Y0.height,Y0.depth,0,E0,i0,Y0.data);else if(O.isFramebufferTexture){if(D1)if(n0)Z.texStorage2D($.TEXTURE_2D,K0,f0,Y0.width,Y0.height);else{let{width:s,height:t}=Y0;for(let z0=0;z0<K0;z0++)Z.texImage2D($.TEXTURE_2D,z0,f0,s,t,0,E0,i0,null),s>>=1,t>>=1}}else if(m0.length>0){if(n0&&D1){let s=_0(m0[0]);Z.texStorage2D($.TEXTURE_2D,K0,f0,s.width,s.height)}for(let s=0,t=m0.length;s<t;s++)if(C0=m0[s],n0){if(P)Z.texSubImage2D($.TEXTURE_2D,s,0,0,E0,i0,C0)}else Z.texImage2D($.TEXTURE_2D,s,f0,E0,i0,C0);O.generateMipmaps=!1}else if(n0){if(D1){let s=_0(Y0);Z.texStorage2D($.TEXTURE_2D,K0,f0,s.width,s.height)}if(P)Z.texSubImage2D($.TEXTURE_2D,0,0,0,E0,i0,Y0)}else Z.texImage2D($.TEXTURE_2D,0,f0,E0,i0,Y0);if(N(O))D(o);if(P0.__version=c.version,O.onUpdate)O.onUpdate(O)}I.__version=O.version}function k0(I,O,f){if(O.image.length!==6)return;let o=n(I,O),e=O.source;Z.bindTexture($.TEXTURE_CUBE_MAP,I.__webglTexture,$.TEXTURE0+f);let c=Q.get(e);if(e.version!==c.__version||o===!0){Z.activeTexture($.TEXTURE0+f);let P0=o0.getPrimaries(o0.workingColorSpace),V0=O.colorSpace===""?null:o0.getPrimaries(O.colorSpace),F0=O.colorSpace===""||P0===V0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,O.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,O.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,F0);let p0=O.isCompressedTexture||O.image[0].isCompressedTexture,Y0=O.image[0]&&O.image[0].isDataTexture,E0=[];for(let t=0;t<6;t++){if(!p0&&!Y0)E0[t]=z(O.image[t],!0,X.maxCubemapSize);else E0[t]=Y0?O.image[t].image:O.image[t];E0[t]=M0(O,E0[t])}let i0=E0[0],f0=K.convert(O.format,O.colorSpace),C0=K.convert(O.type),m0=R(O.internalFormat,f0,C0,O.colorSpace),n0=O.isVideoTexture!==!0,D1=c.__version===void 0||o===!0,P=e.dataReady,K0=j(O,i0);x0($.TEXTURE_CUBE_MAP,O);let s;if(p0){if(n0&&D1)Z.texStorage2D($.TEXTURE_CUBE_MAP,K0,m0,i0.width,i0.height);for(let t=0;t<6;t++){s=E0[t].mipmaps;for(let z0=0;z0<s.length;z0++){let N0=s[z0];if(O.format!==1023)if(f0!==null)if(n0){if(P)Z.compressedTexSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0,0,0,N0.width,N0.height,f0,N0.data)}else Z.compressedTexImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0,m0,N0.width,N0.height,0,N0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(n0){if(P)Z.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0,0,0,N0.width,N0.height,f0,C0,N0.data)}else Z.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0,m0,N0.width,N0.height,0,f0,C0,N0.data)}}}else{if(s=O.mipmaps,n0&&D1){if(s.length>0)K0++;let t=_0(E0[0]);Z.texStorage2D($.TEXTURE_CUBE_MAP,K0,m0,t.width,t.height)}for(let t=0;t<6;t++)if(Y0){if(n0){if(P)Z.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,E0[t].width,E0[t].height,f0,C0,E0[t].data)}else Z.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,m0,E0[t].width,E0[t].height,0,f0,C0,E0[t].data);for(let z0=0;z0<s.length;z0++){let d0=s[z0].image[t].image;if(n0){if(P)Z.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0+1,0,0,d0.width,d0.height,f0,C0,d0.data)}else Z.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0+1,m0,d0.width,d0.height,0,f0,C0,d0.data)}}else{if(n0){if(P)Z.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f0,C0,E0[t])}else Z.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,m0,f0,C0,E0[t]);for(let z0=0;z0<s.length;z0++){let N0=s[z0];if(n0){if(P)Z.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0+1,0,0,f0,C0,N0.image[t])}else Z.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+t,z0+1,m0,f0,C0,N0.image[t])}}}if(N(O))D($.TEXTURE_CUBE_MAP);if(c.__version=e.version,O.onUpdate)O.onUpdate(O)}I.__version=O.version}function O0(I,O,f,o,e,c){let P0=K.convert(f.format,f.colorSpace),V0=K.convert(f.type),F0=R(f.internalFormat,P0,V0,f.colorSpace),p0=Q.get(O),Y0=Q.get(f);if(Y0.__renderTarget=O,!p0.__hasExternalTextures){let E0=Math.max(1,O.width>>c),i0=Math.max(1,O.height>>c);if(e===$.TEXTURE_3D||e===$.TEXTURE_2D_ARRAY)Z.texImage3D(e,c,F0,E0,i0,O.depth,0,P0,V0,null);else Z.texImage2D(e,c,F0,E0,i0,0,P0,V0,null)}if(Z.bindFramebuffer($.FRAMEBUFFER,I),J0(O))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,o,e,Y0.__webglTexture,0,L0(O));else if(e===$.TEXTURE_2D||e>=$.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=$.TEXTURE_CUBE_MAP_NEGATIVE_Z)$.framebufferTexture2D($.FRAMEBUFFER,o,e,Y0.__webglTexture,c);Z.bindFramebuffer($.FRAMEBUFFER,null)}function G0(I,O,f){if($.bindRenderbuffer($.RENDERBUFFER,I),O.depthBuffer){let o=O.depthTexture,e=o&&o.isDepthTexture?o.type:null,c=k(O.stencilBuffer,e),P0=O.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,V0=L0(O);if(J0(O))W.renderbufferStorageMultisampleEXT($.RENDERBUFFER,V0,c,O.width,O.height);else if(f)$.renderbufferStorageMultisample($.RENDERBUFFER,V0,c,O.width,O.height);else $.renderbufferStorage($.RENDERBUFFER,c,O.width,O.height);$.framebufferRenderbuffer($.FRAMEBUFFER,P0,$.RENDERBUFFER,I)}else{let o=O.textures;for(let e=0;e<o.length;e++){let c=o[e],P0=K.convert(c.format,c.colorSpace),V0=K.convert(c.type),F0=R(c.internalFormat,P0,V0,c.colorSpace),p0=L0(O);if(f&&J0(O)===!1)$.renderbufferStorageMultisample($.RENDERBUFFER,p0,F0,O.width,O.height);else if(J0(O))W.renderbufferStorageMultisampleEXT($.RENDERBUFFER,p0,F0,O.width,O.height);else $.renderbufferStorage($.RENDERBUFFER,F0,O.width,O.height)}}$.bindRenderbuffer($.RENDERBUFFER,null)}function y0(I,O){if(O&&O.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer($.FRAMEBUFFER,I),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let o=Q.get(O.depthTexture);if(o.__renderTarget=O,!o.__webglTexture||O.depthTexture.image.width!==O.width||O.depthTexture.image.height!==O.height)O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0;l(O.depthTexture,0);let e=o.__webglTexture,c=L0(O);if(O.depthTexture.format===1026)if(J0(O))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,e,0,c);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,e,0);else if(O.depthTexture.format===1027)if(J0(O))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,e,0,c);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,e,0);else throw Error("Unknown depthTexture format")}function h0(I){let O=Q.get(I),f=I.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==I.depthTexture){let o=I.depthTexture;if(O.__depthDisposeCallback)O.__depthDisposeCallback();if(o){let e=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,o.removeEventListener("dispose",e)};o.addEventListener("dispose",e),O.__depthDisposeCallback=e}O.__boundDepthTexture=o}if(I.depthTexture&&!O.__autoAllocateDepthBuffer){if(f)throw Error("target.depthTexture not supported in Cube render targets");y0(O.__webglFramebuffer,I)}else if(f){O.__webglDepthbuffer=[];for(let o=0;o<6;o++)if(Z.bindFramebuffer($.FRAMEBUFFER,O.__webglFramebuffer[o]),O.__webglDepthbuffer[o]===void 0)O.__webglDepthbuffer[o]=$.createRenderbuffer(),G0(O.__webglDepthbuffer[o],I,!1);else{let e=I.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,c=O.__webglDepthbuffer[o];$.bindRenderbuffer($.RENDERBUFFER,c),$.framebufferRenderbuffer($.FRAMEBUFFER,e,$.RENDERBUFFER,c)}}else if(Z.bindFramebuffer($.FRAMEBUFFER,O.__webglFramebuffer),O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=$.createRenderbuffer(),G0(O.__webglDepthbuffer,I,!1);else{let o=I.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,e=O.__webglDepthbuffer;$.bindRenderbuffer($.RENDERBUFFER,e),$.framebufferRenderbuffer($.FRAMEBUFFER,o,$.RENDERBUFFER,e)}Z.bindFramebuffer($.FRAMEBUFFER,null)}function b0(I,O,f){let o=Q.get(I);if(O!==void 0)O0(o.__webglFramebuffer,I,I.texture,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,0);if(f!==void 0)h0(I)}function a(I){let O=I.texture,f=Q.get(I),o=Q.get(O);I.addEventListener("dispose",w);let e=I.textures,c=I.isWebGLCubeRenderTarget===!0,P0=e.length>1;if(!P0){if(o.__webglTexture===void 0)o.__webglTexture=$.createTexture();o.__version=O.version,Y.memory.textures++}if(c){f.__webglFramebuffer=[];for(let V0=0;V0<6;V0++)if(O.mipmaps&&O.mipmaps.length>0){f.__webglFramebuffer[V0]=[];for(let F0=0;F0<O.mipmaps.length;F0++)f.__webglFramebuffer[V0][F0]=$.createFramebuffer()}else f.__webglFramebuffer[V0]=$.createFramebuffer()}else{if(O.mipmaps&&O.mipmaps.length>0){f.__webglFramebuffer=[];for(let V0=0;V0<O.mipmaps.length;V0++)f.__webglFramebuffer[V0]=$.createFramebuffer()}else f.__webglFramebuffer=$.createFramebuffer();if(P0)for(let V0=0,F0=e.length;V0<F0;V0++){let p0=Q.get(e[V0]);if(p0.__webglTexture===void 0)p0.__webglTexture=$.createTexture(),Y.memory.textures++}if(I.samples>0&&J0(I)===!1){f.__webglMultisampledFramebuffer=$.createFramebuffer(),f.__webglColorRenderbuffer=[],Z.bindFramebuffer($.FRAMEBUFFER,f.__webglMultisampledFramebuffer);for(let V0=0;V0<e.length;V0++){let F0=e[V0];f.__webglColorRenderbuffer[V0]=$.createRenderbuffer(),$.bindRenderbuffer($.RENDERBUFFER,f.__webglColorRenderbuffer[V0]);let p0=K.convert(F0.format,F0.colorSpace),Y0=K.convert(F0.type),E0=R(F0.internalFormat,p0,Y0,F0.colorSpace,I.isXRRenderTarget===!0),i0=L0(I);$.renderbufferStorageMultisample($.RENDERBUFFER,i0,E0,I.width,I.height),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+V0,$.RENDERBUFFER,f.__webglColorRenderbuffer[V0])}if($.bindRenderbuffer($.RENDERBUFFER,null),I.depthBuffer)f.__webglDepthRenderbuffer=$.createRenderbuffer(),G0(f.__webglDepthRenderbuffer,I,!0);Z.bindFramebuffer($.FRAMEBUFFER,null)}}if(c){Z.bindTexture($.TEXTURE_CUBE_MAP,o.__webglTexture),x0($.TEXTURE_CUBE_MAP,O);for(let V0=0;V0<6;V0++)if(O.mipmaps&&O.mipmaps.length>0)for(let F0=0;F0<O.mipmaps.length;F0++)O0(f.__webglFramebuffer[V0][F0],I,O,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+V0,F0);else O0(f.__webglFramebuffer[V0],I,O,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0);if(N(O))D($.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(P0){for(let V0=0,F0=e.length;V0<F0;V0++){let p0=e[V0],Y0=Q.get(p0);if(Z.bindTexture($.TEXTURE_2D,Y0.__webglTexture),x0($.TEXTURE_2D,p0),O0(f.__webglFramebuffer,I,p0,$.COLOR_ATTACHMENT0+V0,$.TEXTURE_2D,0),N(p0))D($.TEXTURE_2D)}Z.unbindTexture()}else{let V0=$.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)V0=I.isWebGL3DRenderTarget?$.TEXTURE_3D:$.TEXTURE_2D_ARRAY;if(Z.bindTexture(V0,o.__webglTexture),x0(V0,O),O.mipmaps&&O.mipmaps.length>0)for(let F0=0;F0<O.mipmaps.length;F0++)O0(f.__webglFramebuffer[F0],I,O,$.COLOR_ATTACHMENT0,V0,F0);else O0(f.__webglFramebuffer,I,O,$.COLOR_ATTACHMENT0,V0,0);if(N(O))D(V0);Z.unbindTexture()}if(I.depthBuffer)h0(I)}function Q0(I){let O=I.textures;for(let f=0,o=O.length;f<o;f++){let e=O[f];if(N(e)){let c=L(I),P0=Q.get(e).__webglTexture;Z.bindTexture(c,P0),D(c),Z.unbindTexture()}}}let T=[],B0=[];function X0(I){if(I.samples>0){if(J0(I)===!1){let{textures:O,width:f,height:o}=I,e=$.COLOR_BUFFER_BIT,c=I.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,P0=Q.get(I),V0=O.length>1;if(V0)for(let F0=0;F0<O.length;F0++)Z.bindFramebuffer($.FRAMEBUFFER,P0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+F0,$.RENDERBUFFER,null),Z.bindFramebuffer($.FRAMEBUFFER,P0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+F0,$.TEXTURE_2D,null,0);Z.bindFramebuffer($.READ_FRAMEBUFFER,P0.__webglMultisampledFramebuffer),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,P0.__webglFramebuffer);for(let F0=0;F0<O.length;F0++){if(I.resolveDepthBuffer){if(I.depthBuffer)e|=$.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)e|=$.STENCIL_BUFFER_BIT}if(V0){$.framebufferRenderbuffer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.RENDERBUFFER,P0.__webglColorRenderbuffer[F0]);let p0=Q.get(O[F0]).__webglTexture;$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,p0,0)}if($.blitFramebuffer(0,0,f,o,0,0,f,o,e,$.NEAREST),G===!0){if(T.length=0,B0.length=0,T.push($.COLOR_ATTACHMENT0+F0),I.depthBuffer&&I.resolveDepthBuffer===!1)T.push(c),B0.push(c),$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,B0);$.invalidateFramebuffer($.READ_FRAMEBUFFER,T)}}if(Z.bindFramebuffer($.READ_FRAMEBUFFER,null),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,null),V0)for(let F0=0;F0<O.length;F0++){Z.bindFramebuffer($.FRAMEBUFFER,P0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+F0,$.RENDERBUFFER,P0.__webglColorRenderbuffer[F0]);let p0=Q.get(O[F0]).__webglTexture;Z.bindFramebuffer($.FRAMEBUFFER,P0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+F0,$.TEXTURE_2D,p0,0)}Z.bindFramebuffer($.DRAW_FRAMEBUFFER,P0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&G){let O=I.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT;$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,[O])}}}function L0(I){return Math.min(X.maxSamples,I.samples)}function J0(I){let O=Q.get(I);return I.samples>0&&J.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function v0(I){let O=Y.render.frame;if(q.get(I)!==O)q.set(I,O),I.update()}function M0(I,O){let{colorSpace:f,format:o,type:e}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return O;if(f!=="srgb-linear"&&f!=="")if(o0.getTransfer(f)==="srgb"){if(o!==1023||e!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",f);return O}function _0(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)H.width=I.naturalWidth||I.width,H.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)H.width=I.displayWidth,H.height=I.displayHeight;else H.width=I.width,H.height=I.height;return H}this.allocateTextureUnit=h,this.resetTextureUnits=v,this.setTexture2D=l,this.setTexture2DArray=d,this.setTexture3D=r,this.setTextureCube=g,this.rebindTextures=b0,this.setupRenderTarget=a,this.updateRenderTargetMipmap=Q0,this.updateMultisampleRenderTarget=X0,this.setupDepthRenderbuffer=h0,this.setupFrameBufferTexture=O0,this.useMultisampledRTT=J0}function _2($,J){function Z(Q,X=""){let K,Y=o0.getTransfer(X);if(Q===1009)return $.UNSIGNED_BYTE;if(Q===1017)return $.UNSIGNED_SHORT_4_4_4_4;if(Q===1018)return $.UNSIGNED_SHORT_5_5_5_1;if(Q===35902)return $.UNSIGNED_INT_5_9_9_9_REV;if(Q===1010)return $.BYTE;if(Q===1011)return $.SHORT;if(Q===1012)return $.UNSIGNED_SHORT;if(Q===1013)return $.INT;if(Q===1014)return $.UNSIGNED_INT;if(Q===1015)return $.FLOAT;if(Q===1016)return $.HALF_FLOAT;if(Q===1021)return $.ALPHA;if(Q===1022)return $.RGB;if(Q===1023)return $.RGBA;if(Q===1024)return $.LUMINANCE;if(Q===1025)return $.LUMINANCE_ALPHA;if(Q===1026)return $.DEPTH_COMPONENT;if(Q===1027)return $.DEPTH_STENCIL;if(Q===1028)return $.RED;if(Q===1029)return $.RED_INTEGER;if(Q===1030)return $.RG;if(Q===1031)return $.RG_INTEGER;if(Q===1033)return $.RGBA_INTEGER;if(Q===33776||Q===33777||Q===33778||Q===33779)if(Y==="srgb")if(K=J.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Q===33776)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Q===33777)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Q===33778)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Q===33779)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=J.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Q===33776)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Q===33777)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Q===33778)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Q===33779)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Q===35840||Q===35841||Q===35842||Q===35843)if(K=J.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Q===35840)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Q===35841)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Q===35842)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Q===35843)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Q===36196||Q===37492||Q===37496)if(K=J.get("WEBGL_compressed_texture_etc"),K!==null){if(Q===36196||Q===37492)return Y==="srgb"?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Q===37496)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Q===37808||Q===37809||Q===37810||Q===37811||Q===37812||Q===37813||Q===37814||Q===37815||Q===37816||Q===37817||Q===37818||Q===37819||Q===37820||Q===37821)if(K=J.get("WEBGL_compressed_texture_astc"),K!==null){if(Q===37808)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Q===37809)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Q===37810)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Q===37811)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Q===37812)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Q===37813)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Q===37814)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Q===37815)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Q===37816)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Q===37817)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Q===37818)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Q===37819)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Q===37820)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Q===37821)return Y==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Q===36492||Q===36494||Q===36495)if(K=J.get("EXT_texture_compression_bptc"),K!==null){if(Q===36492)return Y==="srgb"?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Q===36494)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Q===36495)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Q===36283||Q===36284||Q===36285||Q===36286)if(K=J.get("EXT_texture_compression_rgtc"),K!==null){if(Q===36492)return K.COMPRESSED_RED_RGTC1_EXT;if(Q===36284)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Q===36285)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Q===36286)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Q===1020)return $.UNSIGNED_INT_24_8;return $[Q]!==void 0?$[Q]:null}return{convert:Z}}class XZ extends P1{constructor($=[]){super();this.isArrayCamera=!0,this.cameras=$}}class O1 extends _1{constructor(){super();this.isGroup=!0,this.type="Group"}}var C2={type:"move"};class I7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new O1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new O1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new O1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _;return this._grip}dispatchEvent($){if(this._targetRay!==null)this._targetRay.dispatchEvent($);if(this._grip!==null)this._grip.dispatchEvent($);if(this._hand!==null)this._hand.dispatchEvent($);return this}connect($){if($&&$.hand){let J=this._hand;if(J)for(let Z of $.hand.values())this._getHandJoint(J,Z)}return this.dispatchEvent({type:"connected",data:$}),this}disconnect($){if(this.dispatchEvent({type:"disconnected",data:$}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update($,J,Z){let Q=null,X=null,K=null,Y=this._targetRay,W=this._grip,G=this._hand;if($&&J.session.visibilityState!=="visible-blurred"){if(G&&$.hand){K=!0;for(let M of $.hand.values()){let z=J.getJointPose(M,Z),N=this._getHandJoint(G,M);if(z!==null)N.matrix.fromArray(z.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,N.jointRadius=z.radius;N.visible=z!==null}let H=G.joints["index-finger-tip"],q=G.joints["thumb-tip"],U=H.position.distanceTo(q.position),V=0.02,F=0.005;if(G.inputState.pinching&&U>V+F)G.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:$.handedness,target:this});else if(!G.inputState.pinching&&U<=V-F)G.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:$.handedness,target:this})}else if(W!==null&&$.gripSpace){if(X=J.getPose($.gripSpace,Z),X!==null){if(W.matrix.fromArray(X.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,X.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(X.linearVelocity);else W.hasLinearVelocity=!1;if(X.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(X.angularVelocity);else W.hasAngularVelocity=!1}}if(Y!==null){if(Q=J.getPose($.targetRaySpace,Z),Q===null&&X!==null)Q=X;if(Q!==null){if(Y.matrix.fromArray(Q.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Q.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Q.linearVelocity);else Y.hasLinearVelocity=!1;if(Q.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Q.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(C2)}}}if(Y!==null)Y.visible=Q!==null;if(W!==null)W.visible=X!==null;if(G!==null)G.visible=K!==null;return this}_getHandJoint($,J){if($.joints[J.jointName]===void 0){let Z=new O1;Z.matrixAutoUpdate=!1,Z.visible=!1,$.joints[J.jointName]=Z,$.add(Z)}return $.joints[J.jointName]}}var L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k2=`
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

}`;class KZ{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init($,J,Z){if(this.texture===null){let Q=new v1,X=$.properties.get(Q);if(X.__webglTexture=J.texture,J.depthNear!=Z.depthNear||J.depthFar!=Z.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Q}}getMesh($){if(this.texture!==null){if(this.mesh===null){let J=$.cameras[0].viewport,Z=new U1({vertexShader:L2,fragmentShader:k2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:J.z},depthHeight:{value:J.w}}});this.mesh=new j0(new r6(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YZ extends a6{constructor($,J){super();let Z=this,Q=null,X=1,K=null,Y="local-floor",W=1,G=null,H=null,q=null,U=null,V=null,F=null,M=new KZ,z=J.getContextAttributes(),N=null,D=null,L=[],R=[],k=new i,j=null,A=new P1;A.viewport=new r0;let w=new P1;w.viewport=new r0;let b=[A,w],B=new XZ,E=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(n){let $0=L[n];if($0===void 0)$0=new I7,L[n]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(n){let $0=L[n];if($0===void 0)$0=new I7,L[n]=$0;return $0.getGripSpace()},this.getHand=function(n){let $0=L[n];if($0===void 0)$0=new I7,L[n]=$0;return $0.getHandSpace()};function v(n){let $0=R.indexOf(n.inputSource);if($0===-1)return;let k0=L[$0];if(k0!==void 0)k0.update(n.inputSource,n.frame,G||K),k0.dispatchEvent({type:n.type,data:n.inputSource})}function h(){Q.removeEventListener("select",v),Q.removeEventListener("selectstart",v),Q.removeEventListener("selectend",v),Q.removeEventListener("squeeze",v),Q.removeEventListener("squeezestart",v),Q.removeEventListener("squeezeend",v),Q.removeEventListener("end",h),Q.removeEventListener("inputsourceschange",p);for(let n=0;n<L.length;n++){let $0=R[n];if($0===null)continue;R[n]=null,L[n].disconnect($0)}E=null,S=null,M.reset(),$.setRenderTarget(N),V=null,U=null,q=null,Q=null,D=null,x0.stop(),Z.isPresenting=!1,$.setPixelRatio(j),$.setSize(k.width,k.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(n){if(X=n,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(n){if(Y=n,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return G||K},this.setReferenceSpace=function(n){G=n},this.getBaseLayer=function(){return U!==null?U:V},this.getBinding=function(){return q},this.getFrame=function(){return F},this.getSession=function(){return Q},this.setSession=async function(n){if(Q=n,Q!==null){if(N=$.getRenderTarget(),Q.addEventListener("select",v),Q.addEventListener("selectstart",v),Q.addEventListener("selectend",v),Q.addEventListener("squeeze",v),Q.addEventListener("squeezestart",v),Q.addEventListener("squeezeend",v),Q.addEventListener("end",h),Q.addEventListener("inputsourceschange",p),z.xrCompatible!==!0)await J.makeXRCompatible();if(j=$.getPixelRatio(),$.getSize(k),Q.renderState.layers===void 0){let $0={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:X};V=new XRWebGLLayer(Q,J,$0),Q.updateRenderState({baseLayer:V}),$.setPixelRatio(1),$.setSize(V.framebufferWidth,V.framebufferHeight,!1),D=new f1(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:$.outputColorSpace,stencilBuffer:z.stencil})}else{let $0=null,k0=null,O0=null;if(z.depth)O0=z.stencil?J.DEPTH24_STENCIL8:J.DEPTH_COMPONENT24,$0=z.stencil?1027:1026,k0=z.stencil?1020:1014;let G0={colorFormat:J.RGBA8,depthFormat:O0,scaleFactor:X};q=new XRWebGLBinding(Q,J),U=q.createProjectionLayer(G0),Q.updateRenderState({layers:[U]}),$.setPixelRatio(1),$.setSize(U.textureWidth,U.textureHeight,!1),D=new f1(U.textureWidth,U.textureHeight,{format:1023,type:1009,depthTexture:new Z4(U.textureWidth,U.textureHeight,k0,void 0,void 0,void 0,void 0,void 0,void 0,$0),stencilBuffer:z.stencil,colorSpace:$.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:U.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(W),G=null,K=await Q.requestReferenceSpace(Y),x0.setContext(Q),x0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Q!==null)return Q.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function p(n){for(let $0=0;$0<n.removed.length;$0++){let k0=n.removed[$0],O0=R.indexOf(k0);if(O0>=0)R[O0]=null,L[O0].disconnect(k0)}for(let $0=0;$0<n.added.length;$0++){let k0=n.added[$0],O0=R.indexOf(k0);if(O0===-1){for(let y0=0;y0<L.length;y0++)if(y0>=R.length){R.push(k0),O0=y0;break}else if(R[y0]===null){R[y0]=k0,O0=y0;break}if(O0===-1)break}let G0=L[O0];if(G0)G0.connect(k0)}}let l=new _,d=new _;function r(n,$0,k0){l.setFromMatrixPosition($0.matrixWorld),d.setFromMatrixPosition(k0.matrixWorld);let O0=l.distanceTo(d),G0=$0.projectionMatrix.elements,y0=k0.projectionMatrix.elements,h0=G0[14]/(G0[10]-1),b0=G0[14]/(G0[10]+1),a=(G0[9]+1)/G0[5],Q0=(G0[9]-1)/G0[5],T=(G0[8]-1)/G0[0],B0=(y0[8]+1)/y0[0],X0=h0*T,L0=h0*B0,J0=O0/(-T+B0),v0=J0*-T;if($0.matrixWorld.decompose(n.position,n.quaternion,n.scale),n.translateX(v0),n.translateZ(J0),n.matrixWorld.compose(n.position,n.quaternion,n.scale),n.matrixWorldInverse.copy(n.matrixWorld).invert(),G0[10]===-1)n.projectionMatrix.copy($0.projectionMatrix),n.projectionMatrixInverse.copy($0.projectionMatrixInverse);else{let M0=h0+J0,_0=b0+J0,I=X0-v0,O=L0+(O0-v0),f=a*b0/_0*M0,o=Q0*b0/_0*M0;n.projectionMatrix.makePerspective(I,O,f,o,M0,_0),n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}}function g(n,$0){if($0===null)n.matrixWorld.copy(n.matrix);else n.matrixWorld.multiplyMatrices($0.matrixWorld,n.matrix);n.matrixWorldInverse.copy(n.matrixWorld).invert()}this.updateCamera=function(n){if(Q===null)return;let{near:$0,far:k0}=n;if(M.texture!==null){if(M.depthNear>0)$0=M.depthNear;if(M.depthFar>0)k0=M.depthFar}if(B.near=w.near=A.near=$0,B.far=w.far=A.far=k0,E!==B.near||S!==B.far)Q.updateRenderState({depthNear:B.near,depthFar:B.far}),E=B.near,S=B.far;A.layers.mask=n.layers.mask|2,w.layers.mask=n.layers.mask|4,B.layers.mask=A.layers.mask|w.layers.mask;let O0=n.parent,G0=B.cameras;g(B,O0);for(let y0=0;y0<G0.length;y0++)g(G0[y0],O0);if(G0.length===2)r(B,A,w);else B.projectionMatrix.copy(A.projectionMatrix);q0(n,B,O0)};function q0(n,$0,k0){if(k0===null)n.matrix.copy($0.matrixWorld);else n.matrix.copy(k0.matrixWorld),n.matrix.invert(),n.matrix.multiply($0.matrixWorld);if(n.matrix.decompose(n.position,n.quaternion,n.scale),n.updateMatrixWorld(!0),n.projectionMatrix.copy($0.projectionMatrix),n.projectionMatrixInverse.copy($0.projectionMatrixInverse),n.isPerspectiveCamera)n.fov=k8*2*Math.atan(1/n.projectionMatrix.elements[5]),n.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(U===null&&V===null)return;return W},this.setFoveation=function(n){if(W=n,U!==null)U.fixedFoveation=n;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=n},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(B)};let H0=null;function A0(n,$0){if(H=$0.getViewerPose(G||K),F=$0,H!==null){let k0=H.views;if(V!==null)$.setRenderTargetFramebuffer(D,V.framebuffer),$.setRenderTarget(D);let O0=!1;if(k0.length!==B.cameras.length)B.cameras.length=0,O0=!0;for(let y0=0;y0<k0.length;y0++){let h0=k0[y0],b0=null;if(V!==null)b0=V.getViewport(h0);else{let Q0=q.getViewSubImage(U,h0);if(b0=Q0.viewport,y0===0)$.setRenderTargetTextures(D,Q0.colorTexture,U.ignoreDepthValues?void 0:Q0.depthStencilTexture),$.setRenderTarget(D)}let a=b[y0];if(a===void 0)a=new P1,a.layers.enable(y0),a.viewport=new r0,b[y0]=a;if(a.matrix.fromArray(h0.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(h0.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(b0.x,b0.y,b0.width,b0.height),y0===0)B.matrix.copy(a.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(O0===!0)B.cameras.push(a)}let G0=Q.enabledFeatures;if(G0&&G0.includes("depth-sensing")){let y0=q.getDepthInformation(k0[0]);if(y0&&y0.isValid&&y0.texture)M.init($,y0,Q.renderState)}}for(let k0=0;k0<L.length;k0++){let O0=R[k0],G0=L[k0];if(O0!==null&&G0!==void 0)G0.update(O0,$0,G||K)}if(H0)H0(n,$0);if($0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:$0});F=null}let x0=new nJ;x0.setAnimationLoop(A0),this.setAnimationLoop=function(n){H0=n},this.dispose=function(){}}}var W5=new s1,A2=new t0;function w2($,J){function Z(N,D){if(N.matrixAutoUpdate===!0)N.updateMatrix();D.value.copy(N.matrix)}function Q(N,D){if(D.color.getRGB(N.fogColor.value,lJ($)),D.isFog)N.fogNear.value=D.near,N.fogFar.value=D.far;else if(D.isFogExp2)N.fogDensity.value=D.density}function X(N,D,L,R,k){if(D.isMeshBasicMaterial)K(N,D);else if(D.isMeshLambertMaterial)K(N,D);else if(D.isMeshToonMaterial)K(N,D),U(N,D);else if(D.isMeshPhongMaterial)K(N,D),q(N,D);else if(D.isMeshStandardMaterial){if(K(N,D),V(N,D),D.isMeshPhysicalMaterial)F(N,D,k)}else if(D.isMeshMatcapMaterial)K(N,D),M(N,D);else if(D.isMeshDepthMaterial)K(N,D);else if(D.isMeshDistanceMaterial)K(N,D),z(N,D);else if(D.isMeshNormalMaterial)K(N,D);else if(D.isLineBasicMaterial){if(Y(N,D),D.isLineDashedMaterial)W(N,D)}else if(D.isPointsMaterial)G(N,D,L,R);else if(D.isSpriteMaterial)H(N,D);else if(D.isShadowMaterial)N.color.value.copy(D.color),N.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function K(N,D){if(N.opacity.value=D.opacity,D.color)N.diffuse.value.copy(D.color);if(D.emissive)N.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)N.map.value=D.map,Z(D.map,N.mapTransform);if(D.alphaMap)N.alphaMap.value=D.alphaMap,Z(D.alphaMap,N.alphaMapTransform);if(D.bumpMap){if(N.bumpMap.value=D.bumpMap,Z(D.bumpMap,N.bumpMapTransform),N.bumpScale.value=D.bumpScale,D.side===1)N.bumpScale.value*=-1}if(D.normalMap){if(N.normalMap.value=D.normalMap,Z(D.normalMap,N.normalMapTransform),N.normalScale.value.copy(D.normalScale),D.side===1)N.normalScale.value.negate()}if(D.displacementMap)N.displacementMap.value=D.displacementMap,Z(D.displacementMap,N.displacementMapTransform),N.displacementScale.value=D.displacementScale,N.displacementBias.value=D.displacementBias;if(D.emissiveMap)N.emissiveMap.value=D.emissiveMap,Z(D.emissiveMap,N.emissiveMapTransform);if(D.specularMap)N.specularMap.value=D.specularMap,Z(D.specularMap,N.specularMapTransform);if(D.alphaTest>0)N.alphaTest.value=D.alphaTest;let L=J.get(D),R=L.envMap,k=L.envMapRotation;if(R){if(N.envMap.value=R,W5.copy(k),W5.x*=-1,W5.y*=-1,W5.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)W5.y*=-1,W5.z*=-1;N.envMapRotation.value.setFromMatrix4(A2.makeRotationFromEuler(W5)),N.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,N.reflectivity.value=D.reflectivity,N.ior.value=D.ior,N.refractionRatio.value=D.refractionRatio}if(D.lightMap)N.lightMap.value=D.lightMap,N.lightMapIntensity.value=D.lightMapIntensity,Z(D.lightMap,N.lightMapTransform);if(D.aoMap)N.aoMap.value=D.aoMap,N.aoMapIntensity.value=D.aoMapIntensity,Z(D.aoMap,N.aoMapTransform)}function Y(N,D){if(N.diffuse.value.copy(D.color),N.opacity.value=D.opacity,D.map)N.map.value=D.map,Z(D.map,N.mapTransform)}function W(N,D){N.dashSize.value=D.dashSize,N.totalSize.value=D.dashSize+D.gapSize,N.scale.value=D.scale}function G(N,D,L,R){if(N.diffuse.value.copy(D.color),N.opacity.value=D.opacity,N.size.value=D.size*L,N.scale.value=R*0.5,D.map)N.map.value=D.map,Z(D.map,N.uvTransform);if(D.alphaMap)N.alphaMap.value=D.alphaMap,Z(D.alphaMap,N.alphaMapTransform);if(D.alphaTest>0)N.alphaTest.value=D.alphaTest}function H(N,D){if(N.diffuse.value.copy(D.color),N.opacity.value=D.opacity,N.rotation.value=D.rotation,D.map)N.map.value=D.map,Z(D.map,N.mapTransform);if(D.alphaMap)N.alphaMap.value=D.alphaMap,Z(D.alphaMap,N.alphaMapTransform);if(D.alphaTest>0)N.alphaTest.value=D.alphaTest}function q(N,D){N.specular.value.copy(D.specular),N.shininess.value=Math.max(D.shininess,0.0001)}function U(N,D){if(D.gradientMap)N.gradientMap.value=D.gradientMap}function V(N,D){if(N.metalness.value=D.metalness,D.metalnessMap)N.metalnessMap.value=D.metalnessMap,Z(D.metalnessMap,N.metalnessMapTransform);if(N.roughness.value=D.roughness,D.roughnessMap)N.roughnessMap.value=D.roughnessMap,Z(D.roughnessMap,N.roughnessMapTransform);if(D.envMap)N.envMapIntensity.value=D.envMapIntensity}function F(N,D,L){if(N.ior.value=D.ior,D.sheen>0){if(N.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),N.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)N.sheenColorMap.value=D.sheenColorMap,Z(D.sheenColorMap,N.sheenColorMapTransform);if(D.sheenRoughnessMap)N.sheenRoughnessMap.value=D.sheenRoughnessMap,Z(D.sheenRoughnessMap,N.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(N.clearcoat.value=D.clearcoat,N.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)N.clearcoatMap.value=D.clearcoatMap,Z(D.clearcoatMap,N.clearcoatMapTransform);if(D.clearcoatRoughnessMap)N.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,Z(D.clearcoatRoughnessMap,N.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(N.clearcoatNormalMap.value=D.clearcoatNormalMap,Z(D.clearcoatNormalMap,N.clearcoatNormalMapTransform),N.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===1)N.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)N.dispersion.value=D.dispersion;if(D.iridescence>0){if(N.iridescence.value=D.iridescence,N.iridescenceIOR.value=D.iridescenceIOR,N.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],N.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)N.iridescenceMap.value=D.iridescenceMap,Z(D.iridescenceMap,N.iridescenceMapTransform);if(D.iridescenceThicknessMap)N.iridescenceThicknessMap.value=D.iridescenceThicknessMap,Z(D.iridescenceThicknessMap,N.iridescenceThicknessMapTransform)}if(D.transmission>0){if(N.transmission.value=D.transmission,N.transmissionSamplerMap.value=L.texture,N.transmissionSamplerSize.value.set(L.width,L.height),D.transmissionMap)N.transmissionMap.value=D.transmissionMap,Z(D.transmissionMap,N.transmissionMapTransform);if(N.thickness.value=D.thickness,D.thicknessMap)N.thicknessMap.value=D.thicknessMap,Z(D.thicknessMap,N.thicknessMapTransform);N.attenuationDistance.value=D.attenuationDistance,N.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(N.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)N.anisotropyMap.value=D.anisotropyMap,Z(D.anisotropyMap,N.anisotropyMapTransform)}if(N.specularIntensity.value=D.specularIntensity,N.specularColor.value.copy(D.specularColor),D.specularColorMap)N.specularColorMap.value=D.specularColorMap,Z(D.specularColorMap,N.specularColorMapTransform);if(D.specularIntensityMap)N.specularIntensityMap.value=D.specularIntensityMap,Z(D.specularIntensityMap,N.specularIntensityMapTransform)}function M(N,D){if(D.matcap)N.matcap.value=D.matcap}function z(N,D){let L=J.get(D).light;N.referencePosition.value.setFromMatrixPosition(L.matrixWorld),N.nearDistance.value=L.shadow.camera.near,N.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:Q,refreshMaterialUniforms:X}}function I2($,J,Z,Q){let X={},K={},Y=[],W=$.getParameter($.MAX_UNIFORM_BUFFER_BINDINGS);function G(L,R){let k=R.program;Q.uniformBlockBinding(L,k)}function H(L,R){let k=X[L.id];if(k===void 0)M(L),k=q(L),X[L.id]=k,L.addEventListener("dispose",N);let j=R.program;Q.updateUBOMapping(L,j);let A=J.render.frame;if(K[L.id]!==A)V(L),K[L.id]=A}function q(L){let R=U();L.__bindingPointIndex=R;let k=$.createBuffer(),j=L.__size,A=L.usage;return $.bindBuffer($.UNIFORM_BUFFER,k),$.bufferData($.UNIFORM_BUFFER,j,A),$.bindBuffer($.UNIFORM_BUFFER,null),$.bindBufferBase($.UNIFORM_BUFFER,R,k),k}function U(){for(let L=0;L<W;L++)if(Y.indexOf(L)===-1)return Y.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(L){let R=X[L.id],k=L.uniforms,j=L.__cache;$.bindBuffer($.UNIFORM_BUFFER,R);for(let A=0,w=k.length;A<w;A++){let b=Array.isArray(k[A])?k[A]:[k[A]];for(let B=0,E=b.length;B<E;B++){let S=b[B];if(F(S,A,B,j)===!0){let v=S.__offset,h=Array.isArray(S.value)?S.value:[S.value],p=0;for(let l=0;l<h.length;l++){let d=h[l],r=z(d);if(typeof d==="number"||typeof d==="boolean")S.__data[0]=d,$.bufferSubData($.UNIFORM_BUFFER,v+p,S.__data);else if(d.isMatrix3)S.__data[0]=d.elements[0],S.__data[1]=d.elements[1],S.__data[2]=d.elements[2],S.__data[3]=0,S.__data[4]=d.elements[3],S.__data[5]=d.elements[4],S.__data[6]=d.elements[5],S.__data[7]=0,S.__data[8]=d.elements[6],S.__data[9]=d.elements[7],S.__data[10]=d.elements[8],S.__data[11]=0;else d.toArray(S.__data,p),p+=r.storage/Float32Array.BYTES_PER_ELEMENT}$.bufferSubData($.UNIFORM_BUFFER,v,S.__data)}}}$.bindBuffer($.UNIFORM_BUFFER,null)}function F(L,R,k,j){let A=L.value,w=R+"_"+k;if(j[w]===void 0){if(typeof A==="number"||typeof A==="boolean")j[w]=A;else j[w]=A.clone();return!0}else{let b=j[w];if(typeof A==="number"||typeof A==="boolean"){if(b!==A)return j[w]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function M(L){let R=L.uniforms,k=0,j=16;for(let w=0,b=R.length;w<b;w++){let B=Array.isArray(R[w])?R[w]:[R[w]];for(let E=0,S=B.length;E<S;E++){let v=B[E],h=Array.isArray(v.value)?v.value:[v.value];for(let p=0,l=h.length;p<l;p++){let d=h[p],r=z(d),g=k%j,q0=g%r.boundary,H0=g+q0;if(k+=q0,H0!==0&&j-H0<r.storage)k+=j-H0;v.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=k,k+=r.storage}}}let A=k%j;if(A>0)k+=j-A;return L.__size=k,L.__cache={},this}function z(L){let R={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")R.boundary=4,R.storage=4;else if(L.isVector2)R.boundary=8,R.storage=8;else if(L.isVector3||L.isColor)R.boundary=16,R.storage=12;else if(L.isVector4)R.boundary=16,R.storage=16;else if(L.isMatrix3)R.boundary=48,R.storage=48;else if(L.isMatrix4)R.boundary=64,R.storage=64;else if(L.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L);return R}function N(L){let R=L.target;R.removeEventListener("dispose",N);let k=Y.indexOf(R.__bindingPointIndex);Y.splice(k,1),$.deleteBuffer(X[R.id]),delete X[R.id],delete K[R.id]}function D(){for(let L in X)$.deleteBuffer(X[L]);Y=[],X={},K={}}return{bind:G,update:H,dispose:D}}class Q4{constructor($={}){let{canvas:J=xQ(),context:Z=null,depth:Q=!0,stencil:X=!1,alpha:K=!1,antialias:Y=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:G=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:q=!1,reverseDepthBuffer:U=!1}=$;this.isWebGLRenderer=!0;let V;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");V=Z.getContextAttributes().alpha}else V=K;let F=new Uint32Array(4),M=new Int32Array(4),z=null,N=null,D=[],L=[];this.domElement=J,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let R=this,k=!1,j=0,A=0,w=null,b=-1,B=null,E=new r0,S=new r0,v=null,h=new R0(0),p=0,l=J.width,d=J.height,r=1,g=null,q0=null,H0=new r0(0,0,l,d),A0=new r0(0,0,l,d),x0=!1,n=new y7,$0=!1,k0=!1,O0=new t0,G0=new t0,y0=new _,h0=new r0,b0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},a=!1;function Q0(){return w===null?r:1}let T=Z;function B0(C,y){return J.getContext(C,y)}try{let C={alpha:!0,depth:Q,stencil:X,antialias:Y,premultipliedAlpha:W,preserveDrawingBuffer:G,powerPreference:H,failIfMajorPerformanceCaveat:q};if("setAttribute"in J)J.setAttribute("data-engine","three.js r170");if(J.addEventListener("webglcontextlost",s,!1),J.addEventListener("webglcontextrestored",t,!1),J.addEventListener("webglcontextcreationerror",z0,!1),T===null){if(T=B0("webgl2",C),T===null)if(B0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let X0,L0,J0,v0,M0,_0,I,O,f,o,e,c,P0,V0,F0,p0,Y0,E0,i0,f0,C0,m0,n0,D1;function P(){if(X0=new dY(T),X0.init(),m0=new _2(T,X0),L0=new hY(T,X0,$,m0),J0=new O2(T,X0),L0.reverseDepthBuffer&&U)J0.buffers.depth.setReversed(!0);v0=new iY(T),M0=new Y2,_0=new B2(T,X0,J0,M0,L0,m0,v0),I=new gY(R),O=new lY(R),f=new $X(T),n0=new vY(T,f),o=new cY(T,f,v0,n0),e=new sY(T,o,f,v0),i0=new oY(T,L0,_0),p0=new pY(M0),c=new K2(R,I,O,X0,L0,n0,p0),P0=new w2(R,M0),V0=new G2,F0=new N2(X0),E0=new bY(R,I,O,J0,e,V,W),Y0=new z2(R,e,L0),D1=new I2(T,v0,L0,J0),f0=new fY(T,X0,v0),C0=new nY(T,X0,v0),v0.programs=c.programs,R.capabilities=L0,R.extensions=X0,R.properties=M0,R.renderLists=V0,R.shadowMap=Y0,R.state=J0,R.info=v0}P();let K0=new YZ(R,T);this.xr=K0,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let C=X0.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=X0.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(C){if(C===void 0)return;r=C,this.setSize(l,d,!1)},this.getSize=function(C){return C.set(l,d)},this.setSize=function(C,y,m=!0){if(K0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(l=C,d=y,J.width=Math.floor(C*r),J.height=Math.floor(y*r),m===!0)J.style.width=C+"px",J.style.height=y+"px";this.setViewport(0,0,C,y)},this.getDrawingBufferSize=function(C){return C.set(l*r,d*r).floor()},this.setDrawingBufferSize=function(C,y,m){l=C,d=y,r=m,J.width=Math.floor(C*m),J.height=Math.floor(y*m),this.setViewport(0,0,C,y)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(H0)},this.setViewport=function(C,y,m,u){if(C.isVector4)H0.set(C.x,C.y,C.z,C.w);else H0.set(C,y,m,u);J0.viewport(E.copy(H0).multiplyScalar(r).round())},this.getScissor=function(C){return C.copy(A0)},this.setScissor=function(C,y,m,u){if(C.isVector4)A0.set(C.x,C.y,C.z,C.w);else A0.set(C,y,m,u);J0.scissor(S.copy(A0).multiplyScalar(r).round())},this.getScissorTest=function(){return x0},this.setScissorTest=function(C){J0.setScissorTest(x0=C)},this.setOpaqueSort=function(C){g=C},this.setTransparentSort=function(C){q0=C},this.getClearColor=function(C){return C.copy(E0.getClearColor())},this.setClearColor=function(){E0.setClearColor.apply(E0,arguments)},this.getClearAlpha=function(){return E0.getClearAlpha()},this.setClearAlpha=function(){E0.setClearAlpha.apply(E0,arguments)},this.clear=function(C=!0,y=!0,m=!0){let u=0;if(C){let x=!1;if(w!==null){let W0=w.texture.format;x=W0===1033||W0===1031||W0===1029}if(x){let W0=w.texture.type,D0=W0===1009||W0===1014||W0===1012||W0===1020||W0===1017||W0===1018,w0=E0.getClearColor(),I0=E0.getClearAlpha(),g0=w0.r,u0=w0.g,T0=w0.b;if(D0)F[0]=g0,F[1]=u0,F[2]=T0,F[3]=I0,T.clearBufferuiv(T.COLOR,0,F);else M[0]=g0,M[1]=u0,M[2]=T0,M[3]=I0,T.clearBufferiv(T.COLOR,0,M)}else u|=T.COLOR_BUFFER_BIT}if(y)u|=T.DEPTH_BUFFER_BIT;if(m)u|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);T.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){J.removeEventListener("webglcontextlost",s,!1),J.removeEventListener("webglcontextrestored",t,!1),J.removeEventListener("webglcontextcreationerror",z0,!1),V0.dispose(),F0.dispose(),M0.dispose(),I.dispose(),O.dispose(),e.dispose(),n0.dispose(),D1.dispose(),c.dispose(),K0.dispose(),K0.removeEventListener("sessionstart",M6),K0.removeEventListener("sessionend",J$),J5.stop()};function s(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function t(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let C=v0.autoReset,y=Y0.enabled,m=Y0.autoUpdate,u=Y0.needsUpdate,x=Y0.type;P(),v0.autoReset=C,Y0.enabled=y,Y0.autoUpdate=m,Y0.needsUpdate=u,Y0.type=x}function z0(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function N0(C){let y=C.target;y.removeEventListener("dispose",N0),d0(y)}function d0(C){R1(C),M0.remove(C)}function R1(C){let y=M0.get(C).programs;if(y!==void 0){if(y.forEach(function(m){c.releaseProgram(m)}),C.isShaderMaterial)c.releaseShaderCache(C)}}this.renderBufferDirect=function(C,y,m,u,x,W0){if(y===null)y=b0;let D0=x.isMesh&&x.matrixWorld.determinant()<0,w0=VQ(C,y,m,u,x);J0.setMaterial(u,D0);let I0=m.index,g0=1;if(u.wireframe===!0){if(I0=o.getWireframeAttribute(m),I0===void 0)return;g0=2}let u0=m.drawRange,T0=m.attributes.position,e0=u0.start*g0,q1=(u0.start+u0.count)*g0;if(W0!==null)e0=Math.max(e0,W0.start*g0),q1=Math.min(q1,(W0.start+W0.count)*g0);if(I0!==null)e0=Math.max(e0,0),q1=Math.min(q1,I0.count);else if(T0!==void 0&&T0!==null)e0=Math.max(e0,0),q1=Math.min(q1,T0.count);let F1=q1-e0;if(F1<0||F1===1/0)return;n0.setup(x,u,w0,m,I0);let l1,X1=f0;if(I0!==null)l1=f.get(I0),X1=C0,X1.setIndex(l1);if(x.isMesh)if(u.wireframe===!0)J0.setLineWidth(u.wireframeLinewidth*Q0()),X1.setMode(T.LINES);else X1.setMode(T.TRIANGLES);else if(x.isLine){let S0=u.linewidth;if(S0===void 0)S0=1;if(J0.setLineWidth(S0*Q0()),x.isLineSegments)X1.setMode(T.LINES);else if(x.isLineLoop)X1.setMode(T.LINE_LOOP);else X1.setMode(T.LINE_STRIP)}else if(x.isPoints)X1.setMode(T.POINTS);else if(x.isSprite)X1.setMode(T.TRIANGLES);if(x.isBatchedMesh)if(x._multiDrawInstances!==null)X1.renderMultiDrawInstances(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount,x._multiDrawInstances);else if(!X0.get("WEBGL_multi_draw")){let{_multiDrawStarts:S0,_multiDrawCounts:A6,_multiDrawCount:K1}=x,Y6=I0?f.get(I0).bytesPerElement:1,O5=M0.get(u).currentProgram.getUniforms();for(let n1=0;n1<K1;n1++)O5.setValue(T,"_gl_DrawID",n1),X1.render(S0[n1]/Y6,A6[n1])}else X1.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else if(x.isInstancedMesh)X1.renderInstances(e0,F1,x.count);else if(m.isInstancedBufferGeometry){let S0=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,A6=Math.min(m.instanceCount,S0);X1.renderInstances(e0,F1,A6)}else X1.render(e0,F1)};function T1(C,y,m){if(C.transparent===!0&&C.side===2&&C.forceSinglePass===!1)C.side=1,C.needsUpdate=!0,u8(C,y,m),C.side=0,C.needsUpdate=!0,u8(C,y,m),C.side=2;else u8(C,y,m)}this.compile=function(C,y,m=null){if(m===null)m=C;if(N=F0.get(m),N.init(y),L.push(N),m.traverseVisible(function(x){if(x.isLight&&x.layers.test(y.layers)){if(N.pushLight(x),x.castShadow)N.pushShadow(x)}}),C!==m)C.traverseVisible(function(x){if(x.isLight&&x.layers.test(y.layers)){if(N.pushLight(x),x.castShadow)N.pushShadow(x)}});N.setupLights();let u=new Set;return C.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;let W0=x.material;if(W0)if(Array.isArray(W0))for(let D0=0;D0<W0.length;D0++){let w0=W0[D0];T1(w0,m,x),u.add(w0)}else T1(W0,m,x),u.add(W0)}),L.pop(),N=null,u},this.compileAsync=function(C,y,m=null){let u=this.compile(C,y,m);return new Promise((x)=>{function W0(){if(u.forEach(function(D0){if(M0.get(D0).currentProgram.isReady())u.delete(D0)}),u.size===0){x(C);return}setTimeout(W0,10)}if(X0.get("KHR_parallel_shader_compile")!==null)W0();else setTimeout(W0,10)})};let Q1=null;function k6(C){if(Q1)Q1(C)}function M6(){J5.stop()}function J$(){J5.start()}let J5=new nJ;if(J5.setAnimationLoop(k6),typeof self<"u")J5.setContext(self);this.setAnimationLoop=function(C){Q1=C,K0.setAnimationLoop(C),C===null?J5.stop():J5.start()},K0.addEventListener("sessionstart",M6),K0.addEventListener("sessionend",J$),this.render=function(C,y){if(y!==void 0&&y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(K0.enabled===!0&&K0.isPresenting===!0){if(K0.cameraAutoUpdate===!0)K0.updateCamera(y);y=K0.getCamera()}if(C.isScene===!0)C.onBeforeRender(R,C,y,w);if(N=F0.get(C,L.length),N.init(y),L.push(N),G0.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),n.setFromProjectionMatrix(G0),k0=this.localClippingEnabled,$0=p0.init(this.clippingPlanes,k0),z=V0.get(C,D.length),z.init(),D.push(z),K0.enabled===!0&&K0.isPresenting===!0){let W0=R.xr.getDepthSensingMesh();if(W0!==null)$9(W0,y,-1/0,R.sortObjects)}if($9(C,y,0,R.sortObjects),z.finish(),R.sortObjects===!0)z.sort(g,q0);if(a=K0.enabled===!1||K0.isPresenting===!1||K0.hasDepthSensing()===!1,a)E0.addToRenderList(z,C);if(this.info.render.frame++,$0===!0)p0.beginShadows();let m=N.state.shadowsArray;if(Y0.render(m,C,y),$0===!0)p0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:u,transmissive:x}=z;if(N.setupLights(),y.isArrayCamera){let W0=y.cameras;if(x.length>0)for(let D0=0,w0=W0.length;D0<w0;D0++){let I0=W0[D0];Q$(u,x,C,I0)}if(a)E0.render(C);for(let D0=0,w0=W0.length;D0<w0;D0++){let I0=W0[D0];Z$(z,C,I0,I0.viewport)}}else{if(x.length>0)Q$(u,x,C,y);if(a)E0.render(C);Z$(z,C,y)}if(w!==null)_0.updateMultisampleRenderTarget(w),_0.updateRenderTargetMipmap(w);if(C.isScene===!0)C.onAfterRender(R,C,y);if(n0.resetDefaultState(),b=-1,B=null,L.pop(),L.length>0){if(N=L[L.length-1],$0===!0)p0.setGlobalState(R.clippingPlanes,N.state.camera)}else N=null;if(D.pop(),D.length>0)z=D[D.length-1];else z=null};function $9(C,y,m,u){if(C.visible===!1)return;if(C.layers.test(y.layers)){if(C.isGroup)m=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(y)}else if(C.isLight){if(N.pushLight(C),C.castShadow)N.pushShadow(C)}else if(C.isSprite){if(!C.frustumCulled||n.intersectsSprite(C)){if(u)h0.setFromMatrixPosition(C.matrixWorld).applyMatrix4(G0);let D0=e.update(C),w0=C.material;if(w0.visible)z.push(C,D0,w0,m,h0.z,null)}}else if(C.isMesh||C.isLine||C.isPoints){if(!C.frustumCulled||n.intersectsObject(C)){let D0=e.update(C),w0=C.material;if(u){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();h0.copy(C.boundingSphere.center)}else{if(D0.boundingSphere===null)D0.computeBoundingSphere();h0.copy(D0.boundingSphere.center)}h0.applyMatrix4(C.matrixWorld).applyMatrix4(G0)}if(Array.isArray(w0)){let I0=D0.groups;for(let g0=0,u0=I0.length;g0<u0;g0++){let T0=I0[g0],e0=w0[T0.materialIndex];if(e0&&e0.visible)z.push(C,D0,e0,m,h0.z,T0)}}else if(w0.visible)z.push(C,D0,w0,m,h0.z,null)}}}let W0=C.children;for(let D0=0,w0=W0.length;D0<w0;D0++)$9(W0[D0],y,m,u)}function Z$(C,y,m,u){let{opaque:x,transmissive:W0,transparent:D0}=C;if(N.setupLightsView(m),$0===!0)p0.setGlobalState(R.clippingPlanes,m);if(u)J0.viewport(E.copy(u));if(x.length>0)m8(x,y,m);if(W0.length>0)m8(W0,y,m);if(D0.length>0)m8(D0,y,m);J0.buffers.depth.setTest(!0),J0.buffers.depth.setMask(!0),J0.buffers.color.setMask(!0),J0.setPolygonOffset(!1)}function Q$(C,y,m,u){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[u.id]===void 0)N.state.transmissionRenderTarget[u.id]=new f1(1,1,{generateMipmaps:!0,type:X0.has("EXT_color_buffer_half_float")||X0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:X,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:o0.workingColorSpace});let W0=N.state.transmissionRenderTarget[u.id],D0=u.viewport||E;W0.setSize(D0.z,D0.w);let w0=R.getRenderTarget();if(R.setRenderTarget(W0),R.getClearColor(h),p=R.getClearAlpha(),p<1)R.setClearColor(16777215,0.5);if(R.clear(),a)E0.render(m);let I0=R.toneMapping;R.toneMapping=0;let g0=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(N.setupLightsView(u),$0===!0)p0.setGlobalState(R.clippingPlanes,u);if(m8(C,m,u),_0.updateMultisampleRenderTarget(W0),_0.updateRenderTargetMipmap(W0),X0.has("WEBGL_multisampled_render_to_texture")===!1){let u0=!1;for(let T0=0,e0=y.length;T0<e0;T0++){let q1=y[T0],F1=q1.object,l1=q1.geometry,X1=q1.material,S0=q1.group;if(X1.side===2&&F1.layers.test(u.layers)){let A6=X1.side;X1.side=1,X1.needsUpdate=!0,X$(F1,m,u,l1,X1,S0),X1.side=A6,X1.needsUpdate=!0,u0=!0}}if(u0===!0)_0.updateMultisampleRenderTarget(W0),_0.updateRenderTargetMipmap(W0)}if(R.setRenderTarget(w0),R.setClearColor(h,p),g0!==void 0)u.viewport=g0;R.toneMapping=I0}function m8(C,y,m){let u=y.isScene===!0?y.overrideMaterial:null;for(let x=0,W0=C.length;x<W0;x++){let D0=C[x],w0=D0.object,I0=D0.geometry,g0=u===null?D0.material:u,u0=D0.group;if(w0.layers.test(m.layers))X$(w0,y,m,I0,g0,u0)}}function X$(C,y,m,u,x,W0){if(C.onBeforeRender(R,y,m,u,x,W0),C.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),x.onBeforeRender(R,y,m,u,C,W0),x.transparent===!0&&x.side===2&&x.forceSinglePass===!1)x.side=1,x.needsUpdate=!0,R.renderBufferDirect(m,y,u,x,C,W0),x.side=0,x.needsUpdate=!0,R.renderBufferDirect(m,y,u,x,C,W0),x.side=2;else R.renderBufferDirect(m,y,u,x,C,W0);C.onAfterRender(R,y,m,u,x,W0)}function u8(C,y,m){if(y.isScene!==!0)y=b0;let u=M0.get(C),x=N.state.lights,W0=N.state.shadowsArray,D0=x.state.version,w0=c.getParameters(C,x.state,W0,y,m),I0=c.getProgramCacheKey(w0),g0=u.programs;if(u.environment=C.isMeshStandardMaterial?y.environment:null,u.fog=y.fog,u.envMap=(C.isMeshStandardMaterial?O:I).get(C.envMap||u.environment),u.envMapRotation=u.environment!==null&&C.envMap===null?y.environmentRotation:C.envMapRotation,g0===void 0)C.addEventListener("dispose",N0),g0=new Map,u.programs=g0;let u0=g0.get(I0);if(u0!==void 0){if(u.currentProgram===u0&&u.lightsStateVersion===D0)return Y$(C,w0),u0}else w0.uniforms=c.getUniforms(C),C.onBeforeCompile(w0,R),u0=c.acquireProgram(w0,I0),g0.set(I0,u0),u.uniforms=w0.uniforms;let T0=u.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)T0.clippingPlanes=p0.uniform;if(Y$(C,w0),u.needsLights=NQ(C),u.lightsStateVersion=D0,u.needsLights)T0.ambientLightColor.value=x.state.ambient,T0.lightProbe.value=x.state.probe,T0.directionalLights.value=x.state.directional,T0.directionalLightShadows.value=x.state.directionalShadow,T0.spotLights.value=x.state.spot,T0.spotLightShadows.value=x.state.spotShadow,T0.rectAreaLights.value=x.state.rectArea,T0.ltc_1.value=x.state.rectAreaLTC1,T0.ltc_2.value=x.state.rectAreaLTC2,T0.pointLights.value=x.state.point,T0.pointLightShadows.value=x.state.pointShadow,T0.hemisphereLights.value=x.state.hemi,T0.directionalShadowMap.value=x.state.directionalShadowMap,T0.directionalShadowMatrix.value=x.state.directionalShadowMatrix,T0.spotShadowMap.value=x.state.spotShadowMap,T0.spotLightMatrix.value=x.state.spotLightMatrix,T0.spotLightMap.value=x.state.spotLightMap,T0.pointShadowMap.value=x.state.pointShadowMap,T0.pointShadowMatrix.value=x.state.pointShadowMatrix;return u.currentProgram=u0,u.uniformsList=null,u0}function K$(C){if(C.uniformsList===null){let y=C.currentProgram.getUniforms();C.uniformsList=B8.seqWithValue(y.seq,C.uniforms)}return C.uniformsList}function Y$(C,y){let m=M0.get(C);m.outputColorSpace=y.outputColorSpace,m.batching=y.batching,m.batchingColor=y.batchingColor,m.instancing=y.instancing,m.instancingColor=y.instancingColor,m.instancingMorph=y.instancingMorph,m.skinning=y.skinning,m.morphTargets=y.morphTargets,m.morphNormals=y.morphNormals,m.morphColors=y.morphColors,m.morphTargetsCount=y.morphTargetsCount,m.numClippingPlanes=y.numClippingPlanes,m.numIntersection=y.numClipIntersection,m.vertexAlphas=y.vertexAlphas,m.vertexTangents=y.vertexTangents,m.toneMapping=y.toneMapping}function VQ(C,y,m,u,x){if(y.isScene!==!0)y=b0;_0.resetTextureUnits();let W0=y.fog,D0=u.isMeshStandardMaterial?y.environment:null,w0=w===null?R.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:"srgb-linear",I0=(u.isMeshStandardMaterial?O:I).get(u.envMap||D0),g0=u.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,u0=!!m.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),T0=!!m.morphAttributes.position,e0=!!m.morphAttributes.normal,q1=!!m.morphAttributes.color,F1=0;if(u.toneMapped){if(w===null||w.isXRRenderTarget===!0)F1=R.toneMapping}let l1=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,X1=l1!==void 0?l1.length:0,S0=M0.get(u),A6=N.state.lights;if($0===!0){if(k0===!0||C!==B){let e1=C===B&&u.id===b;p0.setState(u,C,e1)}}let K1=!1;if(u.version===S0.__version){if(S0.needsLights&&S0.lightsStateVersion!==A6.state.version)K1=!0;else if(S0.outputColorSpace!==w0)K1=!0;else if(x.isBatchedMesh&&S0.batching===!1)K1=!0;else if(!x.isBatchedMesh&&S0.batching===!0)K1=!0;else if(x.isBatchedMesh&&S0.batchingColor===!0&&x.colorTexture===null)K1=!0;else if(x.isBatchedMesh&&S0.batchingColor===!1&&x.colorTexture!==null)K1=!0;else if(x.isInstancedMesh&&S0.instancing===!1)K1=!0;else if(!x.isInstancedMesh&&S0.instancing===!0)K1=!0;else if(x.isSkinnedMesh&&S0.skinning===!1)K1=!0;else if(!x.isSkinnedMesh&&S0.skinning===!0)K1=!0;else if(x.isInstancedMesh&&S0.instancingColor===!0&&x.instanceColor===null)K1=!0;else if(x.isInstancedMesh&&S0.instancingColor===!1&&x.instanceColor!==null)K1=!0;else if(x.isInstancedMesh&&S0.instancingMorph===!0&&x.morphTexture===null)K1=!0;else if(x.isInstancedMesh&&S0.instancingMorph===!1&&x.morphTexture!==null)K1=!0;else if(S0.envMap!==I0)K1=!0;else if(u.fog===!0&&S0.fog!==W0)K1=!0;else if(S0.numClippingPlanes!==void 0&&(S0.numClippingPlanes!==p0.numPlanes||S0.numIntersection!==p0.numIntersection))K1=!0;else if(S0.vertexAlphas!==g0)K1=!0;else if(S0.vertexTangents!==u0)K1=!0;else if(S0.morphTargets!==T0)K1=!0;else if(S0.morphNormals!==e0)K1=!0;else if(S0.morphColors!==q1)K1=!0;else if(S0.toneMapping!==F1)K1=!0;else if(S0.morphTargetsCount!==X1)K1=!0}else K1=!0,S0.__version=u.version;let Y6=S0.currentProgram;if(K1===!0)Y6=u8(u,y,x);let O5=!1,n1=!1,X8=!1,N1=Y6.getUniforms(),z6=S0.uniforms;if(J0.useProgram(Y6.program))O5=!0,n1=!0,X8=!0;if(u.id!==b)b=u.id,n1=!0;if(O5||B!==C){if(J0.buffers.depth.getReversed())O0.copy(C.projectionMatrix),bQ(O0),vQ(O0),N1.setValue(T,"projectionMatrix",O0);else N1.setValue(T,"projectionMatrix",C.projectionMatrix);N1.setValue(T,"viewMatrix",C.matrixWorldInverse);let p6=N1.map.cameraPosition;if(p6!==void 0)p6.setValue(T,y0.setFromMatrixPosition(C.matrixWorld));if(L0.logarithmicDepthBuffer)N1.setValue(T,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)N1.setValue(T,"isOrthographic",C.isOrthographicCamera===!0);if(B!==C)B=C,n1=!0,X8=!0}if(x.isSkinnedMesh){N1.setOptional(T,x,"bindMatrix"),N1.setOptional(T,x,"bindMatrixInverse");let e1=x.skeleton;if(e1){if(e1.boneTexture===null)e1.computeBoneTexture();N1.setValue(T,"boneTexture",e1.boneTexture,_0)}}if(x.isBatchedMesh){if(N1.setOptional(T,x,"batchingTexture"),N1.setValue(T,"batchingTexture",x._matricesTexture,_0),N1.setOptional(T,x,"batchingIdTexture"),N1.setValue(T,"batchingIdTexture",x._indirectTexture,_0),N1.setOptional(T,x,"batchingColorTexture"),x._colorsTexture!==null)N1.setValue(T,"batchingColorTexture",x._colorsTexture,_0)}let K8=m.morphAttributes;if(K8.position!==void 0||K8.normal!==void 0||K8.color!==void 0)i0.update(x,m,Y6);if(n1||S0.receiveShadow!==x.receiveShadow)S0.receiveShadow=x.receiveShadow,N1.setValue(T,"receiveShadow",x.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)z6.envMap.value=I0,z6.flipEnvMap.value=I0.isCubeTexture&&I0.isRenderTargetTexture===!1?-1:1;if(u.isMeshStandardMaterial&&u.envMap===null&&y.environment!==null)z6.envMapIntensity.value=y.environmentIntensity;if(n1){if(N1.setValue(T,"toneMappingExposure",R.toneMappingExposure),S0.needsLights)FQ(z6,X8);if(W0&&u.fog===!0)P0.refreshFogUniforms(z6,W0);P0.refreshMaterialUniforms(z6,u,r,d,N.state.transmissionRenderTarget[C.id]),B8.upload(T,K$(S0),z6,_0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)B8.upload(T,K$(S0),z6,_0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)N1.setValue(T,"center",x.center);if(N1.setValue(T,"modelViewMatrix",x.modelViewMatrix),N1.setValue(T,"normalMatrix",x.normalMatrix),N1.setValue(T,"modelMatrix",x.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let e1=u.uniformsGroups;for(let p6=0,g6=e1.length;p6<g6;p6++){let W$=e1[p6];D1.update(W$,Y6),D1.bind(W$,Y6)}}return Y6}function FQ(C,y){C.ambientLightColor.needsUpdate=y,C.lightProbe.needsUpdate=y,C.directionalLights.needsUpdate=y,C.directionalLightShadows.needsUpdate=y,C.pointLights.needsUpdate=y,C.pointLightShadows.needsUpdate=y,C.spotLights.needsUpdate=y,C.spotLightShadows.needsUpdate=y,C.rectAreaLights.needsUpdate=y,C.hemisphereLights.needsUpdate=y}function NQ(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}if(this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,y,m){M0.get(C.texture).__webglTexture=y,M0.get(C.depthTexture).__webglTexture=m;let u=M0.get(C);if(u.__hasExternalTextures=!0,u.__autoAllocateDepthBuffer=m===void 0,!u.__autoAllocateDepthBuffer){if(X0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(C,y){let m=M0.get(C);m.__webglFramebuffer=y,m.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(C,y=0,m=0){w=C,j=y,A=m;let u=!0,x=null,W0=!1,D0=!1;if(C){let I0=M0.get(C);if(I0.__useDefaultFramebuffer!==void 0)J0.bindFramebuffer(T.FRAMEBUFFER,null),u=!1;else if(I0.__webglFramebuffer===void 0)_0.setupRenderTarget(C);else if(I0.__hasExternalTextures)_0.rebindTextures(C,M0.get(C.texture).__webglTexture,M0.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let T0=C.depthTexture;if(I0.__boundDepthTexture!==T0){if(T0!==null&&M0.has(T0)&&(C.width!==T0.image.width||C.height!==T0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_0.setupDepthRenderbuffer(C)}}let g0=C.texture;if(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)D0=!0;let u0=M0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(u0[y]))x=u0[y][m];else x=u0[y];W0=!0}else if(C.samples>0&&_0.useMultisampledRTT(C)===!1)x=M0.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(u0))x=u0[m];else x=u0;E.copy(C.viewport),S.copy(C.scissor),v=C.scissorTest}else E.copy(H0).multiplyScalar(r).floor(),S.copy(A0).multiplyScalar(r).floor(),v=x0;if(J0.bindFramebuffer(T.FRAMEBUFFER,x)&&u)J0.drawBuffers(C,x);if(J0.viewport(E),J0.scissor(S),J0.setScissorTest(v),W0){let I0=M0.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+y,I0.__webglTexture,m)}else if(D0){let I0=M0.get(C.texture),g0=y||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,I0.__webglTexture,m||0,g0)}b=-1},this.readRenderTargetPixels=function(C,y,m,u,x,W0,D0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let w0=M0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&D0!==void 0)w0=w0[D0];if(w0){J0.bindFramebuffer(T.FRAMEBUFFER,w0);try{let I0=C.texture,g0=I0.format,u0=I0.type;if(!L0.textureFormatReadable(g0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L0.textureTypeReadable(u0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=C.width-u&&(m>=0&&m<=C.height-x))T.readPixels(y,m,u,x,m0.convert(g0),m0.convert(u0),W0)}finally{let I0=w!==null?M0.get(w).__webglFramebuffer:null;J0.bindFramebuffer(T.FRAMEBUFFER,I0)}}},this.readRenderTargetPixelsAsync=async function(C,y,m,u,x,W0,D0){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let w0=M0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&D0!==void 0)w0=w0[D0];if(w0){let I0=C.texture,g0=I0.format,u0=I0.type;if(!L0.textureFormatReadable(g0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L0.textureTypeReadable(u0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(y>=0&&y<=C.width-u&&(m>=0&&m<=C.height-x)){J0.bindFramebuffer(T.FRAMEBUFFER,w0);let T0=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,T0),T.bufferData(T.PIXEL_PACK_BUFFER,W0.byteLength,T.STREAM_READ),T.readPixels(y,m,u,x,m0.convert(g0),m0.convert(u0),0);let e0=w!==null?M0.get(w).__webglFramebuffer:null;J0.bindFramebuffer(T.FRAMEBUFFER,e0);let q1=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await yQ(T,q1,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,T0),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,W0),T.deleteBuffer(T0),T.deleteSync(q1),W0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,y=null,m=0){if(C.isTexture!==!0)z8("WebGLRenderer: copyFramebufferToTexture function signature has changed."),y=arguments[0]||null,C=arguments[1];let u=Math.pow(2,-m),x=Math.floor(C.image.width*u),W0=Math.floor(C.image.height*u),D0=y!==null?y.x:0,w0=y!==null?y.y:0;_0.setTexture2D(C,0),T.copyTexSubImage2D(T.TEXTURE_2D,m,0,0,D0,w0,x,W0),J0.unbindTexture()},this.copyTextureToTexture=function(C,y,m=null,u=null,x=0){if(C.isTexture!==!0)z8("WebGLRenderer: copyTextureToTexture function signature has changed."),u=arguments[0]||null,C=arguments[1],y=arguments[2],x=arguments[3]||0,m=null;let W0,D0,w0,I0,g0,u0,T0,e0,q1,F1=C.isCompressedTexture?C.mipmaps[x]:C.image;if(m!==null)W0=m.max.x-m.min.x,D0=m.max.y-m.min.y,w0=m.isBox3?m.max.z-m.min.z:1,I0=m.min.x,g0=m.min.y,u0=m.isBox3?m.min.z:0;else W0=F1.width,D0=F1.height,w0=F1.depth||1,I0=0,g0=0,u0=0;if(u!==null)T0=u.x,e0=u.y,q1=u.z;else T0=0,e0=0,q1=0;let l1=m0.convert(y.format),X1=m0.convert(y.type),S0;if(y.isData3DTexture)_0.setTexture3D(y,0),S0=T.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)_0.setTexture2DArray(y,0),S0=T.TEXTURE_2D_ARRAY;else _0.setTexture2D(y,0),S0=T.TEXTURE_2D;T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,y.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,y.unpackAlignment);let A6=T.getParameter(T.UNPACK_ROW_LENGTH),K1=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Y6=T.getParameter(T.UNPACK_SKIP_PIXELS),O5=T.getParameter(T.UNPACK_SKIP_ROWS),n1=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,F1.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,F1.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,I0),T.pixelStorei(T.UNPACK_SKIP_ROWS,g0),T.pixelStorei(T.UNPACK_SKIP_IMAGES,u0);let X8=C.isDataArrayTexture||C.isData3DTexture,N1=y.isDataArrayTexture||y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let z6=M0.get(C),K8=M0.get(y),e1=M0.get(z6.__renderTarget),p6=M0.get(K8.__renderTarget);J0.bindFramebuffer(T.READ_FRAMEBUFFER,e1.__webglFramebuffer),J0.bindFramebuffer(T.DRAW_FRAMEBUFFER,p6.__webglFramebuffer);for(let g6=0;g6<w0;g6++){if(X8)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,M0.get(C).__webglTexture,x,u0+g6);if(C.isDepthTexture){if(N1)T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,M0.get(y).__webglTexture,x,q1+g6);T.blitFramebuffer(I0,g0,W0,D0,T0,e0,W0,D0,T.DEPTH_BUFFER_BIT,T.NEAREST)}else if(N1)T.copyTexSubImage3D(S0,x,T0,e0,q1+g6,I0,g0,W0,D0);else T.copyTexSubImage2D(S0,x,T0,e0,q1+g6,I0,g0,W0,D0)}J0.bindFramebuffer(T.READ_FRAMEBUFFER,null),J0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(N1)if(C.isDataTexture||C.isData3DTexture)T.texSubImage3D(S0,x,T0,e0,q1,W0,D0,w0,l1,X1,F1.data);else if(y.isCompressedArrayTexture)T.compressedTexSubImage3D(S0,x,T0,e0,q1,W0,D0,w0,l1,F1.data);else T.texSubImage3D(S0,x,T0,e0,q1,W0,D0,w0,l1,X1,F1);else if(C.isDataTexture)T.texSubImage2D(T.TEXTURE_2D,x,T0,e0,W0,D0,l1,X1,F1.data);else if(C.isCompressedTexture)T.compressedTexSubImage2D(T.TEXTURE_2D,x,T0,e0,F1.width,F1.height,l1,F1.data);else T.texSubImage2D(T.TEXTURE_2D,x,T0,e0,W0,D0,l1,X1,F1);if(T.pixelStorei(T.UNPACK_ROW_LENGTH,A6),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,K1),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Y6),T.pixelStorei(T.UNPACK_SKIP_ROWS,O5),T.pixelStorei(T.UNPACK_SKIP_IMAGES,n1),x===0&&y.generateMipmaps)T.generateMipmap(S0);J0.unbindTexture()},this.copyTextureToTexture3D=function(C,y,m=null,u=null,x=0){if(C.isTexture!==!0)z8("WebGLRenderer: copyTextureToTexture3D function signature has changed."),m=arguments[0]||null,u=arguments[1]||null,C=arguments[2],y=arguments[3],x=arguments[4]||0;return z8('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,y,m,u,x)},this.initRenderTarget=function(C){if(M0.get(C).__webglFramebuffer===void 0)_0.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)_0.setTextureCube(C,0);else if(C.isData3DTexture)_0.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)_0.setTexture2DArray(C,0);else _0.setTexture2D(C,0);J0.unbindTexture()},this.resetState=function(){j=0,A=0,w=null,J0.reset(),n0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace($){this._outputColorSpace=$;let J=this.getContext();J.drawingBufferColorspace=o0._getDrawingBufferColorSpace($),J.unpackColorSpace=o0._getUnpackColorSpace()}}class v7{constructor($,J=0.00025){this.isFogExp2=!0,this.name="",this.color=new R0($),this.density=J}clone(){return new v7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class x8 extends _1{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new s1,this.environmentIntensity=1,this.environmentRotation=new s1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy($,J){if(super.copy($,J),$.background!==null)this.background=$.background.clone();if($.environment!==null)this.environment=$.environment.clone();if($.fog!==null)this.fog=$.fog.clone();if(this.backgroundBlurriness=$.backgroundBlurriness,this.backgroundIntensity=$.backgroundIntensity,this.backgroundRotation.copy($.backgroundRotation),this.environmentIntensity=$.environmentIntensity,this.environmentRotation.copy($.environmentRotation),$.overrideMaterial!==null)this.overrideMaterial=$.overrideMaterial.clone();return this.matrixAutoUpdate=$.matrixAutoUpdate,this}toJSON($){let J=super.toJSON($);if(this.fog!==null)J.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)J.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)J.object.backgroundIntensity=this.backgroundIntensity;if(J.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)J.object.environmentIntensity=this.environmentIntensity;return J.object.environmentRotation=this.environmentRotation.toArray(),J}}class WZ{constructor($,J){this.isInterleavedBuffer=!0,this.array=$,this.stride=J,this.count=$!==void 0?$.length/J:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=B6()}onUploadCallback(){}set needsUpdate($){if($===!0)this.version++}setUsage($){return this.usage=$,this}addUpdateRange($,J){this.updateRanges.push({start:$,count:J})}clearUpdateRanges(){this.updateRanges.length=0}copy($){return this.array=new $.array.constructor($.array),this.count=$.count,this.stride=$.stride,this.usage=$.usage,this}copyAt($,J,Z){$*=this.stride,Z*=J.stride;for(let Q=0,X=this.stride;Q<X;Q++)this.array[$+Q]=J.array[Z+Q];return this}set($,J=0){return this.array.set($,J),this}clone($){if($.arrayBuffers===void 0)$.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=B6();if($.arrayBuffers[this.array.buffer._uuid]===void 0)$.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let J=new this.array.constructor($.arrayBuffers[this.array.buffer._uuid]),Z=new this.constructor(J,this.stride);return Z.setUsage(this.usage),Z}onUpload($){return this.onUploadCallback=$,this}toJSON($){if($.arrayBuffers===void 0)$.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=B6();if($.arrayBuffers[this.array.buffer._uuid]===void 0)$.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var m1=new _;class T7{constructor($,J,Z,Q=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=$,this.itemSize=J,this.offset=Z,this.normalized=Q}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate($){this.data.needsUpdate=$}applyMatrix4($){for(let J=0,Z=this.data.count;J<Z;J++)m1.fromBufferAttribute(this,J),m1.applyMatrix4($),this.setXYZ(J,m1.x,m1.y,m1.z);return this}applyNormalMatrix($){for(let J=0,Z=this.count;J<Z;J++)m1.fromBufferAttribute(this,J),m1.applyNormalMatrix($),this.setXYZ(J,m1.x,m1.y,m1.z);return this}transformDirection($){for(let J=0,Z=this.count;J<Z;J++)m1.fromBufferAttribute(this,J),m1.transformDirection($),this.setXYZ(J,m1.x,m1.y,m1.z);return this}getComponent($,J){let Z=this.array[$*this.data.stride+this.offset+J];if(this.normalized)Z=V6(Z,this.array);return Z}setComponent($,J,Z){if(this.normalized)Z=W1(Z,this.array);return this.data.array[$*this.data.stride+this.offset+J]=Z,this}setX($,J){if(this.normalized)J=W1(J,this.array);return this.data.array[$*this.data.stride+this.offset]=J,this}setY($,J){if(this.normalized)J=W1(J,this.array);return this.data.array[$*this.data.stride+this.offset+1]=J,this}setZ($,J){if(this.normalized)J=W1(J,this.array);return this.data.array[$*this.data.stride+this.offset+2]=J,this}setW($,J){if(this.normalized)J=W1(J,this.array);return this.data.array[$*this.data.stride+this.offset+3]=J,this}getX($){let J=this.data.array[$*this.data.stride+this.offset];if(this.normalized)J=V6(J,this.array);return J}getY($){let J=this.data.array[$*this.data.stride+this.offset+1];if(this.normalized)J=V6(J,this.array);return J}getZ($){let J=this.data.array[$*this.data.stride+this.offset+2];if(this.normalized)J=V6(J,this.array);return J}getW($){let J=this.data.array[$*this.data.stride+this.offset+3];if(this.normalized)J=V6(J,this.array);return J}setXY($,J,Z){if($=$*this.data.stride+this.offset,this.normalized)J=W1(J,this.array),Z=W1(Z,this.array);return this.data.array[$+0]=J,this.data.array[$+1]=Z,this}setXYZ($,J,Z,Q){if($=$*this.data.stride+this.offset,this.normalized)J=W1(J,this.array),Z=W1(Z,this.array),Q=W1(Q,this.array);return this.data.array[$+0]=J,this.data.array[$+1]=Z,this.data.array[$+2]=Q,this}setXYZW($,J,Z,Q,X){if($=$*this.data.stride+this.offset,this.normalized)J=W1(J,this.array),Z=W1(Z,this.array),Q=W1(Q,this.array),X=W1(X,this.array);return this.data.array[$+0]=J,this.data.array[$+1]=Z,this.data.array[$+2]=Q,this.data.array[$+3]=X,this}clone($){if($===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let J=[];for(let Z=0;Z<this.count;Z++){let Q=Z*this.data.stride+this.offset;for(let X=0;X<this.itemSize;X++)J.push(this.data.array[Q+X])}return new j1(new this.array.constructor(J),this.itemSize,this.normalized)}else{if($.interleavedBuffers===void 0)$.interleavedBuffers={};if($.interleavedBuffers[this.data.uuid]===void 0)$.interleavedBuffers[this.data.uuid]=this.data.clone($);return new T7($.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON($){if($===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let J=[];for(let Z=0;Z<this.count;Z++){let Q=Z*this.data.stride+this.offset;for(let X=0;X<this.itemSize;X++)J.push(this.data.array[Q+X])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:J,normalized:this.normalized}}else{if($.interleavedBuffers===void 0)$.interleavedBuffers={};if($.interleavedBuffers[this.data.uuid]===void 0)$.interleavedBuffers[this.data.uuid]=this.data.toJSON($);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class f7 extends y6{static get type(){return"SpriteMaterial"}constructor($){super();this.isSpriteMaterial=!0,this.color=new R0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.alphaMap=$.alphaMap,this.rotation=$.rotation,this.sizeAttenuation=$.sizeAttenuation,this.fog=$.fog,this}}var x5,V8=new _,y5=new _,b5=new _,v5=new i,F8=new i,GZ=new t0,z7=new _,N8=new _,R7=new _,UJ=new i,y9=new i,VJ=new i;class X4 extends _1{constructor($=new f7){super();if(this.isSprite=!0,this.type="Sprite",x5===void 0){x5=new V1;let J=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Z=new WZ(J,5);x5.setIndex([0,1,2,0,2,3]),x5.setAttribute("position",new T7(Z,3,0,!1)),x5.setAttribute("uv",new T7(Z,2,3,!1))}this.geometry=x5,this.material=$,this.center=new i(0.5,0.5)}raycast($,J){if($.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(y5.setFromMatrixScale(this.matrixWorld),GZ.copy($.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices($.camera.matrixWorldInverse,this.matrixWorld),b5.setFromMatrixPosition(this.modelViewMatrix),$.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)y5.multiplyScalar(-b5.z);let Z=this.material.rotation,Q,X;if(Z!==0)X=Math.cos(Z),Q=Math.sin(Z);let K=this.center;O7(z7.set(-0.5,-0.5,0),b5,K,y5,Q,X),O7(N8.set(0.5,-0.5,0),b5,K,y5,Q,X),O7(R7.set(0.5,0.5,0),b5,K,y5,Q,X),UJ.set(0,0),y9.set(1,0),VJ.set(1,1);let Y=$.ray.intersectTriangle(z7,N8,R7,!1,V8);if(Y===null){if(O7(N8.set(-0.5,0.5,0),b5,K,y5,Q,X),y9.set(0,1),Y=$.ray.intersectTriangle(z7,R7,N8,!1,V8),Y===null)return}let W=$.ray.origin.distanceTo(V8);if(W<$.near||W>$.far)return;J.push({distance:W,point:V8.clone(),uv:X6.getInterpolation(V8,z7,N8,R7,UJ,y9,VJ,new i),face:null,object:this})}copy($,J){if(super.copy($,J),$.center!==void 0)this.center.copy($.center);return this.material=$.material,this}}function O7($,J,Z,Q,X,K){if(v5.subVectors($,Z).addScalar(0.5).multiply(Q),X!==void 0)F8.x=K*v5.x-X*v5.y,F8.y=X*v5.x+K*v5.y;else F8.copy(v5);$.copy(J),$.x+=F8.x,$.y+=F8.y,$.applyMatrix4(GZ)}class s5 extends y6{static get type(){return"LineBasicMaterial"}constructor($){super();this.isLineBasicMaterial=!0,this.color=new R0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.linewidth=$.linewidth,this.linecap=$.linecap,this.linejoin=$.linejoin,this.fog=$.fog,this}}var S7=new _,P7=new _,FJ=new t0,D8=new i5,E7=new n5,b9=new _,NJ=new _;class HZ extends _1{constructor($=new V1,J=new s5){super();this.isLine=!0,this.type="Line",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Z=[0];for(let Q=1,X=J.count;Q<X;Q++)S7.fromBufferAttribute(J,Q-1),P7.fromBufferAttribute(J,Q),Z[Q]=Z[Q-1],Z[Q]+=S7.distanceTo(P7);$.setAttribute("lineDistance",new s0(Z,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast($,J){let Z=this.geometry,Q=this.matrixWorld,X=$.params.Line.threshold,K=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(E7.copy(Z.boundingSphere),E7.applyMatrix4(Q),E7.radius+=X,$.ray.intersectsSphere(E7)===!1)return;FJ.copy(Q).invert(),D8.copy($.ray).applyMatrix4(FJ);let Y=X/((this.scale.x+this.scale.y+this.scale.z)/3),W=Y*Y,G=this.isLineSegments?2:1,H=Z.index,U=Z.attributes.position;if(H!==null){let V=Math.max(0,K.start),F=Math.min(H.count,K.start+K.count);for(let M=V,z=F-1;M<z;M+=G){let N=H.getX(M),D=H.getX(M+1),L=B7(this,$,D8,W,N,D);if(L)J.push(L)}if(this.isLineLoop){let M=H.getX(F-1),z=H.getX(V),N=B7(this,$,D8,W,M,z);if(N)J.push(N)}}else{let V=Math.max(0,K.start),F=Math.min(U.count,K.start+K.count);for(let M=V,z=F-1;M<z;M+=G){let N=B7(this,$,D8,W,M,M+1);if(N)J.push(N)}if(this.isLineLoop){let M=B7(this,$,D8,W,F-1,V);if(M)J.push(M)}}}updateMorphTargets(){let J=this.geometry.morphAttributes,Z=Object.keys(J);if(Z.length>0){let Q=J[Z[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Q.length;X<K;X++){let Y=Q[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=X}}}}}function B7($,J,Z,Q,X,K){let Y=$.geometry.attributes.position;if(S7.fromBufferAttribute(Y,X),P7.fromBufferAttribute(Y,K),Z.distanceSqToSegment(S7,P7,b9,NJ)>Q)return;b9.applyMatrix4($.matrixWorld);let G=J.ray.origin.distanceTo(b9);if(G<J.near||G>J.far)return;return{distance:G,point:NJ.clone().applyMatrix4($.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:$}}var DJ=new _,MJ=new _;class y8 extends HZ{constructor($,J){super($,J);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Z=[];for(let Q=0,X=J.count;Q<X;Q+=2)DJ.fromBufferAttribute(J,Q),MJ.fromBufferAttribute(J,Q+1),Z[Q]=Q===0?0:Z[Q-1],Z[Q+1]=Z[Q]+DJ.distanceTo(MJ);$.setAttribute("lineDistance",new s0(Z,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qZ extends y6{static get type(){return"PointsMaterial"}constructor($){super();this.isPointsMaterial=!0,this.color=new R0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.alphaMap=$.alphaMap,this.size=$.size,this.sizeAttenuation=$.sizeAttenuation,this.fog=$.fog,this}}var zJ=new t0,u9=new i5,_7=new n5,C7=new _;class K4 extends _1{constructor($=new V1,J=new qZ){super();this.isPoints=!0,this.type="Points",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}raycast($,J){let Z=this.geometry,Q=this.matrixWorld,X=$.params.Points.threshold,K=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(_7.copy(Z.boundingSphere),_7.applyMatrix4(Q),_7.radius+=X,$.ray.intersectsSphere(_7)===!1)return;zJ.copy(Q).invert(),u9.copy($.ray).applyMatrix4(zJ);let Y=X/((this.scale.x+this.scale.y+this.scale.z)/3),W=Y*Y,G=Z.index,q=Z.attributes.position;if(G!==null){let U=Math.max(0,K.start),V=Math.min(G.count,K.start+K.count);for(let F=U,M=V;F<M;F++){let z=G.getX(F);C7.fromBufferAttribute(q,z),RJ(C7,z,W,Q,$,J,this)}}else{let U=Math.max(0,K.start),V=Math.min(q.count,K.start+K.count);for(let F=U,M=V;F<M;F++)C7.fromBufferAttribute(q,F),RJ(C7,F,W,Q,$,J,this)}}updateMorphTargets(){let J=this.geometry.morphAttributes,Z=Object.keys(J);if(Z.length>0){let Q=J[Z[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let X=0,K=Q.length;X<K;X++){let Y=Q[X].name||String(X);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=X}}}}}function RJ($,J,Z,Q,X,K,Y){let W=u9.distanceSqToPoint($);if(W<Z){let G=new _;u9.closestPointToPoint($,G),G.applyMatrix4(Q);let H=X.ray.origin.distanceTo(G);if(H<X.near||H>X.far)return;K.push({distance:H,distanceToRay:Math.sqrt(W),point:G,index:J,face:null,faceIndex:null,barycoord:null,object:Y})}}class t6 extends v1{constructor($,J,Z,Q,X,K,Y,W,G){super($,J,Z,Q,X,K,Y,W,G);this.isCanvasTexture=!0,this.needsUpdate=!0}}class F6{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt($,J){let Z=this.getUtoTmapping($);return this.getPoint(Z,J)}getPoints($=5){let J=[];for(let Z=0;Z<=$;Z++)J.push(this.getPoint(Z/$));return J}getSpacedPoints($=5){let J=[];for(let Z=0;Z<=$;Z++)J.push(this.getPointAt(Z/$));return J}getLength(){let $=this.getLengths();return $[$.length-1]}getLengths($=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===$+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let J=[],Z,Q=this.getPoint(0),X=0;J.push(0);for(let K=1;K<=$;K++)Z=this.getPoint(K/$),X+=Z.distanceTo(Q),J.push(X),Q=Z;return this.cacheArcLengths=J,J}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping($,J){let Z=this.getLengths(),Q=0,X=Z.length,K;if(J)K=J;else K=$*Z[X-1];let Y=0,W=X-1,G;while(Y<=W)if(Q=Math.floor(Y+(W-Y)/2),G=Z[Q]-K,G<0)Y=Q+1;else if(G>0)W=Q-1;else{W=Q;break}if(Q=W,Z[Q]===K)return Q/(X-1);let H=Z[Q],U=Z[Q+1]-H,V=(K-H)/U;return(Q+V)/(X-1)}getTangent($,J){let Q=$-0.0001,X=$+0.0001;if(Q<0)Q=0;if(X>1)X=1;let K=this.getPoint(Q),Y=this.getPoint(X),W=J||(K.isVector2?new i:new _);return W.copy(Y).sub(K).normalize(),W}getTangentAt($,J){let Z=this.getUtoTmapping($);return this.getTangent(Z,J)}computeFrenetFrames($,J){let Z=new _,Q=[],X=[],K=[],Y=new _,W=new t0;for(let V=0;V<=$;V++){let F=V/$;Q[V]=this.getTangentAt(F,new _)}X[0]=new _,K[0]=new _;let G=Number.MAX_VALUE,H=Math.abs(Q[0].x),q=Math.abs(Q[0].y),U=Math.abs(Q[0].z);if(H<=G)G=H,Z.set(1,0,0);if(q<=G)G=q,Z.set(0,1,0);if(U<=G)Z.set(0,0,1);Y.crossVectors(Q[0],Z).normalize(),X[0].crossVectors(Q[0],Y),K[0].crossVectors(Q[0],X[0]);for(let V=1;V<=$;V++){if(X[V]=X[V-1].clone(),K[V]=K[V-1].clone(),Y.crossVectors(Q[V-1],Q[V]),Y.length()>Number.EPSILON){Y.normalize();let F=Math.acos(C1(Q[V-1].dot(Q[V]),-1,1));X[V].applyMatrix4(W.makeRotationAxis(Y,F))}K[V].crossVectors(Q[V],X[V])}if(J===!0){let V=Math.acos(C1(X[0].dot(X[$]),-1,1));if(V/=$,Q[0].dot(Y.crossVectors(X[0],X[$]))>0)V=-V;for(let F=1;F<=$;F++)X[F].applyMatrix4(W.makeRotationAxis(Q[F],V*F)),K[F].crossVectors(Q[F],X[F])}return{tangents:Q,normals:X,binormals:K}}clone(){return new this.constructor().copy(this)}copy($){return this.arcLengthDivisions=$.arcLengthDivisions,this}toJSON(){let $={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return $.arcLengthDivisions=this.arcLengthDivisions,$.type=this.type,$}fromJSON($){return this.arcLengthDivisions=$.arcLengthDivisions,this}}class h7 extends F6{constructor($=0,J=0,Z=1,Q=1,X=0,K=Math.PI*2,Y=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=$,this.aY=J,this.xRadius=Z,this.yRadius=Q,this.aStartAngle=X,this.aEndAngle=K,this.aClockwise=Y,this.aRotation=W}getPoint($,J=new i){let Z=J,Q=Math.PI*2,X=this.aEndAngle-this.aStartAngle,K=Math.abs(X)<Number.EPSILON;while(X<0)X+=Q;while(X>Q)X-=Q;if(X<Number.EPSILON)if(K)X=0;else X=Q;if(this.aClockwise===!0&&!K)if(X===Q)X=-Q;else X=X-Q;let Y=this.aStartAngle+$*X,W=this.aX+this.xRadius*Math.cos(Y),G=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let H=Math.cos(this.aRotation),q=Math.sin(this.aRotation),U=W-this.aX,V=G-this.aY;W=U*H-V*q+this.aX,G=U*q+V*H+this.aY}return Z.set(W,G)}copy($){return super.copy($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}toJSON(){let $=super.toJSON();return $.aX=this.aX,$.aY=this.aY,$.xRadius=this.xRadius,$.yRadius=this.yRadius,$.aStartAngle=this.aStartAngle,$.aEndAngle=this.aEndAngle,$.aClockwise=this.aClockwise,$.aRotation=this.aRotation,$}fromJSON($){return super.fromJSON($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}}class UZ extends h7{constructor($,J,Z,Q,X,K){super($,J,Z,Z,Q,X,K);this.isArcCurve=!0,this.type="ArcCurve"}}function Y4(){let $=0,J=0,Z=0,Q=0;function X(K,Y,W,G){$=K,J=W,Z=-3*K+3*Y-2*W-G,Q=2*K-2*Y+W+G}return{initCatmullRom:function(K,Y,W,G,H){X(Y,W,H*(W-K),H*(G-Y))},initNonuniformCatmullRom:function(K,Y,W,G,H,q,U){let V=(Y-K)/H-(W-K)/(H+q)+(W-Y)/q,F=(W-Y)/q-(G-Y)/(q+U)+(G-W)/U;V*=q,F*=q,X(Y,W,V,F)},calc:function(K){let Y=K*K,W=Y*K;return $+J*K+Z*Y+Q*W}}}var L7=new _,v9=new Y4,f9=new Y4,h9=new Y4;class VZ extends F6{constructor($=[],J=!1,Z="centripetal",Q=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=$,this.closed=J,this.curveType=Z,this.tension=Q}getPoint($,J=new _){let Z=J,Q=this.points,X=Q.length,K=(X-(this.closed?0:1))*$,Y=Math.floor(K),W=K-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/X)+1)*X;else if(W===0&&Y===X-1)Y=X-2,W=1;let G,H;if(this.closed||Y>0)G=Q[(Y-1)%X];else L7.subVectors(Q[0],Q[1]).add(Q[0]),G=L7;let q=Q[Y%X],U=Q[(Y+1)%X];if(this.closed||Y+2<X)H=Q[(Y+2)%X];else L7.subVectors(Q[X-1],Q[X-2]).add(Q[X-1]),H=L7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,F=Math.pow(G.distanceToSquared(q),V),M=Math.pow(q.distanceToSquared(U),V),z=Math.pow(U.distanceToSquared(H),V);if(M<0.0001)M=1;if(F<0.0001)F=M;if(z<0.0001)z=M;v9.initNonuniformCatmullRom(G.x,q.x,U.x,H.x,F,M,z),f9.initNonuniformCatmullRom(G.y,q.y,U.y,H.y,F,M,z),h9.initNonuniformCatmullRom(G.z,q.z,U.z,H.z,F,M,z)}else if(this.curveType==="catmullrom")v9.initCatmullRom(G.x,q.x,U.x,H.x,this.tension),f9.initCatmullRom(G.y,q.y,U.y,H.y,this.tension),h9.initCatmullRom(G.z,q.z,U.z,H.z,this.tension);return Z.set(v9.calc(W),f9.calc(W),h9.calc(W)),Z}copy($){super.copy($),this.points=[];for(let J=0,Z=$.points.length;J<Z;J++){let Q=$.points[J];this.points.push(Q.clone())}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Z=this.points.length;J<Z;J++){let Q=this.points[J];$.points.push(Q.toArray())}return $.closed=this.closed,$.curveType=this.curveType,$.tension=this.tension,$}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Z=$.points.length;J<Z;J++){let Q=$.points[J];this.points.push(new _().fromArray(Q))}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}}function OJ($,J,Z,Q,X){let K=(Q-J)*0.5,Y=(X-Z)*0.5,W=$*$,G=$*W;return(2*Z-2*Q+K+Y)*G+(-3*Z+3*Q-2*K-Y)*W+K*$+Z}function T2($,J){let Z=1-$;return Z*Z*J}function S2($,J){return 2*(1-$)*$*J}function P2($,J){return $*$*J}function _8($,J,Z,Q){return T2($,J)+S2($,Z)+P2($,Q)}function j2($,J){let Z=1-$;return Z*Z*Z*J}function x2($,J){let Z=1-$;return 3*Z*Z*$*J}function y2($,J){return 3*(1-$)*$*$*J}function b2($,J){return $*$*$*J}function C8($,J,Z,Q,X){return j2($,J)+x2($,Z)+y2($,Q)+b2($,X)}class W4 extends F6{constructor($=new i,J=new i,Z=new i,Q=new i){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=$,this.v1=J,this.v2=Z,this.v3=Q}getPoint($,J=new i){let Z=J,Q=this.v0,X=this.v1,K=this.v2,Y=this.v3;return Z.set(C8($,Q.x,X.x,K.x,Y.x),C8($,Q.y,X.y,K.y,Y.y)),Z}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class FZ extends F6{constructor($=new _,J=new _,Z=new _,Q=new _){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=$,this.v1=J,this.v2=Z,this.v3=Q}getPoint($,J=new _){let Z=J,Q=this.v0,X=this.v1,K=this.v2,Y=this.v3;return Z.set(C8($,Q.x,X.x,K.x,Y.x),C8($,Q.y,X.y,K.y,Y.y),C8($,Q.z,X.z,K.z,Y.z)),Z}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class G4 extends F6{constructor($=new i,J=new i){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=$,this.v2=J}getPoint($,J=new i){let Z=J;if($===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar($).add(this.v1);return Z}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new i){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class NZ extends F6{constructor($=new _,J=new _){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=$,this.v2=J}getPoint($,J=new _){let Z=J;if($===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar($).add(this.v1);return Z}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new _){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class H4 extends F6{constructor($=new i,J=new i,Z=new i){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=$,this.v1=J,this.v2=Z}getPoint($,J=new i){let Z=J,Q=this.v0,X=this.v1,K=this.v2;return Z.set(_8($,Q.x,X.x,K.x),_8($,Q.y,X.y,K.y)),Z}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class DZ extends F6{constructor($=new _,J=new _,Z=new _){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=$,this.v1=J,this.v2=Z}getPoint($,J=new _){let Z=J,Q=this.v0,X=this.v1,K=this.v2;return Z.set(_8($,Q.x,X.x,K.x),_8($,Q.y,X.y,K.y),_8($,Q.z,X.z,K.z)),Z}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class q4 extends F6{constructor($=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=$}getPoint($,J=new i){let Z=J,Q=this.points,X=(Q.length-1)*$,K=Math.floor(X),Y=X-K,W=Q[K===0?K:K-1],G=Q[K],H=Q[K>Q.length-2?Q.length-1:K+1],q=Q[K>Q.length-3?Q.length-1:K+2];return Z.set(OJ(Y,W.x,G.x,H.x,q.x),OJ(Y,W.y,G.y,H.y,q.y)),Z}copy($){super.copy($),this.points=[];for(let J=0,Z=$.points.length;J<Z;J++){let Q=$.points[J];this.points.push(Q.clone())}return this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Z=this.points.length;J<Z;J++){let Q=this.points[J];$.points.push(Q.toArray())}return $}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Z=$.points.length;J<Z;J++){let Q=$.points[J];this.points.push(new i().fromArray(Q))}return this}}var l9=Object.freeze({__proto__:null,ArcCurve:UZ,CatmullRomCurve3:VZ,CubicBezierCurve:W4,CubicBezierCurve3:FZ,EllipseCurve:h7,LineCurve:G4,LineCurve3:NZ,QuadraticBezierCurve:H4,QuadraticBezierCurve3:DZ,SplineCurve:q4});class MZ extends F6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add($){this.curves.push($)}closePath(){let $=this.curves[0].getPoint(0),J=this.curves[this.curves.length-1].getPoint(1);if(!$.equals(J)){let Z=$.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new l9[Z](J,$))}return this}getPoint($,J){let Z=$*this.getLength(),Q=this.getCurveLengths(),X=0;while(X<Q.length){if(Q[X]>=Z){let K=Q[X]-Z,Y=this.curves[X],W=Y.getLength(),G=W===0?0:1-K/W;return Y.getPointAt(G,J)}X++}return null}getLength(){let $=this.getCurveLengths();return $[$.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let $=[],J=0;for(let Z=0,Q=this.curves.length;Z<Q;Z++)J+=this.curves[Z].getLength(),$.push(J);return this.cacheLengths=$,$}getSpacedPoints($=40){let J=[];for(let Z=0;Z<=$;Z++)J.push(this.getPoint(Z/$));if(this.autoClose)J.push(J[0]);return J}getPoints($=12){let J=[],Z;for(let Q=0,X=this.curves;Q<X.length;Q++){let K=X[Q],Y=K.isEllipseCurve?$*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?$*K.points.length:$,W=K.getPoints(Y);for(let G=0;G<W.length;G++){let H=W[G];if(Z&&Z.equals(H))continue;J.push(H),Z=H}}if(this.autoClose&&J.length>1&&!J[J.length-1].equals(J[0]))J.push(J[0]);return J}copy($){super.copy($),this.curves=[];for(let J=0,Z=$.curves.length;J<Z;J++){let Q=$.curves[J];this.curves.push(Q.clone())}return this.autoClose=$.autoClose,this}toJSON(){let $=super.toJSON();$.autoClose=this.autoClose,$.curves=[];for(let J=0,Z=this.curves.length;J<Z;J++){let Q=this.curves[J];$.curves.push(Q.toJSON())}return $}fromJSON($){super.fromJSON($),this.autoClose=$.autoClose,this.curves=[];for(let J=0,Z=$.curves.length;J<Z;J++){let Q=$.curves[J];this.curves.push(new l9[Q.type]().fromJSON(Q))}return this}}class d9 extends MZ{constructor($){super();if(this.type="Path",this.currentPoint=new i,$)this.setFromPoints($)}setFromPoints($){this.moveTo($[0].x,$[0].y);for(let J=1,Z=$.length;J<Z;J++)this.lineTo($[J].x,$[J].y);return this}moveTo($,J){return this.currentPoint.set($,J),this}lineTo($,J){let Z=new G4(this.currentPoint.clone(),new i($,J));return this.curves.push(Z),this.currentPoint.set($,J),this}quadraticCurveTo($,J,Z,Q){let X=new H4(this.currentPoint.clone(),new i($,J),new i(Z,Q));return this.curves.push(X),this.currentPoint.set(Z,Q),this}bezierCurveTo($,J,Z,Q,X,K){let Y=new W4(this.currentPoint.clone(),new i($,J),new i(Z,Q),new i(X,K));return this.curves.push(Y),this.currentPoint.set(X,K),this}splineThru($){let J=[this.currentPoint.clone()].concat($),Z=new q4(J);return this.curves.push(Z),this.currentPoint.copy($[$.length-1]),this}arc($,J,Z,Q,X,K){let Y=this.currentPoint.x,W=this.currentPoint.y;return this.absarc($+Y,J+W,Z,Q,X,K),this}absarc($,J,Z,Q,X,K){return this.absellipse($,J,Z,Z,Q,X,K),this}ellipse($,J,Z,Q,X,K,Y,W){let G=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse($+G,J+H,Z,Q,X,K,Y,W),this}absellipse($,J,Z,Q,X,K,Y,W){let G=new h7($,J,Z,Q,X,K,Y,W);if(this.curves.length>0){let q=G.getPoint(0);if(!q.equals(this.currentPoint))this.lineTo(q.x,q.y)}this.curves.push(G);let H=G.getPoint(1);return this.currentPoint.copy(H),this}copy($){return super.copy($),this.currentPoint.copy($.currentPoint),this}toJSON(){let $=super.toJSON();return $.currentPoint=this.currentPoint.toArray(),$}fromJSON($){return super.fromJSON($),this.currentPoint.fromArray($.currentPoint),this}}class a5 extends V1{constructor($=[new i(0,-0.5),new i(0.5,0),new i(0,0.5)],J=12,Z=0,Q=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:$,segments:J,phiStart:Z,phiLength:Q},J=Math.floor(J),Q=C1(Q,0,Math.PI*2);let X=[],K=[],Y=[],W=[],G=[],H=1/J,q=new _,U=new i,V=new _,F=new _,M=new _,z=0,N=0;for(let D=0;D<=$.length-1;D++)switch(D){case 0:z=$[D+1].x-$[D].x,N=$[D+1].y-$[D].y,V.x=N*1,V.y=-z,V.z=N*0,M.copy(V),V.normalize(),W.push(V.x,V.y,V.z);break;case $.length-1:W.push(M.x,M.y,M.z);break;default:z=$[D+1].x-$[D].x,N=$[D+1].y-$[D].y,V.x=N*1,V.y=-z,V.z=N*0,F.copy(V),V.x+=M.x,V.y+=M.y,V.z+=M.z,V.normalize(),W.push(V.x,V.y,V.z),M.copy(F)}for(let D=0;D<=J;D++){let L=Z+D*H*Q,R=Math.sin(L),k=Math.cos(L);for(let j=0;j<=$.length-1;j++){q.x=$[j].x*R,q.y=$[j].y,q.z=$[j].x*k,K.push(q.x,q.y,q.z),U.x=D/J,U.y=j/($.length-1),Y.push(U.x,U.y);let A=W[3*j+0]*R,w=W[3*j+1],b=W[3*j+0]*k;G.push(A,w,b)}}for(let D=0;D<J;D++)for(let L=0;L<$.length-1;L++){let R=L+D*$.length,k=R,j=R+$.length,A=R+$.length+1,w=R+1;X.push(k,j,w),X.push(A,w,j)}this.setIndex(X),this.setAttribute("position",new s0(K,3)),this.setAttribute("uv",new s0(Y,2)),this.setAttribute("normal",new s0(G,3))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new a5($.points,$.segments,$.phiStart,$.phiLength)}}class b8 extends V1{constructor($=1,J=32,Z=0,Q=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:$,segments:J,thetaStart:Z,thetaLength:Q},J=Math.max(3,J);let X=[],K=[],Y=[],W=[],G=new _,H=new i;K.push(0,0,0),Y.push(0,0,1),W.push(0.5,0.5);for(let q=0,U=3;q<=J;q++,U+=3){let V=Z+q/J*Q;G.x=$*Math.cos(V),G.y=$*Math.sin(V),K.push(G.x,G.y,G.z),Y.push(0,0,1),H.x=(K[U]/$+1)/2,H.y=(K[U+1]/$+1)/2,W.push(H.x,H.y)}for(let q=1;q<=J;q++)X.push(q,q+1,0);this.setIndex(X),this.setAttribute("position",new s0(K,3)),this.setAttribute("normal",new s0(Y,3)),this.setAttribute("uv",new s0(W,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new b8($.radius,$.segments,$.thetaStart,$.thetaLength)}}class r1 extends V1{constructor($=1,J=1,Z=1,Q=32,X=1,K=!1,Y=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:$,radiusBottom:J,height:Z,radialSegments:Q,heightSegments:X,openEnded:K,thetaStart:Y,thetaLength:W};let G=this;Q=Math.floor(Q),X=Math.floor(X);let H=[],q=[],U=[],V=[],F=0,M=[],z=Z/2,N=0;if(D(),K===!1){if($>0)L(!0);if(J>0)L(!1)}this.setIndex(H),this.setAttribute("position",new s0(q,3)),this.setAttribute("normal",new s0(U,3)),this.setAttribute("uv",new s0(V,2));function D(){let R=new _,k=new _,j=0,A=(J-$)/Z;for(let w=0;w<=X;w++){let b=[],B=w/X,E=B*(J-$)+$;for(let S=0;S<=Q;S++){let v=S/Q,h=v*W+Y,p=Math.sin(h),l=Math.cos(h);k.x=E*p,k.y=-B*Z+z,k.z=E*l,q.push(k.x,k.y,k.z),R.set(p,A,l).normalize(),U.push(R.x,R.y,R.z),V.push(v,1-B),b.push(F++)}M.push(b)}for(let w=0;w<Q;w++)for(let b=0;b<X;b++){let B=M[b][w],E=M[b+1][w],S=M[b+1][w+1],v=M[b][w+1];if($>0||b!==0)H.push(B,E,v),j+=3;if(J>0||b!==X-1)H.push(E,S,v),j+=3}G.addGroup(N,j,0),N+=j}function L(R){let k=F,j=new i,A=new _,w=0,b=R===!0?$:J,B=R===!0?1:-1;for(let S=1;S<=Q;S++)q.push(0,z*B,0),U.push(0,B,0),V.push(0.5,0.5),F++;let E=F;for(let S=0;S<=Q;S++){let h=S/Q*W+Y,p=Math.cos(h),l=Math.sin(h);A.x=b*l,A.y=z*B,A.z=b*p,q.push(A.x,A.y,A.z),U.push(0,B,0),j.x=p*0.5+0.5,j.y=l*0.5*B+0.5,V.push(j.x,j.y),F++}for(let S=0;S<Q;S++){let v=k+S,h=E+S;if(R===!0)H.push(h,h+1,v);else H.push(h+1,h,v);w+=3}G.addGroup(N,w,R===!0?1:2),N+=w}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new r1($.radiusTop,$.radiusBottom,$.height,$.radialSegments,$.heightSegments,$.openEnded,$.thetaStart,$.thetaLength)}}class p7 extends d9{constructor($){super($);this.uuid=B6(),this.type="Shape",this.holes=[]}getPointsHoles($){let J=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++)J[Z]=this.holes[Z].getPoints($);return J}extractPoints($){return{shape:this.getPoints($),holes:this.getPointsHoles($)}}copy($){super.copy($),this.holes=[];for(let J=0,Z=$.holes.length;J<Z;J++){let Q=$.holes[J];this.holes.push(Q.clone())}return this}toJSON(){let $=super.toJSON();$.uuid=this.uuid,$.holes=[];for(let J=0,Z=this.holes.length;J<Z;J++){let Q=this.holes[J];$.holes.push(Q.toJSON())}return $}fromJSON($){super.fromJSON($),this.uuid=$.uuid,this.holes=[];for(let J=0,Z=$.holes.length;J<Z;J++){let Q=$.holes[J];this.holes.push(new d9().fromJSON(Q))}return this}}var v2={triangulate:function($,J,Z=2){let Q=J&&J.length,X=Q?J[0]*Z:$.length,K=zZ($,0,X,Z,!0),Y=[];if(!K||K.next===K.prev)return Y;let W,G,H,q,U,V,F;if(Q)K=m2($,J,K,Z);if($.length>80*Z){W=H=$[0],G=q=$[1];for(let M=Z;M<X;M+=Z){if(U=$[M],V=$[M+1],U<W)W=U;if(V<G)G=V;if(U>H)H=U;if(V>q)q=V}F=Math.max(H-W,q-G),F=F!==0?32767/F:0}return I8(K,Y,Z,W,G,F,0),Y}};function zZ($,J,Z,Q,X){let K,Y;if(X===t2($,J,Z,Q)>0)for(K=J;K<Z;K+=Q)Y=EJ(K,$[K],$[K+1],Y);else for(K=Z-Q;K>=J;K-=Q)Y=EJ(K,$[K],$[K+1],Y);if(Y&&g7(Y,Y.next))S8(Y),Y=Y.next;return Y}function q5($,J){if(!$)return $;if(!J)J=$;let Z=$,Q;do if(Q=!1,!Z.steiner&&(g7(Z,Z.next)||z1(Z.prev,Z,Z.next)===0)){if(S8(Z),Z=J=Z.prev,Z===Z.next)break;Q=!0}else Z=Z.next;while(Q||Z!==J);return J}function I8($,J,Z,Q,X,K,Y){if(!$)return;if(!Y&&K)n2($,Q,X,K);let W=$,G,H;while($.prev!==$.next){if(G=$.prev,H=$.next,K?h2($,Q,X,K):f2($)){J.push(G.i/Z|0),J.push($.i/Z|0),J.push(H.i/Z|0),S8($),$=H.next,W=H.next;continue}if($=H,$===W){if(!Y)I8(q5($),J,Z,Q,X,K,1);else if(Y===1)$=p2(q5($),J,Z),I8($,J,Z,Q,X,K,2);else if(Y===2)g2($,J,Z,Q,X,K);break}}}function f2($){let J=$.prev,Z=$,Q=$.next;if(z1(J,Z,Q)>=0)return!1;let X=J.x,K=Z.x,Y=Q.x,W=J.y,G=Z.y,H=Q.y,q=X<K?X<Y?X:Y:K<Y?K:Y,U=W<G?W<H?W:H:G<H?G:H,V=X>K?X>Y?X:Y:K>Y?K:Y,F=W>G?W>H?W:H:G>H?G:H,M=Q.next;while(M!==J){if(M.x>=q&&M.x<=V&&M.y>=U&&M.y<=F&&h5(X,W,K,G,Y,H,M.x,M.y)&&z1(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function h2($,J,Z,Q){let X=$.prev,K=$,Y=$.next;if(z1(X,K,Y)>=0)return!1;let W=X.x,G=K.x,H=Y.x,q=X.y,U=K.y,V=Y.y,F=W<G?W<H?W:H:G<H?G:H,M=q<U?q<V?q:V:U<V?U:V,z=W>G?W>H?W:H:G>H?G:H,N=q>U?q>V?q:V:U>V?U:V,D=c9(F,M,J,Z,Q),L=c9(z,N,J,Z,Q),R=$.prevZ,k=$.nextZ;while(R&&R.z>=D&&k&&k.z<=L){if(R.x>=F&&R.x<=z&&R.y>=M&&R.y<=N&&R!==X&&R!==Y&&h5(W,q,G,U,H,V,R.x,R.y)&&z1(R.prev,R,R.next)>=0)return!1;if(R=R.prevZ,k.x>=F&&k.x<=z&&k.y>=M&&k.y<=N&&k!==X&&k!==Y&&h5(W,q,G,U,H,V,k.x,k.y)&&z1(k.prev,k,k.next)>=0)return!1;k=k.nextZ}while(R&&R.z>=D){if(R.x>=F&&R.x<=z&&R.y>=M&&R.y<=N&&R!==X&&R!==Y&&h5(W,q,G,U,H,V,R.x,R.y)&&z1(R.prev,R,R.next)>=0)return!1;R=R.prevZ}while(k&&k.z<=L){if(k.x>=F&&k.x<=z&&k.y>=M&&k.y<=N&&k!==X&&k!==Y&&h5(W,q,G,U,H,V,k.x,k.y)&&z1(k.prev,k,k.next)>=0)return!1;k=k.nextZ}return!0}function p2($,J,Z){let Q=$;do{let X=Q.prev,K=Q.next.next;if(!g7(X,K)&&RZ(X,Q,Q.next,K)&&T8(X,K)&&T8(K,X))J.push(X.i/Z|0),J.push(Q.i/Z|0),J.push(K.i/Z|0),S8(Q),S8(Q.next),Q=$=K;Q=Q.next}while(Q!==$);return q5(Q)}function g2($,J,Z,Q,X,K){let Y=$;do{let W=Y.next.next;while(W!==Y.prev){if(Y.i!==W.i&&s2(Y,W)){let G=OZ(Y,W);Y=q5(Y,Y.next),G=q5(G,G.next),I8(Y,J,Z,Q,X,K,0),I8(G,J,Z,Q,X,K,0);return}W=W.next}Y=Y.next}while(Y!==$)}function m2($,J,Z,Q){let X=[],K,Y,W,G,H;for(K=0,Y=J.length;K<Y;K++){if(W=J[K]*Q,G=K<Y-1?J[K+1]*Q:$.length,H=zZ($,W,G,Q,!1),H===H.next)H.steiner=!0;X.push(o2(H))}X.sort(u2);for(K=0;K<X.length;K++)Z=l2(X[K],Z);return Z}function u2($,J){return $.x-J.x}function l2($,J){let Z=d2($,J);if(!Z)return J;let Q=OZ(Z,$);return q5(Q,Q.next),q5(Z,Z.next)}function d2($,J){let Z=J,Q=-1/0,X,K=$.x,Y=$.y;do{if(Y<=Z.y&&Y>=Z.next.y&&Z.next.y!==Z.y){let V=Z.x+(Y-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(V<=K&&V>Q){if(Q=V,X=Z.x<Z.next.x?Z:Z.next,V===K)return X}}Z=Z.next}while(Z!==J);if(!X)return null;let W=X,G=X.x,H=X.y,q=1/0,U;Z=X;do{if(K>=Z.x&&Z.x>=G&&K!==Z.x&&h5(Y<H?K:Q,Y,G,H,Y<H?Q:K,Y,Z.x,Z.y)){if(U=Math.abs(Y-Z.y)/(K-Z.x),T8(Z,$)&&(U<q||U===q&&(Z.x>X.x||Z.x===X.x&&c2(X,Z))))X=Z,q=U}Z=Z.next}while(Z!==W);return X}function c2($,J){return z1($.prev,$,J.prev)<0&&z1(J.next,$,$.next)<0}function n2($,J,Z,Q){let X=$;do{if(X.z===0)X.z=c9(X.x,X.y,J,Z,Q);X.prevZ=X.prev,X.nextZ=X.next,X=X.next}while(X!==$);X.prevZ.nextZ=null,X.prevZ=null,i2(X)}function i2($){let J,Z,Q,X,K,Y,W,G,H=1;do{Z=$,$=null,K=null,Y=0;while(Z){Y++,Q=Z,W=0;for(J=0;J<H;J++)if(W++,Q=Q.nextZ,!Q)break;G=H;while(W>0||G>0&&Q){if(W!==0&&(G===0||!Q||Z.z<=Q.z))X=Z,Z=Z.nextZ,W--;else X=Q,Q=Q.nextZ,G--;if(K)K.nextZ=X;else $=X;X.prevZ=K,K=X}Z=Q}K.nextZ=null,H*=2}while(Y>1);return $}function c9($,J,Z,Q,X){return $=($-Z)*X|0,J=(J-Q)*X|0,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,$|J<<1}function o2($){let J=$,Z=$;do{if(J.x<Z.x||J.x===Z.x&&J.y<Z.y)Z=J;J=J.next}while(J!==$);return Z}function h5($,J,Z,Q,X,K,Y,W){return(X-Y)*(J-W)>=($-Y)*(K-W)&&($-Y)*(Q-W)>=(Z-Y)*(J-W)&&(Z-Y)*(K-W)>=(X-Y)*(Q-W)}function s2($,J){return $.next.i!==J.i&&$.prev.i!==J.i&&!a2($,J)&&(T8($,J)&&T8(J,$)&&r2($,J)&&(z1($.prev,$,J.prev)||z1($,J.prev,J))||g7($,J)&&z1($.prev,$,$.next)>0&&z1(J.prev,J,J.next)>0)}function z1($,J,Z){return(J.y-$.y)*(Z.x-J.x)-(J.x-$.x)*(Z.y-J.y)}function g7($,J){return $.x===J.x&&$.y===J.y}function RZ($,J,Z,Q){let X=A7(z1($,J,Z)),K=A7(z1($,J,Q)),Y=A7(z1(Z,Q,$)),W=A7(z1(Z,Q,J));if(X!==K&&Y!==W)return!0;if(X===0&&k7($,Z,J))return!0;if(K===0&&k7($,Q,J))return!0;if(Y===0&&k7(Z,$,Q))return!0;if(W===0&&k7(Z,J,Q))return!0;return!1}function k7($,J,Z){return J.x<=Math.max($.x,Z.x)&&J.x>=Math.min($.x,Z.x)&&J.y<=Math.max($.y,Z.y)&&J.y>=Math.min($.y,Z.y)}function A7($){return $>0?1:$<0?-1:0}function a2($,J){let Z=$;do{if(Z.i!==$.i&&Z.next.i!==$.i&&Z.i!==J.i&&Z.next.i!==J.i&&RZ(Z,Z.next,$,J))return!0;Z=Z.next}while(Z!==$);return!1}function T8($,J){return z1($.prev,$,$.next)<0?z1($,J,$.next)>=0&&z1($,$.prev,J)>=0:z1($,J,$.prev)<0||z1($,$.next,J)<0}function r2($,J){let Z=$,Q=!1,X=($.x+J.x)/2,K=($.y+J.y)/2;do{if(Z.y>K!==Z.next.y>K&&Z.next.y!==Z.y&&X<(Z.next.x-Z.x)*(K-Z.y)/(Z.next.y-Z.y)+Z.x)Q=!Q;Z=Z.next}while(Z!==$);return Q}function OZ($,J){let Z=new n9($.i,$.x,$.y),Q=new n9(J.i,J.x,J.y),X=$.next,K=J.prev;return $.next=J,J.prev=$,Z.next=X,X.prev=Z,Q.next=Z,Z.prev=Q,K.next=Q,Q.prev=K,Q}function EJ($,J,Z,Q){let X=new n9($,J,Z);if(!Q)X.prev=X,X.next=X;else X.next=Q.next,X.prev=Q,Q.next.prev=X,Q.next=X;return X}function S8($){if($.next.prev=$.prev,$.prev.next=$.next,$.prevZ)$.prevZ.nextZ=$.nextZ;if($.nextZ)$.nextZ.prevZ=$.prevZ}function n9($,J,Z){this.i=$,this.x=J,this.y=Z,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function t2($,J,Z,Q){let X=0;for(let K=J,Y=Z-Q;K<Z;K+=Q)X+=($[Y]-$[K])*($[K+1]+$[Y+1]),Y=K;return X}class L8{static area($){let J=$.length,Z=0;for(let Q=J-1,X=0;X<J;Q=X++)Z+=$[Q].x*$[X].y-$[X].x*$[Q].y;return Z*0.5}static isClockWise($){return L8.area($)<0}static triangulateShape($,J){let Z=[],Q=[],X=[];BJ($),_J(Z,$);let K=$.length;J.forEach(BJ);for(let W=0;W<J.length;W++)Q.push(K),K+=J[W].length,_J(Z,J[W]);let Y=v2.triangulate(Z,Q);for(let W=0;W<Y.length;W+=3)X.push(Y.slice(W,W+3));return X}}function BJ($){let J=$.length;if(J>2&&$[J-1].equals($[0]))$.pop()}function _J($,J){for(let Z=0;Z<J.length;Z++)$.push(J[Z].x),$.push(J[Z].y)}class m7 extends V1{constructor($=new p7([new i(0.5,0.5),new i(-0.5,0.5),new i(-0.5,-0.5),new i(0.5,-0.5)]),J={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:$,options:J},$=Array.isArray($)?$:[$];let Z=this,Q=[],X=[];for(let Y=0,W=$.length;Y<W;Y++){let G=$[Y];K(G)}this.setAttribute("position",new s0(Q,3)),this.setAttribute("uv",new s0(X,2)),this.computeVertexNormals();function K(Y){let W=[],G=J.curveSegments!==void 0?J.curveSegments:12,H=J.steps!==void 0?J.steps:1,q=J.depth!==void 0?J.depth:1,U=J.bevelEnabled!==void 0?J.bevelEnabled:!0,V=J.bevelThickness!==void 0?J.bevelThickness:0.2,F=J.bevelSize!==void 0?J.bevelSize:V-0.1,M=J.bevelOffset!==void 0?J.bevelOffset:0,z=J.bevelSegments!==void 0?J.bevelSegments:3,N=J.extrudePath,D=J.UVGenerator!==void 0?J.UVGenerator:e2,L,R=!1,k,j,A,w;if(N)L=N.getSpacedPoints(H),R=!0,U=!1,k=N.computeFrenetFrames(H,!1),j=new _,A=new _,w=new _;if(!U)z=0,V=0,F=0,M=0;let b=Y.extractPoints(G),B=b.shape,E=b.holes;if(!L8.isClockWise(B)){B=B.reverse();for(let a=0,Q0=E.length;a<Q0;a++){let T=E[a];if(L8.isClockWise(T))E[a]=T.reverse()}}let v=L8.triangulateShape(B,E),h=B;for(let a=0,Q0=E.length;a<Q0;a++){let T=E[a];B=B.concat(T)}function p(a,Q0,T){if(!Q0)console.error("THREE.ExtrudeGeometry: vec does not exist");return a.clone().addScaledVector(Q0,T)}let l=B.length,d=v.length;function r(a,Q0,T){let B0,X0,L0,J0=a.x-Q0.x,v0=a.y-Q0.y,M0=T.x-a.x,_0=T.y-a.y,I=J0*J0+v0*v0,O=J0*_0-v0*M0;if(Math.abs(O)>Number.EPSILON){let f=Math.sqrt(I),o=Math.sqrt(M0*M0+_0*_0),e=Q0.x-v0/f,c=Q0.y+J0/f,P0=T.x-_0/o,V0=T.y+M0/o,F0=((P0-e)*_0-(V0-c)*M0)/(J0*_0-v0*M0);B0=e+J0*F0-a.x,X0=c+v0*F0-a.y;let p0=B0*B0+X0*X0;if(p0<=2)return new i(B0,X0);else L0=Math.sqrt(p0/2)}else{let f=!1;if(J0>Number.EPSILON){if(M0>Number.EPSILON)f=!0}else if(J0<-Number.EPSILON){if(M0<-Number.EPSILON)f=!0}else if(Math.sign(v0)===Math.sign(_0))f=!0;if(f)B0=-v0,X0=J0,L0=Math.sqrt(I);else B0=J0,X0=v0,L0=Math.sqrt(I/2)}return new i(B0/L0,X0/L0)}let g=[];for(let a=0,Q0=h.length,T=Q0-1,B0=a+1;a<Q0;a++,T++,B0++){if(T===Q0)T=0;if(B0===Q0)B0=0;g[a]=r(h[a],h[T],h[B0])}let q0=[],H0,A0=g.concat();for(let a=0,Q0=E.length;a<Q0;a++){let T=E[a];H0=[];for(let B0=0,X0=T.length,L0=X0-1,J0=B0+1;B0<X0;B0++,L0++,J0++){if(L0===X0)L0=0;if(J0===X0)J0=0;H0[B0]=r(T[B0],T[L0],T[J0])}q0.push(H0),A0=A0.concat(H0)}for(let a=0;a<z;a++){let Q0=a/z,T=V*Math.cos(Q0*Math.PI/2),B0=F*Math.sin(Q0*Math.PI/2)+M;for(let X0=0,L0=h.length;X0<L0;X0++){let J0=p(h[X0],g[X0],B0);O0(J0.x,J0.y,-T)}for(let X0=0,L0=E.length;X0<L0;X0++){let J0=E[X0];H0=q0[X0];for(let v0=0,M0=J0.length;v0<M0;v0++){let _0=p(J0[v0],H0[v0],B0);O0(_0.x,_0.y,-T)}}}let x0=F+M;for(let a=0;a<l;a++){let Q0=U?p(B[a],A0[a],x0):B[a];if(!R)O0(Q0.x,Q0.y,0);else A.copy(k.normals[0]).multiplyScalar(Q0.x),j.copy(k.binormals[0]).multiplyScalar(Q0.y),w.copy(L[0]).add(A).add(j),O0(w.x,w.y,w.z)}for(let a=1;a<=H;a++)for(let Q0=0;Q0<l;Q0++){let T=U?p(B[Q0],A0[Q0],x0):B[Q0];if(!R)O0(T.x,T.y,q/H*a);else A.copy(k.normals[a]).multiplyScalar(T.x),j.copy(k.binormals[a]).multiplyScalar(T.y),w.copy(L[a]).add(A).add(j),O0(w.x,w.y,w.z)}for(let a=z-1;a>=0;a--){let Q0=a/z,T=V*Math.cos(Q0*Math.PI/2),B0=F*Math.sin(Q0*Math.PI/2)+M;for(let X0=0,L0=h.length;X0<L0;X0++){let J0=p(h[X0],g[X0],B0);O0(J0.x,J0.y,q+T)}for(let X0=0,L0=E.length;X0<L0;X0++){let J0=E[X0];H0=q0[X0];for(let v0=0,M0=J0.length;v0<M0;v0++){let _0=p(J0[v0],H0[v0],B0);if(!R)O0(_0.x,_0.y,q+T);else O0(_0.x,_0.y+L[H-1].y,L[H-1].x+T)}}}n(),$0();function n(){let a=Q.length/3;if(U){let Q0=0,T=l*Q0;for(let B0=0;B0<d;B0++){let X0=v[B0];G0(X0[2]+T,X0[1]+T,X0[0]+T)}Q0=H+z*2,T=l*Q0;for(let B0=0;B0<d;B0++){let X0=v[B0];G0(X0[0]+T,X0[1]+T,X0[2]+T)}}else{for(let Q0=0;Q0<d;Q0++){let T=v[Q0];G0(T[2],T[1],T[0])}for(let Q0=0;Q0<d;Q0++){let T=v[Q0];G0(T[0]+l*H,T[1]+l*H,T[2]+l*H)}}Z.addGroup(a,Q.length/3-a,0)}function $0(){let a=Q.length/3,Q0=0;k0(h,Q0),Q0+=h.length;for(let T=0,B0=E.length;T<B0;T++){let X0=E[T];k0(X0,Q0),Q0+=X0.length}Z.addGroup(a,Q.length/3-a,1)}function k0(a,Q0){let T=a.length;while(--T>=0){let B0=T,X0=T-1;if(X0<0)X0=a.length-1;for(let L0=0,J0=H+z*2;L0<J0;L0++){let v0=l*L0,M0=l*(L0+1),_0=Q0+B0+v0,I=Q0+X0+v0,O=Q0+X0+M0,f=Q0+B0+M0;y0(_0,I,O,f)}}}function O0(a,Q0,T){W.push(a),W.push(Q0),W.push(T)}function G0(a,Q0,T){h0(a),h0(Q0),h0(T);let B0=Q.length/3,X0=D.generateTopUV(Z,Q,B0-3,B0-2,B0-1);b0(X0[0]),b0(X0[1]),b0(X0[2])}function y0(a,Q0,T,B0){h0(a),h0(Q0),h0(B0),h0(Q0),h0(T),h0(B0);let X0=Q.length/3,L0=D.generateSideWallUV(Z,Q,X0-6,X0-3,X0-2,X0-1);b0(L0[0]),b0(L0[1]),b0(L0[3]),b0(L0[1]),b0(L0[2]),b0(L0[3])}function h0(a){Q.push(W[a*3+0]),Q.push(W[a*3+1]),Q.push(W[a*3+2])}function b0(a){X.push(a.x),X.push(a.y)}}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}toJSON(){let $=super.toJSON(),J=this.parameters.shapes,Z=this.parameters.options;return $G(J,Z,$)}static fromJSON($,J){let Z=[];for(let X=0,K=$.shapes.length;X<K;X++){let Y=J[$.shapes[X]];Z.push(Y)}let Q=$.options.extrudePath;if(Q!==void 0)$.options.extrudePath=new l9[Q.type]().fromJSON(Q);return new m7(Z,$.options)}}var e2={generateTopUV:function($,J,Z,Q,X){let K=J[Z*3],Y=J[Z*3+1],W=J[Q*3],G=J[Q*3+1],H=J[X*3],q=J[X*3+1];return[new i(K,Y),new i(W,G),new i(H,q)]},generateSideWallUV:function($,J,Z,Q,X,K){let Y=J[Z*3],W=J[Z*3+1],G=J[Z*3+2],H=J[Q*3],q=J[Q*3+1],U=J[Q*3+2],V=J[X*3],F=J[X*3+1],M=J[X*3+2],z=J[K*3],N=J[K*3+1],D=J[K*3+2];if(Math.abs(W-q)<Math.abs(Y-H))return[new i(Y,1-G),new i(H,1-U),new i(V,1-M),new i(z,1-D)];else return[new i(W,1-G),new i(q,1-U),new i(F,1-M),new i(N,1-D)]}};function $G($,J,Z){if(Z.shapes=[],Array.isArray($))for(let Q=0,X=$.length;Q<X;Q++){let K=$[Q];Z.shapes.push(K.uuid)}else Z.shapes.push($.uuid);if(Z.options=Object.assign({},J),J.extrudePath!==void 0)Z.options.extrudePath=J.extrudePath.toJSON();return Z}class v8 extends V1{constructor($=1,J=0.4,Z=12,Q=48,X=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:$,tube:J,radialSegments:Z,tubularSegments:Q,arc:X},Z=Math.floor(Z),Q=Math.floor(Q);let K=[],Y=[],W=[],G=[],H=new _,q=new _,U=new _;for(let V=0;V<=Z;V++)for(let F=0;F<=Q;F++){let M=F/Q*X,z=V/Z*Math.PI*2;q.x=($+J*Math.cos(z))*Math.cos(M),q.y=($+J*Math.cos(z))*Math.sin(M),q.z=J*Math.sin(z),Y.push(q.x,q.y,q.z),H.x=$*Math.cos(M),H.y=$*Math.sin(M),U.subVectors(q,H).normalize(),W.push(U.x,U.y,U.z),G.push(F/Q),G.push(V/Z)}for(let V=1;V<=Z;V++)for(let F=1;F<=Q;F++){let M=(Q+1)*V+F-1,z=(Q+1)*(V-1)+F-1,N=(Q+1)*(V-1)+F,D=(Q+1)*V+F;K.push(M,z,D),K.push(z,N,D)}this.setIndex(K),this.setAttribute("position",new s0(Y,3)),this.setAttribute("normal",new s0(W,3)),this.setAttribute("uv",new s0(G,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new v8($.radius,$.tube,$.radialSegments,$.tubularSegments,$.arc)}}class U4 extends U1{static get type(){return"RawShaderMaterial"}constructor($){super($);this.isRawShaderMaterial=!0}}class A1 extends y6{static get type(){return"MeshStandardMaterial"}constructor($){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new R0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new i(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s1,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.defines={STANDARD:""},this.color.copy($.color),this.roughness=$.roughness,this.metalness=$.metalness,this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.emissive.copy($.emissive),this.emissiveMap=$.emissiveMap,this.emissiveIntensity=$.emissiveIntensity,this.bumpMap=$.bumpMap,this.bumpScale=$.bumpScale,this.normalMap=$.normalMap,this.normalMapType=$.normalMapType,this.normalScale.copy($.normalScale),this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.roughnessMap=$.roughnessMap,this.metalnessMap=$.metalnessMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.envMapIntensity=$.envMapIntensity,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.flatShading=$.flatShading,this.fog=$.fog,this}}function w7($,J,Z){if(!$||!Z&&$.constructor===J)return $;if(typeof J.BYTES_PER_ELEMENT==="number")return new J($);return Array.prototype.slice.call($)}function JG($){return ArrayBuffer.isView($)&&!($ instanceof DataView)}class f8{constructor($,J,Z,Q){this.parameterPositions=$,this._cachedIndex=0,this.resultBuffer=Q!==void 0?Q:new J.constructor(Z),this.sampleValues=J,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate($){let J=this.parameterPositions,Z=this._cachedIndex,Q=J[Z],X=J[Z-1];Z:{$:{let K;J:{Q:if(!($<Q)){for(let Y=Z+2;;){if(Q===void 0){if($<X)break Q;return Z=J.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===Y)break;if(X=Q,Q=J[++Z],$<Q)break $}K=J.length;break J}if(!($>=X)){let Y=J[1];if($<Y)Z=2,X=Y;for(let W=Z-2;;){if(X===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===W)break;if(Q=X,X=J[--Z-1],$>=X)break $}K=Z,Z=0;break J}break Z}while(Z<K){let Y=Z+K>>>1;if($<J[Y])K=Y;else Z=Y+1}if(Q=J[Z],X=J[Z-1],X===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===void 0)return Z=J.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,X,Q)}return this.interpolate_(Z,X,$,Q)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_($){let J=this.resultBuffer,Z=this.sampleValues,Q=this.valueSize,X=$*Q;for(let K=0;K!==Q;++K)J[K]=Z[X+K];return J}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class EZ extends f8{constructor($,J,Z,Q){super($,J,Z,Q);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_($,J,Z){let Q=this.parameterPositions,X=$-2,K=$+1,Y=Q[X],W=Q[K];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:X=$,Y=2*J-Z;break;case 2402:X=Q.length-2,Y=J+Q[X]-Q[X+1];break;default:X=$,Y=Z}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:K=$,W=2*Z-J;break;case 2402:K=1,W=Z+Q[1]-Q[0];break;default:K=$-1,W=J}let G=(Z-J)*0.5,H=this.valueSize;this._weightPrev=G/(J-Y),this._weightNext=G/(W-Z),this._offsetPrev=X*H,this._offsetNext=K*H}interpolate_($,J,Z,Q){let X=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,W=$*Y,G=W-Y,H=this._offsetPrev,q=this._offsetNext,U=this._weightPrev,V=this._weightNext,F=(Z-J)/(Q-J),M=F*F,z=M*F,N=-U*z+2*U*M-U*F,D=(1+U)*z+(-1.5-2*U)*M+(-0.5+U)*F+1,L=(-1-V)*z+(1.5+V)*M+0.5*F,R=V*z-V*M;for(let k=0;k!==Y;++k)X[k]=N*K[H+k]+D*K[G+k]+L*K[W+k]+R*K[q+k];return X}}class BZ extends f8{constructor($,J,Z,Q){super($,J,Z,Q)}interpolate_($,J,Z,Q){let X=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,W=$*Y,G=W-Y,H=(Z-J)/(Q-J),q=1-H;for(let U=0;U!==Y;++U)X[U]=K[G+U]*q+K[W+U]*H;return X}}class _Z extends f8{constructor($,J,Z,Q){super($,J,Z,Q)}interpolate_($){return this.copySampleValue_($-1)}}class C6{constructor($,J,Z,Q){if($===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(J===void 0||J.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+$);this.name=$,this.times=w7(J,this.TimeBufferType),this.values=w7(Z,this.ValueBufferType),this.setInterpolation(Q||this.DefaultInterpolation)}static toJSON($){let J=$.constructor,Z;if(J.toJSON!==this.toJSON)Z=J.toJSON($);else{Z={name:$.name,times:w7($.times,Array),values:w7($.values,Array)};let Q=$.getInterpolation();if(Q!==$.DefaultInterpolation)Z.interpolation=Q}return Z.type=$.ValueTypeName,Z}InterpolantFactoryMethodDiscrete($){return new _Z(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodLinear($){return new BZ(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodSmooth($){return new EZ(this.times,this.values,this.getValueSize(),$)}setInterpolation($){let J;switch($){case 2300:J=this.InterpolantFactoryMethodDiscrete;break;case 2301:J=this.InterpolantFactoryMethodLinear;break;case 2302:J=this.InterpolantFactoryMethodSmooth;break}if(J===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if($!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=J,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift($){if($!==0){let J=this.times;for(let Z=0,Q=J.length;Z!==Q;++Z)J[Z]+=$}return this}scale($){if($!==1){let J=this.times;for(let Z=0,Q=J.length;Z!==Q;++Z)J[Z]*=$}return this}trim($,J){let Z=this.times,Q=Z.length,X=0,K=Q-1;while(X!==Q&&Z[X]<$)++X;while(K!==-1&&Z[K]>J)--K;if(++K,X!==0||K!==Q){if(X>=K)K=Math.max(K,1),X=K-1;let Y=this.getValueSize();this.times=Z.slice(X,K),this.values=this.values.slice(X*Y,K*Y)}return this}validate(){let $=!0,J=this.getValueSize();if(J-Math.floor(J)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),$=!1;let Z=this.times,Q=this.values,X=Z.length;if(X===0)console.error("THREE.KeyframeTrack: Track is empty.",this),$=!1;let K=null;for(let Y=0;Y!==X;Y++){let W=Z[Y];if(typeof W==="number"&&isNaN(W)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,W),$=!1;break}if(K!==null&&K>W){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,W,K),$=!1;break}K=W}if(Q!==void 0){if(JG(Q))for(let Y=0,W=Q.length;Y!==W;++Y){let G=Q[Y];if(isNaN(G)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,G),$=!1;break}}}return $}optimize(){let $=this.times.slice(),J=this.values.slice(),Z=this.getValueSize(),Q=this.getInterpolation()===2302,X=$.length-1,K=1;for(let Y=1;Y<X;++Y){let W=!1,G=$[Y],H=$[Y+1];if(G!==H&&(Y!==1||G!==$[0]))if(!Q){let q=Y*Z,U=q-Z,V=q+Z;for(let F=0;F!==Z;++F){let M=J[q+F];if(M!==J[U+F]||M!==J[V+F]){W=!0;break}}}else W=!0;if(W){if(Y!==K){$[K]=$[Y];let q=Y*Z,U=K*Z;for(let V=0;V!==Z;++V)J[U+V]=J[q+V]}++K}}if(X>0){$[K]=$[X];for(let Y=X*Z,W=K*Z,G=0;G!==Z;++G)J[W+G]=J[Y+G];++K}if(K!==$.length)this.times=$.slice(0,K),this.values=J.slice(0,K*Z);else this.times=$,this.values=J;return this}clone(){let $=this.times.slice(),J=this.values.slice(),Q=new this.constructor(this.name,$,J);return Q.createInterpolant=this.createInterpolant,Q}}C6.prototype.TimeBufferType=Float32Array;C6.prototype.ValueBufferType=Float32Array;C6.prototype.DefaultInterpolation=2301;class r5 extends C6{constructor($,J,Z){super($,J,Z)}}r5.prototype.ValueTypeName="bool";r5.prototype.ValueBufferType=Array;r5.prototype.DefaultInterpolation=2300;r5.prototype.InterpolantFactoryMethodLinear=void 0;r5.prototype.InterpolantFactoryMethodSmooth=void 0;class CZ extends C6{}CZ.prototype.ValueTypeName="color";class LZ extends C6{}LZ.prototype.ValueTypeName="number";class kZ extends f8{constructor($,J,Z,Q){super($,J,Z,Q)}interpolate_($,J,Z,Q){let X=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,W=(Z-J)/(Q-J),G=$*Y;for(let H=G+Y;G!==H;G+=4)_6.slerpFlat(X,0,K,G-Y,K,G,W);return X}}class V4 extends C6{InterpolantFactoryMethodLinear($){return new kZ(this.times,this.values,this.getValueSize(),$)}}V4.prototype.ValueTypeName="quaternion";V4.prototype.InterpolantFactoryMethodSmooth=void 0;class t5 extends C6{constructor($,J,Z){super($,J,Z)}}t5.prototype.ValueTypeName="string";t5.prototype.ValueBufferType=Array;t5.prototype.DefaultInterpolation=2300;t5.prototype.InterpolantFactoryMethodLinear=void 0;t5.prototype.InterpolantFactoryMethodSmooth=void 0;class AZ extends C6{}AZ.prototype.ValueTypeName="vector";var CJ={enabled:!1,files:{},add:function($,J){if(this.enabled===!1)return;this.files[$]=J},get:function($){if(this.enabled===!1)return;return this.files[$]},remove:function($){delete this.files[$]},clear:function(){this.files={}}};class wZ{constructor($,J,Z){let Q=this,X=!1,K=0,Y=0,W=void 0,G=[];this.onStart=void 0,this.onLoad=$,this.onProgress=J,this.onError=Z,this.itemStart=function(H){if(Y++,X===!1){if(Q.onStart!==void 0)Q.onStart(H,K,Y)}X=!0},this.itemEnd=function(H){if(K++,Q.onProgress!==void 0)Q.onProgress(H,K,Y);if(K===Y){if(X=!1,Q.onLoad!==void 0)Q.onLoad()}},this.itemError=function(H){if(Q.onError!==void 0)Q.onError(H)},this.resolveURL=function(H){if(W)return W(H);return H},this.setURLModifier=function(H){return W=H,this},this.addHandler=function(H,q){return G.push(H,q),this},this.removeHandler=function(H){let q=G.indexOf(H);if(q!==-1)G.splice(q,2);return this},this.getHandler=function(H){for(let q=0,U=G.length;q<U;q+=2){let V=G[q],F=G[q+1];if(V.global)V.lastIndex=0;if(V.test(H))return F}return null}}}var ZG=new wZ;class u7{constructor($){this.manager=$!==void 0?$:ZG,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync($,J){let Z=this;return new Promise(function(Q,X){Z.load($,Q,J,X)})}parse(){}setCrossOrigin($){return this.crossOrigin=$,this}setWithCredentials($){return this.withCredentials=$,this}setPath($){return this.path=$,this}setResourcePath($){return this.resourcePath=$,this}setRequestHeader($){return this.requestHeader=$,this}}u7.DEFAULT_MATERIAL_NAME="__DEFAULT";class IZ extends u7{constructor($){super($)}load($,J,Z,Q){if(this.path!==void 0)$=this.path+$;$=this.manager.resolveURL($);let X=this,K=CJ.get($);if(K!==void 0)return X.manager.itemStart($),setTimeout(function(){if(J)J(K);X.manager.itemEnd($)},0),K;let Y=A8("img");function W(){if(H(),CJ.add($,this),J)J(this);X.manager.itemEnd($)}function G(q){if(H(),Q)Q(q);X.manager.itemError($),X.manager.itemEnd($)}function H(){Y.removeEventListener("load",W,!1),Y.removeEventListener("error",G,!1)}if(Y.addEventListener("load",W,!1),Y.addEventListener("error",G,!1),$.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return X.manager.itemStart($),Y.src=$,Y}}class F4 extends u7{constructor($){super($)}load($,J,Z,Q){let X=new v1,K=new IZ(this.manager);return K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load($,function(Y){if(X.image=Y,X.needsUpdate=!0,J!==void 0)J(X)},Z,Q),X}}class l7 extends _1{constructor($,J=1){super();this.isLight=!0,this.type="Light",this.color=new R0($),this.intensity=J}dispose(){}copy($,J){return super.copy($,J),this.color.copy($.color),this.intensity=$.intensity,this}toJSON($){let J=super.toJSON($);if(J.object.color=this.color.getHex(),J.object.intensity=this.intensity,this.groundColor!==void 0)J.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)J.object.distance=this.distance;if(this.angle!==void 0)J.object.angle=this.angle;if(this.decay!==void 0)J.object.decay=this.decay;if(this.penumbra!==void 0)J.object.penumbra=this.penumbra;if(this.shadow!==void 0)J.object.shadow=this.shadow.toJSON();if(this.target!==void 0)J.object.target=this.target.uuid;return J}}class N4 extends l7{constructor($,J,Z){super($,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R0(J)}copy($,J){return super.copy($,J),this.groundColor.copy($.groundColor),this}}var p9=new t0,LJ=new _,kJ=new _;class D4{constructor($){this.camera=$,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new i(512,512),this.map=null,this.mapPass=null,this.matrix=new t0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new y7,this._frameExtents=new i(1,1),this._viewportCount=1,this._viewports=[new r0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices($){let J=this.camera,Z=this.matrix;LJ.setFromMatrixPosition($.matrixWorld),J.position.copy(LJ),kJ.setFromMatrixPosition($.target.matrixWorld),J.lookAt(kJ),J.updateMatrixWorld(),p9.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),this._frustum.setFromProjectionMatrix(p9),Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Z.multiply(p9)}getViewport($){return this._viewports[$]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy($){return this.camera=$.camera.clone(),this.intensity=$.intensity,this.bias=$.bias,this.radius=$.radius,this.mapSize.copy($.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let $={};if(this.intensity!==1)$.intensity=this.intensity;if(this.bias!==0)$.bias=this.bias;if(this.normalBias!==0)$.normalBias=this.normalBias;if(this.radius!==1)$.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)$.mapSize=this.mapSize.toArray();return $.camera=this.camera.toJSON(!1).object,delete $.camera.matrix,$}}var AJ=new t0,M8=new _,g9=new _;class TZ extends D4{constructor(){super(new P1(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new i(4,2),this._viewportCount=6,this._viewports=[new r0(2,1,1,1),new r0(0,1,1,1),new r0(3,1,1,1),new r0(1,1,1,1),new r0(3,0,1,1),new r0(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices($,J=0){let Z=this.camera,Q=this.matrix,X=$.distance||Z.far;if(X!==Z.far)Z.far=X,Z.updateProjectionMatrix();M8.setFromMatrixPosition($.matrixWorld),Z.position.copy(M8),g9.copy(Z.position),g9.add(this._cubeDirections[J]),Z.up.copy(this._cubeUps[J]),Z.lookAt(g9),Z.updateMatrixWorld(),Q.makeTranslation(-M8.x,-M8.y,-M8.z),AJ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(AJ)}}class F5 extends l7{constructor($,J,Z=0,Q=2){super($,J);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=Q,this.shadow=new TZ}get power(){return this.intensity*4*Math.PI}set power($){this.intensity=$/(4*Math.PI)}dispose(){this.shadow.dispose()}copy($,J){return super.copy($,J),this.distance=$.distance,this.decay=$.decay,this.shadow=$.shadow.clone(),this}}class SZ extends D4{constructor(){super(new j8(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class M4 extends l7{constructor($,J){super($,J);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_1.DEFAULT_UP),this.updateMatrix(),this.target=new _1,this.shadow=new SZ}dispose(){this.shadow.dispose()}copy($){return super.copy($),this.target=$.target.clone(),this.shadow=$.shadow.clone(),this}}class h8{constructor($=!0){this.autoStart=$,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wJ(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let $=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let J=wJ();$=(J-this.oldTime)/1000,this.oldTime=J,this.elapsedTime+=$}return $}}function wJ(){return performance.now()}var z4="\\[\\]\\.:\\/",QG=new RegExp("["+z4+"]","g"),R4="[^"+z4+"]",XG="[^"+z4.replace("\\.","")+"]",KG=/((?:WC+[\/:])*)/.source.replace("WC",R4),YG=/(WCOD+)?/.source.replace("WCOD",XG),WG=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",R4),GG=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",R4),HG=new RegExp("^"+KG+YG+WG+GG+"$"),qG=["material","materials","bones","map"];class PZ{constructor($,J,Z){let Q=Z||G1.parseTrackName(J);this._targetGroup=$,this._bindings=$.subscribe_(J,Q)}getValue($,J){this.bind();let Z=this._targetGroup.nCachedObjects_,Q=this._bindings[Z];if(Q!==void 0)Q.getValue($,J)}setValue($,J){let Z=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,X=Z.length;Q!==X;++Q)Z[Q].setValue($,J)}bind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Z=$.length;J!==Z;++J)$[J].bind()}unbind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Z=$.length;J!==Z;++J)$[J].unbind()}}class G1{constructor($,J,Z){this.path=J,this.parsedPath=Z||G1.parseTrackName(J),this.node=G1.findNode($,this.parsedPath.nodeName),this.rootNode=$,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create($,J,Z){if(!($&&$.isAnimationObjectGroup))return new G1($,J,Z);else return new G1.Composite($,J,Z)}static sanitizeNodeName($){return $.replace(/\s/g,"_").replace(QG,"")}static parseTrackName($){let J=HG.exec($);if(J===null)throw Error("PropertyBinding: Cannot parse trackName: "+$);let Z={nodeName:J[2],objectName:J[3],objectIndex:J[4],propertyName:J[5],propertyIndex:J[6]},Q=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(Q!==void 0&&Q!==-1){let X=Z.nodeName.substring(Q+1);if(qG.indexOf(X)!==-1)Z.nodeName=Z.nodeName.substring(0,Q),Z.objectName=X}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+$);return Z}static findNode($,J){if(J===void 0||J===""||J==="."||J===-1||J===$.name||J===$.uuid)return $;if($.skeleton){let Z=$.skeleton.getBoneByName(J);if(Z!==void 0)return Z}if($.children){let Z=function(X){for(let K=0;K<X.length;K++){let Y=X[K];if(Y.name===J||Y.uuid===J)return Y;let W=Z(Y.children);if(W)return W}return null},Q=Z($.children);if(Q)return Q}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct($,J){$[J]=this.targetObject[this.propertyName]}_getValue_array($,J){let Z=this.resolvedProperty;for(let Q=0,X=Z.length;Q!==X;++Q)$[J++]=Z[Q]}_getValue_arrayElement($,J){$[J]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray($,J){this.resolvedProperty.toArray($,J)}_setValue_direct($,J){this.targetObject[this.propertyName]=$[J]}_setValue_direct_setNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array($,J){let Z=this.resolvedProperty;for(let Q=0,X=Z.length;Q!==X;++Q)Z[Q]=$[J++]}_setValue_array_setNeedsUpdate($,J){let Z=this.resolvedProperty;for(let Q=0,X=Z.length;Q!==X;++Q)Z[Q]=$[J++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate($,J){let Z=this.resolvedProperty;for(let Q=0,X=Z.length;Q!==X;++Q)Z[Q]=$[J++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement($,J){this.resolvedProperty[this.propertyIndex]=$[J]}_setValue_arrayElement_setNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray($,J){this.resolvedProperty.fromArray($,J)}_setValue_fromArray_setNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound($,J){this.bind(),this.getValue($,J)}_setValue_unbound($,J){this.bind(),this.setValue($,J)}bind(){let $=this.node,J=this.parsedPath,Z=J.objectName,Q=J.propertyName,X=J.propertyIndex;if(!$)$=G1.findNode(this.rootNode,J.nodeName),this.node=$;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!$){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let G=J.objectIndex;switch(Z){case"materials":if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}$=$.material.materials;break;case"bones":if(!$.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}$=$.skeleton.bones;for(let H=0;H<$.length;H++)if($[H].name===G){G=H;break}break;case"map":if("map"in $){$=$.map;break}if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}$=$.material.map;break;default:if($[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}$=$[Z]}if(G!==void 0){if($[G]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,$);return}$=$[G]}}let K=$[Q];if(K===void 0){let G=J.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+G+"."+Q+" but it wasn't found.",$);return}let Y=this.Versioning.None;if(this.targetObject=$,$.needsUpdate!==void 0)Y=this.Versioning.NeedsUpdate;else if($.matrixWorldNeedsUpdate!==void 0)Y=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(X!==void 0){if(Q==="morphTargetInfluences"){if(!$.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!$.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if($.morphTargetDictionary[X]!==void 0)X=$.morphTargetDictionary[X]}W=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=X}else if(K.fromArray!==void 0&&K.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))W=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Q;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}G1.Composite=PZ;G1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};G1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};G1.prototype.GetterByBindingType=[G1.prototype._getValue_direct,G1.prototype._getValue_array,G1.prototype._getValue_arrayElement,G1.prototype._getValue_toArray];G1.prototype.SetterByBindingTypeAndVersioning=[[G1.prototype._setValue_direct,G1.prototype._setValue_direct_setNeedsUpdate,G1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[G1.prototype._setValue_array,G1.prototype._setValue_array_setNeedsUpdate,G1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[G1.prototype._setValue_arrayElement,G1.prototype._setValue_arrayElement_setNeedsUpdate,G1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[G1.prototype._setValue_fromArray,G1.prototype._setValue_fromArray_setNeedsUpdate,G1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q3=new Float32Array(1);class e6{constructor($=1,J=0,Z=0){return this.radius=$,this.phi=J,this.theta=Z,this}set($,J,Z){return this.radius=$,this.phi=J,this.theta=Z,this}copy($){return this.radius=$.radius,this.phi=$.phi,this.theta=$.theta,this}makeSafe(){return this.phi=Math.max(0.000001,Math.min(Math.PI-0.000001,this.phi)),this}setFromVector3($){return this.setFromCartesianCoords($.x,$.y,$.z)}setFromCartesianCoords($,J,Z){if(this.radius=Math.sqrt($*$+J*J+Z*Z),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2($,Z),this.phi=Math.acos(C1(J/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class O4 extends a6{constructor($,J=null){super();this.object=$,this.domElement=J,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var jZ={type:"change"},B4={type:"start"},yZ={type:"end"},d7=new i5,xZ=new Q6,UG=Math.cos(70*$1.DEG2RAD),w1=new _,c1=2*Math.PI,H1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},E4=0.000001;class _4 extends O4{constructor($,J=null){super($,J);if(this.state=H1.NONE,this.enabled=!0,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:U5.ROTATE,MIDDLE:U5.DOLLY,RIGHT:U5.PAN},this.touches={ONE:V5.ROTATE,TWO:V5.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new _6,this._lastTargetPosition=new _,this._quat=new _6().setFromUnitVectors($.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new e6,this._sphericalDelta=new e6,this._scale=1,this._panOffset=new _,this._rotateStart=new i,this._rotateEnd=new i,this._rotateDelta=new i,this._panStart=new i,this._panEnd=new i,this._panDelta=new i,this._dollyStart=new i,this._dollyEnd=new i,this._dollyDelta=new i,this._dollyDirection=new _,this._mouse=new i,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=FG.bind(this),this._onPointerDown=VG.bind(this),this._onPointerUp=NG.bind(this),this._onContextMenu=BG.bind(this),this._onMouseWheel=zG.bind(this),this._onKeyDown=RG.bind(this),this._onTouchStart=OG.bind(this),this._onTouchMove=EG.bind(this),this._onMouseDown=DG.bind(this),this._onMouseMove=MG.bind(this),this._interceptControlDown=_G.bind(this),this._interceptControlUp=CG.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jZ),this.update(),this.state=H1.NONE}update($=null){let J=this.object.position;if(w1.copy(J).sub(this.target),w1.applyQuaternion(this._quat),this._spherical.setFromVector3(w1),this.autoRotate&&this.state===H1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Z=this.minAzimuthAngle,Q=this.maxAzimuthAngle;if(isFinite(Z)&&isFinite(Q)){if(Z<-Math.PI)Z+=c1;else if(Z>Math.PI)Z-=c1;if(Q<-Math.PI)Q+=c1;else if(Q>Math.PI)Q-=c1;if(Z<=Q)this._spherical.theta=Math.max(Z,Math.min(Q,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Z+Q)/2?Math.max(Z,this._spherical.theta):Math.min(Q,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let X=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),X=K!=this._spherical.radius}if(w1.setFromSpherical(this._spherical),w1.applyQuaternion(this._quatInverse),J.copy(this.target).add(w1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let Y=w1.length();K=this._clampDistance(Y*this._scale);let W=Y-K;this.object.position.addScaledVector(this._dollyDirection,W),this.object.updateMatrixWorld(),X=!!W}else if(this.object.isOrthographicCamera){let Y=new _(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let W=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),X=W!==this.object.zoom;let G=new _(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(Y),this.object.updateMatrixWorld(),K=w1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(d7.origin.copy(this.object.position),d7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(d7.direction))<UG)this.object.lookAt(this.target);else xZ.setFromNormalAndCoplanarPoint(this.object.up,this.target),d7.intersectPlane(xZ,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),X=!0}if(this._scale=1,this._performCursorZoom=!1,X||this._lastPosition.distanceToSquared(this.object.position)>E4||8*(1-this._lastQuaternion.dot(this.object.quaternion))>E4||this._lastTargetPosition.distanceToSquared(this.target)>E4)return this.dispatchEvent(jZ),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return c1/60*this.autoRotateSpeed*$;else return c1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){w1.setFromMatrixColumn(J,0),w1.multiplyScalar(-$),this._panOffset.add(w1)}_panUp($,J){if(this.screenSpacePanning===!0)w1.setFromMatrixColumn(J,1);else w1.setFromMatrixColumn(J,0),w1.crossVectors(this.object.up,w1);w1.multiplyScalar($),this._panOffset.add(w1)}_pan($,J){let Z=this.domElement;if(this.object.isPerspectiveCamera){let Q=this.object.position;w1.copy(Q).sub(this.target);let X=w1.length();X*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*X/Z.clientHeight,this.object.matrix),this._panUp(2*J*X/Z.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Z.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Z.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Z=this.domElement.getBoundingClientRect(),Q=$-Z.left,X=J-Z.top,K=Z.width,Y=Z.height;this._mouse.x=Q/K*2-1,this._mouse.y=-(X/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(c1*this._rotateDelta.x/J.clientHeight),this._rotateUp(c1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-c1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Z=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._rotateStart.set(Z,Q)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Z=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panStart.set(Z,Q)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Z=$.pageX-J.x,Q=$.pageY-J.y,X=Math.sqrt(Z*Z+Q*Q);this._dollyStart.set(0,X)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Q=0.5*($.pageX+Z.x),X=0.5*($.pageY+Z.y);this._rotateEnd.set(Q,X)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(c1*this._rotateDelta.x/J.clientHeight),this._rotateUp(c1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Z=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panEnd.set(Z,Q)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Z=$.pageX-J.x,Q=$.pageY-J.y,X=Math.sqrt(Z*Z+Q*Q);this._dollyEnd.set(0,X),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+J.x)*0.5,Y=($.pageY+J.y)*0.5;this._updateZoomParameters(K,Y)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new i,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Z={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Z.deltaY*=16;break;case 2:Z.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Z.deltaY*=10;return Z}}function VG($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function FG($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function NG($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yZ),this.state=H1.NONE;break;case 1:let J=this._pointers[0],Z=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Z.x,pageY:Z.y});break}}function DG($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case U5.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=H1.DOLLY;break;case U5.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}break;case U5.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(B4)}function MG($){switch(this.state){case H1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case H1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case H1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function zG($){if(this.enabled===!1||this.enableZoom===!1||this.state!==H1.NONE)return;$.preventDefault(),this.dispatchEvent(B4),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(yZ)}function RG($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function OG($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case V5.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=H1.TOUCH_ROTATE;break;case V5.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=H1.TOUCH_PAN;break;default:this.state=H1.NONE}break;case 2:switch(this.touches.TWO){case V5.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=H1.TOUCH_DOLLY_PAN;break;case V5.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=H1.TOUCH_DOLLY_ROTATE;break;default:this.state=H1.NONE}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(B4)}function EG($){switch(this._trackPointer($),this.state){case H1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case H1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case H1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case H1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=H1.NONE}}function BG($){if(this.enabled===!1)return;$.preventDefault()}function _G($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function CG($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var c7=["drone","free","site","far","bird"],LG={site:{label:"Site",offset:[40,9,-22],frame:150},far:{label:"Far",offset:[-320,4,260],frame:120}},kG=new e6(110,$1.degToRad(97),Math.PI/4),bZ={theta:Math.atan2(-380,300),distance:484,height:22,zoom:1};class C4{camera;canvas;keys;subject;help;siteCameras;mode="drone";swarmShot=!1;controls;orbitOffset=new _().setFromSpherical(kG);orbitLast=new _;lastUserMove=0;fly={yaw:0,pitch:0,velocity:new _,speed:60,drag:null};swarm={...bZ,drag:null};swarmTarget=new _;swarmSpread=200;tmp=new _;buttons;aim=new _;birdSpot=new _;zoom={site:1,far:1,bird:1};auto=null;lastVehicle=new _;push=1;aerialBearing=0;constructor($,J,Z,Q,X,K=LG){this.camera=$;this.canvas=J;this.keys=Z;this.subject=Q;this.help=X;this.siteCameras=K;let Y=new _4($,J);Y.enabled=!1,Y.enableDamping=!0,Y.dampingFactor=0.08,Y.enablePan=!1,Y.rotateSpeed=0.45,Y.zoomSpeed=0.7,Y.minDistance=25,Y.maxDistance=1500,Y.minPolarAngle=$1.degToRad(68),Y.maxPolarAngle=$1.degToRad(104),Y.addEventListener("start",()=>{this.lastUserMove=performance.now()}),Y.addEventListener("end",()=>{this.lastUserMove=performance.now()}),this.controls=Y,this.buttons=Array.from(document.querySelectorAll("[data-cam]"));for(let W of this.buttons){W.onclick=()=>this.set(W.dataset.cam??"drone");let G=c7.indexOf(W.dataset.cam)+1;if(G>0&&!W.querySelector(".key"))W.insertAdjacentHTML("afterbegin",`<span class="key">${G}</span>`)}this.wireFly(),this.wireSwarm(),this.wireSite()}setAutoCut($){if($)this.auto={shot:"swarm",since:performance.now(),phase:"falling",landedAt:0,still:0,turn:0,saved:{swarmShot:this.swarmShot,orbit:this.orbitOffset.clone()}},this.subject.vehicle(this.lastVehicle),this.cut("swarm");else if(this.auto){let{saved:J}=this.auto;this.auto=null,this.push=1,this.swarmShot=J.swarmShot,this.orbitOffset.copy(J.orbit),this.set(this.mode==="free"?"free":"drone",!0)}}cut($){let J=this.auto;if(!J)return;if(J.shot=$,J.since=performance.now(),J.turn+=1,$==="swarm"||$==="chase"){if(this.swarmShot=$==="swarm",$==="chase"){let Z=J.phase==="landed";this.orbitOffset.setFromSpherical(new e6(Z?120:160,$1.degToRad(Z?78:97),Math.PI/4+J.turn*1.9)),this.lastUserMove=0}this.set("drone",!0)}else{if($==="aerial")this.aerialBearing=Math.atan2(260,-320)+(J.turn%2?0.9:-0.6);this.set($==="wide"?"far":$==="aerial"?"bird":$==="deck"?"site":$)}}updateAutoCut($){let J=this.auto;if(!J)return;let Z=performance.now(),Q=Z-J.since,X=this.subject.vehicle(this.tmp),K=$>0?X.distanceTo(this.lastVehicle)/$:0;this.lastVehicle.copy(X);let Y=X.y-this.subject.site(new _).y;if(this.push=1.1-0.18*Math.min(Q/7000,1),J.still=K<0.8&&Y<120?J.still+$:0,J.phase!=="landed"&&J.still>0.6)J.phase="landed",J.landedAt=Z;if(J.phase==="falling"){if(Y<260)return J.phase="final",this.cut("aerial");if(J.shot==="swarm"&&(Y<1150&&Q>2500||Q>6000))return this.cut("chase");if(J.shot==="chase"&&Q>3800&&Y<700)this.cut("wide");return}if(J.phase==="final"){if(Q>14000)J.phase="landed";return}if(J.landedAt&&Z-J.landedAt<3500)return;let W=["deck","chase","wide","aerial","bird"];if(J.shot==="aerial"&&J.turn<=5)return this.cut("deck");if(Q>(J.shot==="deck"||J.shot==="chase"?4500:5500)){let G=W.indexOf(J.shot);this.cut(W[(G+1)%W.length]??"wide")}}label($){if($==="site"||$==="far")return this.siteCameras[$].label;return{drone:"Drone",free:"Free",bird:"Bird's-eye",fixed:"Fixed"}[$]}setSwarmShot($){this.swarmShot=$,this.set(this.mode,!0)}set($,J=!1){let Z=!J&&this.mode==="drone";this.mode=$;let Q=$==="drone"&&!this.swarmShot;if(this.controls.enabled=Q,$==="free")this.enterFly();if($==="site"||$==="far"||$==="bird")this.subject.vehicle(this.aim),this.birdSpot.copy(this.aim);let X=$==="drone"&&this.swarmShot?"swarm":$==="fixed"?"drone":$;if(this.help.show(X,this.label($),c7.map((K)=>this.label(K))),Q&&(!Z||J)){let K=this.subject.vehicle(new _);this.orbitLast.copy(K),this.controls.target.copy(K),this.camera.position.copy(K).add(this.orbitOffset),this.controls.update()}for(let K of this.buttons)K.classList.toggle("on",K.dataset.cam===$)}pose($,J,Z=50){this.mode="fixed",this.camera.position.set(...$),this.camera.lookAt(new _(...J)),this.camera.fov=Z}headingDegrees(){let $=this.camera.getWorldDirection(this.tmp);if(Math.hypot($.x,$.z)<=0.05)return null;return $1.radToDeg(Math.atan2(-$.z,$.x))}distanceToVehicle(){return this.camera.position.distanceTo(this.subject.vehicle(this.tmp))}enterFly(){let $=new s1().setFromQuaternion(this.camera.quaternion,"YXZ");this.fly.yaw=$.y,this.fly.pitch=$.x,this.fly.velocity.set(0,0,0)}faceVehicle(){let $=this.subject.vehicle(new _).sub(this.camera.position).normalize();this.fly.yaw=Math.atan2(-$.x,-$.z),this.fly.pitch=Math.asin($1.clamp($.y,-1,1))}wireFly(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(this.mode!=="free"||J.button!==0)return;this.fly.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Z=this.fly.drag;if(!Z)return;this.fly.yaw-=(J.clientX-Z.x)*0.0028,this.fly.pitch=$1.clamp(this.fly.pitch-(J.clientY-Z.y)*0.0028,-1.5,1.5),this.fly.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{this.fly.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(this.mode!=="free")return;J.preventDefault(),this.fly.speed=$1.clamp(this.fly.speed*(J.deltaY<0?1.25:0.8),5,1500),this.help.note(`Flying speed ${Math.round(this.fly.speed)} m/s`)},{passive:!1})}updateFly($){let{camera:J,keys:Z,fly:Q}=this;J.quaternion.setFromEuler(new s1(Q.pitch,Q.yaw,0,"YXZ"));let X=new _(0,0,-1).applyQuaternion(J.quaternion),K=new _(1,0,0).applyQuaternion(J.quaternion),Y=new _().addScaledVector(X,Z.pair("KeyW","KeyS")).addScaledVector(K,Z.pair("KeyD","KeyA")).addScaledVector(new _(0,1,0),Z.pair("KeyE","KeyQ"));if(Y.lengthSq()>0)Y.normalize().multiplyScalar(Q.speed*(Z.shift()?4:1));if(Q.velocity.lerp(Y,1-Math.exp(-$*6)),J.position.addScaledVector(Q.velocity,$),J.position.y<2)J.position.y=2;J.fov=50}get swarmActive(){return this.swarmShot&&this.mode==="drone"}clampSwarm(){let $=this.swarm;$.distance=$1.clamp($.distance,140,1600),$.height=$1.clamp($.height,4,600),$.zoom=$1.clamp($.zoom,0.45,2.5)}wireSwarm(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(!this.swarmActive||J.button!==0)return;this.swarm.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Z=this.swarm.drag;if(!Z)return;this.swarm.theta-=(J.clientX-Z.x)*0.004,this.swarm.height*=Math.exp((J.clientY-Z.y)*0.006),this.clampSwarm(),this.swarm.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{if(!this.swarm.drag)return;this.swarm.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(!this.swarmActive)return;J.preventDefault(),this.swarm.zoom*=J.deltaY<0?0.9:1.1,this.clampSwarm()},{passive:!1}),$.addEventListener("dblclick",()=>{if(!this.swarmActive)return;Object.assign(this.swarm,bZ),this.help.note("Camera back to the default shot")})}updateSwarm($){let{camera:J,keys:Z,swarm:Q}=this,X=[this.subject.vehicle(new _),...this.subject.swarm()],K=X.reduce((q,U)=>q.add(U),new _).multiplyScalar(1/X.length),Y=Math.max(...X.map((q)=>q.distanceTo(K)),40);this.swarmTarget.lerp(K,1-Math.exp(-$*3)),this.swarmSpread+=(Y-this.swarmSpread)*(1-Math.exp(-$*2)),Q.theta+=Z.pair("KeyA","KeyD")*0.6*$,Q.height*=Math.exp(Z.pair("KeyE","KeyQ")*1.2*$),Q.distance*=Math.exp(Z.pair("KeyS","KeyW")*1*$),this.clampSwarm();let G=this.subject.site(new _).add(new _(Math.sin(Q.theta)*Q.distance,Q.height,Math.cos(Q.theta)*Q.distance));J.position.copy(G),J.lookAt(this.swarmTarget),J.fov=$1.clamp($1.radToDeg(2*Math.atan((this.swarmSpread+70)*Q.zoom/G.distanceTo(this.swarmTarget))),3,70);let H=this.subject.shake();if(H>0.01)J.position.add(new _((Math.random()-0.5)*H,(Math.random()-0.5)*H,0))}wireSite(){this.canvas.addEventListener("wheel",($)=>{let J=this.mode;if(J!=="site"&&J!=="far"&&J!=="bird")return;$.preventDefault(),this.zoom[J]=$1.clamp(this.zoom[J]*($.deltaY<0?0.88:1.14),0.25,4)},{passive:!1})}updateSite($,J,Z){let{camera:Q}=this;Q.position.copy(this.subject.site(this.tmp)).add(new _(...J.offset));let X=this.auto?.shot==="wide",K=this.subject.vehicle(new _),Y=this.subject.site(new _),W=X?K.clone().lerp(Y,0.35):K;this.aim.lerp(W,1-Math.exp(-$*2.5)),Q.lookAt(this.aim);let G=Math.max(Q.position.distanceTo(this.aim),1),H=(X?Math.max(K.distanceTo(Y)*1.5+160,280):J.frame)*Z*this.push;Q.fov=$1.clamp($1.radToDeg(2*Math.atan(H/2/G)),4,70),this.addShake()}updateBird($){if(this.auto?.shot==="aerial")return this.updateAerial($);let{camera:J}=this,Z=this.subject.site(new _),Q=this.subject.vehicle(this.tmp),X=new _(Z.x+0.35*(Q.x-Z.x),Z.y,Z.z+0.35*(Q.z-Z.z));this.aim.lerp(X,1-Math.exp(-$*2));let K=Math.max(Q.y-Z.y+250,420)*this.zoom.bird,Y=new _(this.aim.x,Z.y+K,this.aim.z+0.12*K);this.birdSpot.lerp(Y,1-Math.exp(-$*1.5)),J.position.copy(this.birdSpot),J.lookAt(this.aim);let W=Math.hypot(Q.x-Z.x,Q.z-Z.z),G=(Math.max(W,70)+60)*this.push*(this.auto?1.8:1);J.fov=$1.clamp($1.radToDeg(2*Math.atan(G/J.position.distanceTo(this.aim))),10,75),this.addShake()}updateAerial($){let{camera:J}=this,Z=this.subject.site(new _),Q=this.subject.vehicle(new _);this.aerialBearing+=0.025*$;let X=Z.clone().lerp(Q,0.4);this.aim.lerp(X,1-Math.exp(-$*2)),J.position.set(Z.x+Math.cos(this.aerialBearing)*760,Z.y+430,Z.z+Math.sin(this.aerialBearing)*760),J.lookAt(this.aim);let K=Math.max(Q.distanceTo(Z)*1.3,240)*this.push;J.fov=$1.clamp($1.radToDeg(2*Math.atan(K/J.position.distanceTo(this.aim))),8,60)}addShake(){let $=this.subject.shake();if($>0.01)this.camera.position.add(new _((Math.random()-0.5)*$,(Math.random()-0.5)*$,0))}updateDrone($){let{camera:J,keys:Z,controls:Q}=this,X=this.subject.vehicle(this.tmp);J.position.add(X.clone().sub(this.orbitLast)),this.orbitLast.copy(X);let K=Z.pair("KeyA","KeyD")*1.1*$,Y=Z.pair("KeyE","KeyQ")*0.7*$,W=Z.pair("KeyS","KeyW")*1.3*$;if(K||Y||W){let H=new e6().setFromVector3(J.position.clone().sub(X));H.theta+=K,H.phi=$1.clamp(H.phi-Y,Q.minPolarAngle,Q.maxPolarAngle),H.radius=$1.clamp(H.radius*Math.exp(W),Q.minDistance,Q.maxDistance),J.position.copy(X).add(new _().setFromSpherical(H)),this.lastUserMove=performance.now()}Q.target.copy(X),Q.autoRotate=performance.now()-this.lastUserMove>6000,Q.autoRotateSpeed=0.5,Q.update($);let G=this.subject.floor();if(J.position.y<G)J.position.y=G;this.orbitOffset.copy(J.position).sub(X),J.fov=45}update($){if(this.updateAutoCut($),this.mode==="drone"&&this.swarmShot)this.updateSwarm($);else if(this.mode==="free")this.updateFly($);else if(this.mode==="drone")this.updateDrone($);else if(this.mode==="site"||this.mode==="far")this.updateSite($,this.siteCameras[this.mode],this.zoom[this.mode]);else if(this.mode==="bird")this.updateBird($);let J=this.camera;if(this.mode==="drone"&&!this.swarmShot)J.setViewOffset(J.aspect,1,0,0.19,J.aspect,1);else if(J.view?.enabled)J.clearViewOffset();J.up.set(0,1,0),J.updateProjectionMatrix()}}function Z0($,J){let Z=document.getElementById($);if(!Z)throw Error(`The page has no #${$}`);if(J&&!(Z instanceof J))throw Error(`#${$} is not a ${J.name}`);return Z}function n7($,J=document){return Array.from(J.querySelectorAll($))}function e5($){let J=$.target;return J instanceof HTMLInputElement||J instanceof HTMLSelectElement||J instanceof HTMLTextAreaElement}var v6={get($){try{return localStorage.getItem($)}catch{return null}},set($,J){try{localStorage.setItem($,J)}catch{}}};var AG=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    // Puffs the camera is about to fly through fade away instead of filling the screen.
    gl_PointSize = min(aSize * 900.0 / max(dist, 0.1), 360.0);
    vAlpha = aAlpha * smoothstep(1.5 * aSize, 5.0 * aSize, dist);
    vColor = aColor;
    gl_Position = projectionMatrix * mv;
  }
`,wG=`
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d) * 2.0;
    float a = smoothstep(1.0, 0.2, r) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;class N5{count;points;pos;vel;life;maxLife;size0;size1;alpha0;color;color1;drag;buoy;sizeAttr;alphaAttr;colorAttr;posAttr;next=0;constructor($,J,Z){this.count=J;this.pos=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J).fill(1),this.size0=new Float32Array(J),this.size1=new Float32Array(J),this.alpha0=new Float32Array(J),this.color=new Float32Array(J*3),this.color1=new Float32Array(J*3),this.drag=new Float32Array(J),this.buoy=new Float32Array(J);let Q=new V1;this.posAttr=new j1(this.pos,3),this.sizeAttr=new j1(new Float32Array(J),1),this.alphaAttr=new j1(new Float32Array(J),1),this.colorAttr=new j1(new Float32Array(J*3),3),Q.setAttribute("position",this.posAttr),Q.setAttribute("aSize",this.sizeAttr),Q.setAttribute("aAlpha",this.alphaAttr),Q.setAttribute("aColor",this.colorAttr),this.points=new K4(Q,new U1({vertexShader:AG,fragmentShader:wG,transparent:!0,depthWrite:!1,blending:Z?u5:PJ})),this.points.frustumCulled=!1,$.add(this.points)}emit($,J,Z={}){let{life:Q=3,size0:X=2,size1:K=12,alpha:Y=0.5,color:W=[0.8,0.8,0.8],color1:G=null,drag:H=0.6,buoy:q=1}=Z,U=this.next;this.next=(this.next+1)%this.count,this.pos.set([$.x,$.y,$.z],U*3),this.vel.set([J.x,J.y,J.z],U*3),this.life[U]=Q,this.maxLife[U]=Q,this.size0[U]=X,this.size1[U]=K,this.alpha0[U]=Y,this.color.set(W,U*3),this.color1.set(G??W,U*3),this.drag[U]=H,this.buoy[U]=q}clear(){this.life.fill(0)}update($,J){let Z=this.sizeAttr.array,Q=this.alphaAttr.array,X=this.colorAttr.array,K=this.life,Y=this.pos,W=this.vel;for(let G=0;G<this.count;G++){if((K[G]??0)<=0){Q[G]=0;continue}K[G]=(K[G]??0)-$;let H=1-(K[G]??0)/(this.maxLife[G]??1),q=Math.exp(-(this.drag[G]??0)*$);for(let U=0;U<3;U++){let V=U===0?J.x:U===2?J.z:0;W[G*3+U]=V+((W[G*3+U]??0)-V)*q}if(W[G*3+1]=(W[G*3+1]??0)+(this.buoy[G]??0)*$,Y[G*3]=(Y[G*3]??0)+(W[G*3]??0)*$,Y[G*3+1]=Math.max((Y[G*3+1]??0)+(W[G*3+1]??0)*$,0.5),(this.buoy[G]??0)<-5&&(Y[G*3+1]??0)<=0.5)K[G]=0;Y[G*3+2]=(Y[G*3+2]??0)+(W[G*3+2]??0)*$,Z[G]=(this.size0[G]??0)+((this.size1[G]??0)-(this.size0[G]??0))*Math.sqrt(H),Q[G]=(this.alpha0[G]??0)*Math.min(H*8,1)*(1-H)*(1-H);for(let U=0;U<3;U++){let V=this.color[G*3+U]??0;X[G*3+U]=V+((this.color1[G*3+U]??0)-V)*Math.min(H*3,1)}}this.posAttr.needsUpdate=this.sizeAttr.needsUpdate=this.alphaAttr.needsUpdate=this.colorAttr.needsUpdate=!0}}var IG=()=>({deck:!1,y:0});class L4{scene;surface;fire;smoke;shake=0;debris=[];light=new F5(16742960,0,2000,1.5);constructor($,J=IG){this.scene=$;this.surface=J;this.fire=new N5($,1600,!0),this.smoke=new N5($,6000,!1),$.add(this.light)}setSurface($){this.surface=$}explode($,J,Z=1,Q=Z){let X=()=>new _(Math.random()-0.5,Math.random()-0.3,Math.random()-0.5).normalize();for(let Y=0;Y<700*Z;Y++){let W=X().multiplyScalar((10+Math.random()*45)*Math.sqrt(Z));this.fire.emit($.clone().addScaledVector(X(),Math.random()*6),W.add(J.clone().multiplyScalar(0.2)),{life:0.8+Math.random()*1.6,size0:6,size1:22+Math.random()*18,alpha:0.9,color:[1,0.85,0.5],color1:[0.9,0.25,0.05],drag:2.5,buoy:8})}for(let Y=0;Y<500*Z;Y++)this.smoke.emit($.clone().addScaledVector(X(),Math.random()*10),X().multiplyScalar(5+Math.random()*20),{life:6+Math.random()*8,size0:8,size1:45+Math.random()*40,alpha:0.55,color:[0.12,0.1,0.09],color1:[0.32,0.31,0.3],drag:0.6,buoy:3});let K=new A1({color:2763306,roughness:0.8,metalness:0.4,emissive:4198400});for(let Y=0;Y<40*Z;Y++){let W=new j0(new E1(0.4+Math.random()*2,0.2+Math.random(),0.4+Math.random()*3),K);W.position.copy($),W.castShadow=!0,this.scene.add(W),this.debris.push({mesh:W,v:X().multiplyScalar(15+Math.random()*40).add(new _(0,10,0)),w:X().multiplyScalar(6),state:"flying",age:0})}this.light.position.copy($),this.light.intensity=Math.max(this.light.intensity,3000000*Q),this.shake=Math.max(this.shake,1.6*Z)}splash($,J=1){for(let Z=0;Z<900*J;Z++){let Q=Math.random()*Math.PI*2,X=5+Math.random()*25;this.smoke.emit($.clone(),new _(Math.cos(Q)*X,15+Math.random()*45,Math.sin(Q)*X),{life:2+Math.random()*3,size0:2,size1:14,alpha:0.7,color:[0.92,0.95,0.97],drag:0.4,buoy:-12})}this.shake=Math.max(this.shake,0.6*J)}plop($,J){for(let Z=0;Z<30+30*J;Z++){let Q=Math.random()*Math.PI*2,X=1+Math.random()*3;this.smoke.emit($.clone(),new _(Math.cos(Q)*X,6+Math.random()*10*(0.6+J*0.4),Math.sin(Q)*X),{life:1.1+Math.random()*1,size0:0.6,size1:4+2*J,alpha:0.7,color:[0.93,0.96,0.98],drag:0.5,buoy:-9.8})}for(let Z=0;Z<16+12*J;Z++){let Q=Math.random()*Math.PI*2,X=4+Math.random()*5;this.smoke.emit($.clone(),new _(Math.cos(Q)*X,1+Math.random()*2,Math.sin(Q)*X),{life:1.2+Math.random()*0.8,size0:1,size1:5+2*J,alpha:0.45,color:[0.9,0.94,0.96],drag:1.2,buoy:-3})}}removeDebris($){this.scene.remove($.mesh),$.mesh.geometry.dispose()}clear(){this.fire.clear(),this.smoke.clear();for(let $ of this.debris)this.removeDebris($);this.debris=[],this.light.intensity=0}update($,J){this.fire.update($,J),this.smoke.update($,J),this.light.intensity*=Math.exp(-$*3),this.shake*=Math.exp(-$*2.5);let Z=[];for(let Q of this.debris){Q.age+=$;let X=Q.mesh.position;if(Q.state==="flying"){if(Q.v.y-=9.81*$,X.addScaledVector(Q.v,$),Q.mesh.rotation.x+=Q.w.x*$,Q.mesh.rotation.y+=Q.w.y*$,Math.random()<0.3)this.smoke.emit(X,new _,{life:2.5,size0:1.5,size1:7,alpha:0.35,color:[0.15,0.13,0.12],color1:[0.4,0.4,0.4],drag:1,buoy:2});let K=this.surface(X);if(Q.v.y<0&&X.y<=K.y)if(Q.age=0,K.deck)X.y=K.y+0.15,Q.state="resting";else this.plop(new _(X.x,K.y+0.2,X.z),Math.min(Q.mesh.geometry.parameters.depth,2)),Q.state="sinking",Q.v.set(Q.v.x*0.1,-1.2,Q.v.z*0.1)}else if(Q.state==="sinking"){if(X.addScaledVector(Q.v,$),Q.mesh.scale.setScalar(Math.max(1-Q.age/1.5,0.01)),Q.age>1.5)Z.push(Q)}else if(Q.age>6){if(Q.mesh.scale.setScalar(Math.max(1-(Q.age-6)/1.5,0.01)),Q.age>7.5)Z.push(Q)}}if(Z.length){for(let Q of Z)this.removeDebris(Q);this.debris=this.debris.filter((Q)=>!Z.includes(Q))}}}class $8 extends j0{constructor(){let $=$8.SkyShader,J=new U1({name:$.name,uniforms:a1.clone($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:m5,depthWrite:!1});super(new E1(1,1,1),J);this.isSky=!0}}$8.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:0.005},mieDirectionalG:{value:0.8},sunPosition:{value:new _},up:{value:new _(0,1,0)}},vertexShader:`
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

		}`};class k4 extends j0{constructor($,J={}){super($);this.isWater=!0;let Z=this,Q=J.textureWidth!==void 0?J.textureWidth:512,X=J.textureHeight!==void 0?J.textureHeight:512,K=J.clipBias!==void 0?J.clipBias:0,Y=J.alpha!==void 0?J.alpha:1,W=J.time!==void 0?J.time:0,G=J.waterNormals!==void 0?J.waterNormals:null,H=J.sunDirection!==void 0?J.sunDirection:new _(0.70707,0.70707,0),q=new R0(J.sunColor!==void 0?J.sunColor:16777215),U=new R0(J.waterColor!==void 0?J.waterColor:8355711),V=J.eye!==void 0?J.eye:new _(0,0,0),F=J.distortionScale!==void 0?J.distortionScale:20,M=J.side!==void 0?J.side:TJ,z=J.fog!==void 0?J.fog:!1,N=new Q6,D=new _,L=new _,R=new _,k=new t0,j=new _(0,0,-1),A=new r0,w=new _,b=new _,B=new r0,E=new t0,S=new P1,v=new f1(Q,X),h={name:"MirrorShader",uniforms:a1.merge([U0.fog,U0.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new t0},sunColor:{value:new R0(8355711)},sunDirection:{value:new _(0.70707,0.70707,0)},eye:{value:new _},waterColor:{value:new R0(5592405)}}]),vertexShader:`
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
				}`},p=new U1({name:h.name,uniforms:a1.clone(h.uniforms),vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,lights:!0,side:M,fog:z});p.uniforms.mirrorSampler.value=v.texture,p.uniforms.textureMatrix.value=E,p.uniforms.alpha.value=Y,p.uniforms.time.value=W,p.uniforms.normalSampler.value=G,p.uniforms.sunColor.value=q,p.uniforms.waterColor.value=U,p.uniforms.sunDirection.value=H,p.uniforms.distortionScale.value=F,p.uniforms.eye.value=V,Z.material=p,Z.onBeforeRender=function(l,d,r){if(L.setFromMatrixPosition(Z.matrixWorld),R.setFromMatrixPosition(r.matrixWorld),k.extractRotation(Z.matrixWorld),D.set(0,0,1),D.applyMatrix4(k),w.subVectors(L,R),w.dot(D)>0)return;w.reflect(D).negate(),w.add(L),k.extractRotation(r.matrixWorld),j.set(0,0,-1),j.applyMatrix4(k),j.add(R),b.subVectors(L,j),b.reflect(D).negate(),b.add(L),S.position.copy(w),S.up.set(0,1,0),S.up.applyMatrix4(k),S.up.reflect(D),S.lookAt(b),S.far=r.far,S.updateMatrixWorld(),S.projectionMatrix.copy(r.projectionMatrix),E.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),E.multiply(S.projectionMatrix),E.multiply(S.matrixWorldInverse),N.setFromNormalAndCoplanarPoint(D,L),N.applyMatrix4(S.matrixWorldInverse),A.set(N.normal.x,N.normal.y,N.normal.z,N.constant);let g=S.projectionMatrix;B.x=(Math.sign(A.x)+g.elements[8])/g.elements[0],B.y=(Math.sign(A.y)+g.elements[9])/g.elements[5],B.z=-1,B.w=(1+g.elements[10])/g.elements[14],A.multiplyScalar(2/A.dot(B)),g.elements[2]=A.x,g.elements[6]=A.y,g.elements[10]=A.z+1-K,g.elements[14]=A.w,V.setFromMatrixPosition(r.matrixWorld);let q0=l.getRenderTarget(),H0=l.xr.enabled,A0=l.shadowMap.autoUpdate;if(Z.visible=!1,l.xr.enabled=!1,l.shadowMap.autoUpdate=!1,l.setRenderTarget(v),l.state.buffers.depth.setMask(!0),l.autoClear===!1)l.clear();l.render(d,S),Z.visible=!0,l.xr.enabled=H0,l.shadowMap.autoUpdate=A0,l.setRenderTarget(q0);let x0=r.viewport;if(x0!==void 0)l.state.viewport(x0)}}}var TG="https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/waternormals.jpg",J8=6,SG=`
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
`;function jG($){let J=$.uniforms;J.uSimTime={value:0},J.uWaves={value:Array.from({length:J8},()=>new r0(1,0,0,0.1))},J.uOmega={value:Array(J8).fill(0)},J.uPhase={value:Array.from({length:J8},()=>Math.random()*6.283)},J.uFoam={value:0.3},J.uAmp={value:1},J.uHaze={value:new R0(0.7,0.78,0.85)};let Z=$.vertexShader;Z=Z.replace("varying vec4 worldPosition;","varying vec4 worldPosition;"+SG),Z=Z.replace(/mirrorCoord = modelMatrix \* vec4\( position, 1\.0 \);[\s\S]*?gl_Position = projectionMatrix \* mvPosition;/,PG),$.vertexShader=Z;let Q=$.fragmentShader;return Q=Q.replace("varying vec4 worldPosition;",`varying vec4 worldPosition;
    varying float vCrest;
    varying vec2 vSlope;
    uniform float uFoam;
    uniform float uAmp;
    uniform vec3 uHaze;`),Q=Q.replace("vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );",`vec3 rippleNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );
    vec3 swellNormal = normalize( vec3( -vSlope.x, 1.0, vSlope.y ) );
    vec3 surfaceNormal = normalize( swellNormal + vec3( rippleNormal.x, 0.0, rippleNormal.z ) );`),Q=Q.replace("vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;","vec2 distortion = ( rippleNormal.xz + 0.15 * swellNormal.xz ) * ( 0.001 + 1.0 / distance ) * distortionScale;"),Q=Q.replace("float rf0 = 0.3;","float rf0 = 0.02;"),Q=Q.replace("vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;","vec3 scatter = ( 0.35 + 0.65 * max( 0.0, dot( surfaceNormal, eyeDirection ) ) ) * waterColor;"),Q=Q.replace("vec3 outgoingLight = albedo;",`float crest = clamp( vCrest / max( uAmp, 0.15 ), -1.0, 1.5 );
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
    vec3 outgoingLight = albedo;`),$.fragmentShader=Q,$.needsUpdate=!0,J}function xG(){let $=[],J=220,Z=256;for(let K=0;K<=220;K++){let Y=K===0?0:Math.pow(K/220,2.6)*30000;for(let W=0;W<256;W++){let G=W/256*Math.PI*2;$.push(Math.cos(G)*Y,Math.sin(G)*Y,0)}}let Q=[];for(let K=0;K<220;K++)for(let Y=0;Y<256;Y++){let W=K*256+Y,G=K*256+(Y+1)%256,H=(K+1)*256+Y,q=(K+1)*256+(Y+1)%256;Q.push(W,H,G,G,H,q)}let X=new V1;return X.setAttribute("position",new s0($,3)),X.setAttribute("normal",new s0(new Float32Array($.length).map((K,Y)=>Y%3===2?1:0),3)),X.setIndex(Q),X}class A4{mesh;u;constructor($){let J=new F4().load(TG,(Z)=>{Z.wrapS=Z.wrapT=x7});this.mesh=new k4(xG(),{textureWidth:1024,textureHeight:1024,waterNormals:J,sunDirection:new _(0.7,0.7,0),sunColor:16777215,waterColor:731702,distortionScale:3.7,fog:!0}),this.mesh.rotation.x=-Math.PI/2,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.u=jG(this.mesh.material),$.add(this.mesh)}look($){let J=this.u;J.sunDirection.value.copy($.sun),J.sunColor.value.set($.sunColor).multiplyScalar($.sunDim),J.waterColor.value.copy($.waterColor),J.uHaze.value.copy($.haze),J.distortionScale.value=$.distortion,J.size.value=$.rippleSize,J.uFoam.value=$.foam}setWaves($,J,Z){let Q=this.u;for(let X=0;X<J8;X++){let[K,Y,W]=$[X]??[0,10,0],G=2*Math.PI/Y;Q.uWaves.value[X]?.set(Math.cos(J+W),Math.sin(J+W),K,G*G/9.81),Q.uOmega.value[X]=G}Q.uAmp.value=Math.max(Z,0.15)}setPhases($){$.forEach((J,Z)=>{if(Z<J8)this.u.uPhase.value[Z]=J})}update($,J){this.u.uSimTime.value=J,this.u.time.value=$*0.6}level($,J){let Z=this.u,Q=Z.uSimTime.value,X=0;for(let K=0;K<J8;K++){let Y=Z.uWaves.value[K];if(!Y)continue;X+=Y.z*Math.cos(Y.w*(Y.x*$+Y.y*J)-(Z.uOmega.value[K]??0)*Q+(Z.uPhase.value[K]??0))}return X}}function vZ($,J,Z){return Math.min(Math.max(($-10)/8,(J-3)/6,(Z-2)/3,0),1)}var yG={storm:0,rain:0,wind:0,waveHeight:0,mars:!1,timeOfDay:0.38,waves:{trains:[],direction:0,crest:0}};function bG($){let J=document.createElement("canvas");J.width=J.height=256;let Z=J.getContext("2d");if(!Z)throw Error("No 2D canvas");let Q=$*9301+49297,X=()=>(Q=(Q*9301+49297)%233280)/233280;for(let Y=0;Y<70;Y++){let W=128+(X()-0.5)*150,G=120+(X()-0.6)*90,H=25+X()*55,q=255-Math.max(0,G-120)*0.9,U=Z.createRadialGradient(W,G,0,W,G,H);U.addColorStop(0,`rgba(${q},${q},${q+4},0.22)`),U.addColorStop(1,`rgba(${q},${q},${q+4},0)`),Z.fillStyle=U,Z.fillRect(0,0,256,256)}let K=new t6(J);return K.colorSpace=d5,K}class w4{scene;root=new O1;ocean;sun=new _;onLightning=null;look=yG;sky=new $8;envScene=new x8;envSky=new $8;pmrem;envMap=null;sunLight=new M4(16777215,3);hemi=new N4(12572927,1714746,0.9);hemiBase=0.9;clouds=new O1;rain;drops;streaks;streakItems;bolt;flashLevel=0;restrike=null;lightningTimer=3;constructor($,J){this.scene=J;this.root.rotation.x=-Math.PI/2,J.add(this.root),this.sky.scale.setScalar(45000),J.add(this.sky),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);let Z=this.sunLight.shadow.camera;Z.left=Z.bottom=-90,Z.right=Z.top=90,Z.near=10,Z.far=1200,this.sunLight.shadow.bias=-0.0005,J.add(this.sunLight,this.sunLight.target),J.add(this.hemi),this.bolt=new y8(new V1,new s5({color:new R0(7,7.5,9),transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.bolt.frustumCulled=!1,this.bolt.visible=!1,J.add(this.bolt),this.pmrem=new w8($),this.envSky.scale.setScalar(1000),this.envScene.add(this.envSky),this.ocean=new A4(J),this.buildClouds(),J.add(this.clouds),[this.rain,this.drops]=this.buildRain(),J.add(this.rain),[this.streaks,this.streakItems]=this.buildStreaks(),J.add(this.streaks)}buildClouds(){let $=[1,2,3,4].map(bG),J=7,Z=()=>(J=J*16807%2147483647)/2147483647;for(let Q=0;Q<70;Q++){let X=Z()*Math.PI*2,K=Q<6?Z()*900:600+Z()*14000,Y=Math.cos(X)*K,W=Math.sin(X)*K,G=5+Math.floor(Z()*7);for(let H=0;H<G;H++){let q=new f7({map:$[Math.floor(Z()*4)]??null,transparent:!0,depthWrite:!1,opacity:0.9,fog:!0});q.rotation=(Z()-0.5)*0.3;let U=new X4(q),V=260+Z()*520;U.scale.set(V*1.6,V,1),U.userData={offset:new _(Y+(Z()-0.5)*700,(Z()-0.3)*160,W+(Z()-0.5)*700),rank:Z()},this.clouds.add(U)}}}buildRain(){let J=new V1;J.setAttribute("position",new s0(new Float32Array(54000),3));let Z=new y8(J,new s5({color:11188424,transparent:!0,opacity:0.35,depthWrite:!1}));Z.frustumCulled=!1;let Q=Array.from({length:9000},()=>new _((Math.random()-0.5)*240,Math.random()*160,(Math.random()-0.5)*240));return[Z,Q]}buildStreaks(){let J=new V1;J.setAttribute("position",new s0(new Float32Array(3000),3));let Z=new y8(J,new s5({color:16777215,transparent:!0,opacity:0.12,depthWrite:!1}));Z.frustumCulled=!1;let Q=Array.from({length:500},()=>new _((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600));return[Z,Q]}configure($){this.look=$;let{storm:J,rain:Z,mars:Q}=$,X=6+40*Math.sin(Math.PI*$.timeOfDay),K=285;this.sun.setFromSphericalCoords(1,$1.degToRad(90-X),$1.degToRad(K));for(let V of[this.sky,this.envSky]){let F=V.material.uniforms;if((F.sunPosition?.value).copy(this.sun),F.turbidity)F.turbidity.value=Q?12:2+14*J;if(F.rayleigh)F.rayleigh.value=Q?0.6:1.2+J*1.5;if(F.mieCoefficient)F.mieCoefficient.value=0.005+0.03*J;if(F.mieDirectionalG)F.mieDirectionalG.value=0.85}this.envMap?.dispose(),this.envMap=this.pmrem.fromScene(this.envScene).texture,this.scene.environment=this.envMap;let Y=1-0.75*J;this.sunLight.intensity=3.2*Y,this.sunLight.color.set(Q?16765608:16773856),this.hemi.intensity=0.5+0.6*Y,this.hemiBase=this.hemi.intensity,this.hemi.color.set(Q?15250572:12572927),this.sunLight.position.copy(this.sun).multiplyScalar(600);let W=Q?new R0(0.78,0.55,0.38):new R0(0.68,0.76,0.84).lerp(new R0(0.28,0.31,0.35),J);this.scene.fog=new v7(W,0.00006+0.0006*J+0.0002*Z);let G=$.wind;this.ocean.look({sun:this.sun,sunColor:Q?16765608:16773336,sunDim:Y,waterColor:new R0(Q?5911584:932685).lerp(new R0(1845806),J*0.7),haze:W,distortion:Q?0.5:2.5+0.35*G,rippleSize:Q?0.5:1.2+0.08*G,foam:Q?0:Math.min(Math.max(G-6,0)*0.05+0.6*J,1)}),this.ocean.setWaves($.waves.trains,$.waves.direction,$.waves.crest);let H=Q?0.12:0.35+0.65*J,q=Q?3200:1500-900*J,U=Q?new R0(14725264):new R0(16777215).lerp(new R0(6317420),J);for(let V of this.clouds.children){let F=V;F.visible=F.userData.rank<H,F.position.copy(F.userData.offset).setY(q+F.userData.offset.y*(1+J)),F.material.color.copy(U).multiplyScalar(Q?1.6:2.6-1.6*J),F.material.opacity=Q?0.35:0.85}this.rain.visible=Z>0.05&&!Q,this.rain.material.opacity=0.15+0.35*Z}waterLevel($,J){return this.ocean.level($,J)}update($,J,Z,Q,X,K){if(this.ocean.update(J,Z),this.sunLight.target.position.copy(K),this.sunLight.position.copy(K).addScaledVector(this.sun,600),this.rain.visible){let Y=this.rain.geometry.attributes.position,W=new _(X.x,-28,X.z),G=W.clone().multiplyScalar(0.035);this.drops.forEach((H,q)=>{if(H.addScaledVector(W,$),H.y<-2)H.y+=160,H.x=(Math.random()-0.5)*240,H.z=(Math.random()-0.5)*240;let U=H.x+Q.x,V=H.y+Q.y-60,F=H.z+Q.z;Y.array.set([U,V,F,U-G.x,V-G.y,F-G.z],q*6)}),Y.needsUpdate=!0}{let Y=this.streaks.geometry.attributes.position;this.streaks.material.opacity=Math.min(0.02+X.length()*0.006,0.18)*(this.look.mars?2:1);let W=X.clone().multiplyScalar($),G=X.clone().multiplyScalar(0.25);this.streakItems.forEach((H,q)=>{if(H.add(W),Math.abs(H.x)>300||Math.abs(H.z)>300)H.set((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600);let U=H.x+Q.x,V=H.y+Q.y-200,F=H.z+Q.z;Y.array.set([U,V,F,U-G.x,V-G.y,F-G.z],q*6)}),Y.needsUpdate=!0}if(this.flashLevel*=Math.exp(-$*9),this.restrike!==null){if(this.restrike-=$,this.restrike<=0)this.flashLevel=Math.max(this.flashLevel,0.7),this.restrike=null}if(this.hemi.intensity=this.hemiBase+1.6*this.flashLevel,this.bolt.material.opacity=this.flashLevel,this.bolt.visible=this.flashLevel>0.03,this.look.storm>0.5){if(this.lightningTimer-=$,this.lightningTimer<0){this.lightningTimer=3+Math.random()*8/this.look.storm;let Y=Math.random()*Math.PI*2,W=2500+Math.random()*4000;this.strike(new _(Q.x+Math.cos(Y)*W,0,Q.z+Math.sin(Y)*W)),this.onLightning?.(W)}}}strike($){let J=900+Math.random()*500,Z=[],Q=new _($.x+(Math.random()-0.5)*300,J,$.z+(Math.random()-0.5)*300),X=26;for(let K=1;K<=X;K++){let Y=K/X,W=new _($1.lerp(Q.x,$.x,1/(X-K+1))+(Math.random()-0.5)*90,J*(1-Y),$1.lerp(Q.z,$.z,1/(X-K+1))+(Math.random()-0.5)*90);if(Z.push(Q.x,Q.y,Q.z,W.x,W.y,W.z),Math.random()<0.18&&K<X-4){let G=W.clone(),H=new _(Math.random()-0.5,-0.8,Math.random()-0.5).normalize();for(let q=0;q<4;q++){let U=G.clone().addScaledVector(H,40+Math.random()*40).add(new _((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));Z.push(G.x,G.y,G.z,U.x,U.y,U.z),G=U}}Q=W}this.bolt.geometry.dispose(),this.bolt.geometry=new V1,this.bolt.geometry.setAttribute("position",new s0(Z,3)),this.flashLevel=1,this.restrike=0.08+Math.random()*0.12}}class I4{fire;smoke;nozzle=new _;dir=new _;constructor($){this.fire=new N5($,3000,!0),this.smoke=new N5($,9000,!1)}clear(){this.fire.clear(),this.smoke.clear()}update($,J){this.fire.update($,J),this.smoke.update($,J)}emit($,J,Z,Q,X){if(Z.thrust<0.01)return;let K=$.nozzle(this.nozzle),Y=$.exhaustDir(this.dir),W=new _(Z.vx,Z.vz,-Z.vy),G=$.plumeLength,H=Math.round((2+4*Z.thrust)*Q*60);for(let L=0;L<H;L++){let R=new _(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).multiplyScalar(0.3),k=K.clone().addScaledVector(Y,G*(0.85+Math.random()*0.4)).addScaledVector(R,4),j=W.clone().addScaledVector(Y.clone().add(R).normalize(),40+Math.random()*40);this.smoke.emit(k,j,{life:1.2+Math.random()*1.2,size0:4,size1:14+Math.random()*8,alpha:X?0.05:0.07,color:X?[0.75,0.5,0.35]:[0.8,0.76,0.72],color1:X?[0.65,0.45,0.3]:[0.62,0.62,0.64],drag:2.2,buoy:X?0.3:1})}let q=Math.round(8*Z.thrust*Q*60);for(let L=0;L<q;L++)this.fire.emit(K.clone().addScaledVector(Y,G*(0.2+Math.random()*0.6)),W.clone().addScaledVector(Y,300),{life:0.06+Math.random()*0.05,size0:4,size1:7,alpha:0.35*Z.thrust,color:[1,0.7,0.35],color1:[1,0.45,0.1],drag:0,buoy:0});let U=J.surfaceAt(K).y,V=K.y-U,F=40;if(V>=F)return;let M=Math.pow(1-Math.max(V,0)/F,1.5)*Z.thrust,z=K.clone();z.y=U+0.5;let N=Math.round(45*M*Q*60);for(let L=0;L<N;L++){let R=Math.random()*Math.PI*2,k=30+Math.random()*50;this.smoke.emit(z.clone().add(new _(Math.cos(R)*4,0,Math.sin(R)*4)),new _(Math.cos(R)*k,2+Math.random()*6,Math.sin(R)*k),{life:3+Math.random()*3,size0:5,size1:32+Math.random()*18,alpha:0.5*M,color:X?[0.75,0.52,0.36]:[0.93,0.93,0.94],color1:X?[0.7,0.5,0.36]:[0.78,0.79,0.8],drag:1.4,buoy:3})}let D=Math.round(14*M*Q*60);for(let L=0;L<D;L++){let R=Math.random()*Math.PI*2,k=6+Math.random()*14;this.smoke.emit(z.clone().add(new _(Math.cos(R)*k,2,Math.sin(R)*k)),new _(Math.cos(R)*6,8+Math.random()*14,Math.sin(R)*6),{life:4+Math.random()*3,size0:8,size1:40+Math.random()*20,alpha:0.4*M,color:X?[0.75,0.52,0.36]:[0.95,0.95,0.96],color1:X?[0.7,0.5,0.36]:[0.8,0.81,0.82],drag:1.2,buoy:4})}}puffs($,J){let Z=$.thrusterPuffs(J);for(let{position:Q,direction:X}of Z)this.smoke.emit(Q,X.clone().multiplyScalar(18),{life:0.6,size0:0.6,size1:4,alpha:0.6,color:[0.95,0.97,1],drag:2,buoy:0});return Z.length}}class T4{held=new Set;constructor(){window.addEventListener("keydown",($)=>{if(!e5($))this.held.add($.code)}),window.addEventListener("keyup",($)=>this.held.delete($.code)),window.addEventListener("blur",()=>this.held.clear())}axis($){return this.held.has($)?1:0}pair($,J){return this.axis($)-this.axis(J)}shift(){return this.held.has("ShiftLeft")||this.held.has("ShiftRight")}}class S4{simulator;params;policy=null;state=null;obs=[];acc=0;steps=0;out=null;confidence=[];constructor($,J){this.simulator=$;this.params=J}get active(){return this.state!==null}get confidenceSeries(){return this.confidence}launch(){this.state=this.simulator.reset(this.params),this.obs=this.simulator.firstObservation(this.state),this.acc=0,this.steps=0,this.confidence.length=0,this.out=null}stop(){this.state=null}frame($,J,Z){let Q=this.state;if(!Q)return null;let X=this.simulator;if(J&&X.outcome(Q)===W8&&this.policy){this.acc+=$*Z;while(this.acc>=X.controlDt&&X.outcome(Q)===W8)if(this.acc-=X.controlDt,this.out=this.policy.act(this.obs),this.obs=X.step(Q,this.out.action,this.params),this.steps++,this.steps%2===0)this.confidence.push(this.out.confidence)}return X.frameOf(Q,this.params,this.out?.action??null,this.out?.value??0,this.out?.confidence??0.5)}}var vG=1,fZ=($,J,Z,Q)=>$.outcomeOf(J,Z,Q)===vG;function P4($,J,Z,Q){for(let X=Math.min(Q,J.length-1);X>=0;X--){let K=J[X];if(!K)continue;for(let Y=0;Y<K.R;Y++)if(fZ($,K,Z,Y))return{exam:X,attempt:Y}}return null}function hZ($,J,Z,Q){let X=$.bestExam,K=P4($,J,Z,X)??{exam:$.exams.length-1,attempt:0,none:!0},Y=[],W=[];for(let V=0;V<K.exam;V++){let F=J[V];if(!F)continue;for(let M=0;M<F.R;M++)(fZ($,F,Z,M)?W:Y).push({exam:V,attempt:M})}let G=W[0]??null,H=[];if(G){H.push({...G,label:`Checkpoint ${G.exam+1} · first landing ever`});let V=(N)=>{let D=J[N.exam];return D?$.endOf(D,Z,N.attempt):0},F=V(K),M=W.filter((N)=>V(N)<=F),z=M.length>=2?M:W;for(let N of[0.3333333333333333,0.6666666666666666]){let D=G.exam+N*(K.exam-G.exam),L=z.filter((R)=>!H.some((k)=>k.exam===R.exam&&k.attempt===R.attempt)).sort((R,k)=>Math.abs(R.exam-D)-Math.abs(k.exam-D))[0];if(L)H.push({...L,label:`Checkpoint ${L.exam+1} lands`})}}let q=Q-H.length,U=Y.length<=q?Y:[...new Set(Array.from({length:q},(V,F)=>Math.round(F/(q-1)*(Y.length-1))))].map((V)=>Y[V]).filter((V)=>!!V);return{scenario:Z,hero:K,first:G,others:[...U,...H]}}class j4{specs;brand;count=Z0("sc-count");sub=Z0("sc-sub");talliesEl=Z0("sc-tallies");status=Z0("sc-status");tallies={};real=null;ended=0;story={count:0,practice:0,seconds:0,hero:0,landedAt:null};constructor($,J){this.specs=$;this.brand=J}show($,J,Z,Q,X=null){let K=$.exam(J.hero.exam);this.real=X,this.story={count:J.others.length+1,practice:Z,seconds:K.seconds,hero:J.hero.exam,landedAt:null},this.count.textContent=`${this.story.count} attempts`,this.sub.innerHTML=J.hero.none?`No landing yet in ${$.scenario(J.scenario).title.toLowerCase()}`:`Filmed out of <b>~${R6(Z)} practice flights</b> up to the best model<br>`+(J.first?`First landing after ~${R6(Q)} flights (${$6($.exam(J.first.exam).seconds)}) · `:"")+`best model after ${$6(K.seconds)} of training`}reset(){this.tallies=Object.fromEntries(this.specs.map(($)=>[$.key,0])),this.ended=0,this.story.landedAt=null,this.render()}add($){if(this.ended+=1,$)this.tallies[$]=(this.tallies[$]??0)+1;this.render()}heroLanded($){this.story.landedAt=$,this.render()}tally($){if(!this.real)return String(this.tallies[$]??0);let J=this.story.landedAt!==null?1:Math.min(this.ended/Math.max(this.story.count,1),1);return R6((this.real[$]??0)*J)}heroDetail(){return`Best model · checkpoint ${this.story.hero+1} · after ~${R6(this.story.practice)} practice flights · ${$6(this.story.seconds)} of training`}render(){this.talliesEl.innerHTML=this.specs.map(($)=>`<span class="${$.tone}"><b>${this.tally($.key)}</b>${$.label}</span>`).join("")}overlay=($,J,Z)=>{let Q=Math.min(J,Z)/1080,X=44*Q,{landedAt:K,practice:Y,seconds:W,count:G}=this.story;$.save();let H=$.createLinearGradient(0,0,0,220*Q);H.addColorStop(0,"rgba(16,23,19,0.7)"),H.addColorStop(1,"rgba(16,23,19,0)"),$.fillStyle=H,$.fillRect(0,0,J,220*Q),$.fillStyle="#a3aca4",$.font=`500 ${18*Q}px "Geist Mono", monospace`,$.fillText(`✳ ${this.brand}`,X,X+14*Q),$.fillStyle="#f1f2e9",$.font=`400 ${40*Q}px Geist, sans-serif`,$.fillText(K!==null?"Best model lands.":"From the first try to the best model",X,X+62*Q),$.fillStyle="#b5d7b4",$.font=`400 ${24*Q}px Geist, sans-serif`,$.fillText(K!==null?`After ~${R6(Y)} practice flights · ${$6(W)} of training`:`${G} of ~${R6(Y)} practice flights · one AI pilot learning`,X,X+100*Q);let q=$.createLinearGradient(0,Z-160*Q,0,Z);q.addColorStop(0,"rgba(16,23,19,0)"),q.addColorStop(1,"rgba(16,23,19,0.75)"),$.fillStyle=q,$.fillRect(0,Z-160*Q,J,160*Q);let U=Math.min(190*Q,(J-2*X)/Math.max(this.specs.length,1));this.specs.forEach((V,F)=>{let M=X+F*U;$.fillStyle=V.color,$.font=`400 ${44*Q}px Geist, sans-serif`,$.fillText(this.tally(V.key),M,Z-X-28*Q),$.fillStyle="#a3aca4",$.font=`500 ${16*Q}px "Geist Mono", monospace`,$.fillText(V.label.toUpperCase(),M,Z-X)}),$.restore()}}var pZ=["#b5d7b4","#8fb8d8","#c3a6dd","#e9d29a","#e58f7c","#d9a066","#d7a3b8","#7fc8c0","#f1f2e9","#a3aca4"],x4=($)=>pZ[$%pZ.length]??"#ffffff",fG=($)=>({skill:`How often it ${$.itDoes}, in every exam scenario, with the training curriculum behind it`,outcomes:`How each exam attempt ends: watch the ways of failing give way to ${$.nouns}`,strategy:$===w6?"How it flies the scenario: when it lights the engine, how hard it lands, how much fuel it saves":"How it flies the scenario: when it lights the engines, how it arrives, how much propellant it saves"}),gZ=($)=>$==="skill"||$==="outcomes"||$==="strategy",p8='"Geist Mono", ui-monospace, monospace',i7="Geist, system-ui, sans-serif",t1=($)=>`${Math.round(100*$)}%`,L6={get($,J){let Z=v6.get(`hoverslam.lc.${$}`);try{return Z===null?J:JSON.parse(Z)}catch{return J}},set($,J){v6.set(`hoverslam.lc.${$}`,JSON.stringify(J))}};function y4($,J,Z=2){if(!J)return[...$];return $.map((Q,X)=>{if(Q===null)return null;let K=0,Y=0;for(let W=Math.max(0,X-Z);W<=Math.min($.length-1,X+Z);W++){let G=$[W];if(G!==null&&G!==void 0)K+=G,Y++}return K/Y})}class b4{config;onSeek;canvas=Z0("chart-canvas",HTMLCanvasElement);tip=Z0("lc-tip");legend=Z0("lc-legend");kpis=Z0("lc-kpis");caption=Z0("lc-caption");smoothBox=Z0("lc-smooth",HTMLInputElement);view;hidden;curriculum;smooth;hover=null;highlight=null;cells=[];badges=[];maxSteps=1;run=null;exam=0;milestones=[];focus=0;viewerScenario=-1;words;constructor($,J){this.config=$;this.onSeek=J;this.words=$.success??w6;let Z=L6.get("view","skill");this.view=gZ(Z)?Z:"skill",this.hidden={skill:new Set(L6.get("hidden.skill",[])),outcomes:new Set(L6.get("hidden.outcomes",[])),strategy:new Set(L6.get("hidden.strategy",[]))},this.curriculum=L6.get("curriculum",!0),this.smooth=L6.get("smooth",!0);for(let Q of document.querySelectorAll("[data-view]"))Q.onclick=()=>{if(gZ(Q.dataset.view))this.view=Q.dataset.view;L6.set("view",this.view),Q.blur(),this.render()};this.smoothBox.checked=this.smooth,this.smoothBox.onchange=()=>{this.smooth=this.smoothBox.checked,L6.set("smooth",this.smooth),this.smoothBox.blur(),this.draw()},this.canvas.addEventListener("mousemove",(Q)=>this.onMove(Q)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.classList.remove("show"),this.draw()}),this.canvas.addEventListener("click",()=>{if(this.hover!==null)this.onSeek(this.hover)})}kindColor($){return this.config.kinds[$]?.color??"#e9d29a"}update($,J,Z,Q){if($!==this.run||Z!==this.viewerScenario)this.focus=Z;this.run=$,this.exam=J,this.milestones=Q,this.viewerScenario=Z,this.render()}render(){if(!this.run)return;for(let $ of document.querySelectorAll("[data-view]"))$.classList.toggle("on",$.dataset.view===this.view);this.caption.textContent=fG(this.words)[this.view],this.renderKpis(this.run),this.renderLegend(this.run),this.draw()}save($){L6.set(`hidden.${$}`,[...this.hidden[$]])}focusStats($,J){return $.exams[J]?.stats[$.scenario(this.focus).key]??{}}renderKpis($){let J=this.exam,Z=$.scenario(this.focus),Q=$.exam(J),X=(V)=>$.exams[V]?.stats[Z.key]?.[this.words.stat]??0,K=X(J),Y=J>0?K-X(J-1):0,W=0,G=0;for(let V=0;V<=J;V++)if(X(V)>W)W=X(V),G=V;let H=$.scenarios.filter((V)=>V.in_training),q=H.reduce((V,F)=>V+(Q.stats[F.key]?.[this.words.stat]??0),0)/Math.max(H.length,1),U=Math.abs(Y)<0.005?"":`<i class="${Y>0?"up":"down"}">${Y>0?"▲":"▼"} ${Math.round(100*Math.abs(Y))}</i>`;this.kpis.innerHTML=[[`${t1(K)}${U}`,`${Z.title} ${this.words.scenarioDoes}`],[t1(W),W>0?`best so far · ckpt ${G+1}`:"best so far"],[t1(q),"all trained scenarios"],[t1(Q.difficulty),"curriculum level"],[O6(Q.steps),`steps · ${$6(Q.seconds)}`]].map(([V,F])=>`<div class="kpi"><b>${V}</b><span>${F}</span></div>`).join("")}renderLegend($){let J=$.exam(this.exam),Z=this.hidden[this.view],Q=(q,U,V,F,M=!1)=>`<button class="chip${Z.has(q)?" off":""}" data-key="${q}" title="Click to show or hide · double-click to show only this">`+`<em style="${M?`border-top:2px dashed ${U}`:`background:${U}`}"></em><span>${V}</span><b>${F}</b></button>`,X=()=>`<label class="lc-pick">Scenario<select id="lc-scenario">${$.scenarios.map((q,U)=>`<option value="${U}"${U===this.focus?" selected":""}>${q.title}</option>`).join("")}</select></label>`,K="";if(this.view==="skill")K+='<div class="lc-quick"><button data-quick="all">All</button><button data-quick="trained">Trained</button><button data-quick="none">None</button></div>',K+=$.scenarios.map((q,U)=>Q(q.key,x4(U),q.title,t1(J.stats[q.key]?.[this.words.stat]??0),!q.in_training)).join(""),K+=`<button class="chip${this.curriculum?"":" off"}" data-curriculum title="The difficulty the self-paced curriculum trains at"><em class="area"></em><span>Curriculum</span><b>${t1(J.difficulty)}</b></button>`;else if(this.view==="outcomes"){let q=this.focusStats($,this.exam);K+=X()+this.config.outcomes.map((U)=>Q(U.key,U.color,U.title,t1(q[`rate_${U.key}`]??0))).join("")}else{let q=this.focusStats($,this.exam);K+=X()+this.config.metrics.map((U)=>Q(U.key,U.color,U.title,q[U.key]!==void 0?U.format(q[U.key]??0):"–")).join("")}this.legend.innerHTML=K;let Y=Array.from(this.legend.querySelectorAll(".chip[data-key]")),W=Y.map((q)=>q.dataset.key??"");for(let q of Y){let U=q.dataset.key??"";q.onclick=()=>{if(Z.has(U))Z.delete(U);else Z.add(U);this.save(this.view),this.render()},q.ondblclick=()=>{Z.clear();for(let V of W)if(V!==U)Z.add(V);this.save(this.view),this.render()},q.onmouseenter=()=>{this.highlight=U,this.draw()},q.onmouseleave=()=>{this.highlight=null,this.draw()}}for(let q of this.legend.querySelectorAll("[data-quick]"))q.onclick=()=>{if(Z.clear(),q.dataset.quick==="none")for(let U of W)Z.add(U);if(q.dataset.quick==="trained"){for(let U of $.scenarios)if(!U.in_training)Z.add(U.key)}this.save(this.view),this.render()};let G=this.legend.querySelector("[data-curriculum]");if(G)G.onclick=()=>{this.curriculum=!this.curriculum,L6.set("curriculum",this.curriculum),this.render()};let H=this.legend.querySelector("#lc-scenario");if(H)H.onchange=()=>{this.focus=Number(H.value),H.blur(),this.render()}}draw(){let $=this.run,J=this.canvas,Z=J.clientWidth,Q=J.clientHeight;if(!$||!Z||!Q)return;let X=window.devicePixelRatio||1;if(J.width!==Math.round(Z*X)||J.height!==Math.round(Q*X))J.width=Math.round(Z*X),J.height=Math.round(Q*X);let K=J.getContext("2d");if(!K)return;if(K.setTransform(X,0,0,X,0,0),K.clearRect(0,0,Z,Q),this.maxSteps=Math.max($.exams.at(-1)?.steps??1,1),this.cells=[],this.view==="skill")this.drawSkill(K,$,Z,Q);else if(this.view==="outcomes")this.drawOutcomes(K,$,Z,Q);else this.drawStrategy(K,$,Z,Q)}xOf($,J){return $.x+Math.sqrt(J/this.maxSteps)*$.w}grid($,J,Z,Q){$.font=`10px ${p8}`,$.lineWidth=1;for(let X of Z){let K=J.y+J.h-X*J.h;if($.strokeStyle=X===0?"rgba(255,255,255,0.22)":"rgba(255,255,255,0.07)",$.beginPath(),$.moveTo(J.x,K),$.lineTo(J.x+J.w,K),$.stroke(),Q)$.fillStyle="rgba(255,255,255,0.45)",$.textAlign="right",$.fillText(Q(X),J.x-6,K+3)}$.textAlign="left"}stepAxis($,J){$.font=`10px ${p8}`,$.fillStyle="rgba(255,255,255,0.4)";let Z=[1e6,1e7,50000000,1e8,250000000,500000000,1e9,2000000000,4000000000,8000000000,16000000000].filter((X)=>X<this.maxSteps*0.97),Q=-1e9;$.textAlign="center";for(let X of Z){let K=this.xOf(J,X);if(K-Q<52||K<J.x+16||K>J.x+J.w-100)continue;$.fillText(O6(X),K,J.y+J.h+14),Q=K}$.textAlign="right",$.fillText(`${O6(this.maxSteps)} steps`,J.x+J.w,J.y+J.h+14),$.textAlign="left"}markers($,J,Z,Q=[]){let X=J.exams;if(!Z.lane){for(let Y of this.milestones){let W=this.xOf(Z,X[Y.exam]?.steps??0);$.globalAlpha=Y.exam<=this.exam?0.95:0.35,$.fillStyle=this.kindColor(Y.kind),$.beginPath(),$.moveTo(W,Z.y+Z.h+1),$.lineTo(W+4,Z.y+Z.h+7),$.lineTo(W-4,Z.y+Z.h+7),$.fill()}$.globalAlpha=1}let K=(Y,W,G)=>{let H=this.xOf(Z,X[Y]?.steps??0);$.strokeStyle=W,$.setLineDash(G),$.beginPath(),$.moveTo(H,Z.y),$.lineTo(H,Z.y+Z.h),$.stroke(),$.setLineDash([]);for(let[q,U]of Q){let V=q[Y];if(V===null||V===void 0)continue;$.fillStyle=U,$.beginPath(),$.arc(H,Z.y+Z.h-V*Z.h,3,0,Math.PI*2),$.fill(),$.strokeStyle="#101713",$.lineWidth=1.5,$.stroke(),$.lineWidth=1}};if($.lineWidth=1,K(this.exam,"rgba(255,255,255,0.85)",[3,3]),this.hover!==null&&this.hover!==this.exam)K(this.hover,"rgba(181,215,180,0.6)",[])}path($,J,Z,Q,{color:X,width:K=1.6,alpha:Y=1,dash:W=[],fill:G=null}){let H=[];Q.forEach((V,F)=>{if(V!==null)H.push([this.xOf(Z,J.exams[F]?.steps??0),Z.y+Z.h-Math.min(Math.max(V,0),1)*Z.h])});let q=H[0],U=H.at(-1);if(!q||!U)return;if($.globalAlpha=Y,G){$.fillStyle=G,$.beginPath(),$.moveTo(q[0],Z.y+Z.h);for(let[V,F]of H)$.lineTo(V,F);$.lineTo(U[0],Z.y+Z.h),$.closePath(),$.fill()}$.strokeStyle=X,$.lineWidth=K,$.setLineDash(W),$.lineJoin="round",$.beginPath(),H.forEach(([V,F],M)=>M?$.lineTo(V,F):$.moveTo(V,F)),$.stroke(),$.setLineDash([]),$.globalAlpha=1}lane($,J,Z){let Q=[-1e9,-1e9];this.badges=[],this.milestones.forEach((X,K)=>{let Y=this.xOf(Z,J.exams[X.exam]?.steps??0),W=Q.findIndex((U)=>Y-U>=19);if(W<0)W=(Q[0]??0)<=(Q[1]??0)?0:1;Q[W]=Y;let G=Z.y-13-W*19,H=this.kindColor(X.kind),q=X.exam<=this.exam||X.exam===this.hover;$.globalAlpha=q?0.6:0.2,$.strokeStyle=H,$.beginPath(),$.moveTo(Y,G+8),$.lineTo(Y,Z.y),$.stroke(),$.globalAlpha=q?1:0.32,$.fillStyle=H,$.beginPath(),$.arc(Y,G,X.exam===this.hover?9.5:8,0,Math.PI*2),$.fill(),$.fillStyle="#101713",$.font=`600 9px ${p8}`,$.textAlign="center",$.fillText(String(K+1),Y,G+3),$.textAlign="left",$.globalAlpha=1,this.badges.push({x:Y,y:G,exam:X.exam})})}drawSkill($,J,Z,Q){let X={x:40,y:48,w:Z-52,h:Q-72,lane:!0};if(this.cells.push(X),this.lane($,J,X),this.grid($,X,[0,0.25,0.5,0.75,1],(Y)=>Y===0.25||Y===0.75?"":t1(Y)),this.curriculum)this.path($,J,X,J.exams.map((Y)=>Y.difficulty),{color:"rgba(181,215,180,0.35)",width:1,dash:[2,3],fill:"rgba(181,215,180,0.06)"});let K=[];J.scenarios.forEach((Y,W)=>{if(this.hidden.skill.has(Y.key))return;let G=x4(W),H=y4(J.exams.map((U)=>U.stats[Y.key]?.[this.words.stat]??0),this.smooth),q=this.highlight?this.highlight===Y.key:W===this.focus;this.path($,J,X,H,{color:G,width:q?2.6:1.4,alpha:this.highlight&&!q?0.25:q?1:0.7,dash:Y.in_training?[]:[4,3]}),K.push([H,G])}),this.stepAxis($,X),this.markers($,J,X,K)}drawOutcomes($,J,Z,Q){let X=J.scenario(this.focus).key,K={x:40,y:48,w:Z-52,h:Q-72,lane:!0};this.cells.push(K),this.lane($,J,K);let Y=this.config.outcomes.filter((q)=>!this.hidden.outcomes.has(q.key)),W=Y.map((q)=>y4(J.exams.map((U)=>U.stats[X]?.[`rate_${q.key}`]??0),this.smooth)),G=J.exams,H=G.map(()=>0);Y.forEach((q,U)=>{let V=W[U]??[],F=H.map((N,D)=>N+(V[D]??0));$.globalAlpha=this.highlight&&this.highlight!==q.key?0.25:0.88,$.fillStyle=q.color,$.beginPath(),G.forEach((N,D)=>{let L=this.xOf(K,N.steps),R=K.y+K.h-Math.min(F[D]??0,1)*K.h;if(D)$.lineTo(L,R);else $.moveTo(L,R)});for(let N=G.length-1;N>=0;N--)$.lineTo(this.xOf(K,G[N]?.steps??0),K.y+K.h-Math.min(H[N]??0,1)*K.h);$.closePath(),$.fill(),$.globalAlpha=1;let M=-1,z=0;if(G.forEach((N,D)=>{let L=V[D]??0,R=this.xOf(K,N.steps);if(L>M&&R>K.x+30&&R<K.x+K.w-90)M=L,z=D}),M*K.h>16)$.fillStyle="rgba(16,23,19,0.85)",$.font=`500 11px ${i7}`,$.fillText(q.title,this.xOf(K,G[z]?.steps??0)-20,K.y+K.h-((H[z]??0)+M/2)*K.h+4);H=F}),this.grid($,K,[0,0.25,0.5,0.75,1],(q)=>q===0.25||q===0.75?"":t1(q)),this.stepAxis($,K),this.markers($,J,K)}drawStrategy($,J,Z,Q){let X=J.scenario(this.focus).key,K=this.config.metrics.filter((V)=>!this.hidden.strategy.has(V.key));if(!K.length){$.fillStyle="rgba(255,255,255,0.5)",$.font=`12px ${i7}`,$.fillText("Switch a measure on in the legend.",20,30);return}let Y=Math.min(K.length,3),W=Math.ceil(K.length/Y),G=26,H=18,q=(Z-12-G*(Y-1))/Y,U=(Q-6-H*(W-1))/W;K.forEach((V,F)=>{let M={x:F%Y*(q+G)+6,y:Math.floor(F/Y)*(U+H)+30,w:q-6,h:U-44};this.cells.push(M);let z=J.exams.map((R)=>R.stats[X]?.[V.key]??null),N=Math.max(...z.filter((R)=>R!==null),0.000001)*1.12,D=y4(z,this.smooth).map((R)=>R===null?null:R/N);$.globalAlpha=this.highlight&&this.highlight!==V.key?0.3:1,$.font=`500 12px ${i7}`,$.fillStyle="rgba(255,255,255,0.88)",$.fillText(V.title,M.x,M.y-16);let L=z[this.hover??this.exam];if($.font=`500 12px ${p8}`,$.fillStyle=V.color,$.textAlign="right",$.fillText(L!==null&&L!==void 0?V.format(L):"–",M.x+M.w,M.y-16),$.textAlign="left",V.better)$.font=`10px ${i7}`,$.fillStyle="rgba(255,255,255,0.38)",$.fillText(V.better,M.x,M.y-4);this.grid($,M,[0,0.5,1]),this.path($,J,M,D,{color:V.color,width:1.8,fill:`${V.color}1f`}),$.font=`10px ${p8}`,$.fillStyle="rgba(255,255,255,0.35)",$.fillText(V.format(N/1.12),M.x+2,M.y+10),$.globalAlpha=1,this.markers($,J,M,[[D,V.color]])})}onMove($){let J=this.run;if(!J)return;let Z=this.canvas.getBoundingClientRect(),Q=$.clientX-Z.left,X=$.clientY-Z.top,K=this.cells.find((q)=>Q>=q.x-8&&Q<=q.x+q.w+8&&X>=q.y-30&&X<=q.y+q.h+20)??this.cells[0];if(!K)return;let Y=Math.min(Math.max((Q-K.x)/K.w,0),1),W=Y*Y*this.maxSteps,G=0;J.exams.forEach((q,U)=>{if(Math.abs(q.steps-W)<Math.abs((J.exams[G]?.steps??0)-W))G=U});let H=K.lane?this.badges.find((q)=>Math.hypot(q.x-Q,q.y-X)<10):void 0;if(H)G=H.exam;if(G!==this.hover)this.hover=G,this.draw();this.showTip(J,G,Q,X,Z.width)}showTip($,J,Z,Q,X){let K=$.exam(J),Y=(q,U,V)=>`<div class="tr"><em style="background:${q}"></em><span>${U}</span><b>${V}</b></div>`,W="";if(this.view==="skill"){if(W=$.scenarios.map((q,U)=>({s:q,k:U,v:K.stats[q.key]?.[this.words.stat]??0})).filter(({s:q})=>!this.hidden.skill.has(q.key)).sort((q,U)=>U.v-q.v).map(({s:q,k:U,v:V})=>Y(x4(U),q.title,t1(V))).join(""),this.curriculum)W+=Y("rgba(181,215,180,0.4)","Curriculum",t1(K.difficulty))}else if(this.view==="outcomes"){let q=this.focusStats($,J);W=this.config.outcomes.filter((U)=>!this.hidden.outcomes.has(U.key)).map((U)=>Y(U.color,U.title,t1(q[`rate_${U.key}`]??0))).join("")}else{let q=this.focusStats($,J);W=this.config.metrics.filter((U)=>!this.hidden.strategy.has(U.key)).map((U)=>Y(U.color,U.title,q[U.key]!==void 0?U.format(q[U.key]??0):"–")).join(""),W+=Y("#b5d7b4",this.words.title,t1(q[this.words.stat]??0))}let G=this.milestones.map((q,U)=>({m:q,n:U})).filter(({m:q})=>q.exam===J).map(({m:q,n:U})=>`<div class="tm" style="--c:${this.kindColor(q.kind)}"><b>${U+1}</b><span>${q.title}<i>${q.detail}</i></span></div>`).join("");this.tip.innerHTML=`<div class="th"><b>Checkpoint ${J+1}</b><span>${O6(K.steps)} steps · ${$6(K.seconds)}</span></div>`+G+W+`<div class="tf">${J===this.exam?"Shown in 3D now":"Click to watch this checkpoint"}</div>`,this.tip.classList.add("show");let H=this.tip.offsetWidth;this.tip.style.left=`${Z+16+H>X?Z-H-16:Z+16}px`,this.tip.style.top=`${Math.max(4,Q-40)}px`}}class v4{kinds;onSeek;words;slider=Z0("exam",HTMLInputElement);marks=Z0("marks");list=Z0("milestone-list");count=Z0("ms-count");checkpoint=Z0("checkpoint");score=Z0("exam-score");constructor($,J,Z=w6){this.kinds=$;this.onSeek=J;this.words=Z;this.slider.oninput=()=>J(Number(this.slider.value))}color($){return this.kinds[$.kind]?.color??"var(--warn)"}load($,J){this.slider.max=String($.exams.length-1);let Z=$.exams.length;this.marks.innerHTML=J.map((Q,X)=>`<button class="mark" style="left:${100*Q.exam/Math.max(Z-1,1)}%;background:${this.color(Q)}" data-exam="${Q.exam}" title="${X+1}. ${Q.title}: ${Q.detail}"></button>`).join(""),this.list.innerHTML=J.length?J.map((Q,X)=>`<li data-exam="${Q.exam}" style="--c:${this.color(Q)}"><span><em>${X+1}</em>${O6($.exams[Q.exam]?.steps??0)}</span><b>${Q.title}</b><i>${Q.detail}</i></li>`).join(""):"<li><i>No milestones yet: the model is still learning.</i></li>";for(let Q of document.querySelectorAll("#marks [data-exam], #milestone-list [data-exam]"))Q.onclick=()=>this.onSeek(Number(Q.dataset.exam))}show($,J,Z,Q){this.slider.value=String(J);let X=$.exam(J);this.checkpoint.innerHTML=`<b>Checkpoint ${J+1}</b> / ${$.exams.length} · ${O6(X.steps)} steps · `+`${$6(X.seconds)} of training · curriculum ${(100*X.difficulty).toFixed(0)}%`;let K=X.stats[$.scenario(Z).key]??{};this.score.textContent=`${Math.round(100*(K[this.words.stat]??0))}% of ${$.index.seeds} exam attempts ${this.words.attemptsDo}`;let Y=Q.filter((G)=>G.exam<=J),W=Y.at(-1);for(let G of this.list.querySelectorAll("li[data-exam]"))G.classList.toggle("ahead",Number(G.dataset.exam)>J),G.classList.toggle("now",W!==void 0&&Number(G.dataset.exam)===W.exam);for(let G of this.marks.querySelectorAll(".mark"))G.classList.toggle("ahead",Number(G.dataset.exam)>J);this.count.textContent=Q.length?`${Y.length} / ${Q.length} reached`:""}}var Z8=($)=>{let J=Math.abs($);return J>=100?$.toFixed(0):J>=10?$.toFixed(1):$.toFixed(2)};function mZ($,J){return $.find(([Z])=>J<Z)?.[1]??$.at(-1)?.[1]??""}function hG($){if($.unit==="deg"&&$.hi>=360)return[0,360];let J=Math.min($.lo,$.nominal,$.easy),Z=Math.max($.hi,$.nominal,$.easy);if(J===Z)return[J*0.5,Z*1.5||1];let Q=Z-J;if(J<0&&Z>0){let X=Math.max(-J,Z)*1.25;return[-X,X]}return[J>=0?Math.max(0,J-Q*0.25):J-Q*0.25,Z+Q*0.5]}var pG=($)=>`
  <svg class="dial" data-dial="${$}" viewBox="-32 -32 64 64" aria-label="Drag to set the direction">
    <circle r="29" class="ring" />
    ${[0,90,180,270].map((J)=>`<line class="tick" x1="0" y1="-29" x2="0" y2="-25" transform="rotate(${J})" />`).join("")}
    <g class="ship"><path d="M -4 7 L -4 -5 L 0 -9 L 4 -5 L 4 7 Z" /></g>
    <g class="arrow"><line x1="0" y1="10" x2="0" y2="-20" /><path d="M -5 -15 L 0 -23 L 5 -15 Z" /></g>
  </svg>`;class f4{root;table;values;vocabulary;hooks;byName;paired;view=0;constructor($,J,Z,Q,X){this.root=$;this.table=J;this.values=Z;this.vocabulary=Q;this.hooks=X;this.byName=new Map(J.map((K)=>[K.name,K])),this.paired=new Set(Object.values(Q.compasses).map((K)=>K.magnitude)),this.render()}value($){return this.values[$]??0}formatParam($,J){let Z=this.vocabulary,Q=Z.words[$.name];if(Q)return`${mZ(Q,J)}${$.unit==="0-1"?"":` · ${Z8(J)} ${$.unit}`}`;if(Z.percent.has($.name))return`${Math.round(J*100)}%`;let X=Z.formats?.[$.name];if(X)return X(J);if($.unit==="kg")return`${(J/1000).toFixed(1)} t`;if($.unit==="N")return`${(J/1000).toFixed(J>=1e5?0:1)} kN`;if($.unit==="N/m")return`${(J/1000).toFixed(0)} kN/m`;if($.unit==="N·s/m")return`${(J/1000).toFixed(0)} kN·s/m`;if($.unit==="x")return`×${J.toFixed(2)}`;if($.unit==="-")return Z8(J);return`${Z8(J)} ${$.unit}`}render(){let $=new Map;for(let Z of this.table)$.set(Z.group,[...$.get(Z.group)??[],Z]);let J=this.root.querySelector("details")?new Set(Array.from(this.root.querySelectorAll("details[open]")).map((Z)=>Z.dataset.group)):new Set(this.vocabulary.openGroups);if(this.root.innerHTML=this.vocabulary.groups.filter((Z)=>$.has(Z)).map((Z)=>{let Q=this.vocabulary.compasses,X=[...$.get(Z)??[]].sort((Y,W)=>Number(!!Q[W.name])-Number(!!Q[Y.name])),K=Z==="planet"&&this.vocabulary.planets?this.planetRow():X.map((Y)=>this.row(Y)).join("");return`<details data-group="${Z}" ${J.has(Z)?"open":""}><summary>${Z}</summary>${K}</details>`}).join(""),this.table.some((Z)=>Z.train))this.root.insertAdjacentHTML("afterbegin",`<div class="trained-legend">
          <div><span class="swatch"></span><span><b>Realistic</b> · conditions real boosters fly in</span></div>
          <div><span class="swatch beyond"></span><span><b>Beyond real limits</b> · no real mission would try it</span></div>
        </div>`);this.wire(),this.refresh()}head($,J){let Z=this.hooks.nextLaunch(J)?'<i title="Applies at the next launch">⟲</i>':"";return`<div class="ctl-head"><span class="name">${$}${Z}</span><span class="val" data-val="${J}"></span></div>`}slider($){let[J,Z]=hG($),Q=J<0&&Z>0?"bipolar":"",X=(G)=>Math.min(Math.max((G-J)/(Z-J),0),1),[K=J,Y=Z]=$.train??[],W=$.train?` style="--t0:${X(K).toFixed(4)};--t1:${X(Y).toFixed(4)}"`:"";return`<input type="range" class="${Q}${$.train?" zoned":""}"${W} min="${J}" max="${Z}" step="${(Z-J)/400}" value="${this.value($.name)}" data-param="${$.name}" />`}untrained($,J){if(!$.train)return!1;let[Z=$.lo,Q=$.hi]=$.train,X=Math.max(Math.abs(Q-Z),Math.abs($.hi-$.lo),0.000000001)*0.005;return J<Z-X||J>Q+X}row($){let J=this.vocabulary;if(this.paired.has($.name)||$.name==="gravity"&&J.planets)return"";let Z=J.compasses[$.name];if(Z){let X=this.byName.get(Z.magnitude);if(!X)return"";return`<div class="ctl compass-row" title="${$.help}. Drag the compass; it turns with the camera, so the arrow points the real way on screen.">
        ${pG($.name)}
        <div class="compass-side">${this.head(Z.title,Z.magnitude)}${this.slider(X)}<div class="sub" data-sub="${$.name}"></div></div>
      </div>`}let Q=J.titles[$.name]??$.name.replaceAll("_"," ");if($.unit==="count"){let X=[];for(let Y=Math.min($.lo,$.nominal);Y<=Math.max($.hi,$.nominal);Y++)X.push(Y);let K=J.notes?.[$.name];return`<div class="ctl" title="${$.help}">${this.head(Q,$.name)}
        <div class="segmented" data-param="${$.name}">${X.map((Y)=>`<button data-value="${Y}">${Y}</button>`).join("")}</div>${K?`<div class="sub">${K}</div>`:""}</div>`}return`<div class="ctl" title="${$.help}">${this.head(Q,$.name)}${this.slider($)}</div>`}planetRow(){let $=this.vocabulary.planets??{},J=["air_density","scale_height"].map((Z)=>this.byName.get(Z)).filter((Z)=>!!Z);return`<div class="ctl" title="Gravity and air of the world it lands on">${this.head("Planet","gravity")}
      <div class="segmented" data-planet>${Object.keys($).map((Z)=>`<button data-value="${Z}">${Z}</button>`).join("")}</div></div>
      ${J.map((Z)=>this.row(Z)).join("")}`}wire(){for(let $ of this.root.querySelectorAll("input[type=range]"))$.oninput=()=>this.set($.dataset.param??"",Number($.value));for(let $ of this.root.querySelectorAll(".segmented[data-param] button"))$.onclick=()=>{this.set($.parentElement?.dataset.param??"",Number($.dataset.value)),$.blur()};for(let $ of this.root.querySelectorAll("[data-planet] button"))$.onclick=()=>{for(let[J,Z]of Object.entries(this.vocabulary.planets?.[$.dataset.value??""]??{}))this.set(J,Z);this.render(),$.blur()};for(let $ of this.root.querySelectorAll("svg.dial")){let J=$.dataset.dial??"",Z=(Q)=>{let X=$.getBoundingClientRect(),K=Q.clientX-(X.left+X.width/2),Y=Q.clientY-(X.top+X.height/2);if(Math.hypot(K,Y)<3)return;let W=Math.atan2(-K,-Y)*180/Math.PI;this.set(J,(Math.round(W+this.view)%360+360)%360)};$.onpointerdown=(Q)=>{$.setPointerCapture(Q.pointerId),$.classList.add("dragging"),Z(Q),$.onpointermove=Z},$.onpointerup=()=>{$.onpointermove=null,$.classList.remove("dragging")}}}set($,J){if(!$)return;this.values[$]=J,this.refresh(),this.hooks.onChange($)}refresh(){let $=this.vocabulary;for(let Z of this.root.querySelectorAll("[data-val]")){let Q=this.byName.get(Z.dataset.val??"");if(!Q)continue;Z.textContent=Q.name==="gravity"?`${this.value("gravity").toFixed(2)} m/s²`:this.paired.has(Q.name)?`${Z8(this.value(Q.name))} ${Q.unit}`:this.formatParam(Q,this.value(Q.name));let X=this.untrained(Q,this.value(Q.name));Z.classList.toggle("untrained",X),Z.title=X&&Q.train?`Beyond real limits (realistic: ${Z8(Q.train[0]??Q.lo)} to ${Z8(Q.train[1]??Q.hi)} ${Q.unit})`:""}for(let Z of this.root.querySelectorAll("input[type=range]")){let Q=this.byName.get(Z.dataset.param??"");if(document.activeElement!==Z)Z.value=String(this.value(Z.dataset.param??""));Z.classList.toggle("beyond",!!Q&&this.untrained(Q,this.value(Q.name)))}for(let Z of this.root.querySelectorAll(".segmented[data-param]")){let Q=this.byName.get(Z.dataset.param??"");for(let X of Z.querySelectorAll("button"))X.classList.toggle("on",Number(X.dataset.value)===this.value(Z.dataset.param??"")),X.classList.toggle("untrained",!!Q&&this.untrained(Q,Number(X.dataset.value)))}let J=Object.entries($.planets??{}).find(([,Z])=>Math.abs((Z.gravity??0)-this.value("gravity"))<0.05)?.[0];for(let Z of this.root.querySelectorAll("[data-planet] button"))Z.classList.toggle("on",Z.dataset.value===J);for(let[Z,Q]of Object.entries($.compasses)){let X=this.root.querySelector(`[data-sub="${Z}"]`);if(!X)continue;let K=this.value(Z)+180,Y=mZ($.words[Q.magnitude]??[],this.value(Q.magnitude)),W=this.value(Q.magnitude)<0.05;X.textContent=W?Y:Q.from?`${Y} from ${$.sideOf(K)}`:`${Y}, rolling in from ${$.sideOf(K)}`}this.turn(this.view,!0)}turn($,J=!1){if(!J&&Math.abs($-this.view)<0.2)return;this.view=$;for(let Z of this.root.querySelectorAll("svg.dial")){let Q=Z.dataset.dial??"",X=this.vocabulary.compasses[Q],K=X?this.byName.get(X.magnitude):void 0;if(!X||!K)continue;let Y=Math.min(this.value(X.magnitude)/Math.max(K.hi,0.000001),1);Z.querySelector(".ship")?.setAttribute("transform",`rotate(${$})`),Z.querySelector(".arrow")?.setAttribute("transform",`rotate(${$-this.value(Q)}) scale(${0.55+0.45*Y})`),Z.classList.toggle("still",Y<0.02)}}}var gG=99,uZ=0.75;class h4{mission;params;services;cameras;landing;model;learning;timeline;supercutView;live;controls=null;mode="watch";run=null;exam=0;scenario=0;attempt=0;t=0;playing=!0;speed=1;flight=null;milestones=[];ghostsOn=!1;ghosts=[];frame={};ghostFrame={};prev=null;lastIndex=-1;happened=new Set;endHold=0;fired=!1;autoRestart=!1;confidence=null;plan=null;lastBoom=0;labelLandedAt=0;elapsed=0;clock=new h8;worldTimer=null;success;constructor($,J,Z){this.mission=$;this.params=J;this.services=Z;let{stage:Q,environment:X,effects:K,sound:Y,keyboard:W,help:G}=Z;this.success=$.success??w6,this.landing=$.createSite(X),this.model=$.createVehicle(X.root),K.setSurface((q)=>this.landing.surfaceAt(q)),X.onLightning=(q)=>Y.thunder(q);let H={vehicle:(q)=>this.model.group.getWorldPosition(q),swarm:()=>this.ghosts.filter((q)=>q.model.group.visible).map((q)=>q.model.group.getWorldPosition(new _)),site:(q)=>this.landing.anchor(q),floor:()=>this.landing.floor(),shake:()=>K.shake};this.cameras=new C4(Q.camera,Q.canvas,W,H,G,$.siteCameras),this.learning=new b4({...$.learning,kinds:$.milestones.kinds,success:this.success},(q)=>void this.setExam(q)),this.timeline=new v4($.milestones.kinds,(q)=>void this.setExam(q),this.success),this.supercutView=new j4($.tallies,$.brand),this.live=new S4($.simulator,J.values()),Q.onResize(()=>this.learning.draw()),this.wire(),this.cameras.set("drone",!0)}async start(){let $=Z0("loading"),J=new URLSearchParams(location.search),Z=await this.services.runs.list(),Q=Z.find((W)=>W.name===J.get("run")),X=J.has("runs")?Z:[Q??Z.find((W)=>W.best)??Z[0]].filter((W)=>W!==void 0),K=Z0("run",HTMLSelectElement);K.innerHTML=X.map((W)=>`<option value="${W.name}">${W.name} · ${W.exams} exams</option>`).join(""),K.style.display=X.length>1?"":"none";let Y=X[0];if(!Y){$.textContent="No runs yet. Fetch one with `bun run fetch NAME`, then reload.";return}K.value=Y.name,K.onchange=()=>{this.loadRun(K.value),K.blur()},this.animate(),await this.loadRun(Y.name)}pickable($){return $.scenarios.map((J,Z)=>[Z,J.title]).filter(([J])=>!this.mission.hiddenScenarios.has($.scenario(J).key))}async loadRun($){let J=Z0("loading");J.style.display="flex",J.textContent=`Loading ${$}…`;let Z=await this.services.runs.open($);this.run=Z,Z0("scenario",HTMLSelectElement).innerHTML=this.pickable(Z).map(([X,K])=>`<option value="${X}">${K}</option>`).join(""),this.milestones=H$(Z,this.mission.milestones.book,Object.keys(this.mission.milestones.kinds),this.success.stat);let Q=Z.bestExam;Z0("model-facts").textContent=`${R6(Y8.pilotParameters(Z.index.policy_layout))}-parameter neural pilot · `+`~${R6(a8(Z,Q,this.mission.simulator.controlDt))} practice flights · ${$6(Z.exam(Q).seconds)} on one GPU`,this.timeline.load(Z,this.milestones),this.scenario=0,await Z.loadScenario(0),await this.setExam(0),await this.setScenario(0),J.style.display="none",Z.warmUp()}async setExam($){let J=this.run;if(!J)return;if(this.exam=Math.max(0,Math.min(J.exams.length-1,$)),this.flight=await J.flightsOf(this.exam),this.restart(),this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.mode==="watch"){let Z=this.milestones.map((Q,X)=>({milestone:Q,number:X+1})).filter(({milestone:Q})=>Q.exam===this.exam);this.services.announcer.milestones(Z,this.milestones.length,this.mission.milestones.kinds)}if(this.ghostsOn)await this.buildGhosts();if(this.mode==="test")await this.loadPolicy()}scenarioParams(){return this.run?.scenario(this.scenario).params??{}}async setScenario($){let J=this.run;if(!J)return;await J.loadScenario($),this.scenario=$,Z0("scenario",HTMLSelectElement).value=String($);let Z=J.scenario($);this.configureWorld(Z.params);let Q=this.mission.comHeight(null,Z.params);this.model.setComHeight(Q);for(let X of this.ghosts)X.model.setComHeight(Q);Z0("scenario-tag").textContent=Z.in_training?"":"NEVER TRAINED ON",this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.restart()}configureWorld($){this.services.environment.configure(this.mission.look($)),this.landing.configure($)}restart(){if(this.mode==="test"){this.launch();return}this.restartVisuals()}restartVisuals(){let{effects:$,exhaust:J,announcer:Z}=this.services;if(this.t=0,this.landing.resetEffects(),this.endHold=0,this.fired=!1,this.lastIndex=-1,this.happened=new Set,$.clear(),J.clear(),this.model.group.visible=!0,this.model.reset(),Z.clear(),this.prev=null,this.flight&&this.run&&this.mode!=="test")this.confidence=this.run.series(this.flight,this.scenario,this.attempt,"confidence");if(this.plan)this.resetSupercut()}async setMode($){let J=this.mode==="supercut";this.mode=$;for(let Z of["watch","test","supercut"])document.body.classList.toggle(Z,Z===$);for(let Z of n7("[data-mode]"))Z.classList.toggle("on",Z.dataset.mode===$);if(Z0("charts").classList.remove("open"),Z0("charts-toggle").classList.remove("on"),$!=="test")this.live.stop();if($==="supercut"){await this.buildSupercut();return}if(J)this.plan=null,this.cameras.setSwarmShot(!1),await this.setExam(this.exam),await this.buildGhosts();if($==="test")this.fillPilots(!0),this.applyPreset(this.scenario),await this.loadPolicy(),this.launch();else await this.setScenario(this.scenario)}fillPilots($){let J=this.run;if(!J)return;let Z=J.exams.length-1,Q=J.bestExam,X=(W)=>W===Q?"Best model":W===Z?"Final checkpoint":`Checkpoint ${W+1}`,K=Z0("pilot",HTMLSelectElement);if(K.innerHTML=J.exams.map((W,G)=>({e:W,i:G})).filter(({i:W})=>!J.packed||W===Q).reverse().map(({e:W,i:G})=>`<option value="${G}">${X(G)} · ${O6(W.steps)} steps</option>`).join(""),$)this.exam=Q;let Y=K.closest("label");if(Y)Y.style.display=J.packed?"none":"";K.value=String(this.exam)}async loadPolicy(){let $=this.run;if(!$)return;let J=await fetch($.policyUrl(this.exam));if(!J.ok)throw Error(`Cannot load the model: ${J.status}`);this.live.policy=Y8.fromBuffer(await J.arrayBuffer(),$.index.policy_layout),Z0("pilot",HTMLSelectElement).value=String(this.exam)}applyPreset($){let J=this.run;if(!J)return;this.live.params=this.params.values(J.scenario($).params),this.controls=new f4(Z0("sandbox-sliders"),this.params.specs,this.live.params,this.mission.controls,{nextLaunch:(Q)=>this.mission.startOnly.has(Q)||this.params.spec(Q)?.group==="start",onChange:(Q)=>{let X=this.params.spec(Q)?.group??"";if(this.mission.worldGroups.has(X)||Q.startsWith("wind"))this.scheduleWorldUpdate()}});let Z=Z0("sandbox-preset",HTMLSelectElement);Z.innerHTML=this.pickable(J).map(([Q,X])=>`<option value="${Q}">${X}</option>`).join(""),Z.value=String($),this.configureWorld(this.live.params)}scheduleWorldUpdate(){if(this.worldTimer)clearTimeout(this.worldTimer);this.worldTimer=setTimeout(()=>this.configureWorld(this.live.params),150)}launch(){this.live.launch(),this.model.setComHeight(this.mission.comHeight(null,this.live.params)),this.restartVisuals()}clearGhosts(){for(let $ of this.ghosts)$.model.dispose();this.ghosts=[]}async buildGhosts(){this.clearGhosts();let $=this.run;if(!this.ghostsOn||!$)return;let J=Math.min(10,this.exam+1),Z=[...new Set(Array.from({length:J},(X,K)=>Math.round(K/Math.max(J-1,1)*this.exam)))],Q=this.mission.comHeight(null,this.scenarioParams());for(let X of Z){if(X===this.exam)continue;let K=this.exam?X/this.exam:0,Y=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:new R0().setHSL(0.33*K,0.9,0.55)});Y.setComHeight(Q),this.ghosts.push({exam:X,attempt:null,label:null,model:Y,flight:await $.flightsOf(X),ended:!1})}}async buildSupercut($=null){let J=this.run;if(!J)return;let Z=Z0("loading");Z.style.display="flex",Z.textContent="Gathering every attempt…";let Q=await Promise.all(J.exams.map((V,F)=>J.flightsOf(F)));Z.style.display="none";let X=J.bestExam,K=(V)=>P4(J,Q,V,X)!==null,Y=$??J.scenarios.findIndex((V)=>V.key===this.mission.supercutScenario);if(Y<0||!K(Y))Y=this.pickable(J).find(([V])=>K(V))?.[0]??Math.max(Y,0);let W=Z0("supercut-scenario",HTMLSelectElement);W.innerHTML=this.pickable(J).map(([V,F])=>`<option value="${V}" ${K(V)?"":"disabled"}>${F}${K(V)?"":" · no landing yet"}</option>`).join(""),W.value=String(Y);let G=hZ(J,Q,Y,gG);await J.loadScenario(Y),this.scenario=Y,this.attempt=G.hero.attempt,this.exam=G.hero.exam,this.flight=Q[G.hero.exam]??null;let H=J.scenario(Y).params;this.configureWorld(H);let q=this.mission.comHeight(null,H);this.model.setComHeight(q),this.clearGhosts();for(let V of G.others){let F=G.hero.exam>1?V.exam/(G.hero.exam-1):0,M=V.label?new R0().setHSL(0.33,0.55,0.62):new R0().setHSL(0.11*F,0.85,0.55),z=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:M,opacity:V.label?0.8:0.55});z.setComHeight(q);let N=Q[V.exam];if(N)this.ghosts.push({exam:V.exam,attempt:V.attempt,label:V.label??null,model:z,flight:N,ended:!1})}this.plan=G;let U=this.mission.simulator.controlDt;this.supercutView.show(J,G,a8(J,G.hero.exam,U),G.first?a8(J,G.first.exam,U):0,this.trainingTallies(J.exams[G.hero.exam]?.totals)),this.speed=1,Z0("speed",HTMLSelectElement).value="1",this.playing=!0,this.cameras.setSwarmShot(!0),this.restart()}trainingTallies($){if(!$)return null;let J={};for(let Z of this.mission.outcomes)if(Z.tally)J[Z.tally]=(J[Z.tally]??0)+($[Z.name]??0);return J}resetSupercut(){this.supercutView.reset();for(let $ of this.ghosts)$.ended=!1,$.model.group.visible=!0}outcome($){return this.mission.outcomes[Math.round($)]}ghostEnded($,J){let Z=this.outcome(J.outcome);if(!Z)return;this.supercutView.add(Z.tally);let{effects:Q,sound:X}=this.services,K=$.model.group.getWorldPosition(new _),Y=performance.now(),W=this.services.stage.camera.position.distanceTo(K);if(Z.effect==="splash"){if(Q.splash(new _(K.x,0.5,K.z),0.35),Y-this.lastBoom>220)X.splash(W*1.5,uZ)}else if(Z.effect!=="none"){if(Q.explode(K,new _(J.vx,J.vz,-J.vy),0.3,0.03),Y-this.lastBoom>220)X.explosion(W*1.5,uZ)}if(this.lastBoom=Y,$.label&&Z.name===this.success.outcome)this.services.announcer.callout($.label,"good"),this.labelLandedAt=Y}async startRecording($){let{recorder:J,sound:Z}=this.services;if(J.active||!this.run)return;let Q=this.recordOptions();if(Q.sound&&!Z.enabled)Z0("sound").click();if(await new Promise((X)=>setTimeout(X,300)),document.body.classList.add("recording"),this.supercutView.status.textContent="Recording… it stops by itself after the landing",J.start($,{audio:Q.sound?Z.recordingStream():null,overlay:Q.titles?this.supercutView.overlay:()=>{return},filename:`${this.mission.brand.split("/").pop()?.trim().toLowerCase()??"video"}-${this.run.name}-${this.run.scenario(this.scenario).key}`,scale:Q.scale}),Q.camera==="auto")this.cameras.setAutoCut(!0);else this.cameras.set(Q.camera);this.playing=!0,this.restart()}recordOptions(){return{camera:Z0("rec-camera",HTMLSelectElement).value,scale:Z0("rec-quality",HTMLSelectElement).value==="2"?2:1,titles:Z0("rec-titles",HTMLInputElement).checked,sound:Z0("rec-sound",HTMLInputElement).checked}}wireRecordOptions(){Z0("rec-landscape").insertAdjacentHTML("afterend",'<button id="rec-square" title="1080×1080 for Instagram and X feeds">● Record 1:1</button>');let $=["drone","site","far","bird"].map((Q)=>`<option value="${Q}">${Q==="drone"?"Wide, every attempt":this.cameras.label(Q)}</option>`);this.supercutView.status.insertAdjacentHTML("beforebegin",`<div id="rec-options">
        <label title="Cut between the cameras by itself like a broadcast, or keep one camera throughout">Camera<select id="rec-camera"><option value="auto">Auto-cut</option>${$.join("")}</select></label>
        <label title="1080p, or 4K (each side doubled; larger files)">Quality<select id="rec-quality"><option value="1">1080p</option><option value="2">4K</option></select></label>
        <label><input type="checkbox" id="rec-titles" />Titles</label>
        <label><input type="checkbox" id="rec-sound" />Sound</label>
      </div>`);let J=[["rec-camera","value","auto"],["rec-quality","value","1"],["rec-titles","checked","1"],["rec-sound","checked","1"]],Z=()=>{let Q=this.recordOptions(),X=[Q.sound?"sound":"",Q.titles?"titles":""].filter(Boolean).join(" and ");this.supercutView.status.textContent=`Records from the start to the landing${X?`, with ${X}`:""}.`};for(let[Q,X,K]of J){let Y=Z0(Q),W=v6.get(`hoverslam.${Q}`)??K;if(X==="checked")Y.checked=W==="1";else if([...Y.options].some((G)=>G.value===W))Y.value=W;Y.onchange=()=>{v6.set(`hoverslam.${Q}`,X==="checked"?Y.checked?"1":"0":Y.value),Z(),Y.blur()}}Z(),Z0("rec-square").onclick=()=>void this.startRecording("square")}async finishRecording(){let $=await this.services.recorder.stop();if(this.cameras.setAutoCut(!1),document.body.classList.remove("recording"),$)this.supercutView.status.textContent=`Saved ${$.name} · ${$.seconds.toFixed(0)} s · ${($.blob.size/1e6).toFixed(1)} MB`}wire(){let{sound:$}=this.services,J=Z0("play"),Z=()=>{this.playing=!this.playing,J.textContent=this.playing?"❚❚":"▶"};J.onclick=Z,Z0("restart").onclick=()=>this.restart();let Q=Z0("scenario",HTMLSelectElement);Q.onchange=()=>{this.setScenario(Number(Q.value)),Q.blur()};let X=Z0("attempt",HTMLSelectElement);X.onchange=()=>{this.attempt=Number(X.value),this.restart()};let K=Z0("speed",HTMLSelectElement);K.onchange=()=>{this.speed=Number(K.value)};let Y=Z0("ghosts",HTMLInputElement);Y.onchange=async()=>{this.ghostsOn=Y.checked,await this.buildGhosts(),this.restart()};let W=Z0("charts"),G=Z0("charts-toggle");G.onclick=()=>{W.classList.toggle("open"),G.classList.toggle("on",W.classList.contains("open")),setTimeout(()=>this.learning.draw(),380)};for(let F of n7("[data-mode]"))F.onclick=()=>void this.setMode(F.dataset.mode??"watch");let H=Z0("supercut-scenario",HTMLSelectElement);H.onchange=()=>{this.buildSupercut(Number(H.value)),H.blur()},Z0("rec-vertical").onclick=()=>void this.startRecording("vertical"),Z0("rec-landscape").onclick=()=>void this.startRecording("landscape"),this.wireRecordOptions();let q=Z0("pilot",HTMLSelectElement);q.onchange=async()=>{await this.setExam(Number(q.value)),this.launch(),q.blur()},Z0("sandbox-launch").onclick=()=>this.launch();let U=Z0("sandbox-preset",HTMLSelectElement);U.onchange=()=>{this.applyPreset(Number(U.value)),U.blur()},window.addEventListener("keydown",(F)=>{if(e5(F))return;let M=c7[Number(F.key)-1];if(/^[1-9]$/.test(F.key)&&M)this.cameras.set(M);if(F.code==="KeyF"&&this.cameras.mode==="free")this.cameras.faceVehicle();if(F.key===" ")F.preventDefault(),Z();if(F.key==="ArrowRight"&&this.mode!=="test")this.setExam(this.exam+1);if(F.key==="ArrowLeft"&&this.mode!=="test")this.setExam(this.exam-1);if(F.key==="r")this.restart();if(F.key==="g")Y.checked=!Y.checked,Y.dispatchEvent(new Event("change"))});let V=Z0("sound");V.onclick=()=>{if($.enabled)$.stop(),V.textContent="\uD83D\uDD07 Sound";else $.start(),V.textContent="\uD83D\uDD0A Sound";V.classList.toggle("on",$.enabled)},Z0("mix").onclick=()=>Z0("mixer").classList.toggle("open");for(let F of n7("#mixer input"))F.oninput=()=>{$.setVolume(F.dataset.bus,Number(F.value));let M=F.nextElementSibling;if(M)M.textContent=`${Math.round(Number(F.value)*100)}%`}}debug(){return{viewer:this,pose:($,J,Z)=>this.cameras.pose($,J,Z),camera:($)=>this.cameras.set($)}}detectEvents($,J,Z){let{announcer:Q,sound:X}=this.services,K=this.cameras.distanceToVehicle();if(!$){let W=this.mission.attemptStart;if(Q.callout(W.callout),!this.autoRestart)W.sound?.(X,K);this.autoRestart=!1;return}let Y={height:Z,happened:(W)=>this.happened.has(W)};for(let W of this.mission.events){if(W.once&&this.happened.has(W.key))continue;if(!W.happens($,J,Y))continue;if(this.happened.add(W.key),W.callout)Q.callout(W.callout,W.tone??"");W.sound?.(X,K,$,J)}}attemptEnded($){let{effects:J,sound:Z,announcer:Q}=this.services,X=this.outcome($.outcome);if(!X)return;if(this.plan){if(this.supercutView.add(X.tally),X.name===this.success.outcome)this.supercutView.heroLanded(this.t)}Q.showBanner(X.banner,X.tone,this.plan&&X.name===this.success.outcome?this.supercutView.heroDetail():void 0);let K=this.model.group.getWorldPosition(new _),Y=new _($.vx,$.vz,-$.vy),W=this.services.stage.camera.position.distanceTo(K);if(X.effect==="none")return;if(this.model.group.visible=!1,X.effect==="splash")J.splash(new _(K.x,0.5,K.z)),Z.splash(W);else J.explode(X.effect==="explode-low"?K.add(new _(0,-8,0)):K,Y),Z.explosion(W)}animate=()=>{requestAnimationFrame(this.animate);let{stage:$,environment:J,effects:Z,exhaust:Q,sound:X,recorder:K,hud:Y}=this.services,W=Math.min(this.clock.getDelta(),0.05);this.elapsed+=W;let G=this.run;if(!G||!this.flight){$.render();return}if(this.playing)this.t+=W*this.speed;let H=this.mode==="test"&&this.live.active,q=H?this.live.frame(W,this.playing,this.speed):G.frame(this.flight,this.scenario,this.attempt,this.t,this.frame);if(!q){$.render();return}let U=H?this.live.params:this.scenarioParams();if(H)this.confidence=this.live.confidenceSeries;this.model.setComHeight(this.mission.comHeight(q,U));let V=this.mission.readout(q,U);this.landing.update(q,this.elapsed);let F=new _(q.wind_x,q.wind_z,-q.wind_y);J.update(W,this.elapsed,q.t+this.endHold,$.camera.position,F,this.landing.anchor(new _));let M=this.mission.airDensity(q,U);if(this.model.update(q,W,this.elapsed,M,U),J.root.updateMatrixWorld(!0),q.index!==this.lastIndex)this.detectEvents(this.prev,q,V.altitude),this.prev={...q},this.lastIndex=q.index;let z=J.look;if(!q.ended&&this.playing){if(Q.emit(this.model,this.landing,q,W*this.speed,z.mars),Q.puffs(this.model,q)&&Math.random()<0.08)X.rcs(this.cameras.distanceToVehicle())}if(q.ended&&!this.fired)this.fired=!0,this.attemptEnded(q);if(q.ended){this.endHold+=W;let N=this.plan!==null&&this.endHold<25&&(this.ghosts.some((D)=>D.label&&!D.ended)||performance.now()-this.labelLandedAt<4000);if(K.active&&this.endHold>4.5&&!N)this.finishRecording();if(this.endHold>(this.plan?7:5)&&!N)this.autoRestart=!0,this.restart()}if(!H)for(let N of this.ghosts){let D=G.frame(N.flight,this.scenario,N.attempt??this.attempt,this.t,this.ghostFrame);if(!D)continue;N.model.update(D,W,this.elapsed,M,U);let L=this.outcome(D.outcome);if(D.ended&&!N.ended){if(N.ended=!0,this.plan)this.ghostEnded(N,D)}N.model.group.visible=!D.ended||L?.name===this.success.outcome}if(this.playing)this.landing.emitEffects(W*this.speed,Q.smoke);if(Q.update(W,F),Z.update(W,F),this.cameras.update(W),H&&this.controls){let N=this.cameras.headingDegrees();if(N!==null)this.controls.turn(N)}Y.update(q,V,this.confidence),X.update({time:this.elapsed,thrust:q.ended?0:q.thrust,distance:this.cameras.distanceToVehicle(),airspeed:q.ended?0:Math.hypot(q.vx-q.wind_x,q.vy-q.wind_y,q.vz-q.wind_z),windSpeed:Math.hypot(q.wind_x,q.wind_y),rain:z.rain,waveHeight:z.waveHeight,sea:z.sea,storm:z.storm,timeScale:this.playing?this.speed:0}),$.render(),K.capture()}}var mG=`
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  void main() {
    vLocal = position;
    // The camera actually rendering this pass (the main view or the water's mirror), in unit space.
    vCamLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,uG=`
  uniform vec3 uScale;      // (max radius, max radius, length) in metres
  uniform float uTime;
  uniform float uThrottle;
  uniform float uSpread;    // radius growth per metre downstream
  uniform float uDiamonds;  // 0..1 shock-diamond strength
  uniform vec3 uTint;
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  vec3 heat(float t) {
    // Temperature ramp of hydrocarbon exhaust: dull orange, bright orange-yellow, white-hot core.
    vec3 c = mix(vec3(0.85, 0.18, 0.02), vec3(1.0, 0.52, 0.12), smoothstep(0.0, 0.5, t));
    return mix(c, vec3(1.0, 0.88, 0.62), smoothstep(0.75, 1.0, t));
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
    const int STEPS = 40;
    float dt = tEnd / float(STEPS);
    float ds = length(d * uScale) * dt;      // step length in metres
    vec3 light = vec3(0.0);
    float L = uScale.z;
    for (int i = 0; i < STEPS; i++) {
      vec3 p = o + d * (float(i) + 0.5) * dt;
      float z = -p.z * L;                    // metres downstream of the nozzle exit
      float r = length(p.xy) * uScale.x;
      float R = 0.46 + z * uSpread;
      float q = r / R;
      if (q > 1.6) continue;
      float core = exp(-q * q * 2.5);
      float axial = smoothstep(0.0, 0.12, z) * (1.0 - smoothstep(0.5 * L, L, z));
      float turb = noise(vec3(p.xy * uScale.xy * 1.6, z * 0.7 - uTime * 28.0));
      float density = core * axial * mix(1.0, 0.45 + 1.1 * turb, smoothstep(0.0, 0.45 * L, z));
      float temp = exp(-z / (0.38 * L)) * exp(-q * q * 1.3);
      float diamonds = uDiamonds * pow(0.5 + 0.5 * cos(6.2831 * z / 1.7), 10.0) * exp(-z / (0.35 * L)) * smoothstep(0.55, 0.0, q);
      light += (heat(temp) * density * (0.3 + 1.2 * temp) + vec3(1.0, 0.9, 0.7) * diamonds * 3.0) * ds;
    }
    gl_FragColor = vec4(light * uTint * uThrottle * 0.9, 1.0);
  }
`;class p4{exitZ;pivot=new O1;length=0;mesh;uniforms={uScale:{value:new _(1,1,10)},uTime:{value:0},uThrottle:{value:0},uSpread:{value:0.1},uDiamonds:{value:0},uTint:{value:new R0(1,1,1)}};constructor($,J){this.exitZ=$;if(J)this.uniforms.uTint.value.copy(J);let Z=new r1(1,1,1,24,1,!1);Z.rotateX(Math.PI/2),Z.translate(0,0,-0.5),this.mesh=new j0(Z,new U1({uniforms:this.uniforms,vertexShader:mG,fragmentShader:uG,transparent:!0,depthWrite:!1,blending:u5,side:m5})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.pivot.add(this.mesh)}update({thrust:$,airDensity:J,airspeed:Z,time:Q,dim:X=1}){let K=Math.min(Math.max(1-J/1.225,0),1),Y=0.5*J*Z*Z,W=$>0.01?(6+20*$)*(1+1.5*K)/(1+Y/20000):0,G=0.07+0.55*K+0.05*Math.min(Y/20000,2);if(this.length=W,this.mesh.visible=W>0,W>0){let H=0.46+W*G+0.3;this.mesh.scale.set(H,H,W),this.mesh.position.set(0,0,this.exitZ),this.uniforms.uScale.value.set(H,H,W),this.uniforms.uSpread.value=G,this.uniforms.uDiamonds.value=(1-K)*$*(J>0.5?1:0)}this.uniforms.uThrottle.value=(0.4+0.6*$)*(1-0.5*K)*X,this.uniforms.uTime.value=Q}direction($=new _){return $.set(0,0,-1).transformDirection(this.pivot.matrixWorld)}}var o7={vertical:{width:1080,height:1920,label:"9:16"},landscape:{width:1920,height:1080,label:"16:9"},square:{width:1080,height:1080,label:"1:1"}};function lG(){return["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find((J)=>typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(J))??"video/webm"}class g4{stage;session=null;constructor($){this.stage=$;$.onResize(()=>{if(this.session)this.fitPreview(this.session.format)})}get active(){return this.session!==null}start($,{audio:J=null,overlay:Z=()=>{return},filename:Q="recording",scale:X=1}={}){let K=o7[$].width*X,Y=o7[$].height*X,W=document.createElement("canvas");W.width=K,W.height=Y;let G=W.getContext("2d");if(!G)throw Error("No 2D canvas for recording");let{renderer:H,composer:q,camera:U}=this.stage;H.setPixelRatio(1),H.setSize(K,Y,!1),q.setPixelRatio(1),q.setSize(K,Y),U.aspect=K/Y,U.updateProjectionMatrix(),this.fitPreview($);let V=W.captureStream(30);if(J)for(let N of J.getAudioTracks())V.addTrack(N);let F=lG(),M=[],z=new MediaRecorder(V,{mimeType:F,videoBitsPerSecond:X===2?45000000:14000000,audioBitsPerSecond:192000});z.ondataavailable=(N)=>{if(N.data.size)M.push(N.data)},z.start(250),this.session={format:$,scale:X,canvas:W,ctx:G,overlay:Z,filename:Q,media:z,mime:F,chunks:M,startedAt:performance.now()}}fitPreview($){let{width:J,height:Z}=o7[$],Q=Math.min(window.innerWidth/J,window.innerHeight/Z),X=this.stage.canvas;X.style.width=`${J*Q}px`,X.style.height=`${Z*Q}px`,X.style.left=`${(window.innerWidth-J*Q)/2}px`,X.style.top=`${(window.innerHeight-Z*Q)/2}px`,X.style.right=X.style.bottom="auto"}capture(){let $=this.session;if(!$)return;$.ctx.drawImage(this.stage.canvas,0,0,$.canvas.width,$.canvas.height),$.overlay($.ctx,$.canvas.width,$.canvas.height,(performance.now()-$.startedAt)/1000)}async stop(){let $=this.session;if(!$)return null;this.session=null;let J=new Promise((W)=>{$.media.onstop=()=>W()});$.media.stop(),await J;let Z=new Blob($.chunks,{type:$.mime.split(";")[0]}),Q=$.mime.startsWith("video/mp4")?"mp4":"webm",X=URL.createObjectURL(Z),K=document.createElement("a");K.href=X,K.download=`${$.filename}-${o7[$.format].label.replace(":","x")}${$.scale===2?"-4k":""}.${Q}`,document.body.appendChild(K),K.click(),K.remove(),setTimeout(()=>URL.revokeObjectURL(X),60000);let Y=this.stage.canvas;return Y.style.width=Y.style.height=Y.style.left=Y.style.top=Y.style.right=Y.style.bottom="",this.stage.fitWindow(),{blob:Z,name:K.download,seconds:(performance.now()-$.startedAt)/1000}}}var s7={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class K6{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var dG=new j8(-1,1,1,-1,0,1);class lZ extends V1{constructor(){super();this.setAttribute("position",new s0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new s0([0,2,0,0,2,0],2))}}var cG=new lZ;class D5{constructor($){this._mesh=new j0(cG,$)}dispose(){this._mesh.geometry.dispose()}render($){$.render(this._mesh,dG)}get material(){return this._mesh.material}set material($){this._mesh.material=$}}class m4 extends K6{constructor($,J){super();if(this.textureID=J!==void 0?J:"tDiffuse",$ instanceof U1)this.uniforms=$.uniforms,this.material=$;else if($)this.uniforms=a1.clone($.uniforms),this.material=new U1({name:$.name!==void 0?$.name:"unspecified",defines:Object.assign({},$.defines),uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader});this.fsQuad=new D5(this.material)}render($,J,Z){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Z.texture;if(this.fsQuad.material=this.material,this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class a7 extends K6{constructor($,J){super();this.scene=$,this.camera=J,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render($,J,Z){let Q=$.getContext(),X=$.state;X.buffers.color.setMask(!1),X.buffers.depth.setMask(!1),X.buffers.color.setLocked(!0),X.buffers.depth.setLocked(!0);let K,Y;if(this.inverse)K=0,Y=1;else K=1,Y=0;if(X.buffers.stencil.setTest(!0),X.buffers.stencil.setOp(Q.REPLACE,Q.REPLACE,Q.REPLACE),X.buffers.stencil.setFunc(Q.ALWAYS,K,4294967295),X.buffers.stencil.setClear(Y),X.buffers.stencil.setLocked(!0),$.setRenderTarget(Z),this.clear)$.clear();if($.render(this.scene,this.camera),$.setRenderTarget(J),this.clear)$.clear();$.render(this.scene,this.camera),X.buffers.color.setLocked(!1),X.buffers.depth.setLocked(!1),X.buffers.color.setMask(!0),X.buffers.depth.setMask(!0),X.buffers.stencil.setLocked(!1),X.buffers.stencil.setFunc(Q.EQUAL,1,4294967295),X.buffers.stencil.setOp(Q.KEEP,Q.KEEP,Q.KEEP),X.buffers.stencil.setLocked(!0)}}class u4 extends K6{constructor(){super();this.needsSwap=!1}render($){$.state.buffers.stencil.setLocked(!1),$.state.buffers.stencil.setTest(!1)}}class l4{constructor($,J){if(this.renderer=$,this._pixelRatio=$.getPixelRatio(),J===void 0){let Z=$.getSize(new i);this._width=Z.width,this._height=Z.height,J=new f1(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:l5}),J.texture.name="EffectComposer.rt1"}else this._width=J.width,this._height=J.height;this.renderTarget1=J,this.renderTarget2=J.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new m4(s7),this.copyPass.material.blending=SJ,this.clock=new h8}swapBuffers(){let $=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=$}addPass($){this.passes.push($),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass($,J){this.passes.splice(J,0,$),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass($){let J=this.passes.indexOf($);if(J!==-1)this.passes.splice(J,1)}isLastEnabledPass($){for(let J=$+1;J<this.passes.length;J++)if(this.passes[J].enabled)return!1;return!0}render($){if($===void 0)$=this.clock.getDelta();let J=this.renderer.getRenderTarget(),Z=!1;for(let Q=0,X=this.passes.length;Q<X;Q++){let K=this.passes[Q];if(K.enabled===!1)continue;if(K.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(Q),K.render(this.renderer,this.writeBuffer,this.readBuffer,$,Z),K.needsSwap){if(Z){let Y=this.renderer.getContext(),W=this.renderer.state.buffers.stencil;W.setFunc(Y.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,$),W.setFunc(Y.EQUAL,1,4294967295)}this.swapBuffers()}if(a7!==void 0){if(K instanceof a7)Z=!0;else if(K instanceof u4)Z=!1}}this.renderer.setRenderTarget(J)}reset($){if($===void 0){let J=this.renderer.getSize(new i);this._pixelRatio=this.renderer.getPixelRatio(),this._width=J.width,this._height=J.height,$=this.renderTarget1.clone(),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=$,this.renderTarget2=$.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize($,J){this._width=$,this._height=J;let Z=this._width*this._pixelRatio,Q=this._height*this._pixelRatio;this.renderTarget1.setSize(Z,Q),this.renderTarget2.setSize(Z,Q);for(let X=0;X<this.passes.length;X++)this.passes[X].setSize(Z,Q)}setPixelRatio($){this._pixelRatio=$,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var dZ={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class d4 extends K6{constructor(){super();let $=dZ;this.uniforms=a1.clone($.uniforms),this.material=new U4({name:$.name,uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader}),this.fsQuad=new D5(this.material),this._outputColorSpace=null,this._toneMapping=null}render($,J,Z){if(this.uniforms.tDiffuse.value=Z.texture,this.uniforms.toneMappingExposure.value=$.toneMappingExposure,this._outputColorSpace!==$.outputColorSpace||this._toneMapping!==$.toneMapping){if(this._outputColorSpace=$.outputColorSpace,this._toneMapping=$.toneMapping,this.material.defines={},o0.getTransfer(this._outputColorSpace)===fJ)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===jJ)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===xJ)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===yJ)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===j7)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===bJ)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===vJ)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class c4 extends K6{constructor($,J,Z=null,Q=null,X=null){super();this.scene=$,this.camera=J,this.overrideMaterial=Z,this.clearColor=Q,this.clearAlpha=X,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new R0}render($,J,Z){let Q=$.autoClear;$.autoClear=!1;let X,K;if(this.overrideMaterial!==null)K=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)$.getClearColor(this._oldClearColor),$.setClearColor(this.clearColor,$.getClearAlpha());if(this.clearAlpha!==null)X=$.getClearAlpha(),$.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)$.clearDepth();if($.setRenderTarget(this.renderToScreen?null:Z),this.clear===!0)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);if($.render(this.scene,this.camera),this.clearColor!==null)$.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)$.setClearAlpha(X);if(this.overrideMaterial!==null)this.scene.overrideMaterial=K;$.autoClear=Q}}var cZ={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new R0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class M5 extends K6{constructor($,J,Z,Q){super();this.strength=J!==void 0?J:1,this.radius=Z,this.threshold=Q,this.resolution=$!==void 0?new i($.x,$.y):new i(256,256),this.clearColor=new R0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let X=Math.round(this.resolution.x/2),K=Math.round(this.resolution.y/2);this.renderTargetBright=new f1(X,K,{type:l5}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let q=0;q<this.nMips;q++){let U=new f1(X,K,{type:l5});U.texture.name="UnrealBloomPass.h"+q,U.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(U);let V=new f1(X,K,{type:l5});V.texture.name="UnrealBloomPass.v"+q,V.texture.generateMipmaps=!1,this.renderTargetsVertical.push(V),X=Math.round(X/2),K=Math.round(K/2)}let Y=cZ;this.highPassUniforms=a1.clone(Y.uniforms),this.highPassUniforms.luminosityThreshold.value=Q,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new U1({uniforms:this.highPassUniforms,vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader}),this.separableBlurMaterials=[];let W=[3,5,7,9,11];X=Math.round(this.resolution.x/2),K=Math.round(this.resolution.y/2);for(let q=0;q<this.nMips;q++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(W[q])),this.separableBlurMaterials[q].uniforms.invSize.value=new i(1/X,1/K),X=Math.round(X/2),K=Math.round(K/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=J,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let G=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=G,this.bloomTintColors=[new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let H=s7;this.copyUniforms=a1.clone(H.uniforms),this.blendMaterial=new U1({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,blending:u5,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new R0,this.oldClearAlpha=1,this.basic=new b6,this.fsQuad=new D5(null)}dispose(){for(let $=0;$<this.renderTargetsHorizontal.length;$++)this.renderTargetsHorizontal[$].dispose();for(let $=0;$<this.renderTargetsVertical.length;$++)this.renderTargetsVertical[$].dispose();this.renderTargetBright.dispose();for(let $=0;$<this.separableBlurMaterials.length;$++)this.separableBlurMaterials[$].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize($,J){let Z=Math.round($/2),Q=Math.round(J/2);this.renderTargetBright.setSize(Z,Q);for(let X=0;X<this.nMips;X++)this.renderTargetsHorizontal[X].setSize(Z,Q),this.renderTargetsVertical[X].setSize(Z,Q),this.separableBlurMaterials[X].uniforms.invSize.value=new i(1/Z,1/Q),Z=Math.round(Z/2),Q=Math.round(Q/2)}render($,J,Z,Q,X){$.getClearColor(this._oldClearColor),this.oldClearAlpha=$.getClearAlpha();let K=$.autoClear;if($.autoClear=!1,$.setClearColor(this.clearColor,0),X)$.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Z.texture,$.setRenderTarget(null),$.clear(),this.fsQuad.render($);this.highPassUniforms.tDiffuse.value=Z.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,$.setRenderTarget(this.renderTargetBright),$.clear(),this.fsQuad.render($);let Y=this.renderTargetBright;for(let W=0;W<this.nMips;W++)this.fsQuad.material=this.separableBlurMaterials[W],this.separableBlurMaterials[W].uniforms.colorTexture.value=Y.texture,this.separableBlurMaterials[W].uniforms.direction.value=M5.BlurDirectionX,$.setRenderTarget(this.renderTargetsHorizontal[W]),$.clear(),this.fsQuad.render($),this.separableBlurMaterials[W].uniforms.colorTexture.value=this.renderTargetsHorizontal[W].texture,this.separableBlurMaterials[W].uniforms.direction.value=M5.BlurDirectionY,$.setRenderTarget(this.renderTargetsVertical[W]),$.clear(),this.fsQuad.render($),Y=this.renderTargetsVertical[W];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,$.setRenderTarget(this.renderTargetsHorizontal[0]),$.clear(),this.fsQuad.render($),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,X)$.state.buffers.stencil.setTest(!0);if(this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else $.setRenderTarget(Z),this.fsQuad.render($);$.setClearColor(this._oldClearColor,this.oldClearAlpha),$.autoClear=K}getSeperableBlurMaterial($){let J=[];for(let Z=0;Z<$;Z++)J.push(0.39894*Math.exp(-0.5*Z*Z/($*$))/$);return new U1({defines:{KERNEL_RADIUS:$},uniforms:{colorTexture:{value:null},invSize:{value:new i(0.5,0.5)},direction:{value:new i(0.5,0.5)},gaussianCoefficients:{value:J}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial($){return new U1({defines:{NUM_MIPS:$},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}M5.BlurDirectionX=new i(1,0);M5.BlurDirectionY=new i(0,1);class n4{renderer;scene=new x8;camera;composer;bloom;resizeListeners=[];constructor($){let J=new Q4({antialias:!0,powerPreference:"high-performance"});J.setPixelRatio(Math.min(window.devicePixelRatio,2)),J.setSize(window.innerWidth,window.innerHeight),J.toneMapping=j7,J.toneMappingExposure=0.42,J.shadowMap.enabled=!0,J.shadowMap.type=IJ,$.appendChild(J.domElement),this.renderer=J,this.camera=new P1(40,window.innerWidth/window.innerHeight,0.8,60000),this.composer=new l4(J),this.composer.addPass(new c4(this.scene,this.camera)),this.bloom=new M5(new i(window.innerWidth,window.innerHeight),0.5,0.35,2.5),this.composer.addPass(this.bloom),this.composer.addPass(new d4),window.addEventListener("resize",()=>this.fitWindow())}get canvas(){return this.renderer.domElement}onResize($){this.resizeListeners.push($)}fitWindow(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(window.innerWidth,window.innerHeight);for(let $ of this.resizeListeners)$()}render(){this.composer.render()}}class i4{callouts=Z0("callouts");banner=Z0("banner");card=Z0("milestone-card");cardTimer=null;callout($,J=""){let Z=document.createElement("div");Z.className=`callout ${J}`,Z.textContent=$,this.callouts.prepend(Z),setTimeout(()=>Z.classList.add("fade"),3500),setTimeout(()=>Z.remove(),4500)}showBanner($,J,Z){if(this.banner.textContent=$,Z){let Q=document.createElement("small");Q.textContent=Z,this.banner.append(Q)}this.banner.className=`show ${J}`}clear(){this.banner.className="",this.callouts.innerHTML=""}milestones($,J,Z){if(!$.length)return;let Q=0;if(this.cardTimer)clearTimeout(this.cardTimer);let X=()=>{let K=$[Q++];if(!K){this.card.classList.remove("show");return}let{milestone:Y,number:W}=K,G=Z[Y.kind]??{label:"Milestone",color:"var(--warn)"};this.card.style.setProperty("--c",G.color),this.card.innerHTML=`<div class="num">${W}</div><div class="kind">Milestone ${W} of ${J} · ${G.label}</div><div class="title">${Y.title}</div><div class="detail">${Y.detail}</div>`,this.card.classList.add("show"),this.cardTimer=setTimeout(X,4200)};X()}}var nG={drone:["Drone camera",[["Drag","orbit the booster"],["Scroll","zoom"],["A D","circle around"],["W S","closer / farther"],["Q E","lower / higher"]],"Left alone, it slowly circles."],swarm:["Supercut camera",[["Drag","move around the ship"],["Scroll","zoom in / out"],["A D","circle the ship"],["W S","closer / farther"],["Q E","lower / higher"],["Double-click","default shot"]],"Your shot is what gets recorded."],free:["Free camera",[["W A S D","fly"],["Q E","down / up"],["Shift","fly faster"],["Drag","look around"],["Scroll","flying speed"],["F","face the booster"]],""],site:["Site camera",[["Scroll","zoom in / out"]],"Stands at the landing site and turns to follow the booster."],far:["Far camera",[["Scroll","zoom in / out"]],"A long lens far off, following the booster."],bird:["Bird's-eye view",[["Scroll","higher / lower"]],"From above, coming down with the booster."]},iG=($)=>($.includes(" ")&&$.length<9?$.split(" "):[$]).map((J)=>`<kbd>${J}</kbd>`).join("");class o4{card=Z0("cam-help");title=Z0("cam-help-title");list=Z0("cam-help-list");fold=Z0("cam-help-fold");hint=Z0("cam-hint");hintTimer=null;constructor(){this.setFolded(!!v6.get("hoverslam.camHelpFolded"));let $=Z0("cam-help-head");$.onclick=()=>{this.toggle(),$.blur()},window.addEventListener("keydown",(J)=>{if(J.code==="KeyH"&&!e5(J))this.toggle()})}show($,J,Z=["Drone","Free"]){let[Q,X,K]=nG[$];this.title.textContent=J&&$!=="swarm"&&$!=="drone"&&$!=="free"?`${J} camera`:Q;let Y=Z.map((W,G)=>`<kbd>${G+1}</kbd>`).join("");this.list.innerHTML=X.map(([W,G])=>`<dt>${iG(W)}</dt><dd>${G}</dd>`).join("")+`<dt>${Y}</dt><dd>${Z.join(" / ")}</dd>`+(K?`<div class="note">${K}</div>`:"")}note($){if(this.hint.textContent=$,this.hint.classList.add("show"),this.hintTimer)clearTimeout(this.hintTimer);this.hintTimer=setTimeout(()=>this.hint.classList.remove("show"),2500)}toggle(){this.setFolded(!this.card.classList.contains("folded"))}setFolded($){this.card.classList.toggle("folded",$),this.fold.textContent=$?"Show":"Hide",v6.set("hoverslam.camHelpFolded",$?"1":"")}}class s4{time=Z0("t-time");speed=Z0("t-speed");alt=Z0("t-alt");altUnit=Z0("t-alt-unit");vs=Z0("t-vs");dist=Z0("t-dist");throttleBar=Z0("bar-throttle");fuelBar=Z0("bar-fuel");throttle=Z0("v-throttle");fuel=Z0("v-fuel");gimbalDot=Z0("gimbal-dot");gimbalDeg=Z0("gimbal-deg");wind=Z0("wind");windArrow=Z0("wind-arrow");confFill=Z0("conf-fill");confValue=Z0("conf-value");spark=Z0("spark",HTMLCanvasElement);update($,J,Z){let{altitude:Q}=J;this.time.textContent=`T+ ${String(Math.floor($.t/60)).padStart(2,"0")}:${String(Math.floor($.t%60)).padStart(2,"0")}`,this.speed.textContent=Math.round(Math.hypot($.vx,$.vy,$.vz)*3.6).toLocaleString(),this.alt.textContent=Q>1000?(Q/1000).toFixed(2):String(Math.round(Q)),this.altUnit.textContent=Q>1000?"KM":"M",this.vs.textContent=`${$.vz>=0?"▲":"▼"} ${Math.abs($.vz).toFixed(1)} m/s`,this.dist.textContent=`${J.distanceToTarget.toFixed(1)} m from target`,this.throttleBar.style.width=`${100*$.thrust}%`,this.fuelBar.style.width=`${100*$.fuel}%`,this.throttle.textContent=$.engine_on>0.5?`${Math.round(100*$.thrust)}%`:$.starting>0.5?"IGN":"OFF",this.fuel.textContent=`${Math.round(100*$.fuel)}%`,this.gimbalDot.style.transform=`translate(${$.gimbal_x*26}px, ${-$.gimbal_y*26}px)`,this.gimbalDeg.textContent=`${($.gimbal_x*J.gimbalRange).toFixed(1)}° ${($.gimbal_y*J.gimbalRange).toFixed(1)}°`,this.wind.textContent=`${Math.hypot($.wind_x,$.wind_y).toFixed(0)} m/s`,this.windArrow.style.transform=`rotate(${-Math.atan2($.wind_y,$.wind_x)}rad)`;let X=Math.max(0,Math.min(1,$.confidence));this.confFill.style.height=`${100*X}%`,this.confFill.style.background=X>0.6?"#b5d7b4":X>0.3?"#e9d29a":"#e58f7c",this.confValue.textContent=`${Math.round(100*X)}%`,this.drawSpark(Z,$.index)}drawSpark($,J){let Z=this.spark,Q=Z.getContext("2d");if(!Q)return;let{width:X,height:K}=Z;if(Q.clearRect(0,0,X,K),!$||$.length<2)return;Q.strokeStyle="rgba(255,255,255,0.15)",Q.beginPath(),Q.moveTo(0,K/2),Q.lineTo(X,K/2),Q.stroke(),Q.lineWidth=2,Q.strokeStyle="#b5d7b4",Q.beginPath();let Y=Math.min(J+1,$.length);for(let W=0;W<Y;W++){let G=W/($.length-1)*X,H=K-($[W]??0)*(K-4)-2;if(W)Q.lineTo(G,H);else Q.moveTo(G,H)}Q.stroke()}}var nZ={control:{label:"Control",color:"#c3a6dd"},aim:{label:"Aim",color:"#8fb8d8"},landing:{label:"Landing",color:"#b5d7b4"},weather:{label:"Weather",color:"#7fc8c0"},finesse:{label:"Finesse",color:"#e9d29a"},curriculum:{label:"Curriculum",color:"#a3aca4"}},r7=($)=>($.rate_landed??0)+($.rate_crashed??0)+($.rate_tipped??0),iZ=($)=>{let J=[],Z=(Y,W,G,H,q)=>J.push({kind:Y,key:W,title:G,detail:H,reached:q}),Q=(Y)=>$.stats(Y,"calm"),X=(Y,W)=>$.stats(Y,W).landing_rate??0;Z("control","engine","Discovers the engine","Lights the engine on purpose in calm conditions",(Y)=>(Q(Y).ignitions??0)>=0.9),Z("control","upright","Stays upright","Nine of ten calm attempts end without losing control",(Y)=>(Q(Y).rate_lost??1)<0.1&&(Q(Y).rate_splashed??1)<0.5),Z("control","oneburn","One burn, no relights","Lights the engine once and keeps it lit to the end",(Y)=>Math.abs((Q(Y).ignitions??0)-1)<0.08&&(Q(Y).rate_lost??1)<0.2),Z("control","notimeout","Commits to the descent","Stops hovering until the clock runs out",(Y)=>(Q(Y).ignitions??0)>=0.9&&(Q(Y).rate_timeout??1)===0&&(Q(Y).rate_lost??1)<0.2),Z("aim","firsthit","Hits the droneship","An attempt reaches the deck for the first time, landed or not",(Y)=>r7(Q(Y))>0),Z("aim","deck","Finds the droneship","Most calm attempts reach the deck",(Y)=>(Q(Y).rate_splashed??1)<0.25&&(Q(Y).rate_lost??1)<0.25),Z("aim","aim20","Aims within 20 m","Half of calm attempts reach the deck, within 20 m of the target on average",(Y)=>r7(Q(Y))>=0.5&&(Q(Y).miss_distance??1e9)<20),Z("aim","aim10","Aims within 10 m","Most calm attempts reach the deck, within 10 m of the target on average",(Y)=>r7(Q(Y))>=0.6&&(Q(Y).miss_distance??1e9)<10),Z("aim","bullseye","Bullseye","Calm attempts end within 4 m of the centre of the deck",(Y)=>r7(Q(Y))>=0.7&&(Q(Y).miss_distance??1e9)<4),Z("landing","first","First landing","A landing in any exam scenario",(Y)=>Object.values(Y.stats).some((W)=>(W.landing_rate??0)>0)),Z("landing","calm10","Lands one in ten","10% of calm attempts land",(Y)=>X(Y,"calm")>=0.1),Z("landing","calm25","Lands one in four","25% of calm attempts land",(Y)=>X(Y,"calm")>=0.25),Z("landing","calm50","Lands half the time","50% of calm attempts land",(Y)=>X(Y,"calm")>=0.5),Z("landing","calm75","Lands three in four","75% of calm attempts land",(Y)=>X(Y,"calm")>=0.75),Z("landing","calm90","Reliable in calm weather","90% of calm attempts land",(Y)=>X(Y,"calm")>=0.9),Z("landing","nocrash","Stops crashing","Fewer than one calm attempt in ten hits the deck too hard",(Y)=>X(Y,"calm")>=0.3&&(Q(Y).rate_crashed??1)<0.1),Z("landing","notip","Stops tipping over","Almost no calm landing topples after touchdown",(Y)=>X(Y,"calm")>=0.3&&(Q(Y).rate_tipped??1)<0.05),Z("landing","three","Lands in three conditions","Landings in three different trained scenarios",(Y)=>$.landedIn(Y)>=3),Z("landing","every","Lands in every condition","At least one landing in every trained scenario",(Y)=>$.landedIn(Y)===$.trained.length);let K=[["breezy","First landing in a breeze"],["shear","First landing through wind shear"],["rough_sea","First landing on a rough sea"],["storm","First landing in a storm"],["microburst","Survives a microburst"],["low_fuel","Lands on fumes"],["hot_approach","Saves a hot approach"],["degraded","Lands half-blind"]];for(let[Y,W]of K)if($.has(Y))Z("weather",`first_${Y}`,W,`A landing in the ${$.title(Y).toLowerCase()} exam`,(G)=>$.lands(G,Y));if(Z("weather","waves","Times the waves","80% landings on a rough sea",(Y)=>X(Y,"rough_sea")>=0.8),Z("weather","storm","Masters the storm","Half of the storm attempts land",(Y)=>X(Y,"storm")>=0.5),Z("weather","burst","Rides out microbursts","Half of the microburst attempts land",(Y)=>X(Y,"microburst")>=0.5),Z("weather","blind","Flies half-blind","Half of the degraded-sensor attempts land",(Y)=>X(Y,"degraded")>=0.5),Z("weather","all","Masters every condition","90% landings averaged over all trained scenarios",(Y)=>$.trainedLandingRate(Y)>=0.9),$.has("mars"))Z("weather","mars","Lands on Mars","A landing on Mars, which it never trained for",(Y)=>$.lands(Y,"mars"));Z("finesse","later","Burns later","Lights the landing burn below 2 km and still lands",(Y)=>X(Y,"calm")>=0.2&&(Q(Y).burn_altitude??1e9)<2000),Z("finesse","hoverslam","Learns the hoverslam","Lights the landing burn below 1.2 km and still lands",(Y)=>X(Y,"calm")>=0.5&&(Q(Y).burn_altitude??1e9)<1200),Z("finesse","gentle","Gentle touchdowns","Average touchdown below 5 m/s",(Y)=>X(Y,"calm")>=0.3&&(Q(Y).touchdown_speed??99)<5),Z("finesse","soft","Soft touch","Average touchdown below 3 m/s",(Y)=>X(Y,"calm")>=0.5&&(Q(Y).touchdown_speed??99)<3),Z("finesse","fuel","Saves fuel","Lands with more than a third of the propellant left",(Y)=>X(Y,"calm")>=0.3&&(Q(Y).fuel_left??0)>0.33);for(let Y of[0.25,0.5,0.75,1])Z("curriculum",`level${Y}`,Y<1?`Curriculum at ${Y*100}%`:"Full difficulty",Y<1?`Earned harder training weather: ${Y*100}% of the full range`:"Trains in the full range of weather and faults",(W)=>(W.difficulty??0)>=Y);return J};var h1=47.7,J1=1.83,R5=9,h6=1.2,JQ=3,Q8=1.75,oG=9.80665,r4=13.8,oZ=1,sG=1.2,sZ=0.65,ZQ=101325,aG=18,rG=1,a4=0.01,QQ=5,aZ=60,tG=10,XQ=5,KQ=[0,5,10,20],rZ=XQ+Math.max(...KQ),tZ=($,J)=>KQ.flatMap((Z)=>$[J+Z]??[]),f6=a4*QQ,eG=new J9({length:h1,axialArea:12,lateralArea:h1*2*J1,crossflowDrag:1.2,crossflowFactor:0.68,baseArea:Math.PI*J1**2,finArea:6,finDrop:1,finMaxDeflection:M1(20),finStallFalloff:M1(4),finDragArea:3,finInducedDrag:1,legDragArea:4,plumeShield:0.8,plumeThrustScale:0.5}),eZ=[[R5,0],[-R5,0],[0,R5],[0,-R5]],$H=[0,2,1,3],D6={FLYING:W8,LANDED:1,CRASHED:2,TIPPED:3,SPLASHED:4,LOST:5,TIMEOUT:6};var $Q=($)=>$.legsBroken>0?-1:$.legs,g8=($,J)=>(J.dry_mass*J.com_height+$.fuel*r4)/(J.dry_mass+$.fuel),JH=($,J)=>ZQ*i8($,J)/1.225;function ZH($,J,Z){let Q=Z.max_thrust+ZQ*sZ;return Math.max($*Q-J*sZ,0)}var QH=($,J)=>$*J.max_thrust/(J.isp*oG);function XH($,J){let{dry_mass:Z,com_height:Q}=J,X=g8($,J),K=Z*(h1/2-Q)/(h1/2-oZ),Y=Z-K,W=Y*(J1**2/2+h1**2/12+(h1/2-X)**2)+K*(oZ-X)**2+$.fuel*(r4-X)**2,G=Y*J1**2+K*sG**2;return[W,W,G]}function KH($){let{wave_height:J,swell_height:Z,wave_period:Q}=$,X=[0.35*J,0.2*J,0.15*J,0.4*Z],K=[Q,0.77*Q,1.25*Q,$.swell_period],Y=[0,0.4,-0.5,0.6].map((W)=>M1($.wave_direction)+W);return X.map((W,G)=>{let H=2*Math.PI/K[G];return{amp:W,k:H*H/9.81,omega:H,heading:Y[G]}})}function YQ($,J,Z,Q,X){let K=0;return KH(X).forEach((Y,W)=>{K+=Y.amp*Math.cos(Y.k*($*Math.cos(Y.heading)+J*Math.sin(Y.heading))-Y.omega*Z+Q.phases[W])}),K}function WQ($,J,Z){let Q=J.phases[4],X=J.phases[5],K=Z.ship_station_error,Y=2*Math.PI/47,W=2*Math.PI/61,G=[Z.ship_drift*Math.cos(J.driftDir),Z.ship_drift*Math.sin(J.driftDir)];return{xy:[G[0]*$+K*Math.sin(Y*$+Q),G[1]*$+K*Math.sin(W*$+X)],vxy:[G[0]+K*Y*Math.cos(Y*$+Q),G[1]+K*W*Math.cos(W*$+X)]}}function GQ($,J,Z){let{xy:Q}=WQ($,J,Z),X=Z.deck_half_width,K=Q8*X,Y=(U,V)=>YQ(Q[0]+U,Q[1]+V,$,J,Z),W=Y(K,0),G=Y(-K,0),H=Y(0,X),q=Y(0,-X);return[(Y(0,0)+W+G+H+q)/5,Math.atan((H-q)/(2*X)),Math.atan((G-W)/(2*K))]}function YH($,J,Z){let[Q,X,K]=GQ($,J,Z);return[Q,0,X,0,K,0]}function WH($,J,Z){let Q=GQ($.t,$,J),X=J.ship_damping,K=2*Math.PI/J.ship_heave_period,Y=2*Math.PI/J.ship_roll_period,W=[K,Y,K*1.1];for(let G=0;G<3;G++){let H=$.ship[2*G],q=$.ship[2*G+1],U=-(W[G]**2)*(H-Q[G])-2*X*W[G]*q,V=q+U*Z;$.ship[2*G+1]=V,$.ship[2*G]=H+V*Z}}function z5($,J,Z){let{xy:Q,vxy:X}=WQ($,J,Z),[K,Y,W,G,H,q]=J.ship,U=Math.cos(W),V=Math.sin(W),F=Math.cos(H),M=Math.sin(H),z=[[F,M*V,M*U],[0,U,-V],[-M,F*V,F*U]];return{centre:[Q[0],Q[1],JQ+K],velocity:[X[0],X[1],Y],rotation:z,angular:[G*F,q,-G*M],roll:W,pitch:H,halfLength:Q8*Z.deck_half_width,halfWidth:Z.deck_half_width}}class t4{rng;controlDt=f6;constructor($=new Q9){this.rng=$}reset($){let J=this.rng,Z=J.uniform()*2*Math.PI,Q=($.dry_mass*$.com_height+$.fuel_mass*r4)/($.dry_mass+$.fuel_mass),X=Z+Math.PI+J.gaussian()*0.8,K=[J.gaussian(),J.gaussian(),0],Y=d1(K)+0.000000001,W=M1($.start_tilt),G=[J.gaussian(),J.gaussian(),J.gaussian()],H=d1(G)+0.000000001,q=J.uniform()*6.283,U=J.uniform()*6.283,V=[$.start_offset*Math.cos(Z),$.start_offset*Math.sin(Z),JQ+$.start_altitude+Q+h6],F=[$.start_lateral_speed*Math.cos(X),$.start_lateral_speed*Math.sin(X),-$.start_speed],M=[Math.cos(W/2),Math.sin(W/2)*K[0]/Y,Math.sin(W/2)*K[1]/Y,0],z=M$($,J),N=[J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283,J.uniform()*6.283],D=J.uniform()*6.283;return this.place($,{pos:V,vel:F,quat:M,omega:W6(G,M1($.start_spin)/H),...z,phases:N,driftDir:D,misalign:[M1($.thrust_misalignment)*Math.cos(q),M1($.thrust_misalignment)*Math.sin(q)],comXY:[$.com_offset*Math.cos(U),$.com_offset*Math.sin(U)],micro:z$($,J),bias:[J.gaussian()*M1($.gyro_bias),J.gaussian()*M1($.gyro_bias),J.gaussian()*M1($.gyro_bias),J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias]})}place($,J){let Z={t:0,pos:[...J.pos],vel:[...J.vel],quat:[...J.quat],omega:[...J.omega??[0,0,0]],fuel:J.fuel??$.fuel_mass,rcsGas:$.rcs_gas,throttle:0,engineOn:0,igniteTimer:0,ignitionsLeft:Math.round($.max_ignitions),gimbal:[0,0],fins:[0,0],gust:J.gust??[0,0],turb:J.turb??[0,0,0],updraft:J.updraft??0,phases:J.phases??[0,0,0,0,0,0],driftDir:J.driftDir??0,misalign:J.misalign??[0,0],comXY:J.comXY??[0,0],micro:J.micro??[0,0,0],gpsOut:0,gpsHold:[0,0,0],specificForce:[0,0,0],contacts:0,touched:0,impact:0,sideImpact:0,touchTilt:0,settle:0,outcome:D6.FLYING,slosh:[0,0,0,0],ship:[0,0,0,0,0,0],legs:J.legs??0,legsCmd:(J.legs??0)>0?1:0,legsBroken:0,bias:J.bias??[0,0,0,0,0,0],buffer:[]};Z.ship=YH(0,Z,$),Z.gpsHold=g1(Z.pos,z5(0,Z,$).centre);let Q=this.sense(Z,$);return Z.buffer=Array.from({length:rZ},()=>Q.slice()),Z}firstObservation($){return tZ($.buffer,0)}outcome($){return $.outcome}step($,J,Z){let Q=this.decode(J,Z);this.engineLogic($,J,Z,f6),this.legLogic($,J,Z,f6),D$($,Z,f6,this.rng);for(let K=0;K<QQ;K++)this.physicsStep($,Q,Z);if($.gpsOut>0){if(this.rng.uniform()<0.5*f6)$.gpsOut=0}else if(this.rng.uniform()<Z.gps_dropout*f6)$.gpsOut=1;if(!$.gpsOut)$.gpsHold=g1($.pos,z5($.t,$,Z).centre);$.outcome=this.judge($,Z),$.buffer.unshift(this.sense($,Z).map((K)=>Number.isFinite(K)?K:0)),$.buffer.length=rZ;let X=Z1(Math.round(Z.sensor_latency/f6),0,XQ-1);return tZ($.buffer,X)}frameOf($,J,Z,Q,X){let K=z5($.t,$,J),Y=o8($.pos[2],$.t,$,J),W=Z??[0,0,0,0,0,0,0,0,0],G=$.rcsGas>0?1:0;return{x:$.pos[0],y:$.pos[1],z:$.pos[2],qw:$.quat[0],qx:$.quat[1],qy:$.quat[2],qz:$.quat[3],vx:$.vel[0],vy:$.vel[1],vz:$.vel[2],thrust:$.engineOn*$.throttle,engine_on:$.engineOn,starting:$.igniteTimer>0?1:0,gimbal_x:$.gimbal[0]/M1(J.gimbal_range),gimbal_y:$.gimbal[1]/M1(J.gimbal_range),fin_x:$.fins[0],fin_y:$.fins[1],rcs_x:Z1(W[6]??0,-1,1)*G,rcs_y:Z1(W[7]??0,-1,1)*G,rcs_z:Z1(W[8]??0,-1,1)*G,fuel:$.fuel/Math.max(J.fuel_mass,1),wind_x:Y[0],wind_y:Y[1],wind_z:Y[2],deck_x:K.centre[0],deck_y:K.centre[1],deck_z:K.centre[2],deck_roll:K.roll,deck_pitch:K.pitch,contacts:$.contacts,value:Q,confidence:X,t:$.t,outcome:$.outcome,gps_out:$.gpsOut,com_z:g8($,J),phase0:$.phases[0],phase1:$.phases[1],phase2:$.phases[2],phase3:$.phases[3],slosh_x:$.slosh[0],slosh_y:$.slosh[1],legs:$Q($),ended:$.outcome!==D6.FLYING,index:Math.round($.t/f6)}}decode($,J){let Z=$.map((X)=>Z1(X+J.actuator_noise*this.rng.gaussian(),-1,1)),Q=J.min_throttle;return{throttle:Q+(1-Q)*(Z[1]+1)/2,gimbal:[Z[2]*M1(J.gimbal_range),Z[3]*M1(J.gimbal_range)],fins:[Z[4],Z[5]],rcs:[Z[6],Z[7],Z[8]]}}legLogic($,J,Z,Q){let X=J[9]??(this.legsSafe($,Z)?1:0);$.legsCmd=Math.max($.legsCmd,X>0.3?1:0),$.legs=Math.min($.legs+$.legsCmd*Q/Z.leg_deploy_time,1)}legsSafe($,J){let Z=g1($.vel,o8($.pos[2],$.t,$,J)),Q=0.5*i8($.pos[2],J)*m6(Z,Z);return $.pos[2]-z5($.t,$,J).centre[2]<600&&Q<0.5*J.leg_max_q*1000}engineLogic($,J,Z,Q){let X=$.igniteTimer>0,K=$.engineOn>0,Y=J[0]>0.3,W=J[0]<-0.3,G=Y&&!K&&!X&&$.ignitionsLeft>0&&$.fuel>0&&$.contacts===0,H=G?Z.ignition_delay:$.igniteTimer;if(G)$.ignitionsLeft-=1;let q=H>0&&H-Q<=0.0001;if(H=q?0:Math.max(H-Q,0),q)$.engineOn=1,$.throttle=Z.min_throttle;if(K&&W||$.fuel<=0||$.contacts>0)$.engineOn=0;$.igniteTimer=H}physicsStep($,J,Z){WH($,Z,a4);let Q=a4,K=Z.dry_mass+$.fuel,Y=g8($,Z),W=XH($,Z),G=d8($.quat),H=Z.gravity,[q,U]=$.comXY;$.throttle+=(J.throttle-$.throttle)*(1-Math.exp(-Q/Z.throttle_lag));let V=M1(Z.gimbal_rate)*Q;$.gimbal=[$.gimbal[0]+Z1(J.gimbal[0]-$.gimbal[0],-V,V),$.gimbal[1]+Z1(J.gimbal[1]-$.gimbal[1],-V,V)],$.fins=[$.fins[0]+(J.fins[0]-$.fins[0])*(1-Math.exp(-Q*Z.fin_rate)),$.fins[1]+(J.fins[1]-$.fins[1])*(1-Math.exp(-Q*Z.fin_rate))];let F=[0,0,-K*H],M=[0,0,0],z=$.engineOn*($.fuel>0?1:0)*(1+Z.thrust_noise*this.rng.gaussian()),N=z*ZH($.throttle,JH($.pos[2],Z),Z),D=[Math.tan($.gimbal[0])+$.misalign[0],Math.tan($.gimbal[1])+$.misalign[1],1],L=W6(D,N/d1(D));F=a0(F,J6(G,L)),M=a0(M,S1([-q,-U,-Y],L));let R=Math.min(z*QH($.throttle,Z)*Q,$.fuel),k=u6(G,g1($.vel,o8($.pos[2],$.t,$,Z))),j=i8($.pos[2],Z);if($.legs>0&&0.5*j*m6(k,k)>Z.leg_max_q*1000)$.legsBroken=1;let A=$.legs*(1-$.legsBroken),w=eG.loads({vAir:k,omega:$.omega,air:j,sound:N$($.pos[2]),fins:$.fins,legs:A,thrust:N,h:Y,comXY:$.comXY},Z);F=a0(F,J6(G,w.drag)),M=a0(M,w.dragTorque),F=a0(F,J6(G,w.fins)),M=a0(M,w.finsTorque);let b=Z.rcs_thrust*($.rcsGas>0?1:0),B=[b*J.rcs[1],b*-J.rcs[0],0];F=a0(F,J6(G,B)),M=a0(M,S1([-q,-U,h1-Y-2],B)),M=a0(M,[0,0,b*J.rcs[2]*2*J1]),$.rcsGas=Math.max($.rcsGas-(Math.abs(J.rcs[0])+Math.abs(J.rcs[1])+Math.abs(J.rcs[2]))/3*Q,0);let E=Math.max($.specificForce[2],0.5),S=Math.sqrt(E/rG),v=Z.slosh_damping,h=Z.slosh_fraction*$.fuel,p=[-(S*S)*$.slosh[0]-2*v*S*$.slosh[2]-$.specificForce[0],-(S*S)*$.slosh[1]-2*v*S*$.slosh[3]-$.specificForce[1]],l=[$.slosh[2]+p[0]*Q,$.slosh[3]+p[1]*Q],d=[Z1($.slosh[0]+l[0]*Q,-0.9*J1,0.9*J1),Z1($.slosh[1]+l[1]*Q,-0.9*J1,0.9*J1)],r=[h*(S*S*d[0]+2*v*S*l[0]),h*(S*S*d[1]+2*v*S*l[1]),0];F=a0(F,J6(G,r)),M=a0(M,S1([-q,-U,aG-Y],r)),$.slosh=[d[0],d[1],l[0],l[1]];let g=z5($.t,$,Z),q0=Z.rain,H0=Z.deck_friction*(1-0.4*q0),A0=l8(g.rotation,2),x0=J6(G,[$.omega[0],$.omega[1],0]),n=0,$0=0,k0=0;for(let[B0,X0]of eZ){let L0=[B0-q,X0-U,-Y-h6],J0=J6(G,L0),v0=a0($.pos,J0),M0=g1(v0,g.centre),_0=u6(g.rotation,M0),I=Math.abs(_0[0])<g.halfLength&&Math.abs(_0[1])<g.halfWidth,O=-_0[2];if(!(I&&O>0&&O<3&&A>=1))continue;let f=g1(a0($.vel,S1(x0,J0)),a0(g.velocity,S1(g.angular,M0))),o=m6(f,A0),e=Math.max(Z.leg_stiffness*O-Z.leg_damping*o,0),c=g1(f,W6(A0,o)),P0=W6(c,-H0*e/(d1(c)+0.3)),V0=a0(W6(A0,e),P0);F=a0(F,V0);let F0=S1(L0,u6(G,V0));if(M=a0(M,[F0[0],F0[1],0]),n+=1,$0=Math.max($0,Math.max(-o,0)),o<-0.2)k0=Math.max(k0,d1(c))}let O0=u6(G,a0(F,[0,0,K*H])),G0=[O0[0]/(K-h),O0[1]/(K-h),O0[2]/K],y0=a0([0,0,-H],J6(G,G0));$.vel=a0($.vel,W6(y0,Q)),$.pos=a0($.pos,W6($.vel,Q));let h0=[$.omega[0]+M[0]/W[0]*Q,$.omega[1]+M[1]/W[1]*Q,$.omega[2]+M[2]/W[2]*Q],b0=(W[2]-W[0])/W[0]*$.omega[2]*Q;$.omega=[Math.cos(b0)*h0[0]-Math.sin(b0)*h0[1],Math.sin(b0)*h0[0]+Math.cos(b0)*h0[1],h0[2]],$.omega[2]*=Math.exp(-Q*8*H0*(n/4));let a=q$($.quat,[0,$.omega[0],$.omega[1],$.omega[2]]),Q0=[$.quat[0]+0.5*a[0]*Q,$.quat[1]+0.5*a[1]*Q,$.quat[2]+0.5*a[2]*Q,$.quat[3]+0.5*a[3]*Q],T=Math.hypot(Q0[0],Q0[1],Q0[2],Q0[3]);if($.quat=[Q0[0]/T,Q0[1]/T,Q0[2]/T,Q0[3]/T],$.t=Math.round(($.t+Q)/Q)*Q,$.fuel-=R,$.specificForce=G0,$.contacts=n,$.touched===0&&n>0)$.touchTilt=Math.acos(Z1(m6(l8(G,2),A0),-1,1));if(n>0)$.touched=1;$.impact=Math.max($.impact,$0),$.sideImpact=Math.max($.sideImpact,k0)}sense($,J){let Z=this.rng,Q=J.rain,X=z5($.t,$,J),K=d8($.quat),Y=$.gpsOut>0?$.gpsHold:g1($.pos,X.centre),W=[Y[0]+J.gps_noise*(1+2*Q)*Z.gaussian(),Y[1]+J.gps_noise*(1+2*Q)*Z.gaussian(),Y[2]+J.gps_noise*(1+2*Q)*Z.gaussian()],G=g1($.vel,X.velocity),H=[G[0]+J.velocity_noise*(1+Q)*Z.gaussian(),G[1]+J.velocity_noise*(1+Q)*Z.gaussian(),G[2]+J.velocity_noise*(1+Q)*Z.gaussian()],q=()=>M1(J.attitude_noise)*Z.gaussian(),U=J.dry_mass+$.fuel,V=J.gravity;return[Z1(W[0]/300,-5,5),Z1(W[1]/300,-5,5),Z1(W[2]/1000,-5,5),Z1(W[0]/20,-3,3),Z1(W[1]/20,-3,3),Z1(W[2]/20,-3,3),H[0]/50,H[1]/50,H[2]/150,Z1(H[0]/5,-3,3),Z1(H[1]/5,-3,3),Z1(H[2]/5,-3,3),K[0][2]+q(),K[1][2]+q(),K[2][2]+q(),K[0][0]+q(),K[1][0]+q(),K[2][0]+q(),($.omega[0]+$.bias[0])*2,($.omega[1]+$.bias[1])*2,($.omega[2]+$.bias[2])*2,($.specificForce[0]+$.bias[3])/20,($.specificForce[1]+$.bias[4])/20,($.specificForce[2]+$.bias[5])/20,$.fuel/7000,$.rcsGas/60,$.throttle,$.engineOn,$.igniteTimer>0?1:0,Math.min($.ignitionsLeft,3)/3,$.gimbal[0]/0.1,$.gimbal[1]/0.1,$.fins[0],$.fins[1],X.roll*10,X.pitch*10,X.velocity[2]/2,$.contacts/4,$.t/aZ,J.min_throttle,J.max_thrust/(U*V)/3,V/10,$Q($),X.angular[0]*10,X.angular[1]*10]}judge($,J){let Z=z5($.t,$,J),Q=g1($.pos,Z.centre),X=d8($.quat),K=l8(X,2),Y=Math.acos(Z1(K[2],-1,1)),W=g1($.vel,a0(Z.velocity,S1(Z.angular,Q))),G=g1(J6(X,$.omega),Z.angular),H=$.contacts>=3&&d1(W)<0.5&&d1(G)<0.1&&$.engineOn===0&&$.igniteTimer===0;$.settle=H?$.settle+f6:0;let q=g8($,J),[U,V]=$.comXY,F=$H.map((k)=>{let[j,A]=eZ[k];return u6(Z.rotation,g1(a0($.pos,J6(X,[j-U,A-V,-q-h6])),Z.centre))}),M=u6(Z.rotation,Q),z=F.some((k,j)=>{let A=F[(j+1)%F.length];return(A[0]-k[0])*(M[1]-k[1])-(A[1]-k[1])*(M[0]-k[0])<0}),N=a0($.pos,J6(X,[0,0,-g8($,J)])),D=u6(Z.rotation,g1(N,Z.centre)),L=Math.abs(D[0])<Z.halfLength+5&&Math.abs(D[1])<Z.halfWidth+5,R=D6.FLYING;if($.t>=aZ-0.001)R=D6.TIMEOUT;if(Math.hypot(Q[0],Q[1])>2500||Q[2]>6000||Y>1.2||d1($.omega)>tG)R=D6.LOST;if(N[2]<YQ(N[0],N[1],$.t,$,J)+0.3&&!L)R=D6.SPLASHED;if($.touched>0&&z)R=D6.TIPPED;if($.impact>J.leg_crush_speed||$.sideImpact>J.leg_side_speed||$.touchTilt>M1(J.leg_touch_tilt))R=D6.CRASHED;if(D[2]<0.5&&L&&$.contacts===0)R=D6.CRASHED;if($.settle>=1.5)R=D6.LANDED;if(![...$.pos,...$.vel,...$.quat,...$.omega].every(Number.isFinite))R=D6.LOST;return R}}function GH(){let $=document.createElement("canvas");$.width=$.height=1024;let J=$.getContext("2d");if(!J)throw Error("No 2D canvas");J.fillStyle="#2b2d30",J.fillRect(0,0,1024,1024);for(let X=0;X<9000;X++){let K=30+Math.random()*30;J.fillStyle=`rgba(${K},${K+2},${K+5},${Math.random()*0.35})`,J.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*30,2+Math.random()*6)}J.strokeStyle="rgba(0,0,0,0.35)",J.lineWidth=2;for(let X=0;X<=1024;X+=64)J.beginPath(),J.moveTo(X,0),J.lineTo(X,1024),J.stroke(),J.beginPath(),J.moveTo(0,X),J.lineTo(1024,X),J.stroke();let Z=J.createRadialGradient(512,512,30,512,512,330);Z.addColorStop(0,"rgba(10,8,6,0.85)"),Z.addColorStop(1,"rgba(10,8,6,0)"),J.fillStyle=Z,J.fillRect(0,0,1024,1024),J.strokeStyle="rgba(235,235,230,0.92)",J.lineWidth=22,J.beginPath(),J.arc(512,512,300,0,Math.PI*2),J.stroke(),J.lineWidth=46,J.lineCap="butt",J.beginPath(),J.moveTo(330,330),J.lineTo(694,694),J.moveTo(694,330),J.lineTo(330,694),J.stroke();for(let X=0;X<1024;X+=48)J.fillStyle=X/48%2?"#d6b11a":"#151515",J.fillRect(X,0,48,18),J.fillRect(X,1006,48,18),J.fillRect(0,X,18,48),J.fillRect(1006,X,18,48);let Q=new t6($);return Q.anisotropy=8,Q.colorSpace=d5,Q}function HH(){let $=document.createElement("canvas");$.width=$.height=256;let J=$.getContext("2d");if(!J)throw Error("No 2D canvas");for(let Z=0;Z<2500;Z++){let Q=Math.random()*Math.PI*2,X=0.62+Math.pow(Math.random(),2.2)*0.38;J.fillStyle=`rgba(255,255,255,${0.15+Math.random()*0.35*(1-(X-0.62)/0.38)})`,J.beginPath(),J.arc(128+Math.cos(Q)*X*128,128+Math.sin(Q)*X*128,1+Math.random()*3,0,Math.PI*2),J.fill()}return new t6($)}class e4{environment;ship=new O1;deck;hull;foam;walls=[];stern=new O1;beacon=new F5(16724000,0,60,2);halfWidth=26;mars=!1;hullDepth=[];probe=new _;constructor($){this.environment=$;let J=new A1({color:3816770,roughness:0.85,metalness:0.4}),Z=new A1({color:1908772,roughness:0.9,metalness:0.3}),Q=new A1({map:GH(),roughness:0.92,metalness:0.25});this.deck=new j0(new E1(1,1,0.6),[J,J,J,J,Q,J]),this.deck.position.z=-0.3,this.deck.receiveShadow=!0,this.hull=new j0(new E1(1,1,1),Z),this.hull.receiveShadow=this.hull.castShadow=!0,this.ship.add(this.deck,this.hull),this.foam=new j0(new r6(1,1),new b6({map:HH(),color:14542570,transparent:!0,opacity:0.6,depthWrite:!1})),this.ship.add(this.foam);for(let Y of[-1,1]){let W=new j0(new E1(1,0.8,3.5),J);W.castShadow=W.receiveShadow=!0,this.walls.push({mesh:W,side:Y}),this.ship.add(W)}let X=new A1({color:13607708,roughness:0.7});for(let Y=0;Y<5;Y++){let W=new j0(new E1(6,3.2,3),Y%2?J:X);W.position.set(0,(Y-2)*7,1.5),W.castShadow=!0,this.stern.add(W)}let K=new j0(new r1(0.25,0.3,14,8),J);K.rotation.x=Math.PI/2,K.position.set(0,0,7),this.stern.add(K),this.beacon.position.set(0,0,14.5),this.stern.add(this.beacon),this.ship.add(this.stern),this.resize(26),$.root.add(this.ship)}resize($){this.halfWidth=$;let J=$*Q8;this.deck.scale.set(J*2,$*2,1),this.hull.scale.set(J*2+4,$*2+2,7),this.hull.position.z=-4.1;for(let{mesh:Z,side:Q}of this.walls)Z.scale.set(J*1.3,1,1),Z.position.set(-J*0.1,Q*($+0.4),1.75);this.stern.position.set(-J-4,0,0),this.foam.scale.set((J+4)*2/0.62,($+3)*2/0.62,1)}configure($){this.mars=($.gravity??9.81)<5,this.resize($.deck_half_width??26)}update($,J){if($.phase0!==void 0&&!Number.isNaN($.phase0))this.environment.ocean.setPhases([$.phase0,$.phase1??0,$.phase2??0,$.phase3??0]);this.ship.position.set($.deck_x,$.deck_y,$.deck_z),this.ship.rotation.set($.deck_roll,$.deck_pitch,0,"YXZ"),this.foam.position.z=-$.deck_z+0.15,this.foam.material.opacity=0.5+0.15*Math.sin(J*1.3),this.beacon.intensity=Math.sin(J*4)>0.6?60:0}anchor($){return this.ship.getWorldPosition($)}floor(){return this.anchor(this.probe).y+10}surfaceAt($){let J=this.ship.worldToLocal(this.probe.copy($)),Z=this.halfWidth,Q=Z*Q8;if(Math.abs(J.x)<=Q&&Math.abs(J.y)<=Z&&J.z>-2)return{deck:!0,y:this.ship.localToWorld(this.probe.set(J.x,J.y,0)).y};return{deck:!1,y:this.environment.waterLevel($.x,-$.z)}}resetEffects(){this.hullDepth.length=0}waterline(){let $=this.halfWidth,J=$*Q8,Z=[];for(let Q of[-0.6,0,0.6])Z.push([J+1,Q*$],[-J-1,Q*$]);for(let Q of[-0.66,-0.33,0,0.33,0.66])Z.push([Q*J,$+1],[Q*J,-$-1]);return Z.map(([Q,X])=>this.ship.localToWorld(new _(Q,X,-3)))}emitEffects($,J){if(this.mars||$<=0)return;let Z=this.anchor(new _);this.waterline().forEach((Q,X)=>{let K=this.environment.waterLevel(Q.x,-Q.z),Y=K-Q.y,W=this.hullDepth[X];if(this.hullDepth[X]=Y,W===void 0||Math.abs(Y-W)>1)return;let G=Math.min((Y-W)/$,3);if(G<0.5||Y<-0.4)return;let H=Math.min(Math.round((G-0.4)*4*$*60),12),q=Q.clone().sub(Z).setY(0).normalize();for(let U=0;U<H;U++){let V=q.clone().multiplyScalar(1+Math.random()*1.5*G).add(new _((Math.random()-0.5)*2,1.5+G*(1+Math.random()*1.5),(Math.random()-0.5)*2));J.emit(new _(Q.x+(Math.random()-0.5)*6,K+0.2,Q.z+(Math.random()-0.5)*6),V,{life:0.8+Math.random()*0.8,size0:0.6,size1:2.5+G,alpha:Math.min(0.12+0.1*G,0.45),color:[0.92,0.95,0.97],drag:0.8,buoy:-9.8})}})}}var $5=41.2,qH=3;function t7($,J,Z){let Q=document.createElement("canvas");Q.width=$,Q.height=J;let X=Q.getContext("2d");if(!X)throw Error("No 2D canvas");Z(X);let K=new t6(Q);return K.colorSpace=d5,K}function UH(){let $=t7(512,2048,(J)=>{J.fillStyle="#e9ebec",J.fillRect(0,0,512,2048);let Z=J.createLinearGradient(0,2048,0,0);Z.addColorStop(0,"rgba(18,15,12,0.98)"),Z.addColorStop(0.3,"rgba(26,22,18,0.92)"),Z.addColorStop(0.42,"rgba(48,42,36,0.55)"),Z.addColorStop(0.65,"rgba(80,72,64,0.2)"),Z.addColorStop(1,"rgba(90,80,70,0.06)"),J.fillStyle=Z,J.fillRect(0,0,512,2048);for(let Q=0;Q<260;Q++){let X=Math.random()*512,K=200+Math.random()*1200,Y=J.createLinearGradient(0,2048,0,2048-K);Y.addColorStop(0,`rgba(25,20,16,${0.25+Math.random()*0.35})`),Y.addColorStop(1,"rgba(25,20,16,0)"),J.fillStyle=Y,J.fillRect(X,2048-K,2+Math.random()*7,K)}J.strokeStyle="rgba(0,0,0,0.25)",J.lineWidth=2;for(let Q of[420,760,1100,1450,1780])J.beginPath(),J.moveTo(0,Q),J.lineTo(512,Q),J.stroke();for(let Q=0;Q<512;Q+=128)J.beginPath(),J.moveTo(Q,0),J.lineTo(Q,2048),J.stroke()});return $.anisotropy=8,$}function VH(){return t7(128,128,($)=>{$.clearRect(0,0,128,128),$.strokeStyle="#cfd2d4",$.lineWidth=5;for(let J=-128;J<256;J+=18)$.beginPath(),$.moveTo(J,0),$.lineTo(J+128,128),$.stroke(),$.beginPath(),$.moveTo(J+128,0),$.lineTo(J,128),$.stroke();$.lineWidth=10,$.strokeRect(0,0,128,128)})}function FH(){let $=t7(512,256,(J)=>{let Z=J.createLinearGradient(0,0,0,256);Z.addColorStop(0,"#2a2422"),Z.addColorStop(0.35,"#4a3a30"),Z.addColorStop(0.7,"#6b5a4c"),Z.addColorStop(1,"#8a8478"),J.fillStyle=Z,J.fillRect(0,0,512,256);for(let Q=0;Q<512;Q+=4)J.fillStyle=`rgba(0,0,0,${0.18+Math.random()*0.1})`,J.fillRect(Q,0,1,256),J.fillStyle="rgba(255,240,220,0.06)",J.fillRect(Q+2,0,1,256);for(let Q=0;Q<40;Q++)J.fillStyle=`rgba(10,8,6,${Math.random()*0.25})`,J.fillRect(Math.random()*512,0,3+Math.random()*20,60+Math.random()*190)});return $.wrapS=x7,$}function NH(){let $=[],J=0.13,Z=0.46,Q=0.95;for(let H=0;H<=24;H++){let q=H/24;$.push(new i(0.13+0.33*(1-Math.pow(1-q,1.8)),-q*0.95))}let X=new a5($,48);X.rotateX(Math.PI/2);let K=new a5([new i(0.13,0),new i(0.17,0.1),new i(0.2,0.35),new i(0.2,0.55)],32);K.rotateX(Math.PI/2);let Y=[];for(let H=0;H<=10;H++){let q=H/10;Y.push(new i(0.44-0.27*q+(H%2?0.02:0),-0.01-0.22*q))}let W=new a5(Y,40);W.rotateX(Math.PI/2);let G=new r1(0.07,0.08,0.85,14,1,!0);return G.rotateX(Math.PI/2),{bell:X,chamber:K,boot:W,lip:new v8(0.46,0.022,8,48),pipe:G,length:0.95,bellMat:new A1({map:FH(),roughness:0.55,metalness:0.75,side:P8}),innerMat:new A1({color:1709330,roughness:0.8,metalness:0.4,side:m5}),lipMat:new A1({color:9341571,roughness:0.35,metalness:0.9}),bootMat:new A1({color:12104616,roughness:0.95,metalness:0.05,side:P8}),pipeMat:new A1({color:2828326,roughness:0.6,metalness:0.7})}}function HQ($,J){let Z=new O1,Q=-0.05,X=new j0($.bell,$.bellMat);X.position.z=-0.05;let K=new j0($.bell,$.innerMat);K.position.z=-0.05,K.scale.set(0.985,0.985,1);let Y=new j0($.lip,$.lipMat);Y.position.z=-0.05-$.length;let W=new j0($.chamber,$.lipMat);W.position.z=-0.05;let G=new j0($.boot,$.bootMat);if(Z.add(X,K,Y,W,G),!J){let H=new j0($.pipe,$.pipeMat);H.position.set(0.5,0,-0.45),Z.add(H)}return Z.traverse((H)=>{if(H instanceof j0)H.castShadow=!0}),Z}function DH(){let $=t7(512,512,(J)=>{J.fillStyle="#3a3632",J.fillRect(0,0,512,512);for(let Q=0;Q<6000;Q++){let X=40+Math.random()*40;J.fillStyle=`rgba(${X},${X-3},${X-6},0.35)`,J.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*8,2+Math.random()*8)}J.strokeStyle="rgba(0,0,0,0.5)",J.lineWidth=2;for(let Q=0;Q<16;Q++){let X=Q/16*Math.PI*2;J.beginPath(),J.moveTo(256,256),J.lineTo(256+Math.cos(X)*256,256+Math.sin(X)*256),J.stroke()}let Z=J.createRadialGradient(256,256,20,256,256,256);Z.addColorStop(0,"rgba(10,8,6,0.75)"),Z.addColorStop(1,"rgba(10,8,6,0.2)"),J.fillStyle=Z,J.fillRect(0,0,512,512)});return new j0(new b8(J1*0.99,48),new A1({map:$,roughness:0.95,metalness:0.1,side:P8}))}class $${group=new O1;model=new O1;plume;fins=[];legs=[];centreBell=null;glow=null;legDeploy=0;comHeight=15;constructor($,{ghost:J=!1,tint:Z=new R0(1,1,1),opacity:Q=0.28}={}){$.add(this.group),this.group.add(this.model);let X=(A)=>J?K:new A1(A),K=J?new b6({color:Z,transparent:!0,opacity:Q,depthWrite:!1}):new A1({map:UH(),roughness:0.55,metalness:0.15}),Y=X({color:1776670,roughness:0.6,metalness:0.5}),W=X({color:1381912,roughness:0.75,metalness:0.2}),G=J?16:64,H=new r1(J1,J1,$5-1.2,G,1,!0);H.rotateX(Math.PI/2);let q=new j0(H,K);q.position.z=($5+1.2)/2;let U=new r1(J1,J1,h1-$5,G,1,!0);U.rotateX(Math.PI/2);let V=new j0(U,W);V.position.z=(h1+$5)/2;let F=new j0(new b8(J1,32),X({color:328965,roughness:1}));F.position.z=h1-1.2;let M=new j0(new v8(J1-0.03,0.06,8,G),W);M.position.z=h1,this.model.add(q,V,F,M);let z=new j0(new r1(J1*0.99,J1*1.01,1.2,32),Y);if(z.rotation.x=Math.PI/2,z.position.z=0.6,this.model.add(z),!J){this.model.add(DH());let A=NH();this.centreBell=HQ(A,!0),this.model.add(this.centreBell);for(let E=0;E<8;E++){let S=E/8*Math.PI*2+Math.PI/8,v=HQ(A,!1);v.position.set(Math.cos(S)*1.28,Math.sin(S)*1.28,0),v.rotation.z=S,this.model.add(v)}let w=Math.PI*0.25,b=new j0(new E1(0.42,0.26,$5-3),new A1({color:14277854,roughness:0.6}));b.position.set(Math.cos(w)*(J1+0.1),Math.sin(w)*(J1+0.1),($5+3)/2),b.rotation.z=w+Math.PI/2;let B=new j0(new E1(0.42,0.26,h1-$5-0.6),W);B.position.set(b.position.x,b.position.y,(h1+$5)/2-0.3),B.rotation.z=b.rotation.z,this.model.add(b,B);for(let E of[Math.PI*0.75,Math.PI*1.75]){let S=new j0(new E1(0.55,0.45,0.9),W);S.position.set(Math.cos(E)*(J1+0.15),Math.sin(E)*(J1+0.15),h1-2.4),S.rotation.z=E,this.model.add(S)}}let N=X({color:7302764,roughness:0.5,metalness:0.85}),D=J?K:new A1({map:VH(),color:9078916,transparent:!0,alphaTest:0.4,side:P8,metalness:0.8,roughness:0.45});for(let A=0;A<4;A++){let w=A/4*Math.PI*2,b=new O1;b.position.set(Math.cos(w)*J1,Math.sin(w)*J1,h1-1.1),b.rotation.z=w;let B=new j0(new E1(0.35,0.7,0.6),N);B.position.x=0.15,b.add(B);let E=new O1;if(E.position.x=1.1,E.add(new j0(new r6(1.5,1.2),D)),!J){let S=[[1.5,0.08,0,0.6],[1.5,0.08,0,-0.6],[0.08,1.2,0.75,0],[0.08,1.2,-0.75,0]];for(let[v,h,p,l]of S){let d=new j0(new E1(v,h,0.32),N);d.position.set(p,l,0),E.add(d)}}b.add(E),this.model.add(b),this.fins.push(E)}let L=X({color:1842463,roughness:0.55,metalness:0.3}),R=X({color:4868942,roughness:0.6,metalness:0.7}),k=X({color:10132897,roughness:0.3,metalness:0.95}),j=Math.hypot(R5-J1-0.3,1.6+h6);for(let A=0;A<4;A++){let w=A/4*Math.PI*2+Math.PI/4,b=new O1;b.position.set(Math.cos(w)*(J1+0.3),Math.sin(w)*(J1+0.3),1.6),b.rotation.z=w;let B=new O1,E=new p7;E.moveTo(-0.6,0),E.lineTo(0.6,0),E.lineTo(0.22,j),E.lineTo(-0.22,j),E.closePath();let S=new m7(E,{depth:0.45,bevelEnabled:!0,bevelSize:0.05,bevelThickness:0.05,bevelSegments:1});S.translate(0,0,-0.225),S.applyMatrix4(new t0().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1));let v=new j0(S,L),h=new j0(new r1(0.95,1.05,0.22,24),R);h.rotation.x=Math.PI/2,h.position.z=j+0.1;let p=new j0(new E1(0.5,0.5,0.6),R);p.position.z=j-0.2,B.add(v,h,p),b.add(B),this.model.add(b);let l=null;if(!J)l=new j0(new r1(0.09,0.12,1,10),k),this.model.add(l);this.legs.push({arm:B,legLen:j,strut:l,angle:w})}if(!J)this.model.traverse((A)=>{if(A instanceof j0)A.castShadow=!0});if(this.plume=new p4(-1,J?Z:void 0),this.model.add(this.plume.pivot),!J)this.glow=new F5(16752704,0,300,2),this.glow.position.set(0,0,-14),this.model.add(this.glow)}get plumeLength(){return this.plume.length}setComHeight($){this.comHeight=$,this.model.position.z=-$}reset(){this.legDeploy=0;for(let $ of this.legs)if($.arm.visible=!0,$.strut)$.strut.visible=!0}update($,J,Z,Q,X){if(this.group.position.set($.x,$.y,$.z),this.group.quaternion.set($.qx,$.qy,$.qz,$.qw),$.legs!==void 0&&!Number.isNaN($.legs)){this.legDeploy=Math.max($.legs,0);for(let q of this.legs)if(q.arm.visible=$.legs>=0,q.strut)q.strut.visible=$.legs>=0}else{let U=$.z-$.deck_z-this.comHeight-h6<350||$.contacts>0?1:0;this.legDeploy+=(U-this.legDeploy)*Math.min(J*1.6,1)}let K=Math.atan2(R5-J1-0.3,-(1.6+h6));for(let q of this.legs)if(q.arm.rotation.y=this.legDeploy*K,q.strut){let U=new _(Math.cos(q.angle)*J1,Math.sin(q.angle)*J1,10.5),V=q.arm.rotation.y,F=0.82*q.legLen,M=J1+0.3+Math.sin(V)*F,z=new _(Math.cos(q.angle)*M,Math.sin(q.angle)*M,1.6+Math.cos(V)*F);q.strut.position.copy(U.clone().add(z).multiplyScalar(0.5)),q.strut.scale.set(1,Math.max(U.distanceTo(z),0.1),1),q.strut.quaternion.setFromUnitVectors(new _(0,1,0),z.clone().sub(U).normalize())}this.fins.forEach((q,U)=>{q.rotation.x=(U%2===0?$.fin_x:$.fin_y)*0.35*(U<2?1:-1)});let Y=$1.degToRad(X.gimbal_range??5)*qH,W=$.gimbal_x*Y,G=$.gimbal_y*Y;this.centreBell?.rotation.set(-G,W,0),this.plume.pivot.rotation.set(-G,W,0);let H=Math.hypot($.vx-$.wind_x,$.vy-$.wind_y,$.vz-$.wind_z);if(this.plume.update({thrust:$.thrust,airDensity:Q,airspeed:H,time:Z}),this.glow)this.glow.intensity=$.thrust>0.01?2500*(0.6+0.4*$.thrust)*(0.9+0.1*Math.random()):0}nozzle($){return this.model.localToWorld($.set(0,0,-1))}exhaustDir($){return this.plume.direction($)}thrusterPuffs($){let J=[];for(let[Z,Q]of[["x",$.rcs_x],["y",$.rcs_y],["z",$.rcs_z]]){if(Math.abs(Q)<0.3)continue;let X=new _(Z==="y"?Math.sign(Q)*2.2:0,Z==="x"?-Math.sign(Q)*2.2:0,0);if(Z==="z")X.set(2.2,0,0);let K=this.model.localToWorld(new _(0,0,45.3).add(X)),Y=this.model.localToWorld(X.clone().multiplyScalar(3).add(new _(0,0,45.3))).sub(K).normalize();J.push({position:K,direction:Y})}return J}dispose(){this.group.parent?.remove(this.group)}}var e7=["gravity","air_density","scale_height","wind_speed","wind_direction","wind_shear","wind_veer","gust_strength","gust_timescale","turbulence","updraft","microburst_chance","microburst_strength","rain","wave_height","wave_period","wave_direction","swell_height","swell_period","ship_roll_period","ship_heave_period","ship_damping","ship_drift","ship_station_error","deck_half_width","deck_friction","dry_mass","fuel_mass","com_height","com_offset","slosh_fraction","slosh_damping","drag_coefficient","leg_stiffness","leg_damping","leg_deploy_time","leg_max_q","leg_crush_speed","leg_side_speed","leg_touch_tilt","max_thrust","min_throttle","throttle_lag","gimbal_range","gimbal_rate","thrust_misalignment","isp","ignition_delay","max_ignitions","thrust_noise","grid_fin_authority","fin_rate","fin_stall_angle","rcs_thrust","rcs_gas","start_altitude","start_speed","start_offset","start_lateral_speed","start_tilt","start_spin","gps_noise","velocity_noise","attitude_noise","sensor_latency","gps_dropout","gyro_bias","accel_bias","actuator_noise"];var MH=[[0.5,"Calm"],[1.6,"Light air"],[3.4,"Light breeze"],[5.5,"Gentle breeze"],[8,"Moderate breeze"],[10.8,"Fresh breeze"],[13.9,"Strong breeze"],[17.2,"Near gale"],[20.8,"Gale"],[24.5,"Strong gale"],[28.5,"Storm"],[1/0,"Violent storm"]],zH=[[0.05,"Glassy"],[0.1,"Rippled"],[0.5,"Smooth"],[1.25,"Slight"],[2.5,"Moderate"],[4,"Rough"],[6,"Very rough"],[9,"High"],[1/0,"Phenomenal"]],RH=["ahead of the ship","the ship's front-left","the ship's left","the ship's back-left","behind the ship","the ship's back-right","the ship's right","the ship's front-right"],qQ={groups:["wind","weather","sea","booster","engine","controls","sensors","start"],openGroups:["wind","weather","sea"],titles:{rain:"Rain",air_density:"Air density",scale_height:"Atmosphere height",wind_shear:"Wind shear",wind_veer:"Wind turning with height",gust_strength:"Gusts",gust_timescale:"Gust length",turbulence:"Turbulence",updraft:"Updrafts",microburst_chance:"Microburst chance",microburst_strength:"Microburst strength",wave_period:"Wave period",swell_height:"Swell",swell_period:"Swell period",ship_roll_period:"Ship roll period",ship_heave_period:"Ship heave period",ship_damping:"Ship damping",ship_drift:"Ship drift",ship_station_error:"Ship wander",deck_half_width:"Deck half-width",deck_friction:"Deck grip",dry_mass:"Empty mass",fuel_mass:"Fuel at start",com_height:"Centre of mass height",com_offset:"Centre of mass offset",slosh_fraction:"Sloshing fuel",slosh_damping:"Slosh baffles",drag_coefficient:"Drag",leg_stiffness:"Leg stiffness",leg_damping:"Leg shock absorbers",leg_deploy_time:"Leg deployment time",leg_max_q:"Legs survive airflow up to",leg_crush_speed:"Legs crush above",leg_side_speed:"Legs survive sliding up to",leg_touch_tilt:"Legs survive leaning up to",max_thrust:"Engine thrust",min_throttle:"Lowest throttle",throttle_lag:"Throttle lag",gimbal_range:"Engine gimbal",gimbal_rate:"Gimbal speed",thrust_misalignment:"Engine misalignment",isp:"Engine efficiency (Isp)",ignition_delay:"Ignition delay",max_ignitions:"Engine ignitions",thrust_noise:"Thrust jitter",grid_fin_authority:"Grid fin power",fin_rate:"Grid fin speed",fin_stall_angle:"Grid fin stall angle",rcs_thrust:"Thruster force",rcs_gas:"Thruster gas",start_altitude:"Start height",start_speed:"Start descent speed",start_offset:"Start distance from ship",start_lateral_speed:"Start sideways speed",start_tilt:"Start tilt",start_spin:"Start tumble",gps_noise:"GPS noise",velocity_noise:"Velocity noise",attitude_noise:"Attitude noise",sensor_latency:"Sensor delay",gps_dropout:"GPS dropouts",gyro_bias:"Gyro bias",accel_bias:"Accelerometer bias",actuator_noise:"Actuator noise"},compasses:{wind_direction:{title:"Wind",magnitude:"wind_speed",from:!0},wave_direction:{title:"Waves",magnitude:"wave_height",from:!1}},words:{wind_speed:MH,wave_height:zH,swell_height:[[0.05,"None"],[1,"Low"],[2,"Moderate"],[1/0,"Heavy"]],rain:[[0.05,"Dry"],[0.3,"Drizzle"],[0.65,"Rain"],[1/0,"Downpour"]],turbulence:[[0.05,"Smooth"],[1,"Light"],[2,"Moderate"],[1/0,"Severe"]],gust_strength:[[0.05,"None"],[3,"Light"],[6,"Strong"],[1/0,"Violent"]]},percent:new Set(["slosh_fraction","microburst_chance","min_throttle","thrust_noise","actuator_noise","deck_friction","ship_damping"]),formats:{max_ignitions:($)=>$===1?"One shot":`${$-1} relight${$>2?"s":""}`,wind_veer:($)=>Math.abs($)<0.5?"Steady":`${$>0?"↺ left":"↻ right"} ${Math.abs($).toFixed(0)}°/km`,gps_dropout:($)=>$<0.0001?"Never":`Every ~${Math.round(1/$)} s`},notes:{max_ignitions:"How many times the centre engine can be lit: igniter fluid is limited. Only the centre engine of nine fires for the landing, as on Falcon 9."},planets:{Earth:{gravity:9.81,air_density:1.225,scale_height:8500},Mars:{gravity:3.71,air_density:0.02,scale_height:11100},Moon:{gravity:1.62,air_density:0,scale_height:8500}},sideOf:($)=>RH[Math.round(($%360+360)%360/45)%8]??""};var p1=($,J,Z)=>$[J]??Z;function OH($,J){let Z=J?0:p1($,"wave_height",0),Q=J?0:p1($,"swell_height",0),X=p1($,"wave_period",8);return{waveHeight:Z,trains:[[0.35*Z,X,0],[0.2*Z,0.77*X,0.4],[0.15*Z,1.25*X,-0.5],[0.4*Q,p1($,"swell_period",14),0.6],[J?0:0.06+0.05*Z,2.3,1.1],[J?0:0.04+0.03*Z,1.6,-1.3]]}}var UQ={brand:"LABQOAT / HOVERSLAM",simulator:new t4,paramNames:e7,outcomes:[{name:"flying",banner:"",tone:"",effect:"none",tally:""},{name:"landed",banner:"TOUCHDOWN CONFIRMED",tone:"good",effect:"none",tally:"landed"},{name:"crashed",banner:"RAPID UNSCHEDULED DISASSEMBLY",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"tipped",banner:"TIPPED OVER",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"splashed",banner:"SPLASHDOWN — MISSED THE SHIP",tone:"bad",effect:"splash",tally:"splashed"},{name:"lost",banner:"LOSS OF CONTROL",tone:"bad",effect:"explode",tally:"lost"},{name:"timeout",banner:"OUT OF TIME",tone:"bad",effect:"none",tally:""}],tallies:[{key:"exploded",label:"Exploded",tone:"bad",color:"#e58f7c"},{key:"splashed",label:"Splashed",tone:"sea",color:"#8fb8d8"},{key:"lost",label:"Lost control",tone:"warn",color:"#e9d29a"},{key:"landed",label:"Landed",tone:"good",color:"#b5d7b4"}],attemptStart:{callout:"LANDING ATTEMPT START",sound:($,J)=>$.sonicBoom(J)},events:[{key:"startup",callout:"LANDING BURN STARTUP",happens:($,J)=>J.starting>0.5&&$.starting<0.5,sound:($,J)=>$.ignition(J)},{key:"relight",callout:"ENGINE RELIGHT",tone:"warn",happens:($,J,Z)=>J.engine_on>0.5&&$.engine_on<0.5&&Z.happened("cutoff")},{key:"cutoff",callout:"ENGINE CUTOFF",tone:"warn",happens:($,J)=>J.engine_on<0.5&&$.engine_on>0.5&&J.contacts<0.5},{key:"legs",once:!0,callout:"LANDING LEGS DEPLOY",sound:($,J)=>$.legs(J),happens:($,J,Z)=>J.legs!==void 0&&!Number.isNaN(J.legs)?J.legs>0&&($.legs??0)<=0:Z.height<350},{key:"legs-torn",once:!0,callout:"LANDING LEGS TORN OFF",tone:"bad",happens:($,J)=>(J.legs??0)<0&&($.legs??0)>=0},{key:"gps",callout:"GPS SIGNAL LOST",tone:"warn",happens:($,J)=>J.gps_out>0.5&&$.gps_out<0.5},{key:"touchdown",once:!0,callout:"TOUCHDOWN",happens:($,J)=>J.contacts>0.5&&$.contacts<0.5,sound:($,J,Z,Q)=>$.touchdown(Math.abs(Q.vz-Z.vz)+Math.abs(Q.vz),J)}],milestones:{kinds:nZ,book:iZ},learning:{outcomes:[{key:"landed",title:"Landed",color:"#b5d7b4"},{key:"crashed",title:"Crashed",color:"#e58f7c"},{key:"tipped",title:"Tipped over",color:"#d9a066"},{key:"splashed",title:"Missed the ship",color:"#8fb8d8"},{key:"lost",title:"Lost control",color:"#c3a6dd"},{key:"timeout",title:"Out of time",color:"#a3aca4"}],metrics:[{key:"burn_altitude",title:"Landing burn starts",format:($)=>`${Math.round($)} m`,color:"#e9d29a",better:""},{key:"touchdown_speed",title:"Touchdown speed",format:($)=>`${$.toFixed(1)} m/s`,color:"#e58f7c",better:"lower is softer"},{key:"miss_distance",title:"Miss distance",format:($)=>`${$.toFixed(1)} m`,color:"#8fb8d8",better:"lower is better"},{key:"fuel_left",title:"Fuel left",format:($)=>`${Math.round(100*$)}%`,color:"#7fc8c0",better:"higher is better"},{key:"flight_time",title:"Flight time",format:($)=>`${$.toFixed(1)} s`,color:"#f1f2e9",better:""},{key:"ignitions",title:"Engine starts",format:($)=>$.toFixed(2),color:"#c3a6dd",better:"1 is a clean hoverslam"}]},controls:qQ,startOnly:new Set(["fuel_mass","max_ignitions","rcs_gas","thrust_misalignment","com_offset","microburst_chance"]),worldGroups:new Set(["weather","sea","planet"]),hiddenScenarios:new Set(["mars"]),supercutScenario:"calm",siteCameras:{site:{label:"Deck",offset:[40,6,-22],frame:150},far:{label:"Boat",offset:[-320,1,260],frame:120}},createVehicle:($,J)=>new $$($,J),createSite:($)=>new e4($),look($){let J=p1($,"gravity",9.81)<5,{trains:Z,waveHeight:Q}=OH($,J);return{storm:J?0:vZ(p1($,"wind_speed",0),p1($,"gust_strength",0),p1($,"wave_height",0)),rain:p1($,"rain",0),wind:p1($,"wind_speed",0),waveHeight:Q,mars:J,timeOfDay:0.38,waves:{trains:Z,direction:p1($,"wave_direction",0)*Math.PI/180,crest:Q/2}}},readout($,J){return{altitude:Math.max($.z-p1(J,"com_height",15)-h6-$.deck_z,0),distanceToTarget:Math.hypot($.x-$.deck_x,$.y-$.deck_y),gimbalRange:p1(J,"gimbal_range",5)}},airDensity:($,J)=>p1(J,"air_density",1.2)*Math.exp(-Math.max($.z,0)/p1(J,"scale_height",8500)),comHeight:($,J)=>$?.com_z!==void 0&&!Number.isNaN($.com_z)?$.com_z:p1(J,"com_height",15)};async function EH(){let $=await fetch("params.json");if(!$.ok)throw Error(`Cannot load params.json: ${$.status}`);let J=new Z9(await $.json(),e7),Z=new n4(Z0("stage")),Q=new w4(Z.renderer,Z.scene),X=new h4(UQ,J,{stage:Z,environment:Q,effects:new L4(Z.scene),exhaust:new I4(Z.scene),sound:new G6("sounds/"),recorder:new g4(Z),runs:new K9("runs"),keyboard:new T4,help:new o4,announcer:new i4,hud:new s4});Object.assign(window,{hoverslam:{stage:Z,environment:Q,...X.debug()}}),await X.start()}EH().catch(($)=>{let J=document.getElementById("loading");if(J)J.textContent=`Failed to load: ${$ instanceof Error?$.message:String($)}`;console.error($)});
