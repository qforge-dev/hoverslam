function E5($){if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1e4)return`${Math.round($/1000)}k`;return`${Math.round($)}`}function w5($){if($>=1e9)return`${($/1e9).toFixed(2)}B`;if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1000)return`${($/1000).toFixed(0)}k`;return`${$}`}function X5($){if($<60)return`${$.toFixed(0)}s`;if($<3600)return`${Math.floor($/60)}m ${String(Math.floor($%60)).padStart(2,"0")}s`;return`${Math.floor($/3600)}h ${String(Math.floor($%3600/60)).padStart(2,"0")}m`}var S5={outcome:"landed",stat:"landing_rate",attemptsDo:"land",itDoes:"lands",scenarioDoes:"lands",title:"Lands",nouns:"landings"};class j${scenarios;stat;trained;constructor($,J=S5.stat){this.scenarios=$;this.stat=J;this.trained=$.filter((Q)=>Q.in_training).map((Q)=>Q.key)}has($){return this.scenarios.some((J)=>J.key===$)}title($){return this.scenarios.find((J)=>J.key===$)?.title??$}stats($,J){return $.stats[J]??{}}lands($,J,Q=0){return this.rate($,J)>Q}rate($,J){return this.stats($,J)[this.stat]??0}landedIn($){return this.trained.filter((J)=>this.lands($,J)).length}trainedLandingRate($){return this.trained.reduce((J,Q)=>J+this.rate($,Q),0)/Math.max(this.trained.length,1)}}function h$($,J,Q,Z=S5.stat){let K=[];for(let X of J(new j$($.scenarios,Z))){let Y=$.exams.findIndex((W)=>{try{return X.reached(W)}catch{return!1}});if(Y>=0)K.push({key:X.key,kind:X.kind,title:X.title,detail:X.detail,exam:Y})}return K.sort((X,Y)=>X.exam-Y.exam||Q.indexOf(X.kind)-Q.indexOf(Y.kind))}var U1=($,J)=>[$[0]+J[0],$[1]+J[1],$[2]+J[2]],F7=($,J)=>[$[0]-J[0],$[1]-J[1],$[2]-J[2]],_5=($,J)=>[$[0]*J,$[1]*J,$[2]*J],U7=($,J)=>$[0]*J[0]+$[1]*J[1]+$[2]*J[2],n1=($,J)=>[$[1]*J[2]-$[2]*J[1],$[2]*J[0]-$[0]*J[2],$[0]*J[1]-$[1]*J[0]],t1=($)=>Math.hypot($[0],$[1],$[2]),Y6=($,J)=>[U7($[0],J),U7($[1],J),U7($[2],J)],V7=($,J)=>[$[0][0]*J[0]+$[1][0]*J[1]+$[2][0]*J[2],$[0][1]*J[0]+$[1][1]*J[1]+$[2][1]*J[2],$[0][2]*J[0]+$[1][2]*J[1]+$[2][2]*J[2]],J4=($,J)=>[$[0][J],$[1][J],$[2][J]],P0=($,J,Q)=>Math.min(Math.max($,J),Q),u0=($)=>$*Math.PI/180;function q6([$,J,Q,Z]){return[[1-2*(Q*Q+Z*Z),2*(J*Q-$*Z),2*(J*Z+$*Q)],[2*(J*Q+$*Z),1-2*(J*J+Z*Z),2*(Q*Z-$*J)],[2*(J*Z-$*Q),2*(Q*Z+$*J),1-2*(J*J+Q*Q)]]}function D7($,J){let[Q,Z,K,X]=$,[Y,W,q,H]=J;return[Q*Y-Z*W-K*q-X*H,Q*W+Z*Y+K*H-X*q,Q*q-Z*H+K*Y+X*W,Q*H+Z*q-K*W+X*Y]}function Q4($){let J=P0($,0,1);return J*J*(3-2*J)}var U8=($)=>1+0.6*Q4(($-0.75)/0.35),M7=($)=>1-0.5*Q4(($-0.75)/0.15)*(1-Q4(($-1.1)/0.2));function N7($,J,Q,Z){let K=1/Q,X=Math.abs($)-J;if(X<=0)return K*$;return Math.sign($)*K*J*(0.6+0.4*Math.exp(-X/Z))*Math.max(Math.cos(X),0)}var f$=8,dQ=($)=>1+0.5*Q4(($-0.4)/0.6);class z7{body;constructor($){this.body=$}finLift($,J){return N7($,J,this.body.finMaxDeflection,this.body.finStallFalloff)}loads($,J){let Q=this.body,{vAir:Z,omega:K,air:X,sound:Y,fins:W,legs:q,thrust:H,h:G}=$,[U,F]=$.comXY,D=t1(Z)+0.000001,N=D/Y,z=0.5*X*D**2,M=P0(4*-Z[2]/D,0,1),V=(Z[0]**2+Z[1]**2)/(D*D),O=J.drag_coefficient*U8(N),R=H/(z*Q.axialArea+1),L=Q.plumeShield*(1-Math.exp(-R/Q.plumeThrustScale))*M,I=O*Q.axialArea*(1-L)+Q.legDragArea*q*U8(N),k=-0.5*X*I*D*Z[2],A,f;if(Q.sideLoad!=="linear")[A,f]=this.slenderBody($,k);else{let V0=O+(Q.crossflowDrag-O)*V,d=[-0.5*X*V0*Q.lateralArea*D*Z[0],-0.5*X*V0*Q.lateralArea*D*Z[1]],$0=Q.cpFraction??0.6,D0=($0+((Q.cpBroadside??0.5)-$0)*V)*Q.length;A=[d[0],d[1],k];let L0=((Q.length-G)**3+G**3)/3,W0=-0.5*X*V0*(Q.lateralArea/Q.length)*D*L0;f=U1(n1([-U,-F,D0-G],A),[W0*K[0],W0*K[1],0])}let w=[-U,-F,Q.length-G-Q.finDrop],E=U1(Z,n1(K,w)),T=t1(E)+0.000001,h=T/Y,g=0.5*X*T**2,b=[-E[0],-E[1],-E[2]],u=u0(J.fin_stall_angle),c=(V0)=>V0-Math.PI*Math.floor((V0+Math.PI/2)/Math.PI),s=[this.finLift(c(W[0]*Q.finMaxDeflection+Math.atan2(b[0],b[2])),u)*Math.sign(b[2]),this.finLift(c(W[1]*Q.finMaxDeflection+Math.atan2(b[1],b[2])),u)*Math.sign(b[2])],v=P0(4*Math.abs(b[2])/T,0,1),K0=J.grid_fin_authority*g*Q.finArea*v*M7(h),i=g*Q.finDragArea*U8(h)*(1+Q.finInducedDrag*((s[0]*v)**2+(s[1]*v)**2)),X0=U1([s[0]*K0,s[1]*K0,0],_5(E,-i/T));return{drag:A,dragTorque:f,fins:X0,finsTorque:n1(w,X0)}}slenderBody($,J){let Q=this.body,{vAir:Z,omega:K,air:X,sound:Y,h:W}=$,[q,H]=$.comXY,G=t1(Z)+0.000001,U=Q.lateralArea/Q.length,{crossflowFactor:F,baseArea:D}=Q,N=[0,0,J],z=n1([-q,-H,0],N),M=(k,A)=>{N[0]+=A[0],N[1]+=A[1],z=U1(z,n1(k,A))},V=[-q,-H,(Z[2]<0?0:Q.length)-W],O=U1(Z,n1(K,V)),R=Math.abs(Z[2])/G,L=-X*D*Math.abs(Z[2])*Math.sqrt((1+R)/2);M(V,[L*O[0],L*O[1],0]);let I=Q.length/f$;for(let k=0;k<f$;k++){let A=[-q,-H,(k+0.5)*I-W],f=U1(Z,n1(K,A)),w=Math.hypot(f[0],f[1]),E=-0.5*X*F*Q.crossflowDrag*dQ(w/Y)*U*I*w;M(A,[E*f[0],E*f[1],0])}return[N,z]}}function R7($,J){return J.air_density*Math.exp(-Math.max($,0)/J.scale_height)}function b$($){return Math.sqrt(401.87*(288.15-0.0065*P0($,0,11000)))}function v$($,J,Q,Z){let K=Z.wind_speed*Math.min(Math.pow(Math.max($,1)/10,Z.wind_shear),3),X=u0(Z.wind_direction+Z.wind_veer*$/1000),[Y,W,q]=Q.micro,H=P0((J-W)/8,0,1),G=Z.microburst_strength*Y*Math.sin(Math.PI*H)**2;return[K*Math.cos(X)+Q.gust[0]+Q.turb[0]+0.4*G*Math.cos(q),K*Math.sin(X)+Q.gust[1]+Q.turb[1]+0.4*G*Math.sin(q),Q.updraft+Q.turb[2]-G]}function p$($,J,Q,Z){let K=(X,Y,W)=>{let q=Math.exp(-Q/Y);return X*q+W*Math.sqrt(1-q*q)*Z.gaussian()};$.gust=[K($.gust[0],J.gust_timescale,J.gust_strength),K($.gust[1],J.gust_timescale,J.gust_strength)],$.turb=[K($.turb[0],0.4,J.turbulence),K($.turb[1],0.4,J.turbulence),K($.turb[2],0.4,J.turbulence)],$.updraft=K($.updraft,6,J.updraft)}function g$($,J){let Q=[J.gaussian()*$.gust_strength,J.gaussian()*$.gust_strength],Z=[J.gaussian()*$.turbulence,J.gaussian()*$.turbulence,J.gaussian()*$.turbulence],K=J.gaussian()*$.updraft;return{gust:Q,turb:Z,updraft:K}}function l$($,J){return[J.uniform()<$.microburst_chance?1:0,3+J.uniform()*22,J.uniform()*6.283]}class O7{geometry;mixer;constructor($){this.geometry=$;if($.azimuths.length<3)throw Error("Grid fins need at least three fins to steer in pitch, yaw and roll");this.mixer=cQ($.azimuths)}get count(){return this.geometry.azimuths.length}tangent($){let J=this.geometry.azimuths[$]??0;return[-Math.sin(J),Math.cos(J),0]}mix($){return this.mixer.map((J)=>P0(J[0]*$[0]+J[1]*$[1]+J[2]*$[2],-1,1))}loads($,J){let Q=this.geometry,[Z,K]=$.comXY,X=u0(J.fin_stall_angle),Y=(H)=>H-Math.PI*Math.floor((H+Math.PI/2)/Math.PI),W=[0,0,0],q=[0,0,0];return Q.azimuths.forEach((H,G)=>{let U=[Q.radius*Math.cos(H)-Z,Q.radius*Math.sin(H)-K,Q.height-$.h],F=this.tangent(G),D=U1($.vAir,n1($.omega,U)),N=t1(D)+0.000001,z=N/$.sound,M=0.5*$.air*N**2,V=[-D[0],-D[1],-D[2]],O=V[0]*F[0]+V[1]*F[1],R=N7(Y(($.deflections[G]??0)*Q.maxDeflection+Math.atan2(O,V[2])),X,Q.maxDeflection,Q.stallFalloff)*Math.sign(V[2]),L=P0(4*Math.abs(V[2])/N,0,1),I=J.grid_fin_authority*M*Q.area*L*M7(z)*R,k=M*Q.dragArea*U8(z)*(1+Q.inducedDrag*(R*L)**2),A=U1(_5(F,I),_5(D,-k/N));W=U1(W,A),q=U1(q,n1(U,A))}),{force:W,torque:q}}}function cQ($){let J=$.map((Y)=>[-Math.sin(Y),Math.cos(Y),1]),Q=[0,1,2].map((Y)=>[0,1,2].map((W)=>J.reduce((q,H)=>q+H[Y]*H[W],0))),Z=nQ(Q),K=J.map((Y)=>[0,1,2].map((W)=>Y[0]*Z[0][W]+Y[1]*Z[1][W]+Y[2]*Z[2][W])),X=[0,1,2].map((Y)=>Math.max(...K.map((W)=>Math.abs(W[Y]))));return K.map((Y)=>[Y[0]/X[0],Y[1]/X[1],Y[2]/X[2]])}function nQ($){let[J,Q,Z]=$,K=J[0]*(Q[1]*Z[2]-Q[2]*Z[1])-J[1]*(Q[0]*Z[2]-Q[2]*Z[0])+J[2]*(Q[0]*Z[1]-Q[1]*Z[0]);if(Math.abs(K)<0.000000001)throw Error("Grid fins at these azimuths cannot steer in every axis");return[[(Q[1]*Z[2]-Q[2]*Z[1])/K,(J[2]*Z[1]-J[1]*Z[2])/K,(J[1]*Q[2]-J[2]*Q[1])/K],[(Q[2]*Z[0]-Q[0]*Z[2])/K,(J[0]*Z[2]-J[2]*Z[0])/K,(J[2]*Q[0]-J[0]*Q[2])/K],[(Q[0]*Z[1]-Q[1]*Z[0])/K,(J[1]*Z[0]-J[0]*Z[1])/K,(J[0]*Q[1]-J[1]*Q[0])/K]]}class B7{specs;byName;constructor($,J){this.specs=$,this.byName=new Map($.map((Z)=>[Z.name,Z]));let Q=J.filter((Z)=>!this.byName.has(Z));if(Q.length)throw Error(`Parameter table lacks ${Q.join(", ")}`)}spec($){return this.byName.get($)}values($={}){return Object.fromEntries(this.specs.map((J)=>[J.name,$[J.name]??J.nominal]))}}class F8{tensors=new Map;constructor($,J){for(let Q of J){let Z=Q.shape.reduce((K,X)=>K*X,1);this.tensors.set(Q.name,{data:$.subarray(Q.offset,Q.offset+Z),shape:Q.shape})}}static fromBuffer($,J){return new F8(new Float32Array($),J)}static pilotParameters($){return $.filter((J)=>J.name.startsWith("actor.")).reduce((J,Q)=>J+Q.shape.reduce((Z,K)=>Z*K,1),0)}act($){let J=this.tensor("norm_mean").data,Q=this.tensor("norm_var").data,Z=new Float32Array($.length);for(let q=0;q<$.length;q++)Z[q]=P0((($[q]??0)-(J[q]??0))/Math.sqrt((Q[q]??1)+0.00000001),-10,10);let K=Array.from(this.mlp("actor",Z)),X=this.mlp("critic",Z),Y=X[0]??0,W=X[1]??0;return{action:K,value:Y,confidence:1/(1+Math.exp(-W))}}tensor($){let J=this.tensors.get($);if(!J)throw Error(`Policy file lacks ${$}`);return J}mlp($,J){let Q=J;for(let Z=0;Z<3;Z++){let K=this.tensor(`${$}.${Z}.w`),X=this.tensor(`${$}.${Z}.b`),Y=K.shape[0]??0,W=K.shape[1]??0,q=new Float32Array(W);for(let H=0;H<W;H++)q[H]=X.data[H]??0;for(let H=0;H<Y;H++){let G=Q[H]??0;if(G===0)continue;let U=H*W;for(let F=0;F<W;F++)q[F]=(q[F]??0)+G*(K.data[U+F]??0)}if(Z<2)for(let H=0;H<W;H++){let G=q[H]??0;q[H]=G/(1+Math.exp(-G))}Q=q}return Q}}class E7{source;spare=null;constructor($=Math.random){this.source=$}reseed($){this.source=$}uniform(){return this.source()}gaussian(){if(this.spare!==null){let Z=this.spare;return this.spare=null,Z}let $=0;while($===0)$=this.source();let J=this.source(),Q=Math.sqrt(-2*Math.log($));return this.spare=Q*Math.sin(2*Math.PI*J),Q*Math.cos(2*Math.PI*J)}}var V8=0,m$=["x","y","z","qw","qx","qy","qz","vx","vy","vz","thrust","engine_on","starting","gimbal_x","gimbal_y","fin_x","fin_y","rcs_x","rcs_y","rcs_z","fuel","wind_x","wind_y","wind_z","contacts","value","confidence","t","outcome","gps_out"];var u$=["qw","qx","qy","qz"],iQ=[["x","vx"],["y","vy"],["z","vz"]],oQ=["deck_x","deck_y","deck_z","deck_roll","deck_pitch","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll"],sQ=["outcome","contacts","engine_on","starting","gps_out"];async function Z4($,J){let Q=await fetch($,J);if(!Q.ok)throw Error(`Cannot load ${$}: ${Q.status}`);return Q}class w7{base;constructor($="runs"){this.base=$}async list(){try{return await(await Z4(`${this.base}/runs.json`,{cache:"no-store"})).json()}catch{return[]}}async open($){let J=await(await Z4(`${this.base}/${$}/index.json`,{cache:"no-store"})).json();return new d$(`${this.base}/${$}`,$,J)}}class d${url;name;index;packed;nf;fields;flights=new Map;pending=new Map;scenarioData=new Map;starts=[];constructor($,J,Q){this.url=$;this.name=J;this.index=Q;this.packed=Q.packed??null,this.nf=this.packed?this.packed.lo.length:Q.exams[0]?.shape[3]??Q.frame_fields.length,this.fields=new Map(Q.frame_fields.slice(0,this.nf).map((K,X)=>[K,X]));let Z=m$.filter((K)=>!this.fields.has(K));if(Z.length)throw Error(`Run ${J} does not record ${Z.join(", ")}`);if(this.packed){let K=this.packed,[X,Y]=Q.exams[0]?.shape??[0,0];for(let W=0;W<X;W++){let q=new Int32Array(Q.exams.length*Y),H=0;for(let G=0;G<Q.exams.length;G++)for(let U=0;U<Y;U++)q[G*Y+U]=H,H+=(K.ends[G]?.[W*Y+U]??0)+1;this.starts.push(q)}}}get exams(){return this.index.exams}get scenarios(){return this.index.scenarios}get hz(){return this.index.frame_hz}get bestExam(){return this.index.best_exam??this.exams.length-1}exam($){let J=this.exams[$];if(!J)throw Error(`Run ${this.name} has no exam ${$}`);return J}scenario($){let J=this.scenarios[$];if(!J)throw Error(`Run ${this.name} has no scenario ${$}`);return J}hasField($){return this.fields.has($)}policyUrl($){return this.packed?`${this.url}/model.bin`:`${this.url}/${this.exam($).name}.policy.bin`}async loadScenario($){if(!this.packed)return;let J=this.scenarioData.get($);if(J){await J;return}let{lo:Q,hi:Z}=this.packed,K=this.nf,X=this.scenario($).key,Y=Z4(`${this.url}/training/${X}.bin`).then((W)=>W.arrayBuffer()).then((W)=>{let q=new Uint16Array(W),H=new Float32Array(q.length);for(let G=0;G<q.length;G++){let U=G%K,F=Q[U]??0;H[G]=F+((Z[U]??0)-F)*(q[G]??0)/65535}return this.scenarioData.set($,H),H});this.scenarioData.set($,Y),await Y}async flightsOf($){let J=this.flights.get($);if(J)return J;let Q=this.exam($),[Z,K,X,Y]=Q.shape;if(this.packed){let G={exam:$,S:Z,R:K,F:X,NF:this.nf,ends:Int32Array.from(this.packed.ends[$]??[]),outcomes:Int32Array.from(this.packed.outcomes[$]??[])};return this.flights.set($,G),G}let W=this.pending.get($);if(W)return W;let q=this.field("outcome"),H=Z4(`${this.url}/${Q.name}.flights.bin`).then((G)=>G.arrayBuffer()).then((G)=>{let U=new Float32Array(G),F=new Int32Array(Z*K).fill(X-1),D=new Int32Array(Z*K);for(let z=0;z<Z;z++)for(let M=0;M<K;M++)for(let V=0;V<X;V++){let O=U[((z*K+M)*X+V)*Y+q]??0;if(O>0){F[z*K+M]=V,D[z*K+M]=O;break}}let N={exam:$,data:U,S:Z,R:K,F:X,NF:Y,ends:F,outcomes:D};return this.flights.set($,N),this.pending.delete($),N});return this.pending.set($,H),H}warmUp(){if(this.packed)return;for(let $=0;$<this.exams.length;$++)this.flightsOf($).catch(()=>{return})}endOf($,J,Q){return $.ends[J*$.R+Q]??0}outcomeOf($,J,Q){return $.outcomes[J*$.R+Q]??0}frame($,J,Q,Z,K={}){let X=this.locate($,J,Q);if(!X)return null;let[Y,W]=X,{NF:q}=$,H=this.endOf($,J,Q),G=Math.min(Math.max(Z*this.hz,0),H),U=Math.floor(G),F=Math.min(U+1,H),D=G-U,N=W+Math.max(U-1,0)*q,z=W+U*q,M=W+F*q,V=W+Math.min(U+2,H)*q,O=(i,X0)=>Y[i+X0]??0,R=K;for(let[i,X0]of this.fields)R[i]=O(z,X0)+(O(M,X0)-O(z,X0))*D;let{moving:L,splined:I,quat:k}=this.smoothKeys(),A=D*D,f=A*D,w=(F-U)/this.hz,E=2*f-3*A+1,T=(f-2*A+D)*w,h=3*A-2*f,g=(f-A)*w;for(let[i,X0,V0]of L)R[i]=E*O(z,X0)+T*O(z,V0)+h*O(M,X0)+g*O(M,V0);let b=(i,X0,V0,d)=>X0+0.5*D*(V0-i+D*(2*i-5*X0+4*V0-d+D*(3*(X0-V0)+d-i)));for(let[i,X0]of I)R[i]=b(O(N,X0),O(z,X0),O(M,X0),O(V,X0));let u=(i)=>{let X0=0;for(let V0 of k)X0+=O(i,V0)*O(z,V0);return X0<0?-1:1},c=u(N),s=u(M),v=u(V),K0=0;for(let i of k){let X0=b(c*O(N,i),O(z,i),s*O(M,i),v*O(V,i));K0+=X0*X0}K0=Math.sqrt(K0)||1,u$.forEach((i,X0)=>{let V0=k[X0]??0;R[i]=b(c*O(N,V0),O(z,V0),s*O(M,V0),v*O(V,V0))/K0});for(let i of sQ)R[i]=O(z,this.field(i));return R.index=U,R.ended=G>=H&&this.outcomeOf($,J,Q)>0,K}smooth=null;smoothKeys(){if(!this.smooth){let $=[];for(let[Q,Z]of iQ){let K=this.fields.get(Q),X=this.fields.get(Z);if(K!==void 0&&X!==void 0)$.push([Q,K,X])}let J=[];for(let Q of oQ){let Z=this.fields.get(Q);if(Z!==void 0)J.push([Q,Z])}this.smooth={moving:$,splined:J,quat:u$.map((Q)=>this.field(Q))}}return this.smooth}series($,J,Q,Z){let K=this.endOf($,J,Q),X=new Float32Array(K+1),Y=this.locate($,J,Q),W=this.fields.get(Z);if(!Y||W===void 0)return X;let[q,H]=Y;for(let G=0;G<=K;G++)X[G]=q[H+G*$.NF+W]??0;return X}field($){let J=this.fields.get($);if(J===void 0)throw Error(`Run ${this.name} does not record ${$}`);return J}locate($,J,Q){if(!this.packed)return $.data?[$.data,(J*$.R+Q)*$.F*$.NF]:null;let Z=this.scenarioData.get(J);if(!(Z instanceof Float32Array))return null;return[Z,(this.starts[J]?.[$.exam*$.R+Q]??0)*this.nf]}}function K4($,J,Q){let Z=$.exams[J]?.totals?.flights;if(Z)return Z;let K=$.scenarios.filter((W)=>W.in_training).map((W)=>W.key),X=0,Y=0;for(let W of $.exams.slice(0,J+1)){let q=K.reduce((H,G)=>H+(W.stats[G]?.flight_time??0),0)/Math.max(K.length,1);X+=(W.steps-Y)/Math.max(q/Q,1),Y=W.steps}return X}var i5=($)=>Math.max($-300,0)/343,y1=($)=>Math.pow(10,$/20),Q1={engine:-4,crackle:-18,throb:-16,ignition:-6,windCalm:-32,windStorm:-12,rush:-14,sea:-26,seaRough:-16,rain:-20,legs:-18,touchdown:-2,rcs:-24,explosion:0,splash:-4,thunder:-8};var _7={engine_near:{file:"engine_near.mp3",trim:8},engine_far:{file:"engine_far.mp3",trim:8},engine_rumble:{file:"engine_rumble.mp3",trim:4},ignition:{file:"ignition.mp3",trim:2},sonic_boom:{file:"sonic_boom.mp3",trim:0},explosion:{file:"explosion.mp3",trim:0}};function C7($,J,Q){let Z=Math.floor($.sampleRate*J),K=$.createBuffer(1,Z,$.sampleRate),X=K.getChannelData(0),Y=0,W=0,q=0,H=0;for(let D=0;D<Z;D++){let N=Math.random()*2-1;if(Q==="brown")Y=(Y+0.02*N)/1.02,X[D]=Y;else if(Q==="pink")W=0.997*W+0.029591*N,q=0.985*q+0.032534*N,H=0.95*H+0.048056*N,X[D]=W+q+H+N*0.1848;else X[D]=N}let G=0;for(let D=0;D<Z;D++)G+=(X[D]??0)**2;let U=0.25/Math.sqrt(G/Z);for(let D=0;D<Z;D++)X[D]=(X[D]??0)*U;let F=Math.min(2048,Z>>4);for(let D=0;D<F;D++){let N=D/F;X[D]=(X[D]??0)*N,X[Z-1-D]=(X[Z-1-D]??0)*N}return K}class U5{clipBase;enabled=!1;g=null;history=[];volumes={master:1,engine:1,ambience:1,effects:1};constructor($="sounds/"){this.clipBase=$}start(){if(this.g){this.g.ctx.resume(),this.enabled=!0;return}this.enabled=!0;let $=new AudioContext,J=C7($,4,"white"),Q=C7($,4,"pink"),Z=C7($,6,"brown"),K=$.createGain();K.gain.value=this.volumes.master;let X=$.createDynamicsCompressor();X.threshold.value=-3,X.knee.value=0,X.ratio.value=20,X.attack.value=0.002,X.release.value=0.15,K.connect(X).connect($.destination);let Y=(M)=>{let V=$.createGain();return V.gain.value=this.volumes[M],V.connect(K),V},W={engine:Y("engine"),ambience:Y("ambience"),effects:Y("effects")},q=$.createBuffer(2,$.sampleRate*2,$.sampleRate);for(let M=0;M<2;M++){let V=q.getChannelData(M);for(let O=0;O<V.length;O++)V[O]=(Math.random()*2-1)*Math.pow(1-O/V.length,4)*0.25}let H=$.createConvolver();H.buffer=q;let G=$.createGain();G.gain.value=y1(-14),H.connect(G).connect(W.effects);let U=$.createBiquadFilter();U.type="lowpass",U.frequency.value=4000,U.connect(W.engine);let F=$.createOscillator();F.type="sawtooth",F.frequency.value=38;let D=$.createBiquadFilter();D.type="lowpass",D.frequency.value=110;let N=$.createGain();N.gain.value=0,F.connect(D).connect(N).connect(U),F.start();let z=(M,V,O)=>{let R=$.createBufferSource();R.buffer=M,R.loop=!0,R.playbackRate.value=0.95+Math.random()*0.1;let L=R,I=[];for(let[A,f,w]of V){let E=$.createBiquadFilter();E.type=A,E.frequency.value=f,E.Q.value=w,L.connect(E),L=E,I.push(E)}let k=$.createGain();return k.gain.value=0,L.connect(k).connect(O),R.start(0,Math.random()*M.duration),{src:R,filters:I,gain:k}};this.g={ctx:$,white:J,pink:Q,brown:Z,master:K,limiter:X,buses:W,reverb:H,engineAir:U,throb:F,throbGain:N,engine:z(Z,[["lowpass",900,0.5]],U),crackle:z(J,[["bandpass",1400,0.8]],U),wind:z(Q,[["bandpass",500,0.6]],W.ambience),rush:z(Q,[["bandpass",900,0.9]],W.ambience),sea:z(Z,[["lowpass",600,0.5]],W.ambience),rain:z(J,[["highpass",3000,0.6]],W.ambience),clips:{},real:{},streamOut:null},this.loadClips(this.g)}stop(){this.enabled=!1,this.g?.ctx.suspend()}setVolume($,J){this.volumes[$]=J;let Q=this.g;if(!Q)return;($==="master"?Q.master:Q.buses[$]).gain.setTargetAtTime(J,Q.ctx.currentTime,0.05)}recordingStream(){let $=this.g;if(!$)return null;if(!$.streamOut)$.streamOut=$.ctx.createMediaStreamDestination(),$.limiter.connect($.streamOut);return $.streamOut.stream}async loadClips($){await Promise.all(Object.entries(_7).map(async([J,Q])=>{try{let Z=await(await fetch(this.clipBase+Q.file)).arrayBuffer();$.clips[J]=await $.ctx.decodeAudioData(Z)}catch(Z){console.warn(`sound ${J} unavailable, using synthesis`,Z)}}));for(let J of["engine_near","engine_far","engine_rumble"]){let Q=$.clips[J];if(!Q)continue;let Z=$.ctx.createBufferSource();Z.buffer=Q,Z.loop=!0;let K=$.ctx.createGain();K.gain.value=0,Z.connect(K).connect($.engineAir),Z.start(0,Math.random()*Q.duration),$.real[J]={src:Z,gain:K}}}play($,J,Q=1,Z=0,K=1){let X=this.g,Y=X?.clips[$];if(!X||!this.enabled||!Y)return!1;let W=X.ctx.currentTime+Z,q=X.ctx.createBufferSource();q.buffer=Y,q.playbackRate.value=K;let H=X.ctx.createGain();H.gain.value=y1(J+_7[$].trim)*Q,q.connect(H).connect(X.buses.effects);let G=X.ctx.createGain();return G.gain.value=0.5,H.connect(G).connect(X.reverb),q.start(W),!0}set($,J,Q=0.08){if(this.g)$.setTargetAtTime(J,this.g.ctx.currentTime,Q)}static distanceGain($,J){return J/Math.max($,J)}update({time:$,thrust:J,distance:Q,airspeed:Z,windSpeed:K,rain:X,waveHeight:Y,sea:W=!0,timeScale:q}){let H=this.g;if(!this.enabled||!H)return;this.history.push([$,J]);let G=$-i5(Q);while(this.history.length>2&&(this.history[1]?.[0]??1/0)<=G)this.history.shift();let U=this.history[0],F=U&&U[0]<=G?U[1]:0,D=q>0?1:0,N=U5.distanceGain(Q,60),z=20*Math.log10(0.35+0.65*F),M=F>0.01?D:0;if(H.real.engine_near||H.real.engine_far){let A=Math.min(Math.max(1-(Q-80)/500,0),1),f=y1(Q1.engine+z)*N*M,w=0.92+0.1*F,E=[["engine_near",Math.sqrt(A)],["engine_far",Math.sqrt(1-A)],["engine_rumble",0.6]];for(let[T,h]of E){let g=H.real[T];if(!g)continue;this.set(g.gain.gain,f*h*y1(_7[T].trim),0.03),g.src.playbackRate.setTargetAtTime(w,H.ctx.currentTime,0.2)}this.set(H.engine.gain.gain,0),this.set(H.crackle.gain.gain,0),this.set(H.throbGain.gain,y1(Q1.throb-6)*N*M)}else this.set(H.engine.gain.gain,y1(Q1.engine+z)*N*M),this.set(H.crackle.gain.gain,y1(Q1.crackle+z)*N*M),this.set(H.throbGain.gain,y1(Q1.throb)*N*M);H.throb.frequency.setTargetAtTime(32+12*F,H.ctx.currentTime,0.2),this.set(H.engineAir.frequency,600+6000*Math.pow(N,0.7),0.2);let V=Math.min(K/25,1);this.set(H.wind.gain.gain,y1(Q1.windCalm+(Q1.windStorm-Q1.windCalm)*V)*D,0.4);let O=H.wind.filters[0];if(O)this.set(O.frequency,350+500*V,0.4);let R=Math.min(Z/250,1);this.set(H.rush.gain.gain,R>0.05?y1(Q1.rush)*R*N*D:0,0.2);let L=H.rush.filters[0];if(L)this.set(L.frequency,500+1200*R,0.2);let I=0.75+0.25*Math.sin($*0.6)*Math.sin($*0.23),k=Q1.sea+(Q1.seaRough-Q1.sea)*Math.min(Y/5,1);this.set(H.sea.gain.gain,W?y1(k)*I*D:0,0.5),this.set(H.rain.gain.gain,X>0.02?y1(Q1.rain)*Math.sqrt(X)*D:0,0.5)}burst({buffer:$,filter:J="lowpass",from:Q=2000,to:Z=200,q:K=0.7,level:X=-12,attack:Y=0.005,decay:W=1.5,wet:q=!0,gain:H=1}){let G=this.g;if(!this.enabled||!G)return;let U=G.ctx,F=U.currentTime,D=$??G.white,N=U.createBufferSource();N.buffer=D;let z=U.createBiquadFilter();z.type=J,z.Q.value=K,z.frequency.setValueAtTime(Q,F),z.frequency.exponentialRampToValueAtTime(Math.max(Z,20),F+W);let M=U.createGain(),V=Math.max(y1(X)*H,0.0001);if(M.gain.setValueAtTime(0.0001,F),M.gain.exponentialRampToValueAtTime(V,F+Y),M.gain.exponentialRampToValueAtTime(0.0001,F+W),N.connect(z).connect(M).connect(G.buses.effects),q)M.connect(G.reverb);N.start(F,Math.random()*(D.duration-W-0.2)),N.stop(F+W+0.1)}tone({from:$=80,to:J=40,type:Q="sine",level:Z=-12,decay:K=0.4,delay:X=0,gain:Y=1}){let W=this.g;if(!this.enabled||!W)return;let q=W.ctx,H=q.currentTime+X,G=q.createOscillator();G.type=Q,G.frequency.setValueAtTime($,H),G.frequency.exponentialRampToValueAtTime(J,H+K);let U=q.createGain();U.gain.setValueAtTime(0.0001,H),U.gain.exponentialRampToValueAtTime(Math.max(y1(Z)*Y,0.0001),H+0.005),U.gain.exponentialRampToValueAtTime(0.0001,H+K),G.connect(U).connect(W.buses.effects),G.start(H),G.stop(H+K+0.05)}impact({level:$,gain:J=1,delay:Q=0,lowpass:Z=null,bandpass:K=null,q:X=0.8,decay:Y=0.35}){let W=this.g;if(!W)return;let q=W.ctx,H=q.currentTime+Q,G=q.createBufferSource();G.buffer=W.white;let U=q.createBiquadFilter();U.type=K?"bandpass":"lowpass",U.frequency.value=K??Z??1000,U.Q.value=X;let F=q.createGain();F.gain.setValueAtTime(Math.max(y1($)*J,0.0001),H),F.gain.exponentialRampToValueAtTime(0.0001,H+Y),G.connect(U).connect(F).connect(W.buses.effects),F.connect(W.reverb),G.start(H,Math.random()*2),G.stop(H+Y+0.05)}ring($,J,Q=1){let Z=this.g;if(!Z)return;let K=Z.ctx,X=K.currentTime,Y=K.createGain();Y.gain.value=Math.max(y1(J)*Q,0.0001)/Math.sqrt($.length),Y.connect(Z.buses.effects);let W=K.createGain();W.gain.value=0.8,Y.connect(W).connect(Z.reverb);for(let[q,H]of $){let G=K.createOscillator();G.frequency.value=q*(0.98+Math.random()*0.04);let U=K.createGain(),F=0.4+Math.random()*0.6;U.gain.setValueAtTime(0.0001,X),U.gain.exponentialRampToValueAtTime(F,X+0.004),U.gain.exponentialRampToValueAtTime(0.0001,X+H),G.connect(U).connect(Y),G.start(X),G.stop(X+H+0.05)}}ignition($=200){let J=U5.distanceGain($,60);if(this.play("ignition",Q1.ignition,J,i5($)))return;this.burst({buffer:this.g?.brown,from:1800,to:150,level:Q1.ignition,gain:J,decay:1,attack:0.03})}legs($=100){if(i5($)>0){setTimeout(()=>this.legs(300),i5($)*1000);return}let J=U5.distanceGain($,30);this.burst({filter:"highpass",from:3000,to:1800,level:Q1.legs-6,gain:J,decay:0.5,wet:!1});for(let Q=0;Q<4;Q++)this.tone({from:230+Math.random()*40,to:100,type:"triangle",level:Q1.legs,gain:J,decay:0.18,delay:0.45+Q*0.07})}touchdown($=2,J=60){if(i5(J)>0){setTimeout(()=>this.touchdown($,300),i5(J)*1000);return}if(!this.enabled||!this.g)return;let Q=Math.min($/6,1),Z=U5.distanceGain(J,30),K=Q1.touchdown+6*Q;[0,0.028+Math.random()*0.02,0.055+Math.random()*0.03,0.09+Math.random()*0.04].forEach((Y,W)=>{let q=Z*(W===0?1:0.6+Math.random()*0.3);this.tone({from:70-W*4,to:26,level:K-2,gain:q,decay:0.9,delay:Y}),this.impact({level:K-4,gain:q,delay:Y,lowpass:900}),this.impact({level:K-12,gain:q,delay:Y,bandpass:2600,q:4,decay:0.12})}),this.ring([[61,2.4],[97,1.9],[142,1.6],[211,1.2],[287,1],[431,0.7],[613,0.55],[877,0.4],[1243,0.3]],K-8,Z),this.burst({filter:"bandpass",from:3200,to:1400,q:1.2,level:Q1.legs-4,gain:Z,decay:0.7,attack:0.04})}rcs($=60){this.burst({filter:"highpass",from:4500,to:3500,level:Q1.rcs,gain:U5.distanceGain($,30),decay:0.25,attack:0.01,wet:!1})}sonicBoom($=2000){this.play("sonic_boom",Q1.explosion-4,Math.max(U5.distanceGain($,1500),0.4),0.3)}explosion($=150,J=1){let Q=Math.max(U5.distanceGain($,150),0.2)*J;if(this.play("explosion",Q1.explosion,Q,i5($)))return;setTimeout(()=>{this.burst({buffer:this.g?.brown,from:3000,to:40,level:Q1.explosion,gain:Q,decay:4,attack:0.004}),this.burst({filter:"bandpass",from:2500,to:300,q:1,level:Q1.explosion-10,gain:Q,decay:1.4}),this.tone({from:60,to:25,level:Q1.explosion-4,gain:Q,decay:2.2});for(let Z=0;Z<10;Z++)setTimeout(()=>this.burst({filter:"bandpass",from:1800+Math.random()*1500,to:800,q:3,level:Q1.explosion-16,gain:Q,decay:0.15,wet:!1}),200+Math.random()*2500)},i5($)*1000)}splash($=150,J=1){let Q=Math.max(U5.distanceGain($,100),0.2)*J;this.burst({buffer:this.g?.pink,from:5000,to:300,level:Q1.splash,gain:Q,decay:2.5,attack:0.01}),this.tone({from:70,to:30,level:Q1.splash-6,gain:Q,decay:1})}thunder($=3000){setTimeout(()=>{this.burst({buffer:this.g?.brown,from:900,to:50,level:Q1.thunder,decay:4.5,attack:0.25})},Math.min($/343,8)*1000)}}var z6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},R6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var sJ=2;var aJ=0,c6=1,$6=2,rJ=0,j4=1,h4=2;var tJ=5;var eJ=201;var $2=205;var J2=1,Q2=2,Z2=3,f4=4;var K2=6,X2=7;var n6=1000;var W2=1006;var Y2=1008;var i6=1016;var q2=3201;var b4="srgb";var G2="srgb";class J6{addEventListener($,J){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[$]===void 0)Q[$]=[];if(Q[$].indexOf(J)===-1)Q[$].push(J)}hasEventListener($,J){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[$]!==void 0&&Q[$].indexOf(J)!==-1}removeEventListener($,J){if(this._listeners===void 0)return;let Z=this._listeners[$];if(Z!==void 0){let K=Z.indexOf(J);if(K!==-1)Z.splice(K,1)}}dispatchEvent($){if(this._listeners===void 0)return;let Q=this._listeners[$.type];if(Q!==void 0){$.target=this;let Z=Q.slice(0);for(let K=0,X=Z.length;K<X;K++)Z[K].call(this,$);$.target=null}}}var j1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c$=1234567,C8=Math.PI/180,A8=180/Math.PI;function o6(){let $=Math.random()*4294967295|0,J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(j1[$&255]+j1[$>>8&255]+j1[$>>16&255]+j1[$>>24&255]+"-"+j1[J&255]+j1[J>>8&255]+"-"+j1[J>>16&15|64]+j1[J>>24&255]+"-"+j1[Q&63|128]+j1[Q>>8&255]+"-"+j1[Q>>16&255]+j1[Q>>24&255]+j1[Z&255]+j1[Z>>8&255]+j1[Z>>16&255]+j1[Z>>24&255]).toLowerCase()}function I1($,J,Q){return Math.max(J,Math.min(Q,$))}function Q9($,J){return($%J+J)%J}function aQ($,J,Q,Z,K){return Z+($-J)*(K-Z)/(Q-J)}function rQ($,J,Q){if($!==J)return(Q-$)/(J-$);else return 0}function L8($,J,Q){return(1-Q)*$+Q*J}function tQ($,J,Q,Z){return L8($,J,1-Math.exp(-Q*Z))}function eQ($,J=1){return J-Math.abs(Q9($,J*2)-J)}function $Z($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*(3-2*$)}function JZ($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*$*($*($*6-15)+10)}function QZ($,J){return $+Math.floor(Math.random()*(J-$+1))}function ZZ($,J){return $+Math.random()*(J-$)}function KZ($){return $*(0.5-Math.random())}function XZ($){if($!==void 0)c$=$;let J=c$+=1831565813;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}function WZ($){return $*C8}function YZ($){return $*A8}function qZ($){return($&$-1)===0&&$!==0}function GZ($){return Math.pow(2,Math.ceil(Math.log($)/Math.LN2))}function HZ($){return Math.pow(2,Math.floor(Math.log($)/Math.LN2))}function UZ($,J,Q,Z,K){let{cos:X,sin:Y}=Math,W=X(Q/2),q=Y(Q/2),H=X((J+Z)/2),G=Y((J+Z)/2),U=X((J-Z)/2),F=Y((J-Z)/2),D=X((Z-J)/2),N=Y((Z-J)/2);switch(K){case"XYX":$.set(W*G,q*U,q*F,W*H);break;case"YZY":$.set(q*F,W*G,q*U,W*H);break;case"ZXZ":$.set(q*U,q*F,W*G,W*H);break;case"XZX":$.set(W*G,q*N,q*D,W*H);break;case"YXY":$.set(q*D,W*G,q*N,W*H);break;case"ZYZ":$.set(q*N,q*D,W*G,W*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function g6($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return $/4294967295;case Uint16Array:return $/65535;case Uint8Array:return $/255;case Int32Array:return Math.max($/2147483647,-1);case Int16Array:return Math.max($/32767,-1);case Int8Array:return Math.max($/127,-1);default:throw Error("Invalid component type.")}}function g1($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return Math.round($*4294967295);case Uint16Array:return Math.round($*65535);case Uint8Array:return Math.round($*255);case Int32Array:return Math.round($*2147483647);case Int16Array:return Math.round($*32767);case Int8Array:return Math.round($*127);default:throw Error("Invalid component type.")}}var d0={DEG2RAD:C8,RAD2DEG:A8,generateUUID:o6,clamp:I1,euclideanModulo:Q9,mapLinear:aQ,inverseLerp:rQ,lerp:L8,damp:tQ,pingpong:eQ,smoothstep:$Z,smootherstep:JZ,randInt:QZ,randFloat:ZZ,randFloatSpread:KZ,seededRandom:XZ,degToRad:WZ,radToDeg:YZ,isPowerOfTwo:qZ,ceilPowerOfTwo:GZ,floorPowerOfTwo:HZ,setQuaternionFromProperEuler:UZ,normalize:g1,denormalize:g6};class N0{constructor($=0,J=0){N0.prototype.isVector2=!0,this.x=$,this.y=J}get width(){return this.x}set width($){this.x=$}get height(){return this.y}set height($){this.y=$}set($,J){return this.x=$,this.y=J,this}setScalar($){return this.x=$,this.y=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y)}copy($){return this.x=$.x,this.y=$.y,this}add($){return this.x+=$.x,this.y+=$.y,this}addScalar($){return this.x+=$,this.y+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this}sub($){return this.x-=$.x,this.y-=$.y,this}subScalar($){return this.x-=$,this.y-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this}multiply($){return this.x*=$.x,this.y*=$.y,this}multiplyScalar($){return this.x*=$,this.y*=$,this}divide($){return this.x/=$.x,this.y/=$.y,this}divideScalar($){return this.multiplyScalar(1/$)}applyMatrix3($){let J=this.x,Q=this.y,Z=$.elements;return this.x=Z[0]*J+Z[3]*Q+Z[6],this.y=Z[1]*J+Z[4]*Q+Z[7],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot($){return this.x*$.x+this.y*$.y}cross($){return this.x*$.y-this.y*$.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(I1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y;return J*J+Q*Q}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this}equals($){return $.x===this.x&&$.y===this.y}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this}rotateAround($,J){let Q=Math.cos(J),Z=Math.sin(J),K=this.x-$.x,X=this.y-$.y;return this.x=K*Q-X*Z+$.x,this.y=K*Z+X*Q+$.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class f0{constructor($,J,Q,Z,K,X,Y,W,q){if(f0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],$!==void 0)this.set($,J,Q,Z,K,X,Y,W,q)}set($,J,Q,Z,K,X,Y,W,q){let H=this.elements;return H[0]=$,H[1]=Z,H[2]=Y,H[3]=J,H[4]=K,H[5]=W,H[6]=Q,H[7]=X,H[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],this}extractBasis($,J,Q){return $.setFromMatrix3Column(this,0),J.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4($){let J=$.elements;return this.set(J[0],J[4],J[8],J[1],J[5],J[9],J[2],J[6],J[10]),this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,K=this.elements,X=Q[0],Y=Q[3],W=Q[6],q=Q[1],H=Q[4],G=Q[7],U=Q[2],F=Q[5],D=Q[8],N=Z[0],z=Z[3],M=Z[6],V=Z[1],O=Z[4],R=Z[7],L=Z[2],I=Z[5],k=Z[8];return K[0]=X*N+Y*V+W*L,K[3]=X*z+Y*O+W*I,K[6]=X*M+Y*R+W*k,K[1]=q*N+H*V+G*L,K[4]=q*z+H*O+G*I,K[7]=q*M+H*R+G*k,K[2]=U*N+F*V+D*L,K[5]=U*z+F*O+D*I,K[8]=U*M+F*R+D*k,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[3]*=$,J[6]*=$,J[1]*=$,J[4]*=$,J[7]*=$,J[2]*=$,J[5]*=$,J[8]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],K=$[3],X=$[4],Y=$[5],W=$[6],q=$[7],H=$[8];return J*X*H-J*Y*q-Q*K*H+Q*Y*W+Z*K*q-Z*X*W}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],K=$[3],X=$[4],Y=$[5],W=$[6],q=$[7],H=$[8],G=H*X-Y*q,U=Y*W-H*K,F=q*K-X*W,D=J*G+Q*U+Z*F;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/D;return $[0]=G*N,$[1]=(Z*q-H*Q)*N,$[2]=(Y*Q-Z*X)*N,$[3]=U*N,$[4]=(H*J-Z*W)*N,$[5]=(Z*K-Y*J)*N,$[6]=F*N,$[7]=(Q*W-q*J)*N,$[8]=(X*J-Q*K)*N,this}transpose(){let $,J=this.elements;return $=J[1],J[1]=J[3],J[3]=$,$=J[2],J[2]=J[6],J[6]=$,$=J[5],J[5]=J[7],J[7]=$,this}getNormalMatrix($){return this.setFromMatrix4($).invert().transpose()}transposeIntoArray($){let J=this.elements;return $[0]=J[0],$[1]=J[3],$[2]=J[6],$[3]=J[1],$[4]=J[4],$[5]=J[7],$[6]=J[2],$[7]=J[5],$[8]=J[8],this}setUvTransform($,J,Q,Z,K,X,Y){let W=Math.cos(K),q=Math.sin(K);return this.set(Q*W,Q*q,-Q*(W*X+q*Y)+X+$,-Z*q,Z*W,-Z*(-q*X+W*Y)+Y+J,0,0,1),this}scale($,J){return this.premultiply(L7.makeScale($,J)),this}rotate($){return this.premultiply(L7.makeRotation(-$)),this}translate($,J){return this.premultiply(L7.makeTranslation($,J)),this}makeTranslation($,J){if($.isVector2)this.set(1,0,$.x,0,1,$.y,0,0,1);else this.set(1,0,$,0,1,J,0,0,1);return this}makeRotation($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,Q,J,0,0,0,1),this}makeScale($,J){return this.set($,0,0,0,J,0,0,0,1),this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<9;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<9;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$}clone(){return new this.constructor().fromArray(this.elements)}}var L7=new f0;function H2($){for(let J=$.length-1;J>=0;--J)if($[J]>=65535)return!0;return!1}function T8($){return document.createElementNS("http://www.w3.org/1999/xhtml",$)}function FZ(){let $=T8("canvas");return $.style.display="block",$}var n$={};function w8($){if($ in n$)return;n$[$]=!0,console.warn($)}function VZ($,J,Q){return new Promise(function(Z,K){function X(){switch($.clientWaitSync(J,$.SYNC_FLUSH_COMMANDS_BIT,0)){case $.WAIT_FAILED:K();break;case $.TIMEOUT_EXPIRED:setTimeout(X,Q);break;default:Z()}}setTimeout(X,Q)})}function DZ($){let J=$.elements;J[2]=0.5*J[2]+0.5*J[3],J[6]=0.5*J[6]+0.5*J[7],J[10]=0.5*J[10]+0.5*J[11],J[14]=0.5*J[14]+0.5*J[15]}function MZ($){let J=$.elements;if(J[11]===-1)J[10]=-J[10]-1,J[14]=-J[14];else J[10]=-J[10],J[14]=-J[14]+1}var i0={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,J,Q){if(this.enabled===!1||J===Q||!J||!Q)return $;if(this.spaces[J].transfer==="srgb")$.r=b5($.r),$.g=b5($.g),$.b=b5($.b);if(this.spaces[J].primaries!==this.spaces[Q].primaries)$.applyMatrix3(this.spaces[J].toXYZ),$.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")$.r=m6($.r),$.g=m6($.g),$.b=m6($.b);return $},fromWorkingColorSpace:function($,J){return this.convert($,this.workingColorSpace,J)},toWorkingColorSpace:function($,J){return this.convert($,J,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,J=this.workingColorSpace){return $.fromArray(this.spaces[J].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,J,Q){return $.copy(this.spaces[J].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}};function b5($){return $<0.04045?$*0.0773993808:Math.pow($*0.9478672986+0.0521327014,2.4)}function m6($){return $<0.0031308?$*12.92:1.055*Math.pow($,0.41666)-0.055}var i$=[0.64,0.33,0.3,0.6,0.15,0.06],o$=[0.2126,0.7152,0.0722],s$=[0.3127,0.329],a$=new f0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),r$=new f0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);i0.define({["srgb-linear"]:{primaries:i$,whitePoint:s$,transfer:"linear",toXYZ:a$,fromXYZ:r$,luminanceCoefficients:o$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:i$,whitePoint:s$,transfer:"srgb",toXYZ:a$,fromXYZ:r$,luminanceCoefficients:o$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var k6;class U2{static getDataURL($){if(/^data:/i.test($.src))return $.src;if(typeof HTMLCanvasElement>"u")return $.src;let J;if($ instanceof HTMLCanvasElement)J=$;else{if(k6===void 0)k6=T8("canvas");k6.width=$.width,k6.height=$.height;let Q=k6.getContext("2d");if($ instanceof ImageData)Q.putImageData($,0,0);else Q.drawImage($,0,0,$.width,$.height);J=k6}if(J.width>2048||J.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",$),J.toDataURL("image/jpeg",0.6);else return J.toDataURL("image/png")}static sRGBToLinear($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap){let J=T8("canvas");J.width=$.width,J.height=$.height;let Q=J.getContext("2d");Q.drawImage($,0,0,$.width,$.height);let Z=Q.getImageData(0,0,$.width,$.height),K=Z.data;for(let X=0;X<K.length;X++)K[X]=b5(K[X]/255)*255;return Q.putImageData(Z,0,0),J}else if($.data){let J=$.data.slice(0);for(let Q=0;Q<J.length;Q++)if(J instanceof Uint8Array||J instanceof Uint8ClampedArray)J[Q]=Math.floor(b5(J[Q]/255)*255);else J[Q]=b5(J[Q]);return{data:J,width:$.width,height:$.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),$}}var NZ=0;class Z9{constructor($=null){this.isSource=!0,Object.defineProperty(this,"id",{value:NZ++}),this.uuid=o6(),this.data=$,this.dataReady=!0,this.version=0}set needsUpdate($){if($===!0)this.version++}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.images[this.uuid]!==void 0)return $.images[this.uuid];let Q={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let X=0,Y=Z.length;X<Y;X++)if(Z[X].isDataTexture)K.push(k7(Z[X].image));else K.push(k7(Z[X]))}else K=k7(Z);Q.url=K}if(!J)$.images[this.uuid]=Q;return Q}}function k7($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap)return U2.getDataURL($);else if($.data)return{data:Array.from($.data),width:$.width,height:$.height,type:$.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var zZ=0;class x1 extends J6{constructor($=x1.DEFAULT_IMAGE,J=x1.DEFAULT_MAPPING,Q=1001,Z=1001,K=1006,X=1008,Y=1023,W=1009,q=x1.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zZ++}),this.uuid=o6(),this.name="",this.source=new Z9($),this.mipmaps=[],this.mapping=J,this.channel=0,this.wrapS=Q,this.wrapT=Z,this.magFilter=K,this.minFilter=X,this.anisotropy=q,this.format=Y,this.internalFormat=null,this.type=W,this.offset=new N0(0,0),this.repeat=new N0(1,1),this.center=new N0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new f0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image($=null){this.source.data=$}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy($){return this.name=$.name,this.source=$.source,this.mipmaps=$.mipmaps.slice(0),this.mapping=$.mapping,this.channel=$.channel,this.wrapS=$.wrapS,this.wrapT=$.wrapT,this.magFilter=$.magFilter,this.minFilter=$.minFilter,this.anisotropy=$.anisotropy,this.format=$.format,this.internalFormat=$.internalFormat,this.type=$.type,this.offset.copy($.offset),this.repeat.copy($.repeat),this.center.copy($.center),this.rotation=$.rotation,this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrix.copy($.matrix),this.generateMipmaps=$.generateMipmaps,this.premultiplyAlpha=$.premultiplyAlpha,this.flipY=$.flipY,this.unpackAlignment=$.unpackAlignment,this.colorSpace=$.colorSpace,this.userData=JSON.parse(JSON.stringify($.userData)),this.needsUpdate=!0,this}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.textures[this.uuid]!==void 0)return $.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON($).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!J)$.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv($){if(this.mapping!==300)return $;if($.applyMatrix3(this.matrix),$.x<0||$.x>1)switch(this.wrapS){case 1000:$.x=$.x-Math.floor($.x);break;case 1001:$.x=$.x<0?0:1;break;case 1002:if(Math.abs(Math.floor($.x)%2)===1)$.x=Math.ceil($.x)-$.x;else $.x=$.x-Math.floor($.x);break}if($.y<0||$.y>1)switch(this.wrapT){case 1000:$.y=$.y-Math.floor($.y);break;case 1001:$.y=$.y<0?0:1;break;case 1002:if(Math.abs(Math.floor($.y)%2)===1)$.y=Math.ceil($.y)-$.y;else $.y=$.y-Math.floor($.y);break}if(this.flipY)$.y=1-$.y;return $}set needsUpdate($){if($===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate($){if($===!0)this.pmremVersion++}}x1.DEFAULT_IMAGE=null;x1.DEFAULT_MAPPING=300;x1.DEFAULT_ANISOTROPY=1;class s0{constructor($=0,J=0,Q=0,Z=1){s0.prototype.isVector4=!0,this.x=$,this.y=J,this.z=Q,this.w=Z}get width(){return this.z}set width($){this.z=$}get height(){return this.w}set height($){this.w=$}set($,J,Q,Z){return this.x=$,this.y=J,this.z=Q,this.w=Z,this}setScalar($){return this.x=$,this.y=$,this.z=$,this.w=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setW($){return this.w=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;case 3:this.w=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this.w=$.w!==void 0?$.w:1,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this.w+=$.w,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this.w+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this.w=$.w+J.w,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this.w+=$.w*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this.w-=$.w,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this.w-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this.w=$.w-J.w,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this.w*=$.w,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this.w*=$,this}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,K=this.w,X=$.elements;return this.x=X[0]*J+X[4]*Q+X[8]*Z+X[12]*K,this.y=X[1]*J+X[5]*Q+X[9]*Z+X[13]*K,this.z=X[2]*J+X[6]*Q+X[10]*Z+X[14]*K,this.w=X[3]*J+X[7]*Q+X[11]*Z+X[15]*K,this}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this.w/=$.w,this}divideScalar($){return this.multiplyScalar(1/$)}setAxisAngleFromQuaternion($){this.w=2*Math.acos($.w);let J=Math.sqrt(1-$.w*$.w);if(J<0.0001)this.x=1,this.y=0,this.z=0;else this.x=$.x/J,this.y=$.y/J,this.z=$.z/J;return this}setAxisAngleFromRotationMatrix($){let J,Q,Z,K,X=0.01,Y=0.1,W=$.elements,q=W[0],H=W[4],G=W[8],U=W[1],F=W[5],D=W[9],N=W[2],z=W[6],M=W[10];if(Math.abs(H-U)<0.01&&Math.abs(G-N)<0.01&&Math.abs(D-z)<0.01){if(Math.abs(H+U)<0.1&&Math.abs(G+N)<0.1&&Math.abs(D+z)<0.1&&Math.abs(q+F+M-3)<0.1)return this.set(1,0,0,0),this;J=Math.PI;let O=(q+1)/2,R=(F+1)/2,L=(M+1)/2,I=(H+U)/4,k=(G+N)/4,A=(D+z)/4;if(O>R&&O>L)if(O<0.01)Q=0,Z=0.707106781,K=0.707106781;else Q=Math.sqrt(O),Z=I/Q,K=k/Q;else if(R>L)if(R<0.01)Q=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(R),Q=I/Z,K=A/Z;else if(L<0.01)Q=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(L),Q=k/K,Z=A/K;return this.set(Q,Z,K,J),this}let V=Math.sqrt((z-D)*(z-D)+(G-N)*(G-N)+(U-H)*(U-H));if(Math.abs(V)<0.001)V=1;return this.x=(z-D)/V,this.y=(G-N)/V,this.z=(U-H)/V,this.w=Math.acos((q+F+M-1)/2),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this.w=J[15],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this.w=Math.min(this.w,$.w),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this.w=Math.max(this.w,$.w),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this.w=Math.max($.w,Math.min(J.w,this.w)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this.w=Math.max($,Math.min(J,this.w)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z+this.w*$.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this.w+=($.w-this.w)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this.w=$.w+(J.w-$.w)*Q,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z&&$.w===this.w}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this.w=$[J+3],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$[J+3]=this.w,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this.w=$.getW(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F2 extends J6{constructor($=1,J=1,Q={}){super();this.isRenderTarget=!0,this.width=$,this.height=J,this.depth=1,this.scissor=new s0(0,0,$,J),this.scissorTest=!1,this.viewport=new s0(0,0,$,J);let Z={width:$,height:J,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let K=new x1(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);K.flipY=!1,K.generateMipmaps=Q.generateMipmaps,K.internalFormat=Q.internalFormat,this.textures=[];let X=Q.count;for(let Y=0;Y<X;Y++)this.textures[Y]=K.clone(),this.textures[Y].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture($){this.textures[0]=$}setSize($,J,Q=1){if(this.width!==$||this.height!==J||this.depth!==Q){this.width=$,this.height=J,this.depth=Q;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=$,this.textures[Z].image.height=J,this.textures[Z].image.depth=Q;this.dispose()}this.viewport.set(0,0,$,J),this.scissor.set(0,0,$,J)}clone(){return new this.constructor().copy(this)}copy($){this.width=$.width,this.height=$.height,this.depth=$.depth,this.scissor.copy($.scissor),this.scissorTest=$.scissorTest,this.viewport.copy($.viewport),this.textures.length=0;for(let Q=0,Z=$.textures.length;Q<Z;Q++)this.textures[Q]=$.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let J=Object.assign({},$.texture.image);if(this.texture.source=new Z9(J),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,$.depthTexture!==null)this.depthTexture=$.depthTexture.clone();return this.samples=$.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class f1 extends F2{constructor($=1,J=1,Q={}){super($,J,Q);this.isWebGLRenderTarget=!0}}class K9 extends x1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate($){this.layerUpdates.add($)}clearLayerUpdates(){this.layerUpdates.clear()}}class V2 extends x1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class L5{constructor($=0,J=0,Q=0,Z=1){this.isQuaternion=!0,this._x=$,this._y=J,this._z=Q,this._w=Z}static slerpFlat($,J,Q,Z,K,X,Y){let W=Q[Z+0],q=Q[Z+1],H=Q[Z+2],G=Q[Z+3],U=K[X+0],F=K[X+1],D=K[X+2],N=K[X+3];if(Y===0){$[J+0]=W,$[J+1]=q,$[J+2]=H,$[J+3]=G;return}if(Y===1){$[J+0]=U,$[J+1]=F,$[J+2]=D,$[J+3]=N;return}if(G!==N||W!==U||q!==F||H!==D){let z=1-Y,M=W*U+q*F+H*D+G*N,V=M>=0?1:-1,O=1-M*M;if(O>Number.EPSILON){let L=Math.sqrt(O),I=Math.atan2(L,M*V);z=Math.sin(z*I)/L,Y=Math.sin(Y*I)/L}let R=Y*V;if(W=W*z+U*R,q=q*z+F*R,H=H*z+D*R,G=G*z+N*R,z===1-Y){let L=1/Math.sqrt(W*W+q*q+H*H+G*G);W*=L,q*=L,H*=L,G*=L}}$[J]=W,$[J+1]=q,$[J+2]=H,$[J+3]=G}static multiplyQuaternionsFlat($,J,Q,Z,K,X){let Y=Q[Z],W=Q[Z+1],q=Q[Z+2],H=Q[Z+3],G=K[X],U=K[X+1],F=K[X+2],D=K[X+3];return $[J]=Y*D+H*G+W*F-q*U,$[J+1]=W*D+H*U+q*G-Y*F,$[J+2]=q*D+H*F+Y*U-W*G,$[J+3]=H*D-Y*G-W*U-q*F,$}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get w(){return this._w}set w($){this._w=$,this._onChangeCallback()}set($,J,Q,Z){return this._x=$,this._y=J,this._z=Q,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy($){return this._x=$.x,this._y=$.y,this._z=$.z,this._w=$.w,this._onChangeCallback(),this}setFromEuler($,J=!0){let{_x:Q,_y:Z,_z:K,_order:X}=$,Y=Math.cos,W=Math.sin,q=Y(Q/2),H=Y(Z/2),G=Y(K/2),U=W(Q/2),F=W(Z/2),D=W(K/2);switch(X){case"XYZ":this._x=U*H*G+q*F*D,this._y=q*F*G-U*H*D,this._z=q*H*D+U*F*G,this._w=q*H*G-U*F*D;break;case"YXZ":this._x=U*H*G+q*F*D,this._y=q*F*G-U*H*D,this._z=q*H*D-U*F*G,this._w=q*H*G+U*F*D;break;case"ZXY":this._x=U*H*G-q*F*D,this._y=q*F*G+U*H*D,this._z=q*H*D+U*F*G,this._w=q*H*G-U*F*D;break;case"ZYX":this._x=U*H*G-q*F*D,this._y=q*F*G+U*H*D,this._z=q*H*D-U*F*G,this._w=q*H*G+U*F*D;break;case"YZX":this._x=U*H*G+q*F*D,this._y=q*F*G+U*H*D,this._z=q*H*D-U*F*G,this._w=q*H*G-U*F*D;break;case"XZY":this._x=U*H*G-q*F*D,this._y=q*F*G-U*H*D,this._z=q*H*D+U*F*G,this._w=q*H*G+U*F*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+X)}if(J===!0)this._onChangeCallback();return this}setFromAxisAngle($,J){let Q=J/2,Z=Math.sin(Q);return this._x=$.x*Z,this._y=$.y*Z,this._z=$.z*Z,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix($){let J=$.elements,Q=J[0],Z=J[4],K=J[8],X=J[1],Y=J[5],W=J[9],q=J[2],H=J[6],G=J[10],U=Q+Y+G;if(U>0){let F=0.5/Math.sqrt(U+1);this._w=0.25/F,this._x=(H-W)*F,this._y=(K-q)*F,this._z=(X-Z)*F}else if(Q>Y&&Q>G){let F=2*Math.sqrt(1+Q-Y-G);this._w=(H-W)/F,this._x=0.25*F,this._y=(Z+X)/F,this._z=(K+q)/F}else if(Y>G){let F=2*Math.sqrt(1+Y-Q-G);this._w=(K-q)/F,this._x=(Z+X)/F,this._y=0.25*F,this._z=(W+H)/F}else{let F=2*Math.sqrt(1+G-Q-Y);this._w=(X-Z)/F,this._x=(K+q)/F,this._y=(W+H)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors($,J){let Q=$.dot(J)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs($.x)>Math.abs($.z))this._x=-$.y,this._y=$.x,this._z=0,this._w=Q;else this._x=0,this._y=-$.z,this._z=$.y,this._w=Q;else this._x=$.y*J.z-$.z*J.y,this._y=$.z*J.x-$.x*J.z,this._z=$.x*J.y-$.y*J.x,this._w=Q;return this.normalize()}angleTo($){return 2*Math.acos(Math.abs(I1(this.dot($),-1,1)))}rotateTowards($,J){let Q=this.angleTo($);if(Q===0)return this;let Z=Math.min(1,J/Q);return this.slerp($,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot($){return this._x*$._x+this._y*$._y+this._z*$._z+this._w*$._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let $=this.length();if($===0)this._x=0,this._y=0,this._z=0,this._w=1;else $=1/$,this._x=this._x*$,this._y=this._y*$,this._z=this._z*$,this._w=this._w*$;return this._onChangeCallback(),this}multiply($){return this.multiplyQuaternions(this,$)}premultiply($){return this.multiplyQuaternions($,this)}multiplyQuaternions($,J){let{_x:Q,_y:Z,_z:K,_w:X}=$,Y=J._x,W=J._y,q=J._z,H=J._w;return this._x=Q*H+X*Y+Z*q-K*W,this._y=Z*H+X*W+K*Y-Q*q,this._z=K*H+X*q+Q*W-Z*Y,this._w=X*H-Q*Y-Z*W-K*q,this._onChangeCallback(),this}slerp($,J){if(J===0)return this;if(J===1)return this.copy($);let Q=this._x,Z=this._y,K=this._z,X=this._w,Y=X*$._w+Q*$._x+Z*$._y+K*$._z;if(Y<0)this._w=-$._w,this._x=-$._x,this._y=-$._y,this._z=-$._z,Y=-Y;else this.copy($);if(Y>=1)return this._w=X,this._x=Q,this._y=Z,this._z=K,this;let W=1-Y*Y;if(W<=Number.EPSILON){let F=1-J;return this._w=F*X+J*this._w,this._x=F*Q+J*this._x,this._y=F*Z+J*this._y,this._z=F*K+J*this._z,this.normalize(),this}let q=Math.sqrt(W),H=Math.atan2(q,Y),G=Math.sin((1-J)*H)/q,U=Math.sin(J*H)/q;return this._w=X*G+this._w*U,this._x=Q*G+this._x*U,this._y=Z*G+this._y*U,this._z=K*G+this._z*U,this._onChangeCallback(),this}slerpQuaternions($,J,Q){return this.copy($).slerp(J,Q)}random(){let $=2*Math.PI*Math.random(),J=2*Math.PI*Math.random(),Q=Math.random(),Z=Math.sqrt(1-Q),K=Math.sqrt(Q);return this.set(Z*Math.sin($),Z*Math.cos($),K*Math.sin(J),K*Math.cos(J))}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._w===this._w}fromArray($,J=0){return this._x=$[J],this._y=$[J+1],this._z=$[J+2],this._w=$[J+3],this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._w,$}fromBufferAttribute($,J){return this._x=$.getX(J),this._y=$.getY(J),this._z=$.getZ(J),this._w=$.getW(J),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor($=0,J=0,Q=0){C.prototype.isVector3=!0,this.x=$,this.y=J,this.z=Q}set($,J,Q){if(Q===void 0)Q=this.z;return this.x=$,this.y=J,this.z=Q,this}setScalar($){return this.x=$,this.y=$,this.z=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this}multiplyVectors($,J){return this.x=$.x*J.x,this.y=$.y*J.y,this.z=$.z*J.z,this}applyEuler($){return this.applyQuaternion(t$.setFromEuler($))}applyAxisAngle($,J){return this.applyQuaternion(t$.setFromAxisAngle($,J))}applyMatrix3($){let J=this.x,Q=this.y,Z=this.z,K=$.elements;return this.x=K[0]*J+K[3]*Q+K[6]*Z,this.y=K[1]*J+K[4]*Q+K[7]*Z,this.z=K[2]*J+K[5]*Q+K[8]*Z,this}applyNormalMatrix($){return this.applyMatrix3($).normalize()}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,K=$.elements,X=1/(K[3]*J+K[7]*Q+K[11]*Z+K[15]);return this.x=(K[0]*J+K[4]*Q+K[8]*Z+K[12])*X,this.y=(K[1]*J+K[5]*Q+K[9]*Z+K[13])*X,this.z=(K[2]*J+K[6]*Q+K[10]*Z+K[14])*X,this}applyQuaternion($){let J=this.x,Q=this.y,Z=this.z,K=$.x,X=$.y,Y=$.z,W=$.w,q=2*(X*Z-Y*Q),H=2*(Y*J-K*Z),G=2*(K*Q-X*J);return this.x=J+W*q+X*G-Y*H,this.y=Q+W*H+Y*q-K*G,this.z=Z+W*G+K*H-X*q,this}project($){return this.applyMatrix4($.matrixWorldInverse).applyMatrix4($.projectionMatrix)}unproject($){return this.applyMatrix4($.projectionMatrixInverse).applyMatrix4($.matrixWorld)}transformDirection($){let J=this.x,Q=this.y,Z=this.z,K=$.elements;return this.x=K[0]*J+K[4]*Q+K[8]*Z,this.y=K[1]*J+K[5]*Q+K[9]*Z,this.z=K[2]*J+K[6]*Q+K[10]*Z,this.normalize()}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this}divideScalar($){return this.multiplyScalar(1/$)}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this}cross($){return this.crossVectors(this,$)}crossVectors($,J){let{x:Q,y:Z,z:K}=$,X=J.x,Y=J.y,W=J.z;return this.x=Z*W-K*Y,this.y=K*X-Q*W,this.z=Q*Y-Z*X,this}projectOnVector($){let J=$.lengthSq();if(J===0)return this.set(0,0,0);let Q=$.dot(this)/J;return this.copy($).multiplyScalar(Q)}projectOnPlane($){return A7.copy(this).projectOnVector($),this.sub(A7)}reflect($){return this.sub(A7.copy($).multiplyScalar(2*this.dot($)))}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(I1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y,Z=this.z-$.z;return J*J+Q*Q+Z*Z}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)+Math.abs(this.z-$.z)}setFromSpherical($){return this.setFromSphericalCoords($.radius,$.phi,$.theta)}setFromSphericalCoords($,J,Q){let Z=Math.sin(J)*$;return this.x=Z*Math.sin(Q),this.y=Math.cos(J)*$,this.z=Z*Math.cos(Q),this}setFromCylindrical($){return this.setFromCylindricalCoords($.radius,$.theta,$.y)}setFromCylindricalCoords($,J,Q){return this.x=$*Math.sin(J),this.y=Q,this.z=$*Math.cos(J),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this}setFromMatrixScale($){let J=this.setFromMatrixColumn($,0).length(),Q=this.setFromMatrixColumn($,1).length(),Z=this.setFromMatrixColumn($,2).length();return this.x=J,this.y=Q,this.z=Z,this}setFromMatrixColumn($,J){return this.fromArray($.elements,J*4)}setFromMatrix3Column($,J){return this.fromArray($.elements,J*3)}setFromEuler($){return this.x=$._x,this.y=$._y,this.z=$._z,this}setFromColor($){return this.x=$.r,this.y=$.g,this.z=$.b,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let $=Math.random()*Math.PI*2,J=Math.random()*2-1,Q=Math.sqrt(1-J*J);return this.x=Q*Math.cos($),this.y=J,this.z=Q*Math.sin($),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var A7=new C,t$=new L5;class Q6{constructor($=new C(1/0,1/0,1/0),J=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=$,this.max=J}set($,J){return this.min.copy($),this.max.copy(J),this}setFromArray($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J+=3)this.expandByPoint(F5.fromArray($,J));return this}setFromBufferAttribute($){this.makeEmpty();for(let J=0,Q=$.count;J<Q;J++)this.expandByPoint(F5.fromBufferAttribute($,J));return this}setFromPoints($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J++)this.expandByPoint($[J]);return this}setFromCenterAndSize($,J){let Q=F5.copy(J).multiplyScalar(0.5);return this.min.copy($).sub(Q),this.max.copy($).add(Q),this}setFromObject($,J=!1){return this.makeEmpty(),this.expandByObject($,J)}clone(){return new this.constructor().copy(this)}copy($){return this.min.copy($.min),this.max.copy($.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter($){return this.isEmpty()?$.set(0,0,0):$.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize($){return this.isEmpty()?$.set(0,0,0):$.subVectors(this.max,this.min)}expandByPoint($){return this.min.min($),this.max.max($),this}expandByVector($){return this.min.sub($),this.max.add($),this}expandByScalar($){return this.min.addScalar(-$),this.max.addScalar($),this}expandByObject($,J=!1){$.updateWorldMatrix(!1,!1);let Q=$.geometry;if(Q!==void 0){let K=Q.getAttribute("position");if(J===!0&&K!==void 0&&$.isInstancedMesh!==!0)for(let X=0,Y=K.count;X<Y;X++){if($.isMesh===!0)$.getVertexPosition(X,F5);else F5.fromBufferAttribute(K,X);F5.applyMatrix4($.matrixWorld),this.expandByPoint(F5)}else{if($.boundingBox!==void 0){if($.boundingBox===null)$.computeBoundingBox();X4.copy($.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();X4.copy(Q.boundingBox)}X4.applyMatrix4($.matrixWorld),this.union(X4)}}let Z=$.children;for(let K=0,X=Z.length;K<X;K++)this.expandByObject(Z[K],J);return this}containsPoint($){return $.x>=this.min.x&&$.x<=this.max.x&&$.y>=this.min.y&&$.y<=this.max.y&&$.z>=this.min.z&&$.z<=this.max.z}containsBox($){return this.min.x<=$.min.x&&$.max.x<=this.max.x&&this.min.y<=$.min.y&&$.max.y<=this.max.y&&this.min.z<=$.min.z&&$.max.z<=this.max.z}getParameter($,J){return J.set(($.x-this.min.x)/(this.max.x-this.min.x),($.y-this.min.y)/(this.max.y-this.min.y),($.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox($){return $.max.x>=this.min.x&&$.min.x<=this.max.x&&$.max.y>=this.min.y&&$.min.y<=this.max.y&&$.max.z>=this.min.z&&$.min.z<=this.max.z}intersectsSphere($){return this.clampPoint($.center,F5),F5.distanceToSquared($.center)<=$.radius*$.radius}intersectsPlane($){let J,Q;if($.normal.x>0)J=$.normal.x*this.min.x,Q=$.normal.x*this.max.x;else J=$.normal.x*this.max.x,Q=$.normal.x*this.min.x;if($.normal.y>0)J+=$.normal.y*this.min.y,Q+=$.normal.y*this.max.y;else J+=$.normal.y*this.max.y,Q+=$.normal.y*this.min.y;if($.normal.z>0)J+=$.normal.z*this.min.z,Q+=$.normal.z*this.max.z;else J+=$.normal.z*this.max.z,Q+=$.normal.z*this.min.z;return J<=-$.constant&&Q>=-$.constant}intersectsTriangle($){if(this.isEmpty())return!1;this.getCenter(D8),W4.subVectors(this.max,D8),A6.subVectors($.a,D8),T6.subVectors($.b,D8),P6.subVectors($.c,D8),o5.subVectors(T6,A6),s5.subVectors(P6,T6),G6.subVectors(A6,P6);let J=[0,-o5.z,o5.y,0,-s5.z,s5.y,0,-G6.z,G6.y,o5.z,0,-o5.x,s5.z,0,-s5.x,G6.z,0,-G6.x,-o5.y,o5.x,0,-s5.y,s5.x,0,-G6.y,G6.x,0];if(!T7(J,A6,T6,P6,W4))return!1;if(J=[1,0,0,0,1,0,0,0,1],!T7(J,A6,T6,P6,W4))return!1;return Y4.crossVectors(o5,s5),J=[Y4.x,Y4.y,Y4.z],T7(J,A6,T6,P6,W4)}clampPoint($,J){return J.copy($).clamp(this.min,this.max)}distanceToPoint($){return this.clampPoint($,F5).distanceTo($)}getBoundingSphere($){if(this.isEmpty())$.makeEmpty();else this.getCenter($.center),$.radius=this.getSize(F5).length()*0.5;return $}intersect($){if(this.min.max($.min),this.max.min($.max),this.isEmpty())this.makeEmpty();return this}union($){return this.min.min($.min),this.max.max($.max),this}applyMatrix4($){if(this.isEmpty())return this;return x5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4($),x5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4($),x5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4($),x5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4($),x5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4($),x5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4($),x5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4($),x5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4($),this.setFromPoints(x5),this}translate($){return this.min.add($),this.max.add($),this}equals($){return $.min.equals(this.min)&&$.max.equals(this.max)}}var x5=[new C,new C,new C,new C,new C,new C,new C,new C],F5=new C,X4=new Q6,A6=new C,T6=new C,P6=new C,o5=new C,s5=new C,G6=new C,D8=new C,W4=new C,Y4=new C,H6=new C;function T7($,J,Q,Z,K){for(let X=0,Y=$.length-3;X<=Y;X+=3){H6.fromArray($,X);let W=K.x*Math.abs(H6.x)+K.y*Math.abs(H6.y)+K.z*Math.abs(H6.z),q=J.dot(H6),H=Q.dot(H6),G=Z.dot(H6);if(Math.max(-Math.max(q,H,G),Math.min(q,H,G))>W)return!1}return!0}var RZ=new Q6,M8=new C,P7=new C;class N5{constructor($=new C,J=-1){this.isSphere=!0,this.center=$,this.radius=J}set($,J){return this.center.copy($),this.radius=J,this}setFromPoints($,J){let Q=this.center;if(J!==void 0)Q.copy(J);else RZ.setFromPoints($).getCenter(Q);let Z=0;for(let K=0,X=$.length;K<X;K++)Z=Math.max(Z,Q.distanceToSquared($[K]));return this.radius=Math.sqrt(Z),this}copy($){return this.center.copy($.center),this.radius=$.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint($){return $.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint($){return $.distanceTo(this.center)-this.radius}intersectsSphere($){let J=this.radius+$.radius;return $.center.distanceToSquared(this.center)<=J*J}intersectsBox($){return $.intersectsSphere(this)}intersectsPlane($){return Math.abs($.distanceToPoint(this.center))<=this.radius}clampPoint($,J){let Q=this.center.distanceToSquared($);if(J.copy($),Q>this.radius*this.radius)J.sub(this.center).normalize(),J.multiplyScalar(this.radius).add(this.center);return J}getBoundingBox($){if(this.isEmpty())return $.makeEmpty(),$;return $.set(this.center,this.center),$.expandByScalar(this.radius),$}applyMatrix4($){return this.center.applyMatrix4($),this.radius=this.radius*$.getMaxScaleOnAxis(),this}translate($){return this.center.add($),this}expandByPoint($){if(this.isEmpty())return this.center.copy($),this.radius=0,this;M8.subVectors($,this.center);let J=M8.lengthSq();if(J>this.radius*this.radius){let Q=Math.sqrt(J),Z=(Q-this.radius)*0.5;this.center.addScaledVector(M8,Z/Q),this.radius+=Z}return this}union($){if($.isEmpty())return this;if(this.isEmpty())return this.copy($),this;if(this.center.equals($.center)===!0)this.radius=Math.max(this.radius,$.radius);else P7.subVectors($.center,this.center).setLength($.radius),this.expandByPoint(M8.copy($.center).add(P7)),this.expandByPoint(M8.copy($.center).sub(P7));return this}equals($){return $.center.equals(this.center)&&$.radius===this.radius}clone(){return new this.constructor().copy(this)}}var y5=new C,I7=new C,q4=new C,a5=new C,S7=new C,G4=new C,x7=new C;class s6{constructor($=new C,J=new C(0,0,-1)){this.origin=$,this.direction=J}set($,J){return this.origin.copy($),this.direction.copy(J),this}copy($){return this.origin.copy($.origin),this.direction.copy($.direction),this}at($,J){return J.copy(this.origin).addScaledVector(this.direction,$)}lookAt($){return this.direction.copy($).sub(this.origin).normalize(),this}recast($){return this.origin.copy(this.at($,y5)),this}closestPointToPoint($,J){J.subVectors($,this.origin);let Q=J.dot(this.direction);if(Q<0)return J.copy(this.origin);return J.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint($){return Math.sqrt(this.distanceSqToPoint($))}distanceSqToPoint($){let J=y5.subVectors($,this.origin).dot(this.direction);if(J<0)return this.origin.distanceToSquared($);return y5.copy(this.origin).addScaledVector(this.direction,J),y5.distanceToSquared($)}distanceSqToSegment($,J,Q,Z){I7.copy($).add(J).multiplyScalar(0.5),q4.copy(J).sub($).normalize(),a5.copy(this.origin).sub(I7);let K=$.distanceTo(J)*0.5,X=-this.direction.dot(q4),Y=a5.dot(this.direction),W=-a5.dot(q4),q=a5.lengthSq(),H=Math.abs(1-X*X),G,U,F,D;if(H>0)if(G=X*W-Y,U=X*Y-W,D=K*H,G>=0)if(U>=-D)if(U<=D){let N=1/H;G*=N,U*=N,F=G*(G+X*U+2*Y)+U*(X*G+U+2*W)+q}else U=K,G=Math.max(0,-(X*U+Y)),F=-G*G+U*(U+2*W)+q;else U=-K,G=Math.max(0,-(X*U+Y)),F=-G*G+U*(U+2*W)+q;else if(U<=-D)G=Math.max(0,-(-X*K+Y)),U=G>0?-K:Math.min(Math.max(-K,-W),K),F=-G*G+U*(U+2*W)+q;else if(U<=D)G=0,U=Math.min(Math.max(-K,-W),K),F=U*(U+2*W)+q;else G=Math.max(0,-(X*K+Y)),U=G>0?K:Math.min(Math.max(-K,-W),K),F=-G*G+U*(U+2*W)+q;else U=X>0?-K:K,G=Math.max(0,-(X*U+Y)),F=-G*G+U*(U+2*W)+q;if(Q)Q.copy(this.origin).addScaledVector(this.direction,G);if(Z)Z.copy(I7).addScaledVector(q4,U);return F}intersectSphere($,J){y5.subVectors($.center,this.origin);let Q=y5.dot(this.direction),Z=y5.dot(y5)-Q*Q,K=$.radius*$.radius;if(Z>K)return null;let X=Math.sqrt(K-Z),Y=Q-X,W=Q+X;if(W<0)return null;if(Y<0)return this.at(W,J);return this.at(Y,J)}intersectsSphere($){return this.distanceSqToPoint($.center)<=$.radius*$.radius}distanceToPlane($){let J=$.normal.dot(this.direction);if(J===0){if($.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot($.normal)+$.constant)/J;return Q>=0?Q:null}intersectPlane($,J){let Q=this.distanceToPlane($);if(Q===null)return null;return this.at(Q,J)}intersectsPlane($){let J=$.distanceToPoint(this.origin);if(J===0)return!0;if($.normal.dot(this.direction)*J<0)return!0;return!1}intersectBox($,J){let Q,Z,K,X,Y,W,q=1/this.direction.x,H=1/this.direction.y,G=1/this.direction.z,U=this.origin;if(q>=0)Q=($.min.x-U.x)*q,Z=($.max.x-U.x)*q;else Q=($.max.x-U.x)*q,Z=($.min.x-U.x)*q;if(H>=0)K=($.min.y-U.y)*H,X=($.max.y-U.y)*H;else K=($.max.y-U.y)*H,X=($.min.y-U.y)*H;if(Q>X||K>Z)return null;if(K>Q||isNaN(Q))Q=K;if(X<Z||isNaN(Z))Z=X;if(G>=0)Y=($.min.z-U.z)*G,W=($.max.z-U.z)*G;else Y=($.max.z-U.z)*G,W=($.min.z-U.z)*G;if(Q>W||Y>Z)return null;if(Y>Q||Q!==Q)Q=Y;if(W<Z||Z!==Z)Z=W;if(Z<0)return null;return this.at(Q>=0?Q:Z,J)}intersectsBox($){return this.intersectBox($,y5)!==null}intersectTriangle($,J,Q,Z,K){S7.subVectors(J,$),G4.subVectors(Q,$),x7.crossVectors(S7,G4);let X=this.direction.dot(x7),Y;if(X>0){if(Z)return null;Y=1}else if(X<0)Y=-1,X=-X;else return null;a5.subVectors(this.origin,$);let W=Y*this.direction.dot(G4.crossVectors(a5,G4));if(W<0)return null;let q=Y*this.direction.dot(S7.cross(a5));if(q<0)return null;if(W+q>X)return null;let H=-Y*a5.dot(x7);if(H<0)return null;return this.at(H/X,K)}applyMatrix4($){return this.origin.applyMatrix4($),this.direction.transformDirection($),this}equals($){return $.origin.equals(this.origin)&&$.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class g0{constructor($,J,Q,Z,K,X,Y,W,q,H,G,U,F,D,N,z){if(g0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],$!==void 0)this.set($,J,Q,Z,K,X,Y,W,q,H,G,U,F,D,N,z)}set($,J,Q,Z,K,X,Y,W,q,H,G,U,F,D,N,z){let M=this.elements;return M[0]=$,M[4]=J,M[8]=Q,M[12]=Z,M[1]=K,M[5]=X,M[9]=Y,M[13]=W,M[2]=q,M[6]=H,M[10]=G,M[14]=U,M[3]=F,M[7]=D,M[11]=N,M[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new g0().fromArray(this.elements)}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],J[9]=Q[9],J[10]=Q[10],J[11]=Q[11],J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],J[15]=Q[15],this}copyPosition($){let J=this.elements,Q=$.elements;return J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],this}setFromMatrix3($){let J=$.elements;return this.set(J[0],J[3],J[6],0,J[1],J[4],J[7],0,J[2],J[5],J[8],0,0,0,0,1),this}extractBasis($,J,Q){return $.setFromMatrixColumn(this,0),J.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis($,J,Q){return this.set($.x,J.x,Q.x,0,$.y,J.y,Q.y,0,$.z,J.z,Q.z,0,0,0,0,1),this}extractRotation($){let J=this.elements,Q=$.elements,Z=1/I6.setFromMatrixColumn($,0).length(),K=1/I6.setFromMatrixColumn($,1).length(),X=1/I6.setFromMatrixColumn($,2).length();return J[0]=Q[0]*Z,J[1]=Q[1]*Z,J[2]=Q[2]*Z,J[3]=0,J[4]=Q[4]*K,J[5]=Q[5]*K,J[6]=Q[6]*K,J[7]=0,J[8]=Q[8]*X,J[9]=Q[9]*X,J[10]=Q[10]*X,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromEuler($){let J=this.elements,Q=$.x,Z=$.y,K=$.z,X=Math.cos(Q),Y=Math.sin(Q),W=Math.cos(Z),q=Math.sin(Z),H=Math.cos(K),G=Math.sin(K);if($.order==="XYZ"){let U=X*H,F=X*G,D=Y*H,N=Y*G;J[0]=W*H,J[4]=-W*G,J[8]=q,J[1]=F+D*q,J[5]=U-N*q,J[9]=-Y*W,J[2]=N-U*q,J[6]=D+F*q,J[10]=X*W}else if($.order==="YXZ"){let U=W*H,F=W*G,D=q*H,N=q*G;J[0]=U+N*Y,J[4]=D*Y-F,J[8]=X*q,J[1]=X*G,J[5]=X*H,J[9]=-Y,J[2]=F*Y-D,J[6]=N+U*Y,J[10]=X*W}else if($.order==="ZXY"){let U=W*H,F=W*G,D=q*H,N=q*G;J[0]=U-N*Y,J[4]=-X*G,J[8]=D+F*Y,J[1]=F+D*Y,J[5]=X*H,J[9]=N-U*Y,J[2]=-X*q,J[6]=Y,J[10]=X*W}else if($.order==="ZYX"){let U=X*H,F=X*G,D=Y*H,N=Y*G;J[0]=W*H,J[4]=D*q-F,J[8]=U*q+N,J[1]=W*G,J[5]=N*q+U,J[9]=F*q-D,J[2]=-q,J[6]=Y*W,J[10]=X*W}else if($.order==="YZX"){let U=X*W,F=X*q,D=Y*W,N=Y*q;J[0]=W*H,J[4]=N-U*G,J[8]=D*G+F,J[1]=G,J[5]=X*H,J[9]=-Y*H,J[2]=-q*H,J[6]=F*G+D,J[10]=U-N*G}else if($.order==="XZY"){let U=X*W,F=X*q,D=Y*W,N=Y*q;J[0]=W*H,J[4]=-G,J[8]=q*H,J[1]=U*G+N,J[5]=X*H,J[9]=F*G-D,J[2]=D*G-F,J[6]=Y*H,J[10]=N*G+U}return J[3]=0,J[7]=0,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromQuaternion($){return this.compose(OZ,$,BZ)}lookAt($,J,Q){let Z=this.elements;if(e1.subVectors($,J),e1.lengthSq()===0)e1.z=1;if(e1.normalize(),r5.crossVectors(Q,e1),r5.lengthSq()===0){if(Math.abs(Q.z)===1)e1.x+=0.0001;else e1.z+=0.0001;e1.normalize(),r5.crossVectors(Q,e1)}return r5.normalize(),H4.crossVectors(e1,r5),Z[0]=r5.x,Z[4]=H4.x,Z[8]=e1.x,Z[1]=r5.y,Z[5]=H4.y,Z[9]=e1.y,Z[2]=r5.z,Z[6]=H4.z,Z[10]=e1.z,this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,K=this.elements,X=Q[0],Y=Q[4],W=Q[8],q=Q[12],H=Q[1],G=Q[5],U=Q[9],F=Q[13],D=Q[2],N=Q[6],z=Q[10],M=Q[14],V=Q[3],O=Q[7],R=Q[11],L=Q[15],I=Z[0],k=Z[4],A=Z[8],f=Z[12],w=Z[1],E=Z[5],T=Z[9],h=Z[13],g=Z[2],b=Z[6],u=Z[10],c=Z[14],s=Z[3],v=Z[7],K0=Z[11],i=Z[15];return K[0]=X*I+Y*w+W*g+q*s,K[4]=X*k+Y*E+W*b+q*v,K[8]=X*A+Y*T+W*u+q*K0,K[12]=X*f+Y*h+W*c+q*i,K[1]=H*I+G*w+U*g+F*s,K[5]=H*k+G*E+U*b+F*v,K[9]=H*A+G*T+U*u+F*K0,K[13]=H*f+G*h+U*c+F*i,K[2]=D*I+N*w+z*g+M*s,K[6]=D*k+N*E+z*b+M*v,K[10]=D*A+N*T+z*u+M*K0,K[14]=D*f+N*h+z*c+M*i,K[3]=V*I+O*w+R*g+L*s,K[7]=V*k+O*E+R*b+L*v,K[11]=V*A+O*T+R*u+L*K0,K[15]=V*f+O*h+R*c+L*i,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[4]*=$,J[8]*=$,J[12]*=$,J[1]*=$,J[5]*=$,J[9]*=$,J[13]*=$,J[2]*=$,J[6]*=$,J[10]*=$,J[14]*=$,J[3]*=$,J[7]*=$,J[11]*=$,J[15]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[4],Z=$[8],K=$[12],X=$[1],Y=$[5],W=$[9],q=$[13],H=$[2],G=$[6],U=$[10],F=$[14],D=$[3],N=$[7],z=$[11],M=$[15];return D*(+K*W*G-Z*q*G-K*Y*U+Q*q*U+Z*Y*F-Q*W*F)+N*(+J*W*F-J*q*U+K*X*U-Z*X*F+Z*q*H-K*W*H)+z*(+J*q*G-J*Y*F-K*X*G+Q*X*F+K*Y*H-Q*q*H)+M*(-Z*Y*H-J*W*G+J*Y*U+Z*X*G-Q*X*U+Q*W*H)}transpose(){let $=this.elements,J;return J=$[1],$[1]=$[4],$[4]=J,J=$[2],$[2]=$[8],$[8]=J,J=$[6],$[6]=$[9],$[9]=J,J=$[3],$[3]=$[12],$[12]=J,J=$[7],$[7]=$[13],$[13]=J,J=$[11],$[11]=$[14],$[14]=J,this}setPosition($,J,Q){let Z=this.elements;if($.isVector3)Z[12]=$.x,Z[13]=$.y,Z[14]=$.z;else Z[12]=$,Z[13]=J,Z[14]=Q;return this}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],K=$[3],X=$[4],Y=$[5],W=$[6],q=$[7],H=$[8],G=$[9],U=$[10],F=$[11],D=$[12],N=$[13],z=$[14],M=$[15],V=G*z*q-N*U*q+N*W*F-Y*z*F-G*W*M+Y*U*M,O=D*U*q-H*z*q-D*W*F+X*z*F+H*W*M-X*U*M,R=H*N*q-D*G*q+D*Y*F-X*N*F-H*Y*M+X*G*M,L=D*G*W-H*N*W-D*Y*U+X*N*U+H*Y*z-X*G*z,I=J*V+Q*O+Z*R+K*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return $[0]=V*k,$[1]=(N*U*K-G*z*K-N*Z*F+Q*z*F+G*Z*M-Q*U*M)*k,$[2]=(Y*z*K-N*W*K+N*Z*q-Q*z*q-Y*Z*M+Q*W*M)*k,$[3]=(G*W*K-Y*U*K-G*Z*q+Q*U*q+Y*Z*F-Q*W*F)*k,$[4]=O*k,$[5]=(H*z*K-D*U*K+D*Z*F-J*z*F-H*Z*M+J*U*M)*k,$[6]=(D*W*K-X*z*K-D*Z*q+J*z*q+X*Z*M-J*W*M)*k,$[7]=(X*U*K-H*W*K+H*Z*q-J*U*q-X*Z*F+J*W*F)*k,$[8]=R*k,$[9]=(D*G*K-H*N*K-D*Q*F+J*N*F+H*Q*M-J*G*M)*k,$[10]=(X*N*K-D*Y*K+D*Q*q-J*N*q-X*Q*M+J*Y*M)*k,$[11]=(H*Y*K-X*G*K-H*Q*q+J*G*q+X*Q*F-J*Y*F)*k,$[12]=L*k,$[13]=(H*N*Z-D*G*Z+D*Q*U-J*N*U-H*Q*z+J*G*z)*k,$[14]=(D*Y*Z-X*N*Z-D*Q*W+J*N*W+X*Q*z-J*Y*z)*k,$[15]=(X*G*Z-H*Y*Z+H*Q*W-J*G*W-X*Q*U+J*Y*U)*k,this}scale($){let J=this.elements,Q=$.x,Z=$.y,K=$.z;return J[0]*=Q,J[4]*=Z,J[8]*=K,J[1]*=Q,J[5]*=Z,J[9]*=K,J[2]*=Q,J[6]*=Z,J[10]*=K,J[3]*=Q,J[7]*=Z,J[11]*=K,this}getMaxScaleOnAxis(){let $=this.elements,J=$[0]*$[0]+$[1]*$[1]+$[2]*$[2],Q=$[4]*$[4]+$[5]*$[5]+$[6]*$[6],Z=$[8]*$[8]+$[9]*$[9]+$[10]*$[10];return Math.sqrt(Math.max(J,Q,Z))}makeTranslation($,J,Q){if($.isVector3)this.set(1,0,0,$.x,0,1,0,$.y,0,0,1,$.z,0,0,0,1);else this.set(1,0,0,$,0,1,0,J,0,0,1,Q,0,0,0,1);return this}makeRotationX($){let J=Math.cos($),Q=Math.sin($);return this.set(1,0,0,0,0,J,-Q,0,0,Q,J,0,0,0,0,1),this}makeRotationY($){let J=Math.cos($),Q=Math.sin($);return this.set(J,0,Q,0,0,1,0,0,-Q,0,J,0,0,0,0,1),this}makeRotationZ($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,0,Q,J,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis($,J){let Q=Math.cos(J),Z=Math.sin(J),K=1-Q,X=$.x,Y=$.y,W=$.z,q=K*X,H=K*Y;return this.set(q*X+Q,q*Y-Z*W,q*W+Z*Y,0,q*Y+Z*W,H*Y+Q,H*W-Z*X,0,q*W-Z*Y,H*W+Z*X,K*W*W+Q,0,0,0,0,1),this}makeScale($,J,Q){return this.set($,0,0,0,0,J,0,0,0,0,Q,0,0,0,0,1),this}makeShear($,J,Q,Z,K,X){return this.set(1,Q,K,0,$,1,X,0,J,Z,1,0,0,0,0,1),this}compose($,J,Q){let Z=this.elements,K=J._x,X=J._y,Y=J._z,W=J._w,q=K+K,H=X+X,G=Y+Y,U=K*q,F=K*H,D=K*G,N=X*H,z=X*G,M=Y*G,V=W*q,O=W*H,R=W*G,L=Q.x,I=Q.y,k=Q.z;return Z[0]=(1-(N+M))*L,Z[1]=(F+R)*L,Z[2]=(D-O)*L,Z[3]=0,Z[4]=(F-R)*I,Z[5]=(1-(U+M))*I,Z[6]=(z+V)*I,Z[7]=0,Z[8]=(D+O)*k,Z[9]=(z-V)*k,Z[10]=(1-(U+N))*k,Z[11]=0,Z[12]=$.x,Z[13]=$.y,Z[14]=$.z,Z[15]=1,this}decompose($,J,Q){let Z=this.elements,K=I6.set(Z[0],Z[1],Z[2]).length(),X=I6.set(Z[4],Z[5],Z[6]).length(),Y=I6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;$.x=Z[12],$.y=Z[13],$.z=Z[14],V5.copy(this);let q=1/K,H=1/X,G=1/Y;return V5.elements[0]*=q,V5.elements[1]*=q,V5.elements[2]*=q,V5.elements[4]*=H,V5.elements[5]*=H,V5.elements[6]*=H,V5.elements[8]*=G,V5.elements[9]*=G,V5.elements[10]*=G,J.setFromRotationMatrix(V5),Q.x=K,Q.y=X,Q.z=Y,this}makePerspective($,J,Q,Z,K,X,Y=2000){let W=this.elements,q=2*K/(J-$),H=2*K/(Q-Z),G=(J+$)/(J-$),U=(Q+Z)/(Q-Z),F,D;if(Y===2000)F=-(X+K)/(X-K),D=-2*X*K/(X-K);else if(Y===2001)F=-X/(X-K),D=-X*K/(X-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return W[0]=q,W[4]=0,W[8]=G,W[12]=0,W[1]=0,W[5]=H,W[9]=U,W[13]=0,W[2]=0,W[6]=0,W[10]=F,W[14]=D,W[3]=0,W[7]=0,W[11]=-1,W[15]=0,this}makeOrthographic($,J,Q,Z,K,X,Y=2000){let W=this.elements,q=1/(J-$),H=1/(Q-Z),G=1/(X-K),U=(J+$)*q,F=(Q+Z)*H,D,N;if(Y===2000)D=(X+K)*G,N=-2*G;else if(Y===2001)D=K*G,N=-1*G;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return W[0]=2*q,W[4]=0,W[8]=0,W[12]=-U,W[1]=0,W[5]=2*H,W[9]=0,W[13]=-F,W[2]=0,W[6]=0,W[10]=N,W[14]=-D,W[3]=0,W[7]=0,W[11]=0,W[15]=1,this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<16;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<16;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$[J+9]=Q[9],$[J+10]=Q[10],$[J+11]=Q[11],$[J+12]=Q[12],$[J+13]=Q[13],$[J+14]=Q[14],$[J+15]=Q[15],$}}var I6=new C,V5=new g0,OZ=new C(0,0,0),BZ=new C(1,1,1),r5=new C,H4=new C,e1=new C,e$=new g0,$J=new L5;class J5{constructor($=0,J=0,Q=0,Z=J5.DEFAULT_ORDER){this.isEuler=!0,this._x=$,this._y=J,this._z=Q,this._order=Z}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get order(){return this._order}set order($){this._order=$,this._onChangeCallback()}set($,J,Q,Z=this._order){return this._x=$,this._y=J,this._z=Q,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy($){return this._x=$._x,this._y=$._y,this._z=$._z,this._order=$._order,this._onChangeCallback(),this}setFromRotationMatrix($,J=this._order,Q=!0){let Z=$.elements,K=Z[0],X=Z[4],Y=Z[8],W=Z[1],q=Z[5],H=Z[9],G=Z[2],U=Z[6],F=Z[10];switch(J){case"XYZ":if(this._y=Math.asin(I1(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,F),this._z=Math.atan2(-X,K);else this._x=Math.atan2(U,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-I1(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(Y,F),this._z=Math.atan2(W,q);else this._y=Math.atan2(-G,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(I1(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(-G,F),this._z=Math.atan2(-X,q);else this._y=0,this._z=Math.atan2(W,K);break;case"ZYX":if(this._y=Math.asin(-I1(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(U,F),this._z=Math.atan2(W,K);else this._x=0,this._z=Math.atan2(-X,q);break;case"YZX":if(this._z=Math.asin(I1(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-H,q),this._y=Math.atan2(-G,K);else this._x=0,this._y=Math.atan2(Y,F);break;case"XZY":if(this._z=Math.asin(-I1(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(U,q),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-H,F),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+J)}if(this._order=J,Q===!0)this._onChangeCallback();return this}setFromQuaternion($,J,Q){return e$.makeRotationFromQuaternion($),this.setFromRotationMatrix(e$,J,Q)}setFromVector3($,J=this._order){return this.set($.x,$.y,$.z,J)}reorder($){return $J.setFromEuler(this),this.setFromQuaternion($J,$)}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._order===this._order}fromArray($){if(this._x=$[0],this._y=$[1],this._z=$[2],$[3]!==void 0)this._order=$[3];return this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._order,$}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}J5.DEFAULT_ORDER="XYZ";class X9{constructor(){this.mask=1}set($){this.mask=(1<<$|0)>>>0}enable($){this.mask|=1<<$|0}enableAll(){this.mask=-1}toggle($){this.mask^=1<<$|0}disable($){this.mask&=~(1<<$|0)}disableAll(){this.mask=0}test($){return(this.mask&$.mask)!==0}isEnabled($){return(this.mask&(1<<$|0))!==0}}var EZ=0,JJ=new C,S6=new L5,j5=new g0,U4=new C,N8=new C,wZ=new C,_Z=new L5,QJ=new C(1,0,0),ZJ=new C(0,1,0),KJ=new C(0,0,1),XJ={type:"added"},CZ={type:"removed"},x6={type:"childadded",child:null},y7={type:"childremoved",child:null};class O1 extends J6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:EZ++}),this.uuid=o6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=O1.DEFAULT_UP.clone();let $=new C,J=new J5,Q=new L5,Z=new C(1,1,1);function K(){Q.setFromEuler(J,!1)}function X(){J.setFromQuaternion(Q,void 0,!1)}J._onChange(K),Q._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:$},rotation:{configurable:!0,enumerable:!0,value:J},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new g0},normalMatrix:{value:new f0}}),this.matrix=new g0,this.matrixWorld=new g0,this.matrixAutoUpdate=O1.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=O1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new X9,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4($){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply($),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion($){return this.quaternion.premultiply($),this}setRotationFromAxisAngle($,J){this.quaternion.setFromAxisAngle($,J)}setRotationFromEuler($){this.quaternion.setFromEuler($,!0)}setRotationFromMatrix($){this.quaternion.setFromRotationMatrix($)}setRotationFromQuaternion($){this.quaternion.copy($)}rotateOnAxis($,J){return S6.setFromAxisAngle($,J),this.quaternion.multiply(S6),this}rotateOnWorldAxis($,J){return S6.setFromAxisAngle($,J),this.quaternion.premultiply(S6),this}rotateX($){return this.rotateOnAxis(QJ,$)}rotateY($){return this.rotateOnAxis(ZJ,$)}rotateZ($){return this.rotateOnAxis(KJ,$)}translateOnAxis($,J){return JJ.copy($).applyQuaternion(this.quaternion),this.position.add(JJ.multiplyScalar(J)),this}translateX($){return this.translateOnAxis(QJ,$)}translateY($){return this.translateOnAxis(ZJ,$)}translateZ($){return this.translateOnAxis(KJ,$)}localToWorld($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(this.matrixWorld)}worldToLocal($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(j5.copy(this.matrixWorld).invert())}lookAt($,J,Q){if($.isVector3)U4.copy($);else U4.set($,J,Q);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),N8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)j5.lookAt(N8,U4,this.up);else j5.lookAt(U4,N8,this.up);if(this.quaternion.setFromRotationMatrix(j5),Z)j5.extractRotation(Z.matrixWorld),S6.setFromRotationMatrix(j5),this.quaternion.premultiply(S6.invert())}add($){if(arguments.length>1){for(let J=0;J<arguments.length;J++)this.add(arguments[J]);return this}if($===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",$),this;if($&&$.isObject3D)$.removeFromParent(),$.parent=this,this.children.push($),$.dispatchEvent(XJ),x6.child=$,this.dispatchEvent(x6),x6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",$);return this}remove($){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let J=this.children.indexOf($);if(J!==-1)$.parent=null,this.children.splice(J,1),$.dispatchEvent(CZ),y7.child=$,this.dispatchEvent(y7),y7.child=null;return this}removeFromParent(){let $=this.parent;if($!==null)$.remove(this);return this}clear(){return this.remove(...this.children)}attach($){if(this.updateWorldMatrix(!0,!1),j5.copy(this.matrixWorld).invert(),$.parent!==null)$.parent.updateWorldMatrix(!0,!1),j5.multiply($.parent.matrixWorld);return $.applyMatrix4(j5),$.removeFromParent(),$.parent=this,this.children.push($),$.updateWorldMatrix(!1,!0),$.dispatchEvent(XJ),x6.child=$,this.dispatchEvent(x6),x6.child=null,this}getObjectById($){return this.getObjectByProperty("id",$)}getObjectByName($){return this.getObjectByProperty("name",$)}getObjectByProperty($,J){if(this[$]===J)return this;for(let Q=0,Z=this.children.length;Q<Z;Q++){let X=this.children[Q].getObjectByProperty($,J);if(X!==void 0)return X}return}getObjectsByProperty($,J,Q=[]){if(this[$]===J)Q.push(this);let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].getObjectsByProperty($,J,Q);return Q}getWorldPosition($){return this.updateWorldMatrix(!0,!1),$.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(N8,$,wZ),$}getWorldScale($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(N8,_Z,$),$}getWorldDirection($){this.updateWorldMatrix(!0,!1);let J=this.matrixWorld.elements;return $.set(J[8],J[9],J[10]).normalize()}raycast(){}traverse($){$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverse($)}traverseVisible($){if(this.visible===!1)return;$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverseVisible($)}traverseAncestors($){let J=this.parent;if(J!==null)$(J),J.traverseAncestors($)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld($){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].updateMatrixWorld($)}updateWorldMatrix($,J){let Q=this.parent;if($===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(J===!0){let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON($){let J=$===void 0||typeof $==="string",Q={};if(J)$={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON($),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON($);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(Y,W){if(Y[W.uuid]===void 0)Y[W.uuid]=W.toJSON($);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON($).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON($).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K($.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let W=Y.shapes;if(Array.isArray(W))for(let q=0,H=W.length;q<H;q++){let G=W[q];K($.shapes,G)}else K($.shapes,W)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K($.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let W=0,q=this.material.length;W<q;W++)Y.push(K($.materials,this.material[W]));Z.material=Y}else Z.material=K($.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON($).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let W=this.animations[Y];Z.animations.push(K($.animations,W))}}if(J){let Y=X($.geometries),W=X($.materials),q=X($.textures),H=X($.images),G=X($.shapes),U=X($.skeletons),F=X($.animations),D=X($.nodes);if(Y.length>0)Q.geometries=Y;if(W.length>0)Q.materials=W;if(q.length>0)Q.textures=q;if(H.length>0)Q.images=H;if(G.length>0)Q.shapes=G;if(U.length>0)Q.skeletons=U;if(F.length>0)Q.animations=F;if(D.length>0)Q.nodes=D}return Q.object=Z,Q;function X(Y){let W=[];for(let q in Y){let H=Y[q];delete H.metadata,W.push(H)}return W}}clone($){return new this.constructor().copy(this,$)}copy($,J=!0){if(this.name=$.name,this.up.copy($.up),this.position.copy($.position),this.rotation.order=$.rotation.order,this.quaternion.copy($.quaternion),this.scale.copy($.scale),this.matrix.copy($.matrix),this.matrixWorld.copy($.matrixWorld),this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrixWorldAutoUpdate=$.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=$.matrixWorldNeedsUpdate,this.layers.mask=$.layers.mask,this.visible=$.visible,this.castShadow=$.castShadow,this.receiveShadow=$.receiveShadow,this.frustumCulled=$.frustumCulled,this.renderOrder=$.renderOrder,this.animations=$.animations.slice(),this.userData=JSON.parse(JSON.stringify($.userData)),J===!0)for(let Q=0;Q<$.children.length;Q++){let Z=$.children[Q];this.add(Z.clone())}return this}}O1.DEFAULT_UP=new C(0,1,0);O1.DEFAULT_MATRIX_AUTO_UPDATE=!0;O1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var D5=new C,h5=new C,j7=new C,f5=new C,y6=new C,j6=new C,WJ=new C,h7=new C,f7=new C,b7=new C,v7=new s0,p7=new s0,g7=new s0;class M5{constructor($=new C,J=new C,Q=new C){this.a=$,this.b=J,this.c=Q}static getNormal($,J,Q,Z){Z.subVectors(Q,J),D5.subVectors($,J),Z.cross(D5);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord($,J,Q,Z,K){D5.subVectors(Z,J),h5.subVectors(Q,J),j7.subVectors($,J);let X=D5.dot(D5),Y=D5.dot(h5),W=D5.dot(j7),q=h5.dot(h5),H=h5.dot(j7),G=X*q-Y*Y;if(G===0)return K.set(0,0,0),null;let U=1/G,F=(q*W-Y*H)*U,D=(X*H-Y*W)*U;return K.set(1-F-D,D,F)}static containsPoint($,J,Q,Z){if(this.getBarycoord($,J,Q,Z,f5)===null)return!1;return f5.x>=0&&f5.y>=0&&f5.x+f5.y<=1}static getInterpolation($,J,Q,Z,K,X,Y,W){if(this.getBarycoord($,J,Q,Z,f5)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(K,f5.x),W.addScaledVector(X,f5.y),W.addScaledVector(Y,f5.z),W}static getInterpolatedAttribute($,J,Q,Z,K,X){return v7.setScalar(0),p7.setScalar(0),g7.setScalar(0),v7.fromBufferAttribute($,J),p7.fromBufferAttribute($,Q),g7.fromBufferAttribute($,Z),X.setScalar(0),X.addScaledVector(v7,K.x),X.addScaledVector(p7,K.y),X.addScaledVector(g7,K.z),X}static isFrontFacing($,J,Q,Z){return D5.subVectors(Q,J),h5.subVectors($,J),D5.cross(h5).dot(Z)<0?!0:!1}set($,J,Q){return this.a.copy($),this.b.copy(J),this.c.copy(Q),this}setFromPointsAndIndices($,J,Q,Z){return this.a.copy($[J]),this.b.copy($[Q]),this.c.copy($[Z]),this}setFromAttributeAndIndices($,J,Q,Z){return this.a.fromBufferAttribute($,J),this.b.fromBufferAttribute($,Q),this.c.fromBufferAttribute($,Z),this}clone(){return new this.constructor().copy(this)}copy($){return this.a.copy($.a),this.b.copy($.b),this.c.copy($.c),this}getArea(){return D5.subVectors(this.c,this.b),h5.subVectors(this.a,this.b),D5.cross(h5).length()*0.5}getMidpoint($){return $.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal($){return M5.getNormal(this.a,this.b,this.c,$)}getPlane($){return $.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord($,J){return M5.getBarycoord($,this.a,this.b,this.c,J)}getInterpolation($,J,Q,Z,K){return M5.getInterpolation($,this.a,this.b,this.c,J,Q,Z,K)}containsPoint($){return M5.containsPoint($,this.a,this.b,this.c)}isFrontFacing($){return M5.isFrontFacing(this.a,this.b,this.c,$)}intersectsBox($){return $.intersectsTriangle(this)}closestPointToPoint($,J){let Q=this.a,Z=this.b,K=this.c,X,Y;y6.subVectors(Z,Q),j6.subVectors(K,Q),h7.subVectors($,Q);let W=y6.dot(h7),q=j6.dot(h7);if(W<=0&&q<=0)return J.copy(Q);f7.subVectors($,Z);let H=y6.dot(f7),G=j6.dot(f7);if(H>=0&&G<=H)return J.copy(Z);let U=W*G-H*q;if(U<=0&&W>=0&&H<=0)return X=W/(W-H),J.copy(Q).addScaledVector(y6,X);b7.subVectors($,K);let F=y6.dot(b7),D=j6.dot(b7);if(D>=0&&F<=D)return J.copy(K);let N=F*q-W*D;if(N<=0&&q>=0&&D<=0)return Y=q/(q-D),J.copy(Q).addScaledVector(j6,Y);let z=H*D-F*G;if(z<=0&&G-H>=0&&F-D>=0)return WJ.subVectors(K,Z),Y=(G-H)/(G-H+(F-D)),J.copy(Z).addScaledVector(WJ,Y);let M=1/(z+N+U);return X=N*M,Y=U*M,J.copy(Q).addScaledVector(y6,X).addScaledVector(j6,Y)}equals($){return $.a.equals(this.a)&&$.b.equals(this.b)&&$.c.equals(this.c)}}var D2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},t5={h:0,s:0,l:0},F4={h:0,s:0,l:0};function l7($,J,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return $+(J-$)*6*Q;if(Q<0.5)return J;if(Q<0.6666666666666666)return $+(J-$)*6*(0.6666666666666666-Q);return $}class q0{constructor($,J,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set($,J,Q)}set($,J,Q){if(J===void 0&&Q===void 0){let Z=$;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB($,J,Q);return this}setScalar($){return this.r=$,this.g=$,this.b=$,this}setHex($,J="srgb"){return $=Math.floor($),this.r=($>>16&255)/255,this.g=($>>8&255)/255,this.b=($&255)/255,i0.toWorkingColorSpace(this,J),this}setRGB($,J,Q,Z=i0.workingColorSpace){return this.r=$,this.g=J,this.b=Q,i0.toWorkingColorSpace(this,Z),this}setHSL($,J,Q,Z=i0.workingColorSpace){if($=Q9($,1),J=I1(J,0,1),Q=I1(Q,0,1),J===0)this.r=this.g=this.b=Q;else{let K=Q<=0.5?Q*(1+J):Q+J-Q*J,X=2*Q-K;this.r=l7(X,K,$+0.3333333333333333),this.g=l7(X,K,$),this.b=l7(X,K,$-0.3333333333333333)}return i0.toWorkingColorSpace(this,Z),this}setStyle($,J="srgb"){function Q(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+$+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec($)){let K,X=Z[1],Y=Z[2];switch(X){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Q(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,J);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Q(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,J);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Q(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,J);break;default:console.warn("THREE.Color: Unknown color model "+$)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec($)){let K=Z[1],X=K.length;if(X===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,J);else if(X===6)return this.setHex(parseInt(K,16),J);else console.warn("THREE.Color: Invalid hex color "+$)}else if($&&$.length>0)return this.setColorName($,J);return this}setColorName($,J="srgb"){let Q=D2[$.toLowerCase()];if(Q!==void 0)this.setHex(Q,J);else console.warn("THREE.Color: Unknown color "+$);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy($){return this.r=$.r,this.g=$.g,this.b=$.b,this}copySRGBToLinear($){return this.r=b5($.r),this.g=b5($.g),this.b=b5($.b),this}copyLinearToSRGB($){return this.r=m6($.r),this.g=m6($.g),this.b=m6($.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex($="srgb"){return i0.fromWorkingColorSpace(h1.copy(this),$),Math.round(I1(h1.r*255,0,255))*65536+Math.round(I1(h1.g*255,0,255))*256+Math.round(I1(h1.b*255,0,255))}getHexString($="srgb"){return("000000"+this.getHex($).toString(16)).slice(-6)}getHSL($,J=i0.workingColorSpace){i0.fromWorkingColorSpace(h1.copy(this),J);let{r:Q,g:Z,b:K}=h1,X=Math.max(Q,Z,K),Y=Math.min(Q,Z,K),W,q,H=(Y+X)/2;if(Y===X)W=0,q=0;else{let G=X-Y;switch(q=H<=0.5?G/(X+Y):G/(2-X-Y),X){case Q:W=(Z-K)/G+(Z<K?6:0);break;case Z:W=(K-Q)/G+2;break;case K:W=(Q-Z)/G+4;break}W/=6}return $.h=W,$.s=q,$.l=H,$}getRGB($,J=i0.workingColorSpace){return i0.fromWorkingColorSpace(h1.copy(this),J),$.r=h1.r,$.g=h1.g,$.b=h1.b,$}getStyle($="srgb"){i0.fromWorkingColorSpace(h1.copy(this),$);let{r:J,g:Q,b:Z}=h1;if($!=="srgb")return`color(${$} ${J.toFixed(3)} ${Q.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(J*255)},${Math.round(Q*255)},${Math.round(Z*255)})`}offsetHSL($,J,Q){return this.getHSL(t5),this.setHSL(t5.h+$,t5.s+J,t5.l+Q)}add($){return this.r+=$.r,this.g+=$.g,this.b+=$.b,this}addColors($,J){return this.r=$.r+J.r,this.g=$.g+J.g,this.b=$.b+J.b,this}addScalar($){return this.r+=$,this.g+=$,this.b+=$,this}sub($){return this.r=Math.max(0,this.r-$.r),this.g=Math.max(0,this.g-$.g),this.b=Math.max(0,this.b-$.b),this}multiply($){return this.r*=$.r,this.g*=$.g,this.b*=$.b,this}multiplyScalar($){return this.r*=$,this.g*=$,this.b*=$,this}lerp($,J){return this.r+=($.r-this.r)*J,this.g+=($.g-this.g)*J,this.b+=($.b-this.b)*J,this}lerpColors($,J,Q){return this.r=$.r+(J.r-$.r)*Q,this.g=$.g+(J.g-$.g)*Q,this.b=$.b+(J.b-$.b)*Q,this}lerpHSL($,J){this.getHSL(t5),$.getHSL(F4);let Q=L8(t5.h,F4.h,J),Z=L8(t5.s,F4.s,J),K=L8(t5.l,F4.l,J);return this.setHSL(Q,Z,K),this}setFromVector3($){return this.r=$.x,this.g=$.y,this.b=$.z,this}applyMatrix3($){let J=this.r,Q=this.g,Z=this.b,K=$.elements;return this.r=K[0]*J+K[3]*Q+K[6]*Z,this.g=K[1]*J+K[4]*Q+K[7]*Z,this.b=K[2]*J+K[5]*Q+K[8]*Z,this}equals($){return $.r===this.r&&$.g===this.g&&$.b===this.b}fromArray($,J=0){return this.r=$[J],this.g=$[J+1],this.b=$[J+2],this}toArray($=[],J=0){return $[J]=this.r,$[J+1]=this.g,$[J+2]=this.b,$}fromBufferAttribute($,J){return this.r=$.getX(J),this.g=$.getY(J),this.b=$.getZ(J),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var h1=new q0;q0.NAMES=D2;var LZ=0;class k5 extends J6{static get type(){return"Material"}get type(){return this.constructor.type}set type($){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:LZ++}),this.uuid=o6(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest($){if(this._alphaTest>0!==$>0)this.version++;this._alphaTest=$}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues($){if($===void 0)return;for(let J in $){let Q=$[J];if(Q===void 0){console.warn(`THREE.Material: parameter '${J}' has value of undefined.`);continue}let Z=this[J];if(Z===void 0){console.warn(`THREE.Material: '${J}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(Q);else if(Z&&Z.isVector3&&(Q&&Q.isVector3))Z.copy(Q);else this[J]=Q}}toJSON($){let J=$===void 0||typeof $==="string";if(J)$={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON($).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON($).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON($).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON($).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON($).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON($).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON($).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON($).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON($).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON($).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON($).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON($).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON($).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON($).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON($).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON($).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON($).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON($).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON($).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON($).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON($).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON($).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON($).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON($).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function Z(K){let X=[];for(let Y in K){let W=K[Y];delete W.metadata,X.push(W)}return X}if(J){let K=Z($.textures),X=Z($.images);if(K.length>0)Q.textures=K;if(X.length>0)Q.images=X}return Q}clone(){return new this.constructor().copy(this)}copy($){this.name=$.name,this.blending=$.blending,this.side=$.side,this.vertexColors=$.vertexColors,this.opacity=$.opacity,this.transparent=$.transparent,this.blendSrc=$.blendSrc,this.blendDst=$.blendDst,this.blendEquation=$.blendEquation,this.blendSrcAlpha=$.blendSrcAlpha,this.blendDstAlpha=$.blendDstAlpha,this.blendEquationAlpha=$.blendEquationAlpha,this.blendColor.copy($.blendColor),this.blendAlpha=$.blendAlpha,this.depthFunc=$.depthFunc,this.depthTest=$.depthTest,this.depthWrite=$.depthWrite,this.stencilWriteMask=$.stencilWriteMask,this.stencilFunc=$.stencilFunc,this.stencilRef=$.stencilRef,this.stencilFuncMask=$.stencilFuncMask,this.stencilFail=$.stencilFail,this.stencilZFail=$.stencilZFail,this.stencilZPass=$.stencilZPass,this.stencilWrite=$.stencilWrite;let J=$.clippingPlanes,Q=null;if(J!==null){let Z=J.length;Q=Array(Z);for(let K=0;K!==Z;++K)Q[K]=J[K].clone()}return this.clippingPlanes=Q,this.clipIntersection=$.clipIntersection,this.clipShadows=$.clipShadows,this.shadowSide=$.shadowSide,this.colorWrite=$.colorWrite,this.precision=$.precision,this.polygonOffset=$.polygonOffset,this.polygonOffsetFactor=$.polygonOffsetFactor,this.polygonOffsetUnits=$.polygonOffsetUnits,this.dithering=$.dithering,this.alphaTest=$.alphaTest,this.alphaHash=$.alphaHash,this.alphaToCoverage=$.alphaToCoverage,this.premultipliedAlpha=$.premultipliedAlpha,this.forceSinglePass=$.forceSinglePass,this.visible=$.visible,this.toneMapped=$.toneMapped,this.userData=JSON.parse(JSON.stringify($.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate($){if($===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class v5 extends k5{static get type(){return"MeshBasicMaterial"}constructor($){super();this.isMeshBasicMaterial=!0,this.color=new q0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new J5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.specularMap=$.specularMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.combine=$.combine,this.reflectivity=$.reflectivity,this.refractionRatio=$.refractionRatio,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.fog=$.fog,this}}var B1=new C,V4=new N0;class M1{constructor($,J,Q=!1){if(Array.isArray($))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=$,this.itemSize=J,this.count=$!==void 0?$.length/J:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate($){if($===!0)this.version++}setUsage($){return this.usage=$,this}addUpdateRange($,J){this.updateRanges.push({start:$,count:J})}clearUpdateRanges(){this.updateRanges.length=0}copy($){return this.name=$.name,this.array=new $.array.constructor($.array),this.itemSize=$.itemSize,this.count=$.count,this.normalized=$.normalized,this.usage=$.usage,this.gpuType=$.gpuType,this}copyAt($,J,Q){$*=this.itemSize,Q*=J.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[$+Z]=J.array[Q+Z];return this}copyArray($){return this.array.set($),this}applyMatrix3($){if(this.itemSize===2)for(let J=0,Q=this.count;J<Q;J++)V4.fromBufferAttribute(this,J),V4.applyMatrix3($),this.setXY(J,V4.x,V4.y);else if(this.itemSize===3)for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.applyMatrix3($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}applyMatrix4($){for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.applyMatrix4($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}applyNormalMatrix($){for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.applyNormalMatrix($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}transformDirection($){for(let J=0,Q=this.count;J<Q;J++)B1.fromBufferAttribute(this,J),B1.transformDirection($),this.setXYZ(J,B1.x,B1.y,B1.z);return this}set($,J=0){return this.array.set($,J),this}getComponent($,J){let Q=this.array[$*this.itemSize+J];if(this.normalized)Q=g6(Q,this.array);return Q}setComponent($,J,Q){if(this.normalized)Q=g1(Q,this.array);return this.array[$*this.itemSize+J]=Q,this}getX($){let J=this.array[$*this.itemSize];if(this.normalized)J=g6(J,this.array);return J}setX($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize]=J,this}getY($){let J=this.array[$*this.itemSize+1];if(this.normalized)J=g6(J,this.array);return J}setY($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+1]=J,this}getZ($){let J=this.array[$*this.itemSize+2];if(this.normalized)J=g6(J,this.array);return J}setZ($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+2]=J,this}getW($){let J=this.array[$*this.itemSize+3];if(this.normalized)J=g6(J,this.array);return J}setW($,J){if(this.normalized)J=g1(J,this.array);return this.array[$*this.itemSize+3]=J,this}setXY($,J,Q){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this}setXYZ($,J,Q,Z){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array),Z=g1(Z,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this}setXYZW($,J,Q,Z,K){if($*=this.itemSize,this.normalized)J=g1(J,this.array),Q=g1(Q,this.array),Z=g1(Z,this.array),K=g1(K,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this.array[$+3]=K,this}onUpload($){return this.onUploadCallback=$,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let $={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")$.name=this.name;if(this.usage!==35044)$.usage=this.usage;return $}}class W9 extends M1{constructor($,J,Q){super(new Uint16Array($),J,Q)}}class Y9 extends M1{constructor($,J,Q){super(new Uint32Array($),J,Q)}}class m0 extends M1{constructor($,J,Q){super(new Float32Array($),J,Q)}}var kZ=0,W5=new g0,m7=new O1,h6=new C,$5=new Q6,z8=new Q6,L1=new C;class Y1 extends J6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kZ++}),this.uuid=o6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex($){if(Array.isArray($))this.index=new((H2($))?Y9:W9)($,1);else this.index=$;return this}setIndirect($){return this.indirect=$,this}getIndirect(){return this.indirect}getAttribute($){return this.attributes[$]}setAttribute($,J){return this.attributes[$]=J,this}deleteAttribute($){return delete this.attributes[$],this}hasAttribute($){return this.attributes[$]!==void 0}addGroup($,J,Q=0){this.groups.push({start:$,count:J,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange($,J){this.drawRange.start=$,this.drawRange.count=J}applyMatrix4($){let J=this.attributes.position;if(J!==void 0)J.applyMatrix4($),J.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let K=new f0().getNormalMatrix($);Q.applyNormalMatrix(K),Q.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection($),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion($){return W5.makeRotationFromQuaternion($),this.applyMatrix4(W5),this}rotateX($){return W5.makeRotationX($),this.applyMatrix4(W5),this}rotateY($){return W5.makeRotationY($),this.applyMatrix4(W5),this}rotateZ($){return W5.makeRotationZ($),this.applyMatrix4(W5),this}translate($,J,Q){return W5.makeTranslation($,J,Q),this.applyMatrix4(W5),this}scale($,J,Q){return W5.makeScale($,J,Q),this.applyMatrix4(W5),this}lookAt($){return m7.lookAt($),m7.updateMatrix(),this.applyMatrix4(m7.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(h6).negate(),this.translate(h6.x,h6.y,h6.z),this}setFromPoints($){let J=this.getAttribute("position");if(J===void 0){let Q=[];for(let Z=0,K=$.length;Z<K;Z++){let X=$[Z];Q.push(X.x,X.y,X.z||0)}this.setAttribute("position",new m0(Q,3))}else{for(let Q=0,Z=J.count;Q<Z;Q++){let K=$[Q];J.setXYZ(Q,K.x,K.y,K.z||0)}if($.length>J.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");J.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Q6;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if($!==void 0){if(this.boundingBox.setFromBufferAttribute($),J)for(let Q=0,Z=J.length;Q<Z;Q++){let K=J[Q];if($5.setFromBufferAttribute(K),this.morphTargetsRelative)L1.addVectors(this.boundingBox.min,$5.min),this.boundingBox.expandByPoint(L1),L1.addVectors(this.boundingBox.max,$5.max),this.boundingBox.expandByPoint(L1);else this.boundingBox.expandByPoint($5.min),this.boundingBox.expandByPoint($5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new N5;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if($){let Q=this.boundingSphere.center;if($5.setFromBufferAttribute($),J)for(let K=0,X=J.length;K<X;K++){let Y=J[K];if(z8.setFromBufferAttribute(Y),this.morphTargetsRelative)L1.addVectors($5.min,z8.min),$5.expandByPoint(L1),L1.addVectors($5.max,z8.max),$5.expandByPoint(L1);else $5.expandByPoint(z8.min),$5.expandByPoint(z8.max)}$5.getCenter(Q);let Z=0;for(let K=0,X=$.count;K<X;K++)L1.fromBufferAttribute($,K),Z=Math.max(Z,Q.distanceToSquared(L1));if(J)for(let K=0,X=J.length;K<X;K++){let Y=J[K],W=this.morphTargetsRelative;for(let q=0,H=Y.count;q<H;q++){if(L1.fromBufferAttribute(Y,q),W)h6.fromBufferAttribute($,q),L1.add(h6);Z=Math.max(Z,Q.distanceToSquared(L1))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let $=this.index,J=this.attributes;if($===null||J.position===void 0||J.normal===void 0||J.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:Z,uv:K}=J;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new M1(new Float32Array(4*Q.count),4));let X=this.getAttribute("tangent"),Y=[],W=[];for(let A=0;A<Q.count;A++)Y[A]=new C,W[A]=new C;let q=new C,H=new C,G=new C,U=new N0,F=new N0,D=new N0,N=new C,z=new C;function M(A,f,w){q.fromBufferAttribute(Q,A),H.fromBufferAttribute(Q,f),G.fromBufferAttribute(Q,w),U.fromBufferAttribute(K,A),F.fromBufferAttribute(K,f),D.fromBufferAttribute(K,w),H.sub(q),G.sub(q),F.sub(U),D.sub(U);let E=1/(F.x*D.y-D.x*F.y);if(!isFinite(E))return;N.copy(H).multiplyScalar(D.y).addScaledVector(G,-F.y).multiplyScalar(E),z.copy(G).multiplyScalar(F.x).addScaledVector(H,-D.x).multiplyScalar(E),Y[A].add(N),Y[f].add(N),Y[w].add(N),W[A].add(z),W[f].add(z),W[w].add(z)}let V=this.groups;if(V.length===0)V=[{start:0,count:$.count}];for(let A=0,f=V.length;A<f;++A){let w=V[A],E=w.start,T=w.count;for(let h=E,g=E+T;h<g;h+=3)M($.getX(h+0),$.getX(h+1),$.getX(h+2))}let O=new C,R=new C,L=new C,I=new C;function k(A){L.fromBufferAttribute(Z,A),I.copy(L);let f=Y[A];O.copy(f),O.sub(L.multiplyScalar(L.dot(f))).normalize(),R.crossVectors(I,f);let E=R.dot(W[A])<0?-1:1;X.setXYZW(A,O.x,O.y,O.z,E)}for(let A=0,f=V.length;A<f;++A){let w=V[A],E=w.start,T=w.count;for(let h=E,g=E+T;h<g;h+=3)k($.getX(h+0)),k($.getX(h+1)),k($.getX(h+2))}}computeVertexNormals(){let $=this.index,J=this.getAttribute("position");if(J!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new M1(new Float32Array(J.count*3),3),this.setAttribute("normal",Q);else for(let U=0,F=Q.count;U<F;U++)Q.setXYZ(U,0,0,0);let Z=new C,K=new C,X=new C,Y=new C,W=new C,q=new C,H=new C,G=new C;if($)for(let U=0,F=$.count;U<F;U+=3){let D=$.getX(U+0),N=$.getX(U+1),z=$.getX(U+2);Z.fromBufferAttribute(J,D),K.fromBufferAttribute(J,N),X.fromBufferAttribute(J,z),H.subVectors(X,K),G.subVectors(Z,K),H.cross(G),Y.fromBufferAttribute(Q,D),W.fromBufferAttribute(Q,N),q.fromBufferAttribute(Q,z),Y.add(H),W.add(H),q.add(H),Q.setXYZ(D,Y.x,Y.y,Y.z),Q.setXYZ(N,W.x,W.y,W.z),Q.setXYZ(z,q.x,q.y,q.z)}else for(let U=0,F=J.count;U<F;U+=3)Z.fromBufferAttribute(J,U+0),K.fromBufferAttribute(J,U+1),X.fromBufferAttribute(J,U+2),H.subVectors(X,K),G.subVectors(Z,K),H.cross(G),Q.setXYZ(U+0,H.x,H.y,H.z),Q.setXYZ(U+1,H.x,H.y,H.z),Q.setXYZ(U+2,H.x,H.y,H.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let $=this.attributes.normal;for(let J=0,Q=$.count;J<Q;J++)L1.fromBufferAttribute($,J),L1.normalize(),$.setXYZ(J,L1.x,L1.y,L1.z)}toNonIndexed(){function $(Y,W){let{array:q,itemSize:H,normalized:G}=Y,U=new q.constructor(W.length*H),F=0,D=0;for(let N=0,z=W.length;N<z;N++){if(Y.isInterleavedBufferAttribute)F=W[N]*Y.data.stride+Y.offset;else F=W[N]*H;for(let M=0;M<H;M++)U[D++]=q[F++]}return new M1(U,H,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let J=new Y1,Q=this.index.array,Z=this.attributes;for(let Y in Z){let W=Z[Y],q=$(W,Q);J.setAttribute(Y,q)}let K=this.morphAttributes;for(let Y in K){let W=[],q=K[Y];for(let H=0,G=q.length;H<G;H++){let U=q[H],F=$(U,Q);W.push(F)}J.morphAttributes[Y]=W}J.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let Y=0,W=X.length;Y<W;Y++){let q=X[Y];J.addGroup(q.start,q.count,q.materialIndex)}return J}toJSON(){let $={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(Object.keys(this.userData).length>0)$.userData=this.userData;if(this.parameters!==void 0){let W=this.parameters;for(let q in W)if(W[q]!==void 0)$[q]=W[q];return $}$.data={attributes:{}};let J=this.index;if(J!==null)$.data.index={type:J.array.constructor.name,array:Array.prototype.slice.call(J.array)};let Q=this.attributes;for(let W in Q){let q=Q[W];$.data.attributes[W]=q.toJSON($.data)}let Z={},K=!1;for(let W in this.morphAttributes){let q=this.morphAttributes[W],H=[];for(let G=0,U=q.length;G<U;G++){let F=q[G];H.push(F.toJSON($.data))}if(H.length>0)Z[W]=H,K=!0}if(K)$.data.morphAttributes=Z,$.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)$.data.groups=JSON.parse(JSON.stringify(X));let Y=this.boundingSphere;if(Y!==null)$.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return $}clone(){return new this.constructor().copy(this)}copy($){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let J={};this.name=$.name;let Q=$.index;if(Q!==null)this.setIndex(Q.clone(J));let Z=$.attributes;for(let q in Z){let H=Z[q];this.setAttribute(q,H.clone(J))}let K=$.morphAttributes;for(let q in K){let H=[],G=K[q];for(let U=0,F=G.length;U<F;U++)H.push(G[U].clone(J));this.morphAttributes[q]=H}this.morphTargetsRelative=$.morphTargetsRelative;let X=$.groups;for(let q=0,H=X.length;q<H;q++){let G=X[q];this.addGroup(G.start,G.count,G.materialIndex)}let Y=$.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let W=$.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=$.drawRange.start,this.drawRange.count=$.drawRange.count,this.userData=$.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var YJ=new g0,U6=new s6,D4=new N5,qJ=new C,M4=new C,N4=new C,z4=new C,u7=new C,R4=new C,GJ=new C,O4=new C;class R0 extends O1{constructor($=new Y1,J=new v5){super();this.isMesh=!0,this.type="Mesh",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){if(super.copy($,J),$.morphTargetInfluences!==void 0)this.morphTargetInfluences=$.morphTargetInfluences.slice();if($.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},$.morphTargetDictionary);return this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition($,J){let Q=this.geometry,Z=Q.attributes.position,K=Q.morphAttributes.position,X=Q.morphTargetsRelative;J.fromBufferAttribute(Z,$);let Y=this.morphTargetInfluences;if(K&&Y){R4.set(0,0,0);for(let W=0,q=K.length;W<q;W++){let H=Y[W],G=K[W];if(H===0)continue;if(u7.fromBufferAttribute(G,$),X)R4.addScaledVector(u7,H);else R4.addScaledVector(u7.sub(J),H)}J.add(R4)}return J}raycast($,J){let Q=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(D4.copy(Q.boundingSphere),D4.applyMatrix4(K),U6.copy($.ray).recast($.near),D4.containsPoint(U6.origin)===!1){if(U6.intersectSphere(D4,qJ)===null)return;if(U6.origin.distanceToSquared(qJ)>($.far-$.near)**2)return}if(YJ.copy(K).invert(),U6.copy($.ray).applyMatrix4(YJ),Q.boundingBox!==null){if(U6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections($,J,U6)}_computeIntersections($,J,Q){let Z,K=this.geometry,X=this.material,Y=K.index,W=K.attributes.position,q=K.attributes.uv,H=K.attributes.uv1,G=K.attributes.normal,U=K.groups,F=K.drawRange;if(Y!==null)if(Array.isArray(X))for(let D=0,N=U.length;D<N;D++){let z=U[D],M=X[z.materialIndex],V=Math.max(z.start,F.start),O=Math.min(Y.count,Math.min(z.start+z.count,F.start+F.count));for(let R=V,L=O;R<L;R+=3){let I=Y.getX(R),k=Y.getX(R+1),A=Y.getX(R+2);if(Z=B4(this,M,$,Q,q,H,G,I,k,A),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=z.materialIndex,J.push(Z)}}else{let D=Math.max(0,F.start),N=Math.min(Y.count,F.start+F.count);for(let z=D,M=N;z<M;z+=3){let V=Y.getX(z),O=Y.getX(z+1),R=Y.getX(z+2);if(Z=B4(this,X,$,Q,q,H,G,V,O,R),Z)Z.faceIndex=Math.floor(z/3),J.push(Z)}}else if(W!==void 0)if(Array.isArray(X))for(let D=0,N=U.length;D<N;D++){let z=U[D],M=X[z.materialIndex],V=Math.max(z.start,F.start),O=Math.min(W.count,Math.min(z.start+z.count,F.start+F.count));for(let R=V,L=O;R<L;R+=3){let I=R,k=R+1,A=R+2;if(Z=B4(this,M,$,Q,q,H,G,I,k,A),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=z.materialIndex,J.push(Z)}}else{let D=Math.max(0,F.start),N=Math.min(W.count,F.start+F.count);for(let z=D,M=N;z<M;z+=3){let V=z,O=z+1,R=z+2;if(Z=B4(this,X,$,Q,q,H,G,V,O,R),Z)Z.faceIndex=Math.floor(z/3),J.push(Z)}}}}function AZ($,J,Q,Z,K,X,Y,W){let q;if(J.side===1)q=Z.intersectTriangle(Y,X,K,!0,W);else q=Z.intersectTriangle(K,X,Y,J.side===0,W);if(q===null)return null;O4.copy(W),O4.applyMatrix4($.matrixWorld);let H=Q.ray.origin.distanceTo(O4);if(H<Q.near||H>Q.far)return null;return{distance:H,point:O4.clone(),object:$}}function B4($,J,Q,Z,K,X,Y,W,q,H){$.getVertexPosition(W,M4),$.getVertexPosition(q,N4),$.getVertexPosition(H,z4);let G=AZ($,J,Q,Z,M4,N4,z4,GJ);if(G){let U=new C;if(M5.getBarycoord(GJ,M4,N4,z4,U),K)G.uv=M5.getInterpolatedAttribute(K,W,q,H,U,new N0);if(X)G.uv1=M5.getInterpolatedAttribute(X,W,q,H,U,new N0);if(Y){if(G.normal=M5.getInterpolatedAttribute(Y,W,q,H,U,new C),G.normal.dot(Z.direction)>0)G.normal.multiplyScalar(-1)}let F={a:W,b:q,c:H,normal:new C,materialIndex:0};M5.getNormal(M4,N4,z4,F.normal),G.face=F,G.barycoord=U}return G}class F1 extends Y1{constructor($=1,J=1,Q=1,Z=1,K=1,X=1){super();this.type="BoxGeometry",this.parameters={width:$,height:J,depth:Q,widthSegments:Z,heightSegments:K,depthSegments:X};let Y=this;Z=Math.floor(Z),K=Math.floor(K),X=Math.floor(X);let W=[],q=[],H=[],G=[],U=0,F=0;D("z","y","x",-1,-1,Q,J,$,X,K,0),D("z","y","x",1,-1,Q,J,-$,X,K,1),D("x","z","y",1,1,$,Q,J,Z,X,2),D("x","z","y",1,-1,$,Q,-J,Z,X,3),D("x","y","z",1,-1,$,J,Q,Z,K,4),D("x","y","z",-1,-1,$,J,-Q,Z,K,5),this.setIndex(W),this.setAttribute("position",new m0(q,3)),this.setAttribute("normal",new m0(H,3)),this.setAttribute("uv",new m0(G,2));function D(N,z,M,V,O,R,L,I,k,A,f){let w=R/k,E=L/A,T=R/2,h=L/2,g=I/2,b=k+1,u=A+1,c=0,s=0,v=new C;for(let K0=0;K0<u;K0++){let i=K0*E-h;for(let X0=0;X0<b;X0++){let V0=X0*w-T;v[N]=V0*V,v[z]=i*O,v[M]=g,q.push(v.x,v.y,v.z),v[N]=0,v[z]=0,v[M]=I>0?1:-1,H.push(v.x,v.y,v.z),G.push(X0/k),G.push(1-K0/A),c+=1}}for(let K0=0;K0<A;K0++)for(let i=0;i<k;i++){let X0=U+i+b*K0,V0=U+i+b*(K0+1),d=U+(i+1)+b*(K0+1),$0=U+(i+1)+b*K0;W.push(X0,V0,$0),W.push(V0,d,$0),s+=6}Y.addGroup(F,s,f),F+=s,U+=c}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new F1($.width,$.height,$.depth,$.widthSegments,$.heightSegments,$.depthSegments)}}function u6($){let J={};for(let Q in $){J[Q]={};for(let Z in $[Q]){let K=$[Q][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),J[Q][Z]=null;else J[Q][Z]=K.clone();else if(Array.isArray(K))J[Q][Z]=K.slice();else J[Q][Z]=K}}return J}function l1($){let J={};for(let Q=0;Q<$.length;Q++){let Z=u6($[Q]);for(let K in Z)J[K]=Z[K]}return J}function TZ($){let J=[];for(let Q=0;Q<$.length;Q++)J.push($[Q].clone());return J}function M2($){let J=$.getRenderTarget();if(J===null)return $.outputColorSpace;if(J.isXRRenderTarget===!0)return J.texture.colorSpace;return i0.workingColorSpace}var m1={clone:u6,merge:l1},PZ=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IZ=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class W1 extends k5{static get type(){return"ShaderMaterial"}constructor($){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PZ,this.fragmentShader=IZ,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,$!==void 0)this.setValues($)}copy($){return super.copy($),this.fragmentShader=$.fragmentShader,this.vertexShader=$.vertexShader,this.uniforms=u6($.uniforms),this.uniformsGroups=TZ($.uniformsGroups),this.defines=Object.assign({},$.defines),this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.fog=$.fog,this.lights=$.lights,this.clipping=$.clipping,this.extensions=Object.assign({},$.extensions),this.glslVersion=$.glslVersion,this}toJSON($){let J=super.toJSON($);J.glslVersion=this.glslVersion,J.uniforms={};for(let Z in this.uniforms){let X=this.uniforms[Z].value;if(X&&X.isTexture)J.uniforms[Z]={type:"t",value:X.toJSON($).uuid};else if(X&&X.isColor)J.uniforms[Z]={type:"c",value:X.getHex()};else if(X&&X.isVector2)J.uniforms[Z]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)J.uniforms[Z]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)J.uniforms[Z]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)J.uniforms[Z]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)J.uniforms[Z]={type:"m4",value:X.toArray()};else J.uniforms[Z]={value:X}}if(Object.keys(this.defines).length>0)J.defines=this.defines;J.vertexShader=this.vertexShader,J.fragmentShader=this.fragmentShader,J.lights=this.lights,J.clipping=this.clipping;let Q={};for(let Z in this.extensions)if(this.extensions[Z]===!0)Q[Z]=!0;if(Object.keys(Q).length>0)J.extensions=Q;return J}}class q9 extends O1{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new g0,this.projectionMatrix=new g0,this.projectionMatrixInverse=new g0,this.coordinateSystem=2000}copy($,J){return super.copy($,J),this.matrixWorldInverse.copy($.matrixWorldInverse),this.projectionMatrix.copy($.projectionMatrix),this.projectionMatrixInverse.copy($.projectionMatrixInverse),this.coordinateSystem=$.coordinateSystem,this}getWorldDirection($){return super.getWorldDirection($).negate()}updateMatrixWorld($){super.updateMatrixWorld($),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix($,J){super.updateWorldMatrix($,J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var e5=new C,HJ=new N0,UJ=new N0;class S1 extends q9{constructor($=50,J=1,Q=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=$,this.zoom=1,this.near=Q,this.far=Z,this.focus=10,this.aspect=J,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.fov=$.fov,this.zoom=$.zoom,this.near=$.near,this.far=$.far,this.focus=$.focus,this.aspect=$.aspect,this.view=$.view===null?null:Object.assign({},$.view),this.filmGauge=$.filmGauge,this.filmOffset=$.filmOffset,this}setFocalLength($){let J=0.5*this.getFilmHeight()/$;this.fov=A8*2*Math.atan(J),this.updateProjectionMatrix()}getFocalLength(){let $=Math.tan(C8*0.5*this.fov);return 0.5*this.getFilmHeight()/$}getEffectiveFOV(){return A8*2*Math.atan(Math.tan(C8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds($,J,Q){e5.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),J.set(e5.x,e5.y).multiplyScalar(-$/e5.z),e5.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(e5.x,e5.y).multiplyScalar(-$/e5.z)}getViewSize($,J){return this.getViewBounds($,HJ,UJ),J.subVectors(UJ,HJ)}setViewOffset($,J,Q,Z,K,X){if(this.aspect=$/J,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=this.near,J=$*Math.tan(C8*0.5*this.fov)/this.zoom,Q=2*J,Z=this.aspect*Q,K=-0.5*Z,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:q}=X;K+=X.offsetX*Z/W,J-=X.offsetY*Q/q,Z*=X.width/W,Q*=X.height/q}let Y=this.filmOffset;if(Y!==0)K+=$*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,J,J-Q,$,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.fov=this.fov,J.object.zoom=this.zoom,J.object.near=this.near,J.object.far=this.far,J.object.focus=this.focus,J.object.aspect=this.aspect,this.view!==null)J.object.view=Object.assign({},this.view);return J.object.filmGauge=this.filmGauge,J.object.filmOffset=this.filmOffset,J}}var f6=-90,b6=1;class N2 extends O1{constructor($,J,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new S1(f6,b6,$,J);Z.layers=this.layers,this.add(Z);let K=new S1(f6,b6,$,J);K.layers=this.layers,this.add(K);let X=new S1(f6,b6,$,J);X.layers=this.layers,this.add(X);let Y=new S1(f6,b6,$,J);Y.layers=this.layers,this.add(Y);let W=new S1(f6,b6,$,J);W.layers=this.layers,this.add(W);let q=new S1(f6,b6,$,J);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let $=this.coordinateSystem,J=this.children.concat(),[Q,Z,K,X,Y,W]=J;for(let q of J)this.remove(q);if($===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if($===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+$);for(let q of J)this.add(q),q.updateMatrixWorld()}update($,J){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==$.coordinateSystem)this.coordinateSystem=$.coordinateSystem,this.updateCoordinateSystem();let[K,X,Y,W,q,H]=this.children,G=$.getRenderTarget(),U=$.getActiveCubeFace(),F=$.getActiveMipmapLevel(),D=$.xr.enabled;$.xr.enabled=!1;let N=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,$.setRenderTarget(Q,0,Z),$.render(J,K),$.setRenderTarget(Q,1,Z),$.render(J,X),$.setRenderTarget(Q,2,Z),$.render(J,Y),$.setRenderTarget(Q,3,Z),$.render(J,W),$.setRenderTarget(Q,4,Z),$.render(J,q),Q.texture.generateMipmaps=N,$.setRenderTarget(Q,5,Z),$.render(J,H),$.setRenderTarget(G,U,F),$.xr.enabled=D,Q.texture.needsPMREMUpdate=!0}}class G9 extends x1{constructor($,J,Q,Z,K,X,Y,W,q,H){$=$!==void 0?$:[],J=J!==void 0?J:301;super($,J,Q,Z,K,X,Y,W,q,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images($){this.image=$}}class z2 extends f1{constructor($=1,J={}){super($,$,J);this.isWebGLCubeRenderTarget=!0;let Q={width:$,height:$,depth:1},Z=[Q,Q,Q,Q,Q,Q];this.texture=new G9(Z,J.mapping,J.wrapS,J.wrapT,J.magFilter,J.minFilter,J.format,J.type,J.anisotropy,J.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=J.generateMipmaps!==void 0?J.generateMipmaps:!1,this.texture.minFilter=J.minFilter!==void 0?J.minFilter:1006}fromEquirectangularTexture($,J){this.texture.type=J.type,this.texture.colorSpace=J.colorSpace,this.texture.generateMipmaps=J.generateMipmaps,this.texture.minFilter=J.minFilter,this.texture.magFilter=J.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new F1(5,5,5),K=new W1({name:"CubemapFromEquirect",uniforms:u6(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=J;let X=new R0(Z,K),Y=J.minFilter;if(J.minFilter===1008)J.minFilter=1006;return new N2(1,10,this).update($,X),J.minFilter=Y,X.geometry.dispose(),X.material.dispose(),this}clear($,J,Q,Z){let K=$.getRenderTarget();for(let X=0;X<6;X++)$.setRenderTarget(this,X),$.clear(J,Q,Z);$.setRenderTarget(K)}}var d7=new C,SZ=new C,xZ=new f0;class Y5{constructor($=new C(1,0,0),J=0){this.isPlane=!0,this.normal=$,this.constant=J}set($,J){return this.normal.copy($),this.constant=J,this}setComponents($,J,Q,Z){return this.normal.set($,J,Q),this.constant=Z,this}setFromNormalAndCoplanarPoint($,J){return this.normal.copy($),this.constant=-J.dot(this.normal),this}setFromCoplanarPoints($,J,Q){let Z=d7.subVectors(Q,J).cross(SZ.subVectors($,J)).normalize();return this.setFromNormalAndCoplanarPoint(Z,$),this}copy($){return this.normal.copy($.normal),this.constant=$.constant,this}normalize(){let $=1/this.normal.length();return this.normal.multiplyScalar($),this.constant*=$,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint($){return this.normal.dot($)+this.constant}distanceToSphere($){return this.distanceToPoint($.center)-$.radius}projectPoint($,J){return J.copy($).addScaledVector(this.normal,-this.distanceToPoint($))}intersectLine($,J){let Q=$.delta(d7),Z=this.normal.dot(Q);if(Z===0){if(this.distanceToPoint($.start)===0)return J.copy($.start);return null}let K=-($.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return J.copy($.start).addScaledVector(Q,K)}intersectsLine($){let J=this.distanceToPoint($.start),Q=this.distanceToPoint($.end);return J<0&&Q>0||Q<0&&J>0}intersectsBox($){return $.intersectsPlane(this)}intersectsSphere($){return $.intersectsPlane(this)}coplanarPoint($){return $.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4($,J){let Q=J||xZ.getNormalMatrix($),Z=this.coplanarPoint(d7).applyMatrix4($),K=this.normal.applyMatrix3(Q).normalize();return this.constant=-Z.dot(K),this}translate($){return this.constant-=$.dot(this.normal),this}equals($){return $.normal.equals(this.normal)&&$.constant===this.constant}clone(){return new this.constructor().copy(this)}}var F6=new N5,E4=new C;class v4{constructor($=new Y5,J=new Y5,Q=new Y5,Z=new Y5,K=new Y5,X=new Y5){this.planes=[$,J,Q,Z,K,X]}set($,J,Q,Z,K,X){let Y=this.planes;return Y[0].copy($),Y[1].copy(J),Y[2].copy(Q),Y[3].copy(Z),Y[4].copy(K),Y[5].copy(X),this}copy($){let J=this.planes;for(let Q=0;Q<6;Q++)J[Q].copy($.planes[Q]);return this}setFromProjectionMatrix($,J=2000){let Q=this.planes,Z=$.elements,K=Z[0],X=Z[1],Y=Z[2],W=Z[3],q=Z[4],H=Z[5],G=Z[6],U=Z[7],F=Z[8],D=Z[9],N=Z[10],z=Z[11],M=Z[12],V=Z[13],O=Z[14],R=Z[15];if(Q[0].setComponents(W-K,U-q,z-F,R-M).normalize(),Q[1].setComponents(W+K,U+q,z+F,R+M).normalize(),Q[2].setComponents(W+X,U+H,z+D,R+V).normalize(),Q[3].setComponents(W-X,U-H,z-D,R-V).normalize(),Q[4].setComponents(W-Y,U-G,z-N,R-O).normalize(),J===2000)Q[5].setComponents(W+Y,U+G,z+N,R+O).normalize();else if(J===2001)Q[5].setComponents(Y,G,N,O).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+J);return this}intersectsObject($){if($.boundingSphere!==void 0){if($.boundingSphere===null)$.computeBoundingSphere();F6.copy($.boundingSphere).applyMatrix4($.matrixWorld)}else{let J=$.geometry;if(J.boundingSphere===null)J.computeBoundingSphere();F6.copy(J.boundingSphere).applyMatrix4($.matrixWorld)}return this.intersectsSphere(F6)}intersectsSprite($){return F6.center.set(0,0,0),F6.radius=0.7071067811865476,F6.applyMatrix4($.matrixWorld),this.intersectsSphere(F6)}intersectsSphere($){let J=this.planes,Q=$.center,Z=-$.radius;for(let K=0;K<6;K++)if(J[K].distanceToPoint(Q)<Z)return!1;return!0}intersectsBox($){let J=this.planes;for(let Q=0;Q<6;Q++){let Z=J[Q];if(E4.x=Z.normal.x>0?$.max.x:$.min.x,E4.y=Z.normal.y>0?$.max.y:$.min.y,E4.z=Z.normal.z>0?$.max.z:$.min.z,Z.distanceToPoint(E4)<0)return!1}return!0}containsPoint($){let J=this.planes;for(let Q=0;Q<6;Q++)if(J[Q].distanceToPoint($)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function R2(){let $=null,J=!1,Q=null,Z=null;function K(X,Y){Q(X,Y),Z=$.requestAnimationFrame(K)}return{start:function(){if(J===!0)return;if(Q===null)return;Z=$.requestAnimationFrame(K),J=!0},stop:function(){$.cancelAnimationFrame(Z),J=!1},setAnimationLoop:function(X){Q=X},setContext:function(X){$=X}}}function yZ($){let J=new WeakMap;function Q(W,q){let{array:H,usage:G}=W,U=H.byteLength,F=$.createBuffer();$.bindBuffer(q,F),$.bufferData(q,H,G),W.onUploadCallback();let D;if(H instanceof Float32Array)D=$.FLOAT;else if(H instanceof Uint16Array)if(W.isFloat16BufferAttribute)D=$.HALF_FLOAT;else D=$.UNSIGNED_SHORT;else if(H instanceof Int16Array)D=$.SHORT;else if(H instanceof Uint32Array)D=$.UNSIGNED_INT;else if(H instanceof Int32Array)D=$.INT;else if(H instanceof Int8Array)D=$.BYTE;else if(H instanceof Uint8Array)D=$.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)D=$.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:F,type:D,bytesPerElement:H.BYTES_PER_ELEMENT,version:W.version,size:U}}function Z(W,q,H){let{array:G,updateRanges:U}=q;if($.bindBuffer(H,W),U.length===0)$.bufferSubData(H,0,G);else{U.sort((D,N)=>D.start-N.start);let F=0;for(let D=1;D<U.length;D++){let N=U[F],z=U[D];if(z.start<=N.start+N.count+1)N.count=Math.max(N.count,z.start+z.count-N.start);else++F,U[F]=z}U.length=F+1;for(let D=0,N=U.length;D<N;D++){let z=U[D];$.bufferSubData(H,z.start*G.BYTES_PER_ELEMENT,G,z.start,z.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(W){if(W.isInterleavedBufferAttribute)W=W.data;return J.get(W)}function X(W){if(W.isInterleavedBufferAttribute)W=W.data;let q=J.get(W);if(q)$.deleteBuffer(q.buffer),J.delete(W)}function Y(W,q){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let G=J.get(W);if(!G||G.version<W.version)J.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let H=J.get(W);if(H===void 0)J.set(W,Q(W,q));else if(H.version<W.version){if(H.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(H.buffer,W,q),H.version=W.version}}return{get:K,remove:X,update:Y}}class p5 extends Y1{constructor($=1,J=1,Q=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:$,height:J,widthSegments:Q,heightSegments:Z};let K=$/2,X=J/2,Y=Math.floor(Q),W=Math.floor(Z),q=Y+1,H=W+1,G=$/Y,U=J/W,F=[],D=[],N=[],z=[];for(let M=0;M<H;M++){let V=M*U-X;for(let O=0;O<q;O++){let R=O*G-K;D.push(R,-V,0),N.push(0,0,1),z.push(O/Y),z.push(1-M/W)}}for(let M=0;M<W;M++)for(let V=0;V<Y;V++){let O=V+q*M,R=V+q*(M+1),L=V+1+q*(M+1),I=V+1+q*M;F.push(O,R,I),F.push(R,L,I)}this.setIndex(F),this.setAttribute("position",new m0(D,3)),this.setAttribute("normal",new m0(N,3)),this.setAttribute("uv",new m0(z,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new p5($.width,$.height,$.widthSegments,$.heightSegments)}}var jZ=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hZ=`#ifdef USE_ALPHAHASH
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
#endif`,fZ=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bZ=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vZ=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pZ=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gZ=`#ifdef USE_AOMAP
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
#endif`,lZ=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mZ=`#ifdef USE_BATCHING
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
#endif`,uZ=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dZ=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cZ=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nZ=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iZ=`#ifdef USE_IRIDESCENCE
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
#endif`,oZ=`#ifdef USE_BUMPMAP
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
#endif`,sZ=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aZ=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rZ=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tZ=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eZ=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$K=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,JK=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QK=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ZK=`#define PI 3.141592653589793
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
} // validated`,KK=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,XK=`vec3 transformedNormal = objectNormal;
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
#endif`,WK=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YK=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qK=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GK=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HK="gl_FragColor = linearToOutputTexel( gl_FragColor );",UK=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FK=`#ifdef USE_ENVMAP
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
#endif`,VK=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,DK=`#ifdef USE_ENVMAP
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
#endif`,MK=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NK=`#ifdef USE_ENVMAP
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
#endif`,zK=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RK=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OK=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BK=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EK=`#ifdef USE_GRADIENTMAP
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
}`,wK=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_K=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LK=`uniform bool receiveShadow;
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
#endif`,kK=`#ifdef USE_ENVMAP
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
#endif`,AK=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PK=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SK=`PhysicalMaterial material;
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
#endif`,xK=`struct PhysicalMaterial {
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
}`,yK=`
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
#endif`,jK=`#if defined( RE_IndirectDiffuse )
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
#endif`,hK=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fK=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bK=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vK=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pK=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uK=`#if defined( USE_POINTS_UV )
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
#endif`,dK=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nK=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iK=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oK=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sK=`#ifdef USE_MORPHTARGETS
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
#endif`,aK=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rK=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tK=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q3=`#ifdef USE_NORMALMAP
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
#endif`,Z3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R3=`float getShadowMask() {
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
}`,O3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B3=`#ifdef USE_SKINNING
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
#endif`,E3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w3=`#ifdef USE_SKINNING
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
#endif`,_3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A3=`#ifdef USE_TRANSMISSION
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
#endif`,T3=`#ifdef USE_TRANSMISSION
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
#endif`,P3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j3=`uniform sampler2D t2D;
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
}`,h3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p3=`#include <common>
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
}`,g3=`#if DEPTH_PACKING == 3200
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
}`,l3=`#define DISTANCE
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
}`,m3=`#define DISTANCE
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
}`,u3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c3=`uniform float scale;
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
}`,n3=`uniform vec3 diffuse;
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
}`,i3=`#include <common>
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
}`,o3=`uniform vec3 diffuse;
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
}`,s3=`#define LAMBERT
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
}`,a3=`#define LAMBERT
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
}`,r3=`#define MATCAP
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
}`,t3=`#define MATCAP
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
}`,e3=`#define NORMAL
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
}`,$X=`#define NORMAL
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
}`,JX=`#define PHONG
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
}`,QX=`#define PHONG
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
}`,ZX=`#define STANDARD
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
}`,KX=`#define STANDARD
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
}`,XX=`#define TOON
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
}`,WX=`#define TOON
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
}`,YX=`uniform float size;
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
}`,qX=`uniform vec3 diffuse;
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
}`,GX=`#include <common>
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
}`,HX=`uniform vec3 color;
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
}`,UX=`uniform float rotation;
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
}`,FX=`uniform vec3 diffuse;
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
}`,v0={alphahash_fragment:jZ,alphahash_pars_fragment:hZ,alphamap_fragment:fZ,alphamap_pars_fragment:bZ,alphatest_fragment:vZ,alphatest_pars_fragment:pZ,aomap_fragment:gZ,aomap_pars_fragment:lZ,batching_pars_vertex:mZ,batching_vertex:uZ,begin_vertex:dZ,beginnormal_vertex:cZ,bsdfs:nZ,iridescence_fragment:iZ,bumpmap_pars_fragment:oZ,clipping_planes_fragment:sZ,clipping_planes_pars_fragment:aZ,clipping_planes_pars_vertex:rZ,clipping_planes_vertex:tZ,color_fragment:eZ,color_pars_fragment:$K,color_pars_vertex:JK,color_vertex:QK,common:ZK,cube_uv_reflection_fragment:KK,defaultnormal_vertex:XK,displacementmap_pars_vertex:WK,displacementmap_vertex:YK,emissivemap_fragment:qK,emissivemap_pars_fragment:GK,colorspace_fragment:HK,colorspace_pars_fragment:UK,envmap_fragment:FK,envmap_common_pars_fragment:VK,envmap_pars_fragment:DK,envmap_pars_vertex:MK,envmap_physical_pars_fragment:kK,envmap_vertex:NK,fog_vertex:zK,fog_pars_vertex:RK,fog_fragment:OK,fog_pars_fragment:BK,gradientmap_pars_fragment:EK,lightmap_pars_fragment:wK,lights_lambert_fragment:_K,lights_lambert_pars_fragment:CK,lights_pars_begin:LK,lights_toon_fragment:AK,lights_toon_pars_fragment:TK,lights_phong_fragment:PK,lights_phong_pars_fragment:IK,lights_physical_fragment:SK,lights_physical_pars_fragment:xK,lights_fragment_begin:yK,lights_fragment_maps:jK,lights_fragment_end:hK,logdepthbuf_fragment:fK,logdepthbuf_pars_fragment:bK,logdepthbuf_pars_vertex:vK,logdepthbuf_vertex:pK,map_fragment:gK,map_pars_fragment:lK,map_particle_fragment:mK,map_particle_pars_fragment:uK,metalnessmap_fragment:dK,metalnessmap_pars_fragment:cK,morphinstance_vertex:nK,morphcolor_vertex:iK,morphnormal_vertex:oK,morphtarget_pars_vertex:sK,morphtarget_vertex:aK,normal_fragment_begin:rK,normal_fragment_maps:tK,normal_pars_fragment:eK,normal_pars_vertex:$3,normal_vertex:J3,normalmap_pars_fragment:Q3,clearcoat_normal_fragment_begin:Z3,clearcoat_normal_fragment_maps:K3,clearcoat_pars_fragment:X3,iridescence_pars_fragment:W3,opaque_fragment:Y3,packing:q3,premultiplied_alpha_fragment:G3,project_vertex:H3,dithering_fragment:U3,dithering_pars_fragment:F3,roughnessmap_fragment:V3,roughnessmap_pars_fragment:D3,shadowmap_pars_fragment:M3,shadowmap_pars_vertex:N3,shadowmap_vertex:z3,shadowmask_pars_fragment:R3,skinbase_vertex:O3,skinning_pars_vertex:B3,skinning_vertex:E3,skinnormal_vertex:w3,specularmap_fragment:_3,specularmap_pars_fragment:C3,tonemapping_fragment:L3,tonemapping_pars_fragment:k3,transmission_fragment:A3,transmission_pars_fragment:T3,uv_pars_fragment:P3,uv_pars_vertex:I3,uv_vertex:S3,worldpos_vertex:x3,background_vert:y3,background_frag:j3,backgroundCube_vert:h3,backgroundCube_frag:f3,cube_vert:b3,cube_frag:v3,depth_vert:p3,depth_frag:g3,distanceRGBA_vert:l3,distanceRGBA_frag:m3,equirect_vert:u3,equirect_frag:d3,linedashed_vert:c3,linedashed_frag:n3,meshbasic_vert:i3,meshbasic_frag:o3,meshlambert_vert:s3,meshlambert_frag:a3,meshmatcap_vert:r3,meshmatcap_frag:t3,meshnormal_vert:e3,meshnormal_frag:$X,meshphong_vert:JX,meshphong_frag:QX,meshphysical_vert:ZX,meshphysical_frag:KX,meshtoon_vert:XX,meshtoon_frag:WX,points_vert:YX,points_frag:qX,shadow_vert:GX,shadow_frag:HX,sprite_vert:UX,sprite_frag:FX},Y0={common:{diffuse:{value:new q0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new f0},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new f0}},envmap:{envMap:{value:null},envMapRotation:{value:new f0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new f0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new f0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new f0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new f0},normalScale:{value:new N0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new f0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new f0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new f0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new f0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new q0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0},uvTransform:{value:new f0}},sprite:{diffuse:{value:new q0(16777215)},opacity:{value:1},center:{value:new N0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new f0},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0}}},C5={basic:{uniforms:l1([Y0.common,Y0.specularmap,Y0.envmap,Y0.aomap,Y0.lightmap,Y0.fog]),vertexShader:v0.meshbasic_vert,fragmentShader:v0.meshbasic_frag},lambert:{uniforms:l1([Y0.common,Y0.specularmap,Y0.envmap,Y0.aomap,Y0.lightmap,Y0.emissivemap,Y0.bumpmap,Y0.normalmap,Y0.displacementmap,Y0.fog,Y0.lights,{emissive:{value:new q0(0)}}]),vertexShader:v0.meshlambert_vert,fragmentShader:v0.meshlambert_frag},phong:{uniforms:l1([Y0.common,Y0.specularmap,Y0.envmap,Y0.aomap,Y0.lightmap,Y0.emissivemap,Y0.bumpmap,Y0.normalmap,Y0.displacementmap,Y0.fog,Y0.lights,{emissive:{value:new q0(0)},specular:{value:new q0(1118481)},shininess:{value:30}}]),vertexShader:v0.meshphong_vert,fragmentShader:v0.meshphong_frag},standard:{uniforms:l1([Y0.common,Y0.envmap,Y0.aomap,Y0.lightmap,Y0.emissivemap,Y0.bumpmap,Y0.normalmap,Y0.displacementmap,Y0.roughnessmap,Y0.metalnessmap,Y0.fog,Y0.lights,{emissive:{value:new q0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:v0.meshphysical_vert,fragmentShader:v0.meshphysical_frag},toon:{uniforms:l1([Y0.common,Y0.aomap,Y0.lightmap,Y0.emissivemap,Y0.bumpmap,Y0.normalmap,Y0.displacementmap,Y0.gradientmap,Y0.fog,Y0.lights,{emissive:{value:new q0(0)}}]),vertexShader:v0.meshtoon_vert,fragmentShader:v0.meshtoon_frag},matcap:{uniforms:l1([Y0.common,Y0.bumpmap,Y0.normalmap,Y0.displacementmap,Y0.fog,{matcap:{value:null}}]),vertexShader:v0.meshmatcap_vert,fragmentShader:v0.meshmatcap_frag},points:{uniforms:l1([Y0.points,Y0.fog]),vertexShader:v0.points_vert,fragmentShader:v0.points_frag},dashed:{uniforms:l1([Y0.common,Y0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:v0.linedashed_vert,fragmentShader:v0.linedashed_frag},depth:{uniforms:l1([Y0.common,Y0.displacementmap]),vertexShader:v0.depth_vert,fragmentShader:v0.depth_frag},normal:{uniforms:l1([Y0.common,Y0.bumpmap,Y0.normalmap,Y0.displacementmap,{opacity:{value:1}}]),vertexShader:v0.meshnormal_vert,fragmentShader:v0.meshnormal_frag},sprite:{uniforms:l1([Y0.sprite,Y0.fog]),vertexShader:v0.sprite_vert,fragmentShader:v0.sprite_frag},background:{uniforms:{uvTransform:{value:new f0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:v0.background_vert,fragmentShader:v0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new f0}},vertexShader:v0.backgroundCube_vert,fragmentShader:v0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:v0.cube_vert,fragmentShader:v0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:v0.equirect_vert,fragmentShader:v0.equirect_frag},distanceRGBA:{uniforms:l1([Y0.common,Y0.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:v0.distanceRGBA_vert,fragmentShader:v0.distanceRGBA_frag},shadow:{uniforms:l1([Y0.lights,Y0.fog,{color:{value:new q0(0)},opacity:{value:1}}]),vertexShader:v0.shadow_vert,fragmentShader:v0.shadow_frag}};C5.physical={uniforms:l1([C5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new f0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new f0},clearcoatNormalScale:{value:new N0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new f0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new f0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new f0},sheen:{value:0},sheenColor:{value:new q0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new f0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new f0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new f0},transmissionSamplerSize:{value:new N0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new f0},attenuationDistance:{value:0},attenuationColor:{value:new q0(0)},specularColor:{value:new q0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new f0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new f0},anisotropyVector:{value:new N0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new f0}}]),vertexShader:v0.meshphysical_vert,fragmentShader:v0.meshphysical_frag};var w4={r:0,b:0,g:0},V6=new J5,VX=new g0;function DX($,J,Q,Z,K,X,Y){let W=new q0(0),q=X===!0?0:1,H,G,U=null,F=0,D=null;function N(O){let R=O.isScene===!0?O.background:null;if(R&&R.isTexture)R=(O.backgroundBlurriness>0?Q:J).get(R);return R}function z(O){let R=!1,L=N(O);if(L===null)V(W,q);else if(L&&L.isColor)V(L,1),R=!0;let I=$.xr.getEnvironmentBlendMode();if(I==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(I==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if($.autoClear||R)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil)}function M(O,R){let L=N(R);if(L&&(L.isCubeTexture||L.mapping===306)){if(G===void 0)G=new R0(new F1(1,1,1),new W1({name:"BackgroundCubeMaterial",uniforms:u6(C5.backgroundCube.uniforms),vertexShader:C5.backgroundCube.vertexShader,fragmentShader:C5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(I,k,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(G);if(V6.copy(R.backgroundRotation),V6.x*=-1,V6.y*=-1,V6.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)V6.y*=-1,V6.z*=-1;if(G.material.uniforms.envMap.value=L,G.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(VX.makeRotationFromEuler(V6)),G.material.toneMapped=i0.getTransfer(L.colorSpace)!=="srgb",U!==L||F!==L.version||D!==$.toneMapping)G.material.needsUpdate=!0,U=L,F=L.version,D=$.toneMapping;G.layers.enableAll(),O.unshift(G,G.geometry,G.material,0,0,null)}else if(L&&L.isTexture){if(H===void 0)H=new R0(new p5(2,2),new W1({name:"BackgroundMaterial",uniforms:u6(C5.background.uniforms),vertexShader:C5.background.vertexShader,fragmentShader:C5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(H);if(H.material.uniforms.t2D.value=L,H.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,H.material.toneMapped=i0.getTransfer(L.colorSpace)!=="srgb",L.matrixAutoUpdate===!0)L.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(L.matrix),U!==L||F!==L.version||D!==$.toneMapping)H.material.needsUpdate=!0,U=L,F=L.version,D=$.toneMapping;H.layers.enableAll(),O.unshift(H,H.geometry,H.material,0,0,null)}}function V(O,R){O.getRGB(w4,M2($)),Z.buffers.color.setClear(w4.r,w4.g,w4.b,R,Y)}return{getClearColor:function(){return W},setClearColor:function(O,R=1){W.set(O),q=R,V(W,q)},getClearAlpha:function(){return q},setClearAlpha:function(O){q=O,V(W,q)},render:z,addToRenderList:M}}function MX($,J){let Q=$.getParameter($.MAX_VERTEX_ATTRIBS),Z={},K=F(null),X=K,Y=!1;function W(E,T,h,g,b){let u=!1,c=U(g,h,T);if(X!==c)X=c,H(X.object);if(u=D(E,g,h,b),u)N(E,g,h,b);if(b!==null)J.update(b,$.ELEMENT_ARRAY_BUFFER);if(u||Y){if(Y=!1,L(E,T,h,g),b!==null)$.bindBuffer($.ELEMENT_ARRAY_BUFFER,J.get(b).buffer)}}function q(){return $.createVertexArray()}function H(E){return $.bindVertexArray(E)}function G(E){return $.deleteVertexArray(E)}function U(E,T,h){let g=h.wireframe===!0,b=Z[E.id];if(b===void 0)b={},Z[E.id]=b;let u=b[T.id];if(u===void 0)u={},b[T.id]=u;let c=u[g];if(c===void 0)c=F(q()),u[g]=c;return c}function F(E){let T=[],h=[],g=[];for(let b=0;b<Q;b++)T[b]=0,h[b]=0,g[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:h,attributeDivisors:g,object:E,attributes:{},index:null}}function D(E,T,h,g){let b=X.attributes,u=T.attributes,c=0,s=h.getAttributes();for(let v in s)if(s[v].location>=0){let i=b[v],X0=u[v];if(X0===void 0){if(v==="instanceMatrix"&&E.instanceMatrix)X0=E.instanceMatrix;if(v==="instanceColor"&&E.instanceColor)X0=E.instanceColor}if(i===void 0)return!0;if(i.attribute!==X0)return!0;if(X0&&i.data!==X0.data)return!0;c++}if(X.attributesNum!==c)return!0;if(X.index!==g)return!0;return!1}function N(E,T,h,g){let b={},u=T.attributes,c=0,s=h.getAttributes();for(let v in s)if(s[v].location>=0){let i=u[v];if(i===void 0){if(v==="instanceMatrix"&&E.instanceMatrix)i=E.instanceMatrix;if(v==="instanceColor"&&E.instanceColor)i=E.instanceColor}let X0={};if(X0.attribute=i,i&&i.data)X0.data=i.data;b[v]=X0,c++}X.attributes=b,X.attributesNum=c,X.index=g}function z(){let E=X.newAttributes;for(let T=0,h=E.length;T<h;T++)E[T]=0}function M(E){V(E,0)}function V(E,T){let{newAttributes:h,enabledAttributes:g,attributeDivisors:b}=X;if(h[E]=1,g[E]===0)$.enableVertexAttribArray(E),g[E]=1;if(b[E]!==T)$.vertexAttribDivisor(E,T),b[E]=T}function O(){let{newAttributes:E,enabledAttributes:T}=X;for(let h=0,g=T.length;h<g;h++)if(T[h]!==E[h])$.disableVertexAttribArray(h),T[h]=0}function R(E,T,h,g,b,u,c){if(c===!0)$.vertexAttribIPointer(E,T,h,b,u);else $.vertexAttribPointer(E,T,h,g,b,u)}function L(E,T,h,g){z();let b=g.attributes,u=h.getAttributes(),c=T.defaultAttributeValues;for(let s in u){let v=u[s];if(v.location>=0){let K0=b[s];if(K0===void 0){if(s==="instanceMatrix"&&E.instanceMatrix)K0=E.instanceMatrix;if(s==="instanceColor"&&E.instanceColor)K0=E.instanceColor}if(K0!==void 0){let{normalized:i,itemSize:X0}=K0,V0=J.get(K0);if(V0===void 0)continue;let{buffer:d,type:$0,bytesPerElement:D0}=V0,L0=$0===$.INT||$0===$.UNSIGNED_INT||K0.gpuType===1013;if(K0.isInterleavedBufferAttribute){let W0=K0.data,k0=W0.stride,t0=K0.offset;if(W0.isInstancedInterleavedBuffer){for(let n0=0;n0<v.locationSize;n0++)V(v.location+n0,W0.meshPerAttribute);if(E.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=W0.meshPerAttribute*W0.count}else for(let n0=0;n0<v.locationSize;n0++)M(v.location+n0);$.bindBuffer($.ARRAY_BUFFER,d);for(let n0=0;n0<v.locationSize;n0++)R(v.location+n0,X0/v.locationSize,$0,i,k0*D0,(t0+X0/v.locationSize*n0)*D0,L0)}else{if(K0.isInstancedBufferAttribute){for(let W0=0;W0<v.locationSize;W0++)V(v.location+W0,K0.meshPerAttribute);if(E.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=K0.meshPerAttribute*K0.count}else for(let W0=0;W0<v.locationSize;W0++)M(v.location+W0);$.bindBuffer($.ARRAY_BUFFER,d);for(let W0=0;W0<v.locationSize;W0++)R(v.location+W0,X0/v.locationSize,$0,i,X0*D0,X0/v.locationSize*W0*D0,L0)}}else if(c!==void 0){let i=c[s];if(i!==void 0)switch(i.length){case 2:$.vertexAttrib2fv(v.location,i);break;case 3:$.vertexAttrib3fv(v.location,i);break;case 4:$.vertexAttrib4fv(v.location,i);break;default:$.vertexAttrib1fv(v.location,i)}}}}O()}function I(){f();for(let E in Z){let T=Z[E];for(let h in T){let g=T[h];for(let b in g)G(g[b].object),delete g[b];delete T[h]}delete Z[E]}}function k(E){if(Z[E.id]===void 0)return;let T=Z[E.id];for(let h in T){let g=T[h];for(let b in g)G(g[b].object),delete g[b];delete T[h]}delete Z[E.id]}function A(E){for(let T in Z){let h=Z[T];if(h[E.id]===void 0)continue;let g=h[E.id];for(let b in g)G(g[b].object),delete g[b];delete h[E.id]}}function f(){if(w(),Y=!0,X===K)return;X=K,H(X.object)}function w(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:W,reset:f,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:k,releaseStatesOfProgram:A,initAttributes:z,enableAttribute:M,disableUnusedAttributes:O}}function NX($,J,Q){let Z;function K(H){Z=H}function X(H,G){$.drawArrays(Z,H,G),Q.update(G,Z,1)}function Y(H,G,U){if(U===0)return;$.drawArraysInstanced(Z,H,G,U),Q.update(G,Z,U)}function W(H,G,U){if(U===0)return;J.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,H,0,G,0,U);let D=0;for(let N=0;N<U;N++)D+=G[N];Q.update(D,Z,1)}function q(H,G,U,F){if(U===0)return;let D=J.get("WEBGL_multi_draw");if(D===null)for(let N=0;N<H.length;N++)Y(H[N],G[N],F[N]);else{D.multiDrawArraysInstancedWEBGL(Z,H,0,G,0,F,0,U);let N=0;for(let z=0;z<U;z++)N+=G[z]*F[z];Q.update(N,Z,1)}}this.setMode=K,this.render=X,this.renderInstances=Y,this.renderMultiDraw=W,this.renderMultiDrawInstances=q}function zX($,J,Q,Z){let K;function X(){if(K!==void 0)return K;if(J.has("EXT_texture_filter_anisotropic")===!0){let A=J.get("EXT_texture_filter_anisotropic");K=$.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(A){if(A!==1023&&Z.convert(A)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(A){let f=A===1016&&(J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float"));if(A!==1009&&Z.convert(A)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!f)return!1;return!0}function q(A){if(A==="highp"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.HIGH_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.HIGH_FLOAT).precision>0)return"highp";A="mediump"}if(A==="mediump"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.MEDIUM_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=Q.precision!==void 0?Q.precision:"highp",G=q(H);if(G!==H)console.warn("THREE.WebGLRenderer:",H,"not supported, using",G,"instead."),H=G;let U=Q.logarithmicDepthBuffer===!0,F=Q.reverseDepthBuffer===!0&&J.has("EXT_clip_control"),D=$.getParameter($.MAX_TEXTURE_IMAGE_UNITS),N=$.getParameter($.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=$.getParameter($.MAX_TEXTURE_SIZE),M=$.getParameter($.MAX_CUBE_MAP_TEXTURE_SIZE),V=$.getParameter($.MAX_VERTEX_ATTRIBS),O=$.getParameter($.MAX_VERTEX_UNIFORM_VECTORS),R=$.getParameter($.MAX_VARYING_VECTORS),L=$.getParameter($.MAX_FRAGMENT_UNIFORM_VECTORS),I=N>0,k=$.getParameter($.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:X,getMaxPrecision:q,textureFormatReadable:Y,textureTypeReadable:W,precision:H,logarithmicDepthBuffer:U,reverseDepthBuffer:F,maxTextures:D,maxVertexTextures:N,maxTextureSize:z,maxCubemapSize:M,maxAttributes:V,maxVertexUniforms:O,maxVaryings:R,maxFragmentUniforms:L,vertexTextures:I,maxSamples:k}}function RX($){let J=this,Q=null,Z=0,K=!1,X=!1,Y=new Y5,W=new f0,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(U,F){let D=U.length!==0||F||Z!==0||K;return K=F,Z=U.length,D},this.beginShadows=function(){X=!0,G(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(U,F){Q=G(U,F,0)},this.setState=function(U,F,D){let{clippingPlanes:N,clipIntersection:z,clipShadows:M}=U,V=$.get(U);if(!K||N===null||N.length===0||X&&!M)if(X)G(null);else H();else{let O=X?0:Z,R=O*4,L=V.clippingState||null;q.value=L,L=G(N,F,R,D);for(let I=0;I!==R;++I)L[I]=Q[I];V.clippingState=L,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=O}};function H(){if(q.value!==Q)q.value=Q,q.needsUpdate=Z>0;J.numPlanes=Z,J.numIntersection=0}function G(U,F,D,N){let z=U!==null?U.length:0,M=null;if(z!==0){if(M=q.value,N!==!0||M===null){let V=D+z*4,O=F.matrixWorldInverse;if(W.getNormalMatrix(O),M===null||M.length<V)M=new Float32Array(V);for(let R=0,L=D;R!==z;++R,L+=4)Y.copy(U[R]).applyMatrix4(O,W),Y.normal.toArray(M,L),M[L+3]=Y.constant}q.value=M,q.needsUpdate=!0}return J.numPlanes=z,J.numIntersection=0,M}}function OX($){let J=new WeakMap;function Q(Y,W){if(W===303)Y.mapping=301;else if(W===304)Y.mapping=302;return Y}function Z(Y){if(Y&&Y.isTexture){let W=Y.mapping;if(W===303||W===304)if(J.has(Y)){let q=J.get(Y).texture;return Q(q,Y.mapping)}else{let q=Y.image;if(q&&q.height>0){let H=new z2(q.height);return H.fromEquirectangularTexture($,Y),J.set(Y,H),Y.addEventListener("dispose",K),Q(H.texture,Y.mapping)}else return null}}return Y}function K(Y){let W=Y.target;W.removeEventListener("dispose",K);let q=J.get(W);if(q!==void 0)J.delete(W),q.dispose()}function X(){J=new WeakMap}return{get:Z,dispose:X}}class I8 extends q9{constructor($=-1,J=1,Q=1,Z=-1,K=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=$,this.right=J,this.top=Q,this.bottom=Z,this.near=K,this.far=X,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.left=$.left,this.right=$.right,this.top=$.top,this.bottom=$.bottom,this.near=$.near,this.far=$.far,this.zoom=$.zoom,this.view=$.view===null?null:Object.assign({},$.view),this}setViewOffset($,J,Q,Z,K,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=(this.right-this.left)/(2*this.zoom),J=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=Q-$,X=Q+$,Y=Z+J,W=Z-J;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=q*this.view.offsetX,X=K+q*this.view.width,Y-=H*this.view.offsetY,W=Y-H*this.view.height}this.projectionMatrix.makeOrthographic(K,X,Y,W,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.zoom=this.zoom,J.object.left=this.left,J.object.right=this.right,J.object.top=this.top,J.object.bottom=this.bottom,J.object.near=this.near,J.object.far=this.far,this.view!==null)J.object.view=Object.assign({},this.view);return J}}var l6=4,FJ=[0.125,0.215,0.35,0.446,0.526,0.582],N6=20,c7=new I8,VJ=new q0,n7=null,i7=0,o7=0,s7=!1,M6=(1+Math.sqrt(5))/2,v6=1/M6,DJ=[new C(-M6,v6,0),new C(M6,v6,0),new C(-v6,0,M6),new C(v6,0,M6),new C(0,M6,-v6),new C(0,M6,v6),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class P8{constructor($){this._renderer=$,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene($,J=0,Q=0.1,Z=100){n7=this._renderer.getRenderTarget(),i7=this._renderer.getActiveCubeFace(),o7=this._renderer.getActiveMipmapLevel(),s7=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV($,Q,Z,K),J>0)this._blur(K,0,0,J);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular($,J=null){return this._fromTexture($,J)}fromCubemap($,J=null){return this._fromTexture($,J)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=zJ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=NJ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize($){this._lodMax=Math.floor(Math.log2($)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let $=0;$<this._lodPlanes.length;$++)this._lodPlanes[$].dispose()}_cleanup($){this._renderer.setRenderTarget(n7,i7,o7),this._renderer.xr.enabled=s7,$.scissorTest=!1,_4($,0,0,$.width,$.height)}_fromTexture($,J){if($.mapping===301||$.mapping===302)this._setSize($.image.length===0?16:$.image[0].width||$.image[0].image.width);else this._setSize($.image.width/4);n7=this._renderer.getRenderTarget(),i7=this._renderer.getActiveCubeFace(),o7=this._renderer.getActiveMipmapLevel(),s7=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=J||this._allocateTargets();return this._textureToCubeUV($,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let $=3*Math.max(this._cubeSize,112),J=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},Z=MJ($,J,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==$||this._pingPongRenderTarget.height!==J){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=MJ($,J,Q);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=BX(K)),this._blurMaterial=EX(K,$,J)}return Z}_compileMaterial($){let J=new R0(this._lodPlanes[0],$);this._renderer.compile(J,c7)}_sceneToCubeUV($,J,Q,Z){let Y=new S1(90,1,J,Q),W=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],H=this._renderer,G=H.autoClear,U=H.toneMapping;H.getClearColor(VJ),H.toneMapping=0,H.autoClear=!1;let F=new v5({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),D=new R0(new F1,F),N=!1,z=$.background;if(z){if(z.isColor)F.color.copy(z),$.background=null,N=!0}else F.color.copy(VJ),N=!0;for(let M=0;M<6;M++){let V=M%3;if(V===0)Y.up.set(0,W[M],0),Y.lookAt(q[M],0,0);else if(V===1)Y.up.set(0,0,W[M]),Y.lookAt(0,q[M],0);else Y.up.set(0,W[M],0),Y.lookAt(0,0,q[M]);let O=this._cubeSize;if(_4(Z,V*O,M>2?O:0,O,O),H.setRenderTarget(Z),N)H.render(D,Y);H.render($,Y)}D.geometry.dispose(),D.material.dispose(),H.toneMapping=U,H.autoClear=G,$.background=z}_textureToCubeUV($,J){let Q=this._renderer,Z=$.mapping===301||$.mapping===302;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=zJ();this._cubemapMaterial.uniforms.flipEnvMap.value=$.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=NJ();let K=Z?this._cubemapMaterial:this._equirectMaterial,X=new R0(this._lodPlanes[0],K),Y=K.uniforms;Y.envMap.value=$;let W=this._cubeSize;_4(J,0,0,3*W,2*W),Q.setRenderTarget(J),Q.render(X,c7)}_applyPMREM($){let J=this._renderer,Q=J.autoClear;J.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let X=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),Y=DJ[(Z-K-1)%DJ.length];this._blur($,K-1,K,X,Y)}J.autoClear=Q}_blur($,J,Q,Z,K){let X=this._pingPongRenderTarget;this._halfBlur($,X,J,Q,Z,"latitudinal",K),this._halfBlur(X,$,Q,Q,Z,"longitudinal",K)}_halfBlur($,J,Q,Z,K,X,Y){let W=this._renderer,q=this._blurMaterial;if(X!=="latitudinal"&&X!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let H=3,G=new R0(this._lodPlanes[Z],q),U=q.uniforms,F=this._sizeLods[Q]-1,D=isFinite(K)?Math.PI/(2*F):2*Math.PI/(2*N6-1),N=K/D,z=isFinite(K)?1+Math.floor(H*N):N6;if(z>N6)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${z} samples when the maximum is set to ${N6}`);let M=[],V=0;for(let k=0;k<N6;++k){let A=k/N,f=Math.exp(-A*A/2);if(M.push(f),k===0)V+=f;else if(k<z)V+=2*f}for(let k=0;k<M.length;k++)M[k]=M[k]/V;if(U.envMap.value=$.texture,U.samples.value=z,U.weights.value=M,U.latitudinal.value=X==="latitudinal",Y)U.poleAxis.value=Y;let{_lodMax:O}=this;U.dTheta.value=D,U.mipInt.value=O-Q;let R=this._sizeLods[Z],L=3*R*(Z>O-l6?Z-O+l6:0),I=4*(this._cubeSize-R);_4(J,L,I,3*R,2*R),W.setRenderTarget(J),W.render(G,c7)}}function BX($){let J=[],Q=[],Z=[],K=$,X=$-l6+1+FJ.length;for(let Y=0;Y<X;Y++){let W=Math.pow(2,K);Q.push(W);let q=1/W;if(Y>$-l6)q=FJ[Y-$+l6-1];else if(Y===0)q=0;Z.push(q);let H=1/(W-2),G=-H,U=1+H,F=[G,G,U,G,U,U,G,G,U,U,G,U],D=6,N=6,z=3,M=2,V=1,O=new Float32Array(z*N*D),R=new Float32Array(M*N*D),L=new Float32Array(V*N*D);for(let k=0;k<D;k++){let A=k%3*2/3-1,f=k>2?0:-1,w=[A,f,0,A+0.6666666666666666,f,0,A+0.6666666666666666,f+1,0,A,f,0,A+0.6666666666666666,f+1,0,A,f+1,0];O.set(w,z*N*k),R.set(F,M*N*k);let E=[k,k,k,k,k,k];L.set(E,V*N*k)}let I=new Y1;if(I.setAttribute("position",new M1(O,z)),I.setAttribute("uv",new M1(R,M)),I.setAttribute("faceIndex",new M1(L,V)),J.push(I),K>l6)K--}return{lodPlanes:J,sizeLods:Q,sigmas:Z}}function MJ($,J,Q){let Z=new f1($,J,Q);return Z.texture.mapping=306,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function _4($,J,Q,Z,K){$.viewport.set(J,Q,Z,K),$.scissor.set(J,Q,Z,K)}function EX($,J,Q){let Z=new Float32Array(N6),K=new C(0,1,0);return new W1({name:"SphericalGaussianBlur",defines:{n:N6,CUBEUV_TEXEL_WIDTH:1/J,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${$}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:H9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function NJ(){return new W1({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:H9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function zJ(){return new W1({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:H9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function H9(){return`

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
	`}function wX($){let J=new WeakMap,Q=null;function Z(W){if(W&&W.isTexture){let q=W.mapping,H=q===303||q===304,G=q===301||q===302;if(H||G){let U=J.get(W),F=U!==void 0?U.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==F){if(Q===null)Q=new P8($);return U=H?Q.fromEquirectangular(W,U):Q.fromCubemap(W,U),U.texture.pmremVersion=W.pmremVersion,J.set(W,U),U.texture}else if(U!==void 0)return U.texture;else{let D=W.image;if(H&&D&&D.height>0||G&&D&&K(D)){if(Q===null)Q=new P8($);return U=H?Q.fromEquirectangular(W):Q.fromCubemap(W),U.texture.pmremVersion=W.pmremVersion,J.set(W,U),W.addEventListener("dispose",X),U.texture}else return null}}}return W}function K(W){let q=0,H=6;for(let G=0;G<H;G++)if(W[G]!==void 0)q++;return q===H}function X(W){let q=W.target;q.removeEventListener("dispose",X);let H=J.get(q);if(H!==void 0)J.delete(q),H.dispose()}function Y(){if(J=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:Z,dispose:Y}}function _X($){let J={};function Q(Z){if(J[Z]!==void 0)return J[Z];let K;switch(Z){case"WEBGL_depth_texture":K=$.getExtension("WEBGL_depth_texture")||$.getExtension("MOZ_WEBGL_depth_texture")||$.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=$.getExtension("EXT_texture_filter_anisotropic")||$.getExtension("MOZ_EXT_texture_filter_anisotropic")||$.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=$.getExtension("WEBGL_compressed_texture_s3tc")||$.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=$.getExtension("WEBGL_compressed_texture_pvrtc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=$.getExtension(Z)}return J[Z]=K,K}return{has:function(Z){return Q(Z)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function(Z){let K=Q(Z);if(K===null)w8("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function CX($,J,Q,Z){let K={},X=new WeakMap;function Y(U){let F=U.target;if(F.index!==null)J.remove(F.index);for(let N in F.attributes)J.remove(F.attributes[N]);for(let N in F.morphAttributes){let z=F.morphAttributes[N];for(let M=0,V=z.length;M<V;M++)J.remove(z[M])}F.removeEventListener("dispose",Y),delete K[F.id];let D=X.get(F);if(D)J.remove(D),X.delete(F);if(Z.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;Q.memory.geometries--}function W(U,F){if(K[F.id]===!0)return F;return F.addEventListener("dispose",Y),K[F.id]=!0,Q.memory.geometries++,F}function q(U){let F=U.attributes;for(let N in F)J.update(F[N],$.ARRAY_BUFFER);let D=U.morphAttributes;for(let N in D){let z=D[N];for(let M=0,V=z.length;M<V;M++)J.update(z[M],$.ARRAY_BUFFER)}}function H(U){let F=[],D=U.index,N=U.attributes.position,z=0;if(D!==null){let O=D.array;z=D.version;for(let R=0,L=O.length;R<L;R+=3){let I=O[R+0],k=O[R+1],A=O[R+2];F.push(I,k,k,A,A,I)}}else if(N!==void 0){let O=N.array;z=N.version;for(let R=0,L=O.length/3-1;R<L;R+=3){let I=R+0,k=R+1,A=R+2;F.push(I,k,k,A,A,I)}}else return;let M=new((H2(F))?Y9:W9)(F,1);M.version=z;let V=X.get(U);if(V)J.remove(V);X.set(U,M)}function G(U){let F=X.get(U);if(F){let D=U.index;if(D!==null){if(F.version<D.version)H(U)}}else H(U);return X.get(U)}return{get:W,update:q,getWireframeAttribute:G}}function LX($,J,Q){let Z;function K(F){Z=F}let X,Y;function W(F){X=F.type,Y=F.bytesPerElement}function q(F,D){$.drawElements(Z,D,X,F*Y),Q.update(D,Z,1)}function H(F,D,N){if(N===0)return;$.drawElementsInstanced(Z,D,X,F*Y,N),Q.update(D,Z,N)}function G(F,D,N){if(N===0)return;J.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,D,0,X,F,0,N);let M=0;for(let V=0;V<N;V++)M+=D[V];Q.update(M,Z,1)}function U(F,D,N,z){if(N===0)return;let M=J.get("WEBGL_multi_draw");if(M===null)for(let V=0;V<F.length;V++)H(F[V]/Y,D[V],z[V]);else{M.multiDrawElementsInstancedWEBGL(Z,D,0,X,F,0,z,0,N);let V=0;for(let O=0;O<N;O++)V+=D[O]*z[O];Q.update(V,Z,1)}}this.setMode=K,this.setIndex=W,this.render=q,this.renderInstances=H,this.renderMultiDraw=G,this.renderMultiDrawInstances=U}function kX($){let J={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(X,Y,W){switch(Q.calls++,Y){case $.TRIANGLES:Q.triangles+=W*(X/3);break;case $.LINES:Q.lines+=W*(X/2);break;case $.LINE_STRIP:Q.lines+=W*(X-1);break;case $.LINE_LOOP:Q.lines+=W*X;break;case $.POINTS:Q.points+=W*X;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function K(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:J,render:Q,programs:null,autoReset:!0,reset:K,update:Z}}function AX($,J,Q){let Z=new WeakMap,K=new s0;function X(Y,W,q){let H=Y.morphTargetInfluences,G=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,U=G!==void 0?G.length:0,F=Z.get(W);if(F===void 0||F.count!==U){let w=function(){A.dispose(),Z.delete(W),W.removeEventListener("dispose",w)};if(F!==void 0)F.texture.dispose();let D=W.morphAttributes.position!==void 0,N=W.morphAttributes.normal!==void 0,z=W.morphAttributes.color!==void 0,M=W.morphAttributes.position||[],V=W.morphAttributes.normal||[],O=W.morphAttributes.color||[],R=0;if(D===!0)R=1;if(N===!0)R=2;if(z===!0)R=3;let L=W.attributes.position.count*R,I=1;if(L>J.maxTextureSize)I=Math.ceil(L/J.maxTextureSize),L=J.maxTextureSize;let k=new Float32Array(L*I*4*U),A=new K9(k,L,I,U);A.type=1015,A.needsUpdate=!0;let f=R*4;for(let E=0;E<U;E++){let T=M[E],h=V[E],g=O[E],b=L*I*4*E;for(let u=0;u<T.count;u++){let c=u*f;if(D===!0)K.fromBufferAttribute(T,u),k[b+c+0]=K.x,k[b+c+1]=K.y,k[b+c+2]=K.z,k[b+c+3]=0;if(N===!0)K.fromBufferAttribute(h,u),k[b+c+4]=K.x,k[b+c+5]=K.y,k[b+c+6]=K.z,k[b+c+7]=0;if(z===!0)K.fromBufferAttribute(g,u),k[b+c+8]=K.x,k[b+c+9]=K.y,k[b+c+10]=K.z,k[b+c+11]=g.itemSize===4?K.w:1}}F={count:U,texture:A,size:new N0(L,I)},Z.set(W,F),W.addEventListener("dispose",w)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)q.getUniforms().setValue($,"morphTexture",Y.morphTexture,Q);else{let D=0;for(let z=0;z<H.length;z++)D+=H[z];let N=W.morphTargetsRelative?1:1-D;q.getUniforms().setValue($,"morphTargetBaseInfluence",N),q.getUniforms().setValue($,"morphTargetInfluences",H)}q.getUniforms().setValue($,"morphTargetsTexture",F.texture,Q),q.getUniforms().setValue($,"morphTargetsTextureSize",F.size)}return{update:X}}function TX($,J,Q,Z){let K=new WeakMap;function X(q){let H=Z.render.frame,G=q.geometry,U=J.get(q,G);if(K.get(U)!==H)J.update(U),K.set(U,H);if(q.isInstancedMesh){if(q.hasEventListener("dispose",W)===!1)q.addEventListener("dispose",W);if(K.get(q)!==H){if(Q.update(q.instanceMatrix,$.ARRAY_BUFFER),q.instanceColor!==null)Q.update(q.instanceColor,$.ARRAY_BUFFER);K.set(q,H)}}if(q.isSkinnedMesh){let F=q.skeleton;if(K.get(F)!==H)F.update(),K.set(F,H)}return U}function Y(){K=new WeakMap}function W(q){let H=q.target;if(H.removeEventListener("dispose",W),Q.remove(H.instanceMatrix),H.instanceColor!==null)Q.remove(H.instanceColor)}return{update:X,dispose:Y}}class U9 extends x1{constructor($,J,Q,Z,K,X,Y,W,q,H=1026){if(H!==1026&&H!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&H===1026)Q=1014;if(Q===void 0&&H===1027)Q=1020;super(null,Z,K,X,Y,W,H,Q,q);this.isDepthTexture=!0,this.image={width:$,height:J},this.magFilter=Y!==void 0?Y:1003,this.minFilter=W!==void 0?W:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy($){return super.copy($),this.compareFunction=$.compareFunction,this}toJSON($){let J=super.toJSON($);if(this.compareFunction!==null)J.compareFunction=this.compareFunction;return J}}var O2=new x1,RJ=new U9(1,1),B2=new K9,E2=new V2,w2=new G9,OJ=[],BJ=[],EJ=new Float32Array(16),wJ=new Float32Array(9),_J=new Float32Array(4);function a6($,J,Q){let Z=$[0];if(Z<=0||Z>0)return $;let K=J*Q,X=OJ[K];if(X===void 0)X=new Float32Array(K),OJ[K]=X;if(J!==0){Z.toArray(X,0);for(let Y=1,W=0;Y!==J;++Y)W+=Q,$[Y].toArray(X,W)}return X}function w1($,J){if($.length!==J.length)return!1;for(let Q=0,Z=$.length;Q<Z;Q++)if($[Q]!==J[Q])return!1;return!0}function _1($,J){for(let Q=0,Z=J.length;Q<Z;Q++)$[Q]=J[Q]}function p4($,J){let Q=BJ[J];if(Q===void 0)Q=new Int32Array(J),BJ[J]=Q;for(let Z=0;Z!==J;++Z)Q[Z]=$.allocateTextureUnit();return Q}function PX($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1f(this.addr,J),Q[0]=J}function IX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2f(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(w1(Q,J))return;$.uniform2fv(this.addr,J),_1(Q,J)}}function SX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3f(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else if(J.r!==void 0){if(Q[0]!==J.r||Q[1]!==J.g||Q[2]!==J.b)$.uniform3f(this.addr,J.r,J.g,J.b),Q[0]=J.r,Q[1]=J.g,Q[2]=J.b}else{if(w1(Q,J))return;$.uniform3fv(this.addr,J),_1(Q,J)}}function xX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4f(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(w1(Q,J))return;$.uniform4fv(this.addr,J),_1(Q,J)}}function yX($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(w1(Q,J))return;$.uniformMatrix2fv(this.addr,!1,J),_1(Q,J)}else{if(w1(Q,Z))return;_J.set(Z),$.uniformMatrix2fv(this.addr,!1,_J),_1(Q,Z)}}function jX($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(w1(Q,J))return;$.uniformMatrix3fv(this.addr,!1,J),_1(Q,J)}else{if(w1(Q,Z))return;wJ.set(Z),$.uniformMatrix3fv(this.addr,!1,wJ),_1(Q,Z)}}function hX($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(w1(Q,J))return;$.uniformMatrix4fv(this.addr,!1,J),_1(Q,J)}else{if(w1(Q,Z))return;EJ.set(Z),$.uniformMatrix4fv(this.addr,!1,EJ),_1(Q,Z)}}function fX($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1i(this.addr,J),Q[0]=J}function bX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2i(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(w1(Q,J))return;$.uniform2iv(this.addr,J),_1(Q,J)}}function vX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3i(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(w1(Q,J))return;$.uniform3iv(this.addr,J),_1(Q,J)}}function pX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4i(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(w1(Q,J))return;$.uniform4iv(this.addr,J),_1(Q,J)}}function gX($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1ui(this.addr,J),Q[0]=J}function lX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2ui(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(w1(Q,J))return;$.uniform2uiv(this.addr,J),_1(Q,J)}}function mX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3ui(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(w1(Q,J))return;$.uniform3uiv(this.addr,J),_1(Q,J)}}function uX($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4ui(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(w1(Q,J))return;$.uniform4uiv(this.addr,J),_1(Q,J)}}function dX($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===$.SAMPLER_2D_SHADOW)RJ.compareFunction=515,X=RJ;else X=O2;Q.setTexture2D(J||X,K)}function cX($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;Q.setTexture3D(J||E2,K)}function nX($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;Q.setTextureCube(J||w2,K)}function iX($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;Q.setTexture2DArray(J||B2,K)}function oX($){switch($){case 5126:return PX;case 35664:return IX;case 35665:return SX;case 35666:return xX;case 35674:return yX;case 35675:return jX;case 35676:return hX;case 5124:case 35670:return fX;case 35667:case 35671:return bX;case 35668:case 35672:return vX;case 35669:case 35673:return pX;case 5125:return gX;case 36294:return lX;case 36295:return mX;case 36296:return uX;case 35678:case 36198:case 36298:case 36306:case 35682:return dX;case 35679:case 36299:case 36307:return cX;case 35680:case 36300:case 36308:case 36293:return nX;case 36289:case 36303:case 36311:case 36292:return iX}}function sX($,J){$.uniform1fv(this.addr,J)}function aX($,J){let Q=a6(J,this.size,2);$.uniform2fv(this.addr,Q)}function rX($,J){let Q=a6(J,this.size,3);$.uniform3fv(this.addr,Q)}function tX($,J){let Q=a6(J,this.size,4);$.uniform4fv(this.addr,Q)}function eX($,J){let Q=a6(J,this.size,4);$.uniformMatrix2fv(this.addr,!1,Q)}function $W($,J){let Q=a6(J,this.size,9);$.uniformMatrix3fv(this.addr,!1,Q)}function JW($,J){let Q=a6(J,this.size,16);$.uniformMatrix4fv(this.addr,!1,Q)}function QW($,J){$.uniform1iv(this.addr,J)}function ZW($,J){$.uniform2iv(this.addr,J)}function KW($,J){$.uniform3iv(this.addr,J)}function XW($,J){$.uniform4iv(this.addr,J)}function WW($,J){$.uniform1uiv(this.addr,J)}function YW($,J){$.uniform2uiv(this.addr,J)}function qW($,J){$.uniform3uiv(this.addr,J)}function GW($,J){$.uniform4uiv(this.addr,J)}function HW($,J,Q){let Z=this.cache,K=J.length,X=p4(Q,K);if(!w1(Z,X))$.uniform1iv(this.addr,X),_1(Z,X);for(let Y=0;Y!==K;++Y)Q.setTexture2D(J[Y]||O2,X[Y])}function UW($,J,Q){let Z=this.cache,K=J.length,X=p4(Q,K);if(!w1(Z,X))$.uniform1iv(this.addr,X),_1(Z,X);for(let Y=0;Y!==K;++Y)Q.setTexture3D(J[Y]||E2,X[Y])}function FW($,J,Q){let Z=this.cache,K=J.length,X=p4(Q,K);if(!w1(Z,X))$.uniform1iv(this.addr,X),_1(Z,X);for(let Y=0;Y!==K;++Y)Q.setTextureCube(J[Y]||w2,X[Y])}function VW($,J,Q){let Z=this.cache,K=J.length,X=p4(Q,K);if(!w1(Z,X))$.uniform1iv(this.addr,X),_1(Z,X);for(let Y=0;Y!==K;++Y)Q.setTexture2DArray(J[Y]||B2,X[Y])}function DW($){switch($){case 5126:return sX;case 35664:return aX;case 35665:return rX;case 35666:return tX;case 35674:return eX;case 35675:return $W;case 35676:return JW;case 5124:case 35670:return QW;case 35667:case 35671:return ZW;case 35668:case 35672:return KW;case 35669:case 35673:return XW;case 5125:return WW;case 36294:return YW;case 36295:return qW;case 36296:return GW;case 35678:case 36198:case 36298:case 36306:case 35682:return HW;case 35679:case 36299:case 36307:return UW;case 35680:case 36300:case 36308:case 36293:return FW;case 36289:case 36303:case 36311:case 36292:return VW}}class _2{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.setValue=oX(J.type)}}class C2{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.size=J.size,this.setValue=DW(J.type)}}class L2{constructor($){this.id=$,this.seq=[],this.map={}}setValue($,J,Q){let Z=this.seq;for(let K=0,X=Z.length;K!==X;++K){let Y=Z[K];Y.setValue($,J[Y.id],Q)}}}var a7=/(\w+)(\])?(\[|\.)?/g;function CJ($,J){$.seq.push(J),$.map[J.id]=J}function MW($,J,Q){let Z=$.name,K=Z.length;a7.lastIndex=0;while(!0){let X=a7.exec(Z),Y=a7.lastIndex,W=X[1],q=X[2]==="]",H=X[3];if(q)W=W|0;if(H===void 0||H==="["&&Y+2===K){CJ(Q,H===void 0?new _2(W,$,J):new C2(W,$,J));break}else{let U=Q.map[W];if(U===void 0)U=new L2(W),CJ(Q,U);Q=U}}}class k8{constructor($,J){this.seq=[],this.map={};let Q=$.getProgramParameter(J,$.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;++Z){let K=$.getActiveUniform(J,Z),X=$.getUniformLocation(J,K.name);MW(K,X,this)}}setValue($,J,Q,Z){let K=this.map[J];if(K!==void 0)K.setValue($,Q,Z)}setOptional($,J,Q){let Z=J[Q];if(Z!==void 0)this.setValue($,Q,Z)}static upload($,J,Q,Z){for(let K=0,X=J.length;K!==X;++K){let Y=J[K],W=Q[Y.id];if(W.needsUpdate!==!1)Y.setValue($,W.value,Z)}}static seqWithValue($,J){let Q=[];for(let Z=0,K=$.length;Z!==K;++Z){let X=$[Z];if(X.id in J)Q.push(X)}return Q}}function LJ($,J,Q){let Z=$.createShader(J);return $.shaderSource(Z,Q),$.compileShader(Z),Z}var NW=37297,zW=0;function RW($,J){let Q=$.split(`
`),Z=[],K=Math.max(J-6,0),X=Math.min(J+6,Q.length);for(let Y=K;Y<X;Y++){let W=Y+1;Z.push(`${W===J?">":" "} ${W}: ${Q[Y]}`)}return Z.join(`
`)}var kJ=new f0;function OW($){i0._getMatrix(kJ,i0.workingColorSpace,$);let J=`mat3( ${kJ.elements.map((Q)=>Q.toFixed(4))} )`;switch(i0.getTransfer($)){case"linear":return[J,"LinearTransferOETF"];case"srgb":return[J,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",$),[J,"LinearTransferOETF"]}}function AJ($,J,Q){let Z=$.getShaderParameter(J,$.COMPILE_STATUS),K=$.getShaderInfoLog(J).trim();if(Z&&K==="")return"";let X=/ERROR: 0:(\d+)/.exec(K);if(X){let Y=parseInt(X[1]);return Q.toUpperCase()+`

`+K+`

`+RW($.getShaderSource(J),Y)}else return K}function BW($,J){let Q=OW(J);return[`vec4 ${$}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function EW($,J){let Q;switch(J){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",J),Q="Linear"}return"vec3 "+$+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var C4=new C;function wW(){i0.getLuminanceCoefficients(C4);let $=C4.x.toFixed(4),J=C4.y.toFixed(4),Q=C4.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$}, ${J}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function _W($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_8).join(`
`)}function CW($){let J=[];for(let Q in $){let Z=$[Q];if(Z===!1)continue;J.push("#define "+Q+" "+Z)}return J.join(`
`)}function LW($,J){let Q={},Z=$.getProgramParameter(J,$.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let X=$.getActiveAttrib(J,K),Y=X.name,W=1;if(X.type===$.FLOAT_MAT2)W=2;if(X.type===$.FLOAT_MAT3)W=3;if(X.type===$.FLOAT_MAT4)W=4;Q[Y]={type:X.type,location:$.getAttribLocation(J,Y),locationSize:W}}return Q}function _8($){return $!==""}function TJ($,J){let Q=J.numSpotLightShadows+J.numSpotLightMaps-J.numSpotLightShadowsWithMaps;return $.replace(/NUM_DIR_LIGHTS/g,J.numDirLights).replace(/NUM_SPOT_LIGHTS/g,J.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,J.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,J.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,J.numPointLights).replace(/NUM_HEMI_LIGHTS/g,J.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,J.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,J.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,J.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,J.numPointLightShadows)}function PJ($,J){return $.replace(/NUM_CLIPPING_PLANES/g,J.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,J.numClippingPlanes-J.numClipIntersection)}var kW=/^[ \t]*#include +<([\w\d./]+)>/gm;function $9($){return $.replace(kW,TW)}var AW=new Map;function TW($,J){let Q=v0[J];if(Q===void 0){let Z=AW.get(J);if(Z!==void 0)Q=v0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',J,Z);else throw Error("Can not resolve #include <"+J+">")}return $9(Q)}var PW=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function IJ($){return $.replace(PW,IW)}function IW($,J,Q,Z){let K="";for(let X=parseInt(J);X<parseInt(Q);X++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return K}function SJ($){let J=`precision ${$.precision} float;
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
#define LOW_PRECISION`;return J}function SW($){let J="SHADOWMAP_TYPE_BASIC";if($.shadowMapType===1)J="SHADOWMAP_TYPE_PCF";else if($.shadowMapType===2)J="SHADOWMAP_TYPE_PCF_SOFT";else if($.shadowMapType===3)J="SHADOWMAP_TYPE_VSM";return J}function xW($){let J="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case 301:case 302:J="ENVMAP_TYPE_CUBE";break;case 306:J="ENVMAP_TYPE_CUBE_UV";break}return J}function yW($){let J="ENVMAP_MODE_REFLECTION";if($.envMap)switch($.envMapMode){case 302:J="ENVMAP_MODE_REFRACTION";break}return J}function jW($){let J="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case 0:J="ENVMAP_BLENDING_MULTIPLY";break;case 1:J="ENVMAP_BLENDING_MIX";break;case 2:J="ENVMAP_BLENDING_ADD";break}return J}function hW($){let J=$.envMapCubeUVHeight;if(J===null)return null;let Q=Math.log2(J)-2,Z=1/J;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:Z,maxMip:Q}}function fW($,J,Q,Z){let K=$.getContext(),X=Q.defines,Y=Q.vertexShader,W=Q.fragmentShader,q=SW(Q),H=xW(Q),G=yW(Q),U=jW(Q),F=hW(Q),D=_W(Q),N=CW(X),z=K.createProgram(),M,V,O=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(_8).join(`
`),M.length>0)M+=`
`;if(V=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(_8).join(`
`),V.length>0)V+=`
`}else M=[SJ(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+G:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(_8).join(`
`),V=[SJ(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+H:"",Q.envMap?"#define "+G:"",Q.envMap?"#define "+U:"",F?"#define CUBEUV_TEXEL_WIDTH "+F.texelWidth:"",F?"#define CUBEUV_TEXEL_HEIGHT "+F.texelHeight:"",F?"#define CUBEUV_MAX_MIP "+F.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?v0.tonemapping_pars_fragment:"",Q.toneMapping!==0?EW("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",v0.colorspace_pars_fragment,BW("linearToOutputTexel",Q.outputColorSpace),wW(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(_8).join(`
`);if(Y=$9(Y),Y=TJ(Y,Q),Y=PJ(Y,Q),W=$9(W),W=TJ(W,Q),W=PJ(W,Q),Y=IJ(Y),W=IJ(W),Q.isRawShaderMaterial!==!0)O=`#version 300 es
`,M=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,V=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+V;let R=O+M+Y,L=O+V+W,I=LJ(K,K.VERTEX_SHADER,R),k=LJ(K,K.FRAGMENT_SHADER,L);if(K.attachShader(z,I),K.attachShader(z,k),Q.index0AttributeName!==void 0)K.bindAttribLocation(z,0,Q.index0AttributeName);else if(Q.morphTargets===!0)K.bindAttribLocation(z,0,"position");K.linkProgram(z);function A(T){if($.debug.checkShaderErrors){let h=K.getProgramInfoLog(z).trim(),g=K.getShaderInfoLog(I).trim(),b=K.getShaderInfoLog(k).trim(),u=!0,c=!0;if(K.getProgramParameter(z,K.LINK_STATUS)===!1)if(u=!1,typeof $.debug.onShaderError==="function")$.debug.onShaderError(K,z,I,k);else{let s=AJ(K,I,"vertex"),v=AJ(K,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(z,K.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+h+`
`+s+`
`+v)}else if(h!=="")console.warn("THREE.WebGLProgram: Program Info Log:",h);else if(g===""||b==="")c=!1;if(c)T.diagnostics={runnable:u,programLog:h,vertexShader:{log:g,prefix:M},fragmentShader:{log:b,prefix:V}}}K.deleteShader(I),K.deleteShader(k),f=new k8(K,z),w=LW(K,z)}let f;this.getUniforms=function(){if(f===void 0)A(this);return f};let w;this.getAttributes=function(){if(w===void 0)A(this);return w};let E=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=K.getProgramParameter(z,NW);return E},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(z),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=zW++,this.cacheKey=J,this.usedTimes=1,this.program=z,this.vertexShader=I,this.fragmentShader=k,this}var bW=0;class k2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update($){let{vertexShader:J,fragmentShader:Q}=$,Z=this._getShaderStage(J),K=this._getShaderStage(Q),X=this._getShaderCacheForMaterial($);if(X.has(Z)===!1)X.add(Z),Z.usedTimes++;if(X.has(K)===!1)X.add(K),K.usedTimes++;return this}remove($){let J=this.materialCache.get($);for(let Q of J)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete($),this}getVertexShaderID($){return this._getShaderStage($.vertexShader).id}getFragmentShaderID($){return this._getShaderStage($.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial($){let J=this.materialCache,Q=J.get($);if(Q===void 0)Q=new Set,J.set($,Q);return Q}_getShaderStage($){let J=this.shaderCache,Q=J.get($);if(Q===void 0)Q=new A2($),J.set($,Q);return Q}}class A2{constructor($){this.id=bW++,this.code=$,this.usedTimes=0}}function vW($,J,Q,Z,K,X,Y){let W=new X9,q=new k2,H=new Set,G=[],U=K.logarithmicDepthBuffer,F=K.vertexTextures,D=K.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function z(w){if(H.add(w),w===0)return"uv";return`uv${w}`}function M(w,E,T,h,g){let b=h.fog,u=g.geometry,c=w.isMeshStandardMaterial?h.environment:null,s=(w.isMeshStandardMaterial?Q:J).get(w.envMap||c),v=!!s&&s.mapping===306?s.image.height:null,K0=N[w.type];if(w.precision!==null){if(D=K.getMaxPrecision(w.precision),D!==w.precision)console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",D,"instead.")}let i=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,X0=i!==void 0?i.length:0,V0=0;if(u.morphAttributes.position!==void 0)V0=1;if(u.morphAttributes.normal!==void 0)V0=2;if(u.morphAttributes.color!==void 0)V0=3;let d,$0,D0,L0;if(K0){let e0=C5[K0];d=e0.vertexShader,$0=e0.fragmentShader}else d=w.vertexShader,$0=w.fragmentShader,q.update(w),D0=q.getVertexShaderID(w),L0=q.getFragmentShaderID(w);let W0=$.getRenderTarget(),k0=$.state.buffers.depth.getReversed(),t0=g.isInstancedMesh===!0,n0=g.isBatchedMesh===!0,o0=!!w.map,A1=!!w.matcap,j=!!s,T1=!!w.aoMap,Z1=!!w.lightMap,K1=!!w.bumpMap,B0=!!w.normalMap,z1=!!w.displacementMap,A0=!!w.emissiveMap,x0=!!w.metalnessMap,P=!!w.roughnessMap,B=w.anisotropy>0,p=w.clearcoat>0,t=w.dispersion>0,e=w.iridescence>0,n=w.sheen>0,T0=w.transmission>0,G0=B&&!!w.anisotropyMap,z0=p&&!!w.clearcoatMap,y0=p&&!!w.clearcoatNormalMap,Q0=p&&!!w.clearcoatRoughnessMap,M0=e&&!!w.iridescenceMap,l0=e&&!!w.iridescenceThicknessMap,I0=n&&!!w.sheenColorMap,O0=n&&!!w.sheenRoughnessMap,j0=!!w.specularMap,p0=!!w.specularColorMap,N1=!!w.specularIntensityMap,S=T0&&!!w.transmissionMap,J0=T0&&!!w.thicknessMap,o=!!w.gradientMap,a=!!w.alphaMap,F0=w.alphaTest>0,H0=!!w.alphaHash,b0=!!w.extensions,R1=0;if(w.toneMapped){if(W0===null||W0.isXRRenderTarget===!0)R1=$.toneMapping}let P1={shaderID:K0,shaderType:w.type,shaderName:w.name,vertexShader:d,fragmentShader:$0,defines:w.defines,customVertexShaderID:D0,customFragmentShaderID:L0,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:D,batching:n0,batchingColor:n0&&g._colorsTexture!==null,instancing:t0,instancingColor:t0&&g.instanceColor!==null,instancingMorph:t0&&g.morphTexture!==null,supportsVertexTextures:F,outputColorSpace:W0===null?$.outputColorSpace:W0.isXRRenderTarget===!0?W0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!w.alphaToCoverage,map:o0,matcap:A1,envMap:j,envMapMode:j&&s.mapping,envMapCubeUVHeight:v,aoMap:T1,lightMap:Z1,bumpMap:K1,normalMap:B0,displacementMap:F&&z1,emissiveMap:A0,normalMapObjectSpace:B0&&w.normalMapType===1,normalMapTangentSpace:B0&&w.normalMapType===0,metalnessMap:x0,roughnessMap:P,anisotropy:B,anisotropyMap:G0,clearcoat:p,clearcoatMap:z0,clearcoatNormalMap:y0,clearcoatRoughnessMap:Q0,dispersion:t,iridescence:e,iridescenceMap:M0,iridescenceThicknessMap:l0,sheen:n,sheenColorMap:I0,sheenRoughnessMap:O0,specularMap:j0,specularColorMap:p0,specularIntensityMap:N1,transmission:T0,transmissionMap:S,thicknessMap:J0,gradientMap:o,opaque:w.transparent===!1&&w.blending===1&&w.alphaToCoverage===!1,alphaMap:a,alphaTest:F0,alphaHash:H0,combine:w.combine,mapUv:o0&&z(w.map.channel),aoMapUv:T1&&z(w.aoMap.channel),lightMapUv:Z1&&z(w.lightMap.channel),bumpMapUv:K1&&z(w.bumpMap.channel),normalMapUv:B0&&z(w.normalMap.channel),displacementMapUv:z1&&z(w.displacementMap.channel),emissiveMapUv:A0&&z(w.emissiveMap.channel),metalnessMapUv:x0&&z(w.metalnessMap.channel),roughnessMapUv:P&&z(w.roughnessMap.channel),anisotropyMapUv:G0&&z(w.anisotropyMap.channel),clearcoatMapUv:z0&&z(w.clearcoatMap.channel),clearcoatNormalMapUv:y0&&z(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q0&&z(w.clearcoatRoughnessMap.channel),iridescenceMapUv:M0&&z(w.iridescenceMap.channel),iridescenceThicknessMapUv:l0&&z(w.iridescenceThicknessMap.channel),sheenColorMapUv:I0&&z(w.sheenColorMap.channel),sheenRoughnessMapUv:O0&&z(w.sheenRoughnessMap.channel),specularMapUv:j0&&z(w.specularMap.channel),specularColorMapUv:p0&&z(w.specularColorMap.channel),specularIntensityMapUv:N1&&z(w.specularIntensityMap.channel),transmissionMapUv:S&&z(w.transmissionMap.channel),thicknessMapUv:J0&&z(w.thicknessMap.channel),alphaMapUv:a&&z(w.alphaMap.channel),vertexTangents:!!u.attributes.tangent&&(B0||B),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!u.attributes.uv&&(o0||a),fog:!!b,useFog:w.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:U,reverseDepthBuffer:k0,skinning:g.isSkinnedMesh===!0,morphTargets:u.morphAttributes.position!==void 0,morphNormals:u.morphAttributes.normal!==void 0,morphColors:u.morphAttributes.color!==void 0,morphTargetsCount:X0,morphTextureStride:V0,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:w.dithering,shadowMapEnabled:$.shadowMap.enabled&&T.length>0,shadowMapType:$.shadowMap.type,toneMapping:R1,decodeVideoTexture:o0&&w.map.isVideoTexture===!0&&i0.getTransfer(w.map.colorSpace)==="srgb",decodeVideoTextureEmissive:A0&&w.emissiveMap.isVideoTexture===!0&&i0.getTransfer(w.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===2,flipSided:w.side===1,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:b0&&w.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(b0&&w.extensions.multiDraw===!0||n0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return P1.vertexUv1s=H.has(1),P1.vertexUv2s=H.has(2),P1.vertexUv3s=H.has(3),H.clear(),P1}function V(w){let E=[];if(w.shaderID)E.push(w.shaderID);else E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID);if(w.defines!==void 0)for(let T in w.defines)E.push(T),E.push(w.defines[T]);if(w.isRawShaderMaterial===!1)O(E,w),R(E,w),E.push($.outputColorSpace);return E.push(w.customProgramCacheKey),E.join()}function O(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function R(w,E){if(W.disableAll(),E.supportsVertexTextures)W.enable(0);if(E.instancing)W.enable(1);if(E.instancingColor)W.enable(2);if(E.instancingMorph)W.enable(3);if(E.matcap)W.enable(4);if(E.envMap)W.enable(5);if(E.normalMapObjectSpace)W.enable(6);if(E.normalMapTangentSpace)W.enable(7);if(E.clearcoat)W.enable(8);if(E.iridescence)W.enable(9);if(E.alphaTest)W.enable(10);if(E.vertexColors)W.enable(11);if(E.vertexAlphas)W.enable(12);if(E.vertexUv1s)W.enable(13);if(E.vertexUv2s)W.enable(14);if(E.vertexUv3s)W.enable(15);if(E.vertexTangents)W.enable(16);if(E.anisotropy)W.enable(17);if(E.alphaHash)W.enable(18);if(E.batching)W.enable(19);if(E.dispersion)W.enable(20);if(E.batchingColor)W.enable(21);if(w.push(W.mask),W.disableAll(),E.fog)W.enable(0);if(E.useFog)W.enable(1);if(E.flatShading)W.enable(2);if(E.logarithmicDepthBuffer)W.enable(3);if(E.reverseDepthBuffer)W.enable(4);if(E.skinning)W.enable(5);if(E.morphTargets)W.enable(6);if(E.morphNormals)W.enable(7);if(E.morphColors)W.enable(8);if(E.premultipliedAlpha)W.enable(9);if(E.shadowMapEnabled)W.enable(10);if(E.doubleSided)W.enable(11);if(E.flipSided)W.enable(12);if(E.useDepthPacking)W.enable(13);if(E.dithering)W.enable(14);if(E.transmission)W.enable(15);if(E.sheen)W.enable(16);if(E.opaque)W.enable(17);if(E.pointsUvs)W.enable(18);if(E.decodeVideoTexture)W.enable(19);if(E.decodeVideoTextureEmissive)W.enable(20);if(E.alphaToCoverage)W.enable(21);w.push(W.mask)}function L(w){let E=N[w.type],T;if(E){let h=C5[E];T=m1.clone(h.uniforms)}else T=w.uniforms;return T}function I(w,E){let T;for(let h=0,g=G.length;h<g;h++){let b=G[h];if(b.cacheKey===E){T=b,++T.usedTimes;break}}if(T===void 0)T=new fW($,E,w,X),G.push(T);return T}function k(w){if(--w.usedTimes===0){let E=G.indexOf(w);G[E]=G[G.length-1],G.pop(),w.destroy()}}function A(w){q.remove(w)}function f(){q.dispose()}return{getParameters:M,getProgramCacheKey:V,getUniforms:L,acquireProgram:I,releaseProgram:k,releaseShaderCache:A,programs:G,dispose:f}}function pW(){let $=new WeakMap;function J(Y){return $.has(Y)}function Q(Y){let W=$.get(Y);if(W===void 0)W={},$.set(Y,W);return W}function Z(Y){$.delete(Y)}function K(Y,W,q){$.get(Y)[W]=q}function X(){$=new WeakMap}return{has:J,get:Q,remove:Z,update:K,dispose:X}}function gW($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.material.id!==J.material.id)return $.material.id-J.material.id;else if($.z!==J.z)return $.z-J.z;else return $.id-J.id}function xJ($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.z!==J.z)return J.z-$.z;else return $.id-J.id}function yJ(){let $=[],J=0,Q=[],Z=[],K=[];function X(){J=0,Q.length=0,Z.length=0,K.length=0}function Y(U,F,D,N,z,M){let V=$[J];if(V===void 0)V={id:U.id,object:U,geometry:F,material:D,groupOrder:N,renderOrder:U.renderOrder,z,group:M},$[J]=V;else V.id=U.id,V.object=U,V.geometry=F,V.material=D,V.groupOrder=N,V.renderOrder=U.renderOrder,V.z=z,V.group=M;return J++,V}function W(U,F,D,N,z,M){let V=Y(U,F,D,N,z,M);if(D.transmission>0)Z.push(V);else if(D.transparent===!0)K.push(V);else Q.push(V)}function q(U,F,D,N,z,M){let V=Y(U,F,D,N,z,M);if(D.transmission>0)Z.unshift(V);else if(D.transparent===!0)K.unshift(V);else Q.unshift(V)}function H(U,F){if(Q.length>1)Q.sort(U||gW);if(Z.length>1)Z.sort(F||xJ);if(K.length>1)K.sort(F||xJ)}function G(){for(let U=J,F=$.length;U<F;U++){let D=$[U];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:Q,transmissive:Z,transparent:K,init:X,push:W,unshift:q,finish:G,sort:H}}function lW(){let $=new WeakMap;function J(Z,K){let X=$.get(Z),Y;if(X===void 0)Y=new yJ,$.set(Z,[Y]);else if(K>=X.length)Y=new yJ,X.push(Y);else Y=X[K];return Y}function Q(){$=new WeakMap}return{get:J,dispose:Q}}function mW(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={direction:new C,color:new q0};break;case"SpotLight":Q={position:new C,direction:new C,color:new q0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new C,color:new q0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new C,skyColor:new q0,groundColor:new q0};break;case"RectAreaLight":Q={color:new q0,position:new C,halfWidth:new C,halfHeight:new C};break}return $[J.id]=Q,Q}}}function uW(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N0};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N0};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N0,shadowCameraNear:1,shadowCameraFar:1000};break}return $[J.id]=Q,Q}}}var dW=0;function cW($,J){return(J.castShadow?2:0)-($.castShadow?2:0)+(J.map?1:0)-($.map?1:0)}function nW($){let J=new mW,Q=uW(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)Z.probe.push(new C);let K=new C,X=new g0,Y=new g0;function W(H){let G=0,U=0,F=0;for(let w=0;w<9;w++)Z.probe[w].set(0,0,0);let D=0,N=0,z=0,M=0,V=0,O=0,R=0,L=0,I=0,k=0,A=0;H.sort(cW);for(let w=0,E=H.length;w<E;w++){let T=H[w],h=T.color,g=T.intensity,b=T.distance,u=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)G+=h.r*g,U+=h.g*g,F+=h.b*g;else if(T.isLightProbe){for(let c=0;c<9;c++)Z.probe[c].addScaledVector(T.sh.coefficients[c],g);A++}else if(T.isDirectionalLight){let c=J.get(T);if(c.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let s=T.shadow,v=Q.get(T);v.shadowIntensity=s.intensity,v.shadowBias=s.bias,v.shadowNormalBias=s.normalBias,v.shadowRadius=s.radius,v.shadowMapSize=s.mapSize,Z.directionalShadow[D]=v,Z.directionalShadowMap[D]=u,Z.directionalShadowMatrix[D]=T.shadow.matrix,O++}Z.directional[D]=c,D++}else if(T.isSpotLight){let c=J.get(T);c.position.setFromMatrixPosition(T.matrixWorld),c.color.copy(h).multiplyScalar(g),c.distance=b,c.coneCos=Math.cos(T.angle),c.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),c.decay=T.decay,Z.spot[z]=c;let s=T.shadow;if(T.map){if(Z.spotLightMap[I]=T.map,I++,s.updateMatrices(T),T.castShadow)k++}if(Z.spotLightMatrix[z]=s.matrix,T.castShadow){let v=Q.get(T);v.shadowIntensity=s.intensity,v.shadowBias=s.bias,v.shadowNormalBias=s.normalBias,v.shadowRadius=s.radius,v.shadowMapSize=s.mapSize,Z.spotShadow[z]=v,Z.spotShadowMap[z]=u,L++}z++}else if(T.isRectAreaLight){let c=J.get(T);c.color.copy(h).multiplyScalar(g),c.halfWidth.set(T.width*0.5,0,0),c.halfHeight.set(0,T.height*0.5,0),Z.rectArea[M]=c,M++}else if(T.isPointLight){let c=J.get(T);if(c.color.copy(T.color).multiplyScalar(T.intensity),c.distance=T.distance,c.decay=T.decay,T.castShadow){let s=T.shadow,v=Q.get(T);v.shadowIntensity=s.intensity,v.shadowBias=s.bias,v.shadowNormalBias=s.normalBias,v.shadowRadius=s.radius,v.shadowMapSize=s.mapSize,v.shadowCameraNear=s.camera.near,v.shadowCameraFar=s.camera.far,Z.pointShadow[N]=v,Z.pointShadowMap[N]=u,Z.pointShadowMatrix[N]=T.shadow.matrix,R++}Z.point[N]=c,N++}else if(T.isHemisphereLight){let c=J.get(T);c.skyColor.copy(T.color).multiplyScalar(g),c.groundColor.copy(T.groundColor).multiplyScalar(g),Z.hemi[V]=c,V++}}if(M>0)if($.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=Y0.LTC_FLOAT_1,Z.rectAreaLTC2=Y0.LTC_FLOAT_2;else Z.rectAreaLTC1=Y0.LTC_HALF_1,Z.rectAreaLTC2=Y0.LTC_HALF_2;Z.ambient[0]=G,Z.ambient[1]=U,Z.ambient[2]=F;let f=Z.hash;if(f.directionalLength!==D||f.pointLength!==N||f.spotLength!==z||f.rectAreaLength!==M||f.hemiLength!==V||f.numDirectionalShadows!==O||f.numPointShadows!==R||f.numSpotShadows!==L||f.numSpotMaps!==I||f.numLightProbes!==A)Z.directional.length=D,Z.spot.length=z,Z.rectArea.length=M,Z.point.length=N,Z.hemi.length=V,Z.directionalShadow.length=O,Z.directionalShadowMap.length=O,Z.pointShadow.length=R,Z.pointShadowMap.length=R,Z.spotShadow.length=L,Z.spotShadowMap.length=L,Z.directionalShadowMatrix.length=O,Z.pointShadowMatrix.length=R,Z.spotLightMatrix.length=L+I-k,Z.spotLightMap.length=I,Z.numSpotLightShadowsWithMaps=k,Z.numLightProbes=A,f.directionalLength=D,f.pointLength=N,f.spotLength=z,f.rectAreaLength=M,f.hemiLength=V,f.numDirectionalShadows=O,f.numPointShadows=R,f.numSpotShadows=L,f.numSpotMaps=I,f.numLightProbes=A,Z.version=dW++}function q(H,G){let U=0,F=0,D=0,N=0,z=0,M=G.matrixWorldInverse;for(let V=0,O=H.length;V<O;V++){let R=H[V];if(R.isDirectionalLight){let L=Z.directional[U];L.direction.setFromMatrixPosition(R.matrixWorld),K.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(K),L.direction.transformDirection(M),U++}else if(R.isSpotLight){let L=Z.spot[D];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(M),L.direction.setFromMatrixPosition(R.matrixWorld),K.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(K),L.direction.transformDirection(M),D++}else if(R.isRectAreaLight){let L=Z.rectArea[N];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(M),Y.identity(),X.copy(R.matrixWorld),X.premultiply(M),Y.extractRotation(X),L.halfWidth.set(R.width*0.5,0,0),L.halfHeight.set(0,R.height*0.5,0),L.halfWidth.applyMatrix4(Y),L.halfHeight.applyMatrix4(Y),N++}else if(R.isPointLight){let L=Z.point[F];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(M),F++}else if(R.isHemisphereLight){let L=Z.hemi[z];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(M),z++}}}return{setup:W,setupView:q,state:Z}}function jJ($){let J=new nW($),Q=[],Z=[];function K(G){H.camera=G,Q.length=0,Z.length=0}function X(G){Q.push(G)}function Y(G){Z.push(G)}function W(){J.setup(Q)}function q(G){J.setupView(Q,G)}let H={lightsArray:Q,shadowsArray:Z,camera:null,lights:J,transmissionRenderTarget:{}};return{init:K,state:H,setupLights:W,setupLightsView:q,pushLight:X,pushShadow:Y}}function iW($){let J=new WeakMap;function Q(K,X=0){let Y=J.get(K),W;if(Y===void 0)W=new jJ($),J.set(K,[W]);else if(X>=Y.length)W=new jJ($),Y.push(W);else W=Y[X];return W}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}class g4 extends k5{static get type(){return"MeshDepthMaterial"}constructor($){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues($)}copy($){return super.copy($),this.depthPacking=$.depthPacking,this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this}}class l4 extends k5{static get type(){return"MeshDistanceMaterial"}constructor($){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues($)}copy($){return super.copy($),this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this}}var oW=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sW=`uniform sampler2D shadow_pass;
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
}`;function aW($,J,Q){let Z=new v4,K=new N0,X=new N0,Y=new s0,W=new g4({depthPacking:3201}),q=new l4,H={},G=Q.maxTextureSize,U={[0]:1,[1]:0,[2]:2},F=new W1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new N0},radius:{value:4}},vertexShader:oW,fragmentShader:sW}),D=F.clone();D.defines.HORIZONTAL_PASS=1;let N=new Y1;N.setAttribute("position",new M1(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new R0(N,F),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let V=this.type;this.render=function(k,A,f){if(M.enabled===!1)return;if(M.autoUpdate===!1&&M.needsUpdate===!1)return;if(k.length===0)return;let w=$.getRenderTarget(),E=$.getActiveCubeFace(),T=$.getActiveMipmapLevel(),h=$.state;h.setBlending(0),h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=V!==3&&this.type===3,b=V===3&&this.type!==3;for(let u=0,c=k.length;u<c;u++){let s=k[u],v=s.shadow;if(v===void 0){console.warn("THREE.WebGLShadowMap:",s,"has no shadow.");continue}if(v.autoUpdate===!1&&v.needsUpdate===!1)continue;K.copy(v.mapSize);let K0=v.getFrameExtents();if(K.multiply(K0),X.copy(v.mapSize),K.x>G||K.y>G){if(K.x>G)X.x=Math.floor(G/K0.x),K.x=X.x*K0.x,v.mapSize.x=X.x;if(K.y>G)X.y=Math.floor(G/K0.y),K.y=X.y*K0.y,v.mapSize.y=X.y}if(v.map===null||g===!0||b===!0){let X0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(v.map!==null)v.map.dispose();v.map=new f1(K.x,K.y,X0),v.map.texture.name=s.name+".shadowMap",v.camera.updateProjectionMatrix()}$.setRenderTarget(v.map),$.clear();let i=v.getViewportCount();for(let X0=0;X0<i;X0++){let V0=v.getViewport(X0);Y.set(X.x*V0.x,X.y*V0.y,X.x*V0.z,X.y*V0.w),h.viewport(Y),v.updateMatrices(s,X0),Z=v.getFrustum(),L(A,f,v.camera,s,this.type)}if(v.isPointLightShadow!==!0&&this.type===3)O(v,f);v.needsUpdate=!1}V=this.type,M.needsUpdate=!1,$.setRenderTarget(w,E,T)};function O(k,A){let f=J.update(z);if(F.defines.VSM_SAMPLES!==k.blurSamples)F.defines.VSM_SAMPLES=k.blurSamples,D.defines.VSM_SAMPLES=k.blurSamples,F.needsUpdate=!0,D.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new f1(K.x,K.y);F.uniforms.shadow_pass.value=k.map.texture,F.uniforms.resolution.value=k.mapSize,F.uniforms.radius.value=k.radius,$.setRenderTarget(k.mapPass),$.clear(),$.renderBufferDirect(A,null,f,F,z,null),D.uniforms.shadow_pass.value=k.mapPass.texture,D.uniforms.resolution.value=k.mapSize,D.uniforms.radius.value=k.radius,$.setRenderTarget(k.map),$.clear(),$.renderBufferDirect(A,null,f,D,z,null)}function R(k,A,f,w){let E=null,T=f.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(T!==void 0)E=T;else if(E=f.isPointLight===!0?q:W,$.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let h=E.uuid,g=A.uuid,b=H[h];if(b===void 0)b={},H[h]=b;let u=b[g];if(u===void 0)u=E.clone(),b[g]=u,A.addEventListener("dispose",I);E=u}if(E.visible=A.visible,E.wireframe=A.wireframe,w===3)E.side=A.shadowSide!==null?A.shadowSide:A.side;else E.side=A.shadowSide!==null?A.shadowSide:U[A.side];if(E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,f.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let h=$.properties.get(E);h.light=f}return E}function L(k,A,f,w,E){if(k.visible===!1)return;if(k.layers.test(A.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&E===3)&&(!k.frustumCulled||Z.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(f.matrixWorldInverse,k.matrixWorld);let g=J.update(k),b=k.material;if(Array.isArray(b)){let u=g.groups;for(let c=0,s=u.length;c<s;c++){let v=u[c],K0=b[v.materialIndex];if(K0&&K0.visible){let i=R(k,K0,w,E);k.onBeforeShadow($,k,A,f,g,i,v),$.renderBufferDirect(f,null,g,i,k,v),k.onAfterShadow($,k,A,f,g,i,v)}}}else if(b.visible){let u=R(k,b,w,E);k.onBeforeShadow($,k,A,f,g,u,null),$.renderBufferDirect(f,null,g,u,k,null),k.onAfterShadow($,k,A,f,g,u,null)}}}let h=k.children;for(let g=0,b=h.length;g<b;g++)L(h[g],A,f,w,E)}function I(k){k.target.removeEventListener("dispose",I);for(let f in H){let w=H[f],E=k.target.uuid;if(E in w)w[E].dispose(),delete w[E]}}}var rW={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function tW($,J){function Q(){let S=!1,J0=new s0,o=null,a=new s0(0,0,0,0);return{setMask:function(F0){if(o!==F0&&!S)$.colorMask(F0,F0,F0,F0),o=F0},setLocked:function(F0){S=F0},setClear:function(F0,H0,b0,R1,P1){if(P1===!0)F0*=R1,H0*=R1,b0*=R1;if(J0.set(F0,H0,b0,R1),a.equals(J0)===!1)$.clearColor(F0,H0,b0,R1),a.copy(J0)},reset:function(){S=!1,o=null,a.set(-1,0,0,0)}}}function Z(){let S=!1,J0=!1,o=null,a=null,F0=null;return{setReversed:function(H0){if(J0!==H0){let b0=J.get("EXT_clip_control");if(J0)b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.ZERO_TO_ONE_EXT);else b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.NEGATIVE_ONE_TO_ONE_EXT);let R1=F0;F0=null,this.setClear(R1)}J0=H0},getReversed:function(){return J0},setTest:function(H0){if(H0)W0($.DEPTH_TEST);else k0($.DEPTH_TEST)},setMask:function(H0){if(o!==H0&&!S)$.depthMask(H0),o=H0},setFunc:function(H0){if(J0)H0=rW[H0];if(a!==H0){switch(H0){case 0:$.depthFunc($.NEVER);break;case 1:$.depthFunc($.ALWAYS);break;case 2:$.depthFunc($.LESS);break;case 3:$.depthFunc($.LEQUAL);break;case 4:$.depthFunc($.EQUAL);break;case 5:$.depthFunc($.GEQUAL);break;case 6:$.depthFunc($.GREATER);break;case 7:$.depthFunc($.NOTEQUAL);break;default:$.depthFunc($.LEQUAL)}a=H0}},setLocked:function(H0){S=H0},setClear:function(H0){if(F0!==H0){if(J0)H0=1-H0;$.clearDepth(H0),F0=H0}},reset:function(){S=!1,o=null,a=null,F0=null,J0=!1}}}function K(){let S=!1,J0=null,o=null,a=null,F0=null,H0=null,b0=null,R1=null,P1=null;return{setTest:function(e0){if(!S)if(e0)W0($.STENCIL_TEST);else k0($.STENCIL_TEST)},setMask:function(e0){if(J0!==e0&&!S)$.stencilMask(e0),J0=e0},setFunc:function(e0,P5,O5){if(o!==e0||a!==P5||F0!==O5)$.stencilFunc(e0,P5,O5),o=e0,a=P5,F0=O5},setOp:function(e0,P5,O5){if(H0!==e0||b0!==P5||R1!==O5)$.stencilOp(e0,P5,O5),H0=e0,b0=P5,R1=O5},setLocked:function(e0){S=e0},setClear:function(e0){if(P1!==e0)$.clearStencil(e0),P1=e0},reset:function(){S=!1,J0=null,o=null,a=null,F0=null,H0=null,b0=null,R1=null,P1=null}}}let X=new Q,Y=new Z,W=new K,q=new WeakMap,H=new WeakMap,G={},U={},F=new WeakMap,D=[],N=null,z=!1,M=null,V=null,O=null,R=null,L=null,I=null,k=null,A=new q0(0,0,0),f=0,w=!1,E=null,T=null,h=null,g=null,b=null,u=$.getParameter($.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,s=0,v=$.getParameter($.VERSION);if(v.indexOf("WebGL")!==-1)s=parseFloat(/^WebGL (\d)/.exec(v)[1]),c=s>=1;else if(v.indexOf("OpenGL ES")!==-1)s=parseFloat(/^OpenGL ES (\d)/.exec(v)[1]),c=s>=2;let K0=null,i={},X0=$.getParameter($.SCISSOR_BOX),V0=$.getParameter($.VIEWPORT),d=new s0().fromArray(X0),$0=new s0().fromArray(V0);function D0(S,J0,o,a){let F0=new Uint8Array(4),H0=$.createTexture();$.bindTexture(S,H0),$.texParameteri(S,$.TEXTURE_MIN_FILTER,$.NEAREST),$.texParameteri(S,$.TEXTURE_MAG_FILTER,$.NEAREST);for(let b0=0;b0<o;b0++)if(S===$.TEXTURE_3D||S===$.TEXTURE_2D_ARRAY)$.texImage3D(J0,0,$.RGBA,1,1,a,0,$.RGBA,$.UNSIGNED_BYTE,F0);else $.texImage2D(J0+b0,0,$.RGBA,1,1,0,$.RGBA,$.UNSIGNED_BYTE,F0);return H0}let L0={};L0[$.TEXTURE_2D]=D0($.TEXTURE_2D,$.TEXTURE_2D,1),L0[$.TEXTURE_CUBE_MAP]=D0($.TEXTURE_CUBE_MAP,$.TEXTURE_CUBE_MAP_POSITIVE_X,6),L0[$.TEXTURE_2D_ARRAY]=D0($.TEXTURE_2D_ARRAY,$.TEXTURE_2D_ARRAY,1,1),L0[$.TEXTURE_3D]=D0($.TEXTURE_3D,$.TEXTURE_3D,1,1),X.setClear(0,0,0,1),Y.setClear(1),W.setClear(0),W0($.DEPTH_TEST),Y.setFunc(3),K1(!1),B0(1),W0($.CULL_FACE),T1(0);function W0(S){if(G[S]!==!0)$.enable(S),G[S]=!0}function k0(S){if(G[S]!==!1)$.disable(S),G[S]=!1}function t0(S,J0){if(U[S]!==J0){if($.bindFramebuffer(S,J0),U[S]=J0,S===$.DRAW_FRAMEBUFFER)U[$.FRAMEBUFFER]=J0;if(S===$.FRAMEBUFFER)U[$.DRAW_FRAMEBUFFER]=J0;return!0}return!1}function n0(S,J0){let o=D,a=!1;if(S){if(o=F.get(J0),o===void 0)o=[],F.set(J0,o);let F0=S.textures;if(o.length!==F0.length||o[0]!==$.COLOR_ATTACHMENT0){for(let H0=0,b0=F0.length;H0<b0;H0++)o[H0]=$.COLOR_ATTACHMENT0+H0;o.length=F0.length,a=!0}}else if(o[0]!==$.BACK)o[0]=$.BACK,a=!0;if(a)$.drawBuffers(o)}function o0(S){if(N!==S)return $.useProgram(S),N=S,!0;return!1}let A1={[100]:$.FUNC_ADD,[101]:$.FUNC_SUBTRACT,[102]:$.FUNC_REVERSE_SUBTRACT};A1[103]=$.MIN,A1[104]=$.MAX;let j={[200]:$.ZERO,[201]:$.ONE,[202]:$.SRC_COLOR,[204]:$.SRC_ALPHA,[210]:$.SRC_ALPHA_SATURATE,[208]:$.DST_COLOR,[206]:$.DST_ALPHA,[203]:$.ONE_MINUS_SRC_COLOR,[205]:$.ONE_MINUS_SRC_ALPHA,[209]:$.ONE_MINUS_DST_COLOR,[207]:$.ONE_MINUS_DST_ALPHA,[211]:$.CONSTANT_COLOR,[212]:$.ONE_MINUS_CONSTANT_COLOR,[213]:$.CONSTANT_ALPHA,[214]:$.ONE_MINUS_CONSTANT_ALPHA};function T1(S,J0,o,a,F0,H0,b0,R1,P1,e0){if(S===0){if(z===!0)k0($.BLEND),z=!1;return}if(z===!1)W0($.BLEND),z=!0;if(S!==5){if(S!==M||e0!==w){if(V!==100||L!==100)$.blendEquation($.FUNC_ADD),V=100,L=100;if(e0)switch(S){case 1:$.blendFuncSeparate($.ONE,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.ONE,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFuncSeparate($.ZERO,$.SRC_COLOR,$.ZERO,$.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case 1:$.blendFuncSeparate($.SRC_ALPHA,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.SRC_ALPHA,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFunc($.ZERO,$.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}O=null,R=null,I=null,k=null,A.set(0,0,0),f=0,M=S,w=e0}return}if(F0=F0||J0,H0=H0||o,b0=b0||a,J0!==V||F0!==L)$.blendEquationSeparate(A1[J0],A1[F0]),V=J0,L=F0;if(o!==O||a!==R||H0!==I||b0!==k)$.blendFuncSeparate(j[o],j[a],j[H0],j[b0]),O=o,R=a,I=H0,k=b0;if(R1.equals(A)===!1||P1!==f)$.blendColor(R1.r,R1.g,R1.b,P1),A.copy(R1),f=P1;M=S,w=!1}function Z1(S,J0){S.side===2?k0($.CULL_FACE):W0($.CULL_FACE);let o=S.side===1;if(J0)o=!o;K1(o),S.blending===1&&S.transparent===!1?T1(0):T1(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),Y.setFunc(S.depthFunc),Y.setTest(S.depthTest),Y.setMask(S.depthWrite),X.setMask(S.colorWrite);let a=S.stencilWrite;if(W.setTest(a),a)W.setMask(S.stencilWriteMask),W.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),W.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);A0(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?W0($.SAMPLE_ALPHA_TO_COVERAGE):k0($.SAMPLE_ALPHA_TO_COVERAGE)}function K1(S){if(E!==S){if(S)$.frontFace($.CW);else $.frontFace($.CCW);E=S}}function B0(S){if(S!==0){if(W0($.CULL_FACE),S!==T)if(S===1)$.cullFace($.BACK);else if(S===2)$.cullFace($.FRONT);else $.cullFace($.FRONT_AND_BACK)}else k0($.CULL_FACE);T=S}function z1(S){if(S!==h){if(c)$.lineWidth(S);h=S}}function A0(S,J0,o){if(S){if(W0($.POLYGON_OFFSET_FILL),g!==J0||b!==o)$.polygonOffset(J0,o),g=J0,b=o}else k0($.POLYGON_OFFSET_FILL)}function x0(S){if(S)W0($.SCISSOR_TEST);else k0($.SCISSOR_TEST)}function P(S){if(S===void 0)S=$.TEXTURE0+u-1;if(K0!==S)$.activeTexture(S),K0=S}function B(S,J0,o){if(o===void 0)if(K0===null)o=$.TEXTURE0+u-1;else o=K0;let a=i[o];if(a===void 0)a={type:void 0,texture:void 0},i[o]=a;if(a.type!==S||a.texture!==J0){if(K0!==o)$.activeTexture(o),K0=o;$.bindTexture(S,J0||L0[S]),a.type=S,a.texture=J0}}function p(){let S=i[K0];if(S!==void 0&&S.type!==void 0)$.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function t(){try{$.compressedTexImage2D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function e(){try{$.compressedTexImage3D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function n(){try{$.texSubImage2D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function T0(){try{$.texSubImage3D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function G0(){try{$.compressedTexSubImage2D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function z0(){try{$.compressedTexSubImage3D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function y0(){try{$.texStorage2D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Q0(){try{$.texStorage3D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function M0(){try{$.texImage2D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function l0(){try{$.texImage3D.apply($,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function I0(S){if(d.equals(S)===!1)$.scissor(S.x,S.y,S.z,S.w),d.copy(S)}function O0(S){if($0.equals(S)===!1)$.viewport(S.x,S.y,S.z,S.w),$0.copy(S)}function j0(S,J0){let o=H.get(J0);if(o===void 0)o=new WeakMap,H.set(J0,o);let a=o.get(S);if(a===void 0)a=$.getUniformBlockIndex(J0,S.name),o.set(S,a)}function p0(S,J0){let a=H.get(J0).get(S);if(q.get(J0)!==a)$.uniformBlockBinding(J0,a,S.__bindingPointIndex),q.set(J0,a)}function N1(){$.disable($.BLEND),$.disable($.CULL_FACE),$.disable($.DEPTH_TEST),$.disable($.POLYGON_OFFSET_FILL),$.disable($.SCISSOR_TEST),$.disable($.STENCIL_TEST),$.disable($.SAMPLE_ALPHA_TO_COVERAGE),$.blendEquation($.FUNC_ADD),$.blendFunc($.ONE,$.ZERO),$.blendFuncSeparate($.ONE,$.ZERO,$.ONE,$.ZERO),$.blendColor(0,0,0,0),$.colorMask(!0,!0,!0,!0),$.clearColor(0,0,0,0),$.depthMask(!0),$.depthFunc($.LESS),Y.setReversed(!1),$.clearDepth(1),$.stencilMask(4294967295),$.stencilFunc($.ALWAYS,0,4294967295),$.stencilOp($.KEEP,$.KEEP,$.KEEP),$.clearStencil(0),$.cullFace($.BACK),$.frontFace($.CCW),$.polygonOffset(0,0),$.activeTexture($.TEXTURE0),$.bindFramebuffer($.FRAMEBUFFER,null),$.bindFramebuffer($.DRAW_FRAMEBUFFER,null),$.bindFramebuffer($.READ_FRAMEBUFFER,null),$.useProgram(null),$.lineWidth(1),$.scissor(0,0,$.canvas.width,$.canvas.height),$.viewport(0,0,$.canvas.width,$.canvas.height),G={},K0=null,i={},U={},F=new WeakMap,D=[],N=null,z=!1,M=null,V=null,O=null,R=null,L=null,I=null,k=null,A=new q0(0,0,0),f=0,w=!1,E=null,T=null,h=null,g=null,b=null,d.set(0,0,$.canvas.width,$.canvas.height),$0.set(0,0,$.canvas.width,$.canvas.height),X.reset(),Y.reset(),W.reset()}return{buffers:{color:X,depth:Y,stencil:W},enable:W0,disable:k0,bindFramebuffer:t0,drawBuffers:n0,useProgram:o0,setBlending:T1,setMaterial:Z1,setFlipSided:K1,setCullFace:B0,setLineWidth:z1,setPolygonOffset:A0,setScissorTest:x0,activeTexture:P,bindTexture:B,unbindTexture:p,compressedTexImage2D:t,compressedTexImage3D:e,texImage2D:M0,texImage3D:l0,updateUBOMapping:j0,uniformBlockBinding:p0,texStorage2D:y0,texStorage3D:Q0,texSubImage2D:n,texSubImage3D:T0,compressedTexSubImage2D:G0,compressedTexSubImage3D:z0,scissor:I0,viewport:O0,reset:N1}}function hJ($,J,Q,Z){let K=eW(Z);switch(Q){case 1021:return $*J;case 1024:return $*J;case 1025:return $*J*2;case 1028:return $*J/K.components*K.byteLength;case 1029:return $*J/K.components*K.byteLength;case 1030:return $*J*2/K.components*K.byteLength;case 1031:return $*J*2/K.components*K.byteLength;case 1022:return $*J*3/K.components*K.byteLength;case 1023:return $*J*4/K.components*K.byteLength;case 1033:return $*J*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 33778:case 33779:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 35841:case 35843:return Math.max($,16)*Math.max(J,8)/4;case 35840:case 35842:return Math.max($,8)*Math.max(J,8)/2;case 36196:case 37492:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 37496:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37808:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37809:return Math.floor(($+4)/5)*Math.floor((J+3)/4)*16;case 37810:return Math.floor(($+4)/5)*Math.floor((J+4)/5)*16;case 37811:return Math.floor(($+5)/6)*Math.floor((J+4)/5)*16;case 37812:return Math.floor(($+5)/6)*Math.floor((J+5)/6)*16;case 37813:return Math.floor(($+7)/8)*Math.floor((J+4)/5)*16;case 37814:return Math.floor(($+7)/8)*Math.floor((J+5)/6)*16;case 37815:return Math.floor(($+7)/8)*Math.floor((J+7)/8)*16;case 37816:return Math.floor(($+9)/10)*Math.floor((J+4)/5)*16;case 37817:return Math.floor(($+9)/10)*Math.floor((J+5)/6)*16;case 37818:return Math.floor(($+9)/10)*Math.floor((J+7)/8)*16;case 37819:return Math.floor(($+9)/10)*Math.floor((J+9)/10)*16;case 37820:return Math.floor(($+11)/12)*Math.floor((J+9)/10)*16;case 37821:return Math.floor(($+11)/12)*Math.floor((J+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil($/4)*Math.ceil(J/4)*16;case 36283:case 36284:return Math.ceil($/4)*Math.ceil(J/4)*8;case 36285:case 36286:return Math.ceil($/4)*Math.ceil(J/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function eW($){switch($){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${$}.`)}function $Y($,J,Q,Z,K,X,Y){let W=J.has("WEBGL_multisampled_render_to_texture")?J.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new N0,G=new WeakMap,U,F=new WeakMap,D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function N(P,B){return D?new OffscreenCanvas(P,B):T8("canvas")}function z(P,B,p){let t=1,e=x0(P);if(e.width>p||e.height>p)t=p/Math.max(e.width,e.height);if(t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let n=Math.floor(t*e.width),T0=Math.floor(t*e.height);if(U===void 0)U=N(n,T0);let G0=B?N(n,T0):U;return G0.width=n,G0.height=T0,G0.getContext("2d").drawImage(P,0,0,n,T0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+n+"x"+T0+")."),G0}else{if("data"in P)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return P}return P}function M(P){return P.generateMipmaps}function V(P){$.generateMipmap(P)}function O(P){if(P.isWebGLCubeRenderTarget)return $.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return $.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return $.TEXTURE_2D_ARRAY;return $.TEXTURE_2D}function R(P,B,p,t,e=!1){if(P!==null){if($[P]!==void 0)return $[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let n=B;if(B===$.RED){if(p===$.FLOAT)n=$.R32F;if(p===$.HALF_FLOAT)n=$.R16F;if(p===$.UNSIGNED_BYTE)n=$.R8}if(B===$.RED_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.R8UI;if(p===$.UNSIGNED_SHORT)n=$.R16UI;if(p===$.UNSIGNED_INT)n=$.R32UI;if(p===$.BYTE)n=$.R8I;if(p===$.SHORT)n=$.R16I;if(p===$.INT)n=$.R32I}if(B===$.RG){if(p===$.FLOAT)n=$.RG32F;if(p===$.HALF_FLOAT)n=$.RG16F;if(p===$.UNSIGNED_BYTE)n=$.RG8}if(B===$.RG_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RG8UI;if(p===$.UNSIGNED_SHORT)n=$.RG16UI;if(p===$.UNSIGNED_INT)n=$.RG32UI;if(p===$.BYTE)n=$.RG8I;if(p===$.SHORT)n=$.RG16I;if(p===$.INT)n=$.RG32I}if(B===$.RGB_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RGB8UI;if(p===$.UNSIGNED_SHORT)n=$.RGB16UI;if(p===$.UNSIGNED_INT)n=$.RGB32UI;if(p===$.BYTE)n=$.RGB8I;if(p===$.SHORT)n=$.RGB16I;if(p===$.INT)n=$.RGB32I}if(B===$.RGBA_INTEGER){if(p===$.UNSIGNED_BYTE)n=$.RGBA8UI;if(p===$.UNSIGNED_SHORT)n=$.RGBA16UI;if(p===$.UNSIGNED_INT)n=$.RGBA32UI;if(p===$.BYTE)n=$.RGBA8I;if(p===$.SHORT)n=$.RGBA16I;if(p===$.INT)n=$.RGBA32I}if(B===$.RGB){if(p===$.UNSIGNED_INT_5_9_9_9_REV)n=$.RGB9_E5}if(B===$.RGBA){let T0=e?"linear":i0.getTransfer(t);if(p===$.FLOAT)n=$.RGBA32F;if(p===$.HALF_FLOAT)n=$.RGBA16F;if(p===$.UNSIGNED_BYTE)n=T0==="srgb"?$.SRGB8_ALPHA8:$.RGBA8;if(p===$.UNSIGNED_SHORT_4_4_4_4)n=$.RGBA4;if(p===$.UNSIGNED_SHORT_5_5_5_1)n=$.RGB5_A1}if(n===$.R16F||n===$.R32F||n===$.RG16F||n===$.RG32F||n===$.RGBA16F||n===$.RGBA32F)J.get("EXT_color_buffer_float");return n}function L(P,B){let p;if(P){if(B===null||B===1014||B===1020)p=$.DEPTH24_STENCIL8;else if(B===1015)p=$.DEPTH32F_STENCIL8;else if(B===1012)p=$.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===1014||B===1020)p=$.DEPTH_COMPONENT24;else if(B===1015)p=$.DEPTH_COMPONENT32F;else if(B===1012)p=$.DEPTH_COMPONENT16;return p}function I(P,B){if(M(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006)return Math.log2(Math.max(B.width,B.height))+1;else if(P.mipmaps!==void 0&&P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return B.mipmaps.length;else return 1}function k(P){let B=P.target;if(B.removeEventListener("dispose",k),f(B),B.isVideoTexture)G.delete(B)}function A(P){let B=P.target;B.removeEventListener("dispose",A),E(B)}function f(P){let B=Z.get(P);if(B.__webglInit===void 0)return;let p=P.source,t=F.get(p);if(t){let e=t[B.__cacheKey];if(e.usedTimes--,e.usedTimes===0)w(P);if(Object.keys(t).length===0)F.delete(p)}Z.remove(P)}function w(P){let B=Z.get(P);$.deleteTexture(B.__webglTexture);let p=P.source,t=F.get(p);delete t[B.__cacheKey],Y.memory.textures--}function E(P){let B=Z.get(P);if(P.depthTexture)P.depthTexture.dispose(),Z.remove(P.depthTexture);if(P.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(B.__webglFramebuffer[t]))for(let e=0;e<B.__webglFramebuffer[t].length;e++)$.deleteFramebuffer(B.__webglFramebuffer[t][e]);else $.deleteFramebuffer(B.__webglFramebuffer[t]);if(B.__webglDepthbuffer)$.deleteRenderbuffer(B.__webglDepthbuffer[t])}else{if(Array.isArray(B.__webglFramebuffer))for(let t=0;t<B.__webglFramebuffer.length;t++)$.deleteFramebuffer(B.__webglFramebuffer[t]);else $.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)$.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)$.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let t=0;t<B.__webglColorRenderbuffer.length;t++)if(B.__webglColorRenderbuffer[t])$.deleteRenderbuffer(B.__webglColorRenderbuffer[t])}if(B.__webglDepthRenderbuffer)$.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let p=P.textures;for(let t=0,e=p.length;t<e;t++){let n=Z.get(p[t]);if(n.__webglTexture)$.deleteTexture(n.__webglTexture),Y.memory.textures--;Z.remove(p[t])}Z.remove(P)}let T=0;function h(){T=0}function g(){let P=T;if(P>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+K.maxTextures);return T+=1,P}function b(P){let B=[];return B.push(P.wrapS),B.push(P.wrapT),B.push(P.wrapR||0),B.push(P.magFilter),B.push(P.minFilter),B.push(P.anisotropy),B.push(P.internalFormat),B.push(P.format),B.push(P.type),B.push(P.generateMipmaps),B.push(P.premultiplyAlpha),B.push(P.flipY),B.push(P.unpackAlignment),B.push(P.colorSpace),B.join()}function u(P,B){let p=Z.get(P);if(P.isVideoTexture)z1(P);if(P.isRenderTargetTexture===!1&&P.version>0&&p.__version!==P.version){let t=P.image;if(t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$0(p,P,B);return}}Q.bindTexture($.TEXTURE_2D,p.__webglTexture,$.TEXTURE0+B)}function c(P,B){let p=Z.get(P);if(P.version>0&&p.__version!==P.version){$0(p,P,B);return}Q.bindTexture($.TEXTURE_2D_ARRAY,p.__webglTexture,$.TEXTURE0+B)}function s(P,B){let p=Z.get(P);if(P.version>0&&p.__version!==P.version){$0(p,P,B);return}Q.bindTexture($.TEXTURE_3D,p.__webglTexture,$.TEXTURE0+B)}function v(P,B){let p=Z.get(P);if(P.version>0&&p.__version!==P.version){D0(p,P,B);return}Q.bindTexture($.TEXTURE_CUBE_MAP,p.__webglTexture,$.TEXTURE0+B)}let K0={[1000]:$.REPEAT,[1001]:$.CLAMP_TO_EDGE,[1002]:$.MIRRORED_REPEAT},i={[1003]:$.NEAREST,[1004]:$.NEAREST_MIPMAP_NEAREST,[1005]:$.NEAREST_MIPMAP_LINEAR,[1006]:$.LINEAR,[1007]:$.LINEAR_MIPMAP_NEAREST,[1008]:$.LINEAR_MIPMAP_LINEAR},X0={[512]:$.NEVER,[519]:$.ALWAYS,[513]:$.LESS,[515]:$.LEQUAL,[514]:$.EQUAL,[518]:$.GEQUAL,[516]:$.GREATER,[517]:$.NOTEQUAL};function V0(P,B){if(B.type===1015&&J.has("OES_texture_float_linear")===!1&&(B.magFilter===1006||B.magFilter===1007||B.magFilter===1005||B.magFilter===1008||B.minFilter===1006||B.minFilter===1007||B.minFilter===1005||B.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if($.texParameteri(P,$.TEXTURE_WRAP_S,K0[B.wrapS]),$.texParameteri(P,$.TEXTURE_WRAP_T,K0[B.wrapT]),P===$.TEXTURE_3D||P===$.TEXTURE_2D_ARRAY)$.texParameteri(P,$.TEXTURE_WRAP_R,K0[B.wrapR]);if($.texParameteri(P,$.TEXTURE_MAG_FILTER,i[B.magFilter]),$.texParameteri(P,$.TEXTURE_MIN_FILTER,i[B.minFilter]),B.compareFunction)$.texParameteri(P,$.TEXTURE_COMPARE_MODE,$.COMPARE_REF_TO_TEXTURE),$.texParameteri(P,$.TEXTURE_COMPARE_FUNC,X0[B.compareFunction]);if(J.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===1003)return;if(B.minFilter!==1005&&B.minFilter!==1008)return;if(B.type===1015&&J.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||Z.get(B).__currentAnisotropy){let p=J.get("EXT_texture_filter_anisotropic");$.texParameterf(P,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,K.getMaxAnisotropy())),Z.get(B).__currentAnisotropy=B.anisotropy}}}function d(P,B){let p=!1;if(P.__webglInit===void 0)P.__webglInit=!0,B.addEventListener("dispose",k);let t=B.source,e=F.get(t);if(e===void 0)e={},F.set(t,e);let n=b(B);if(n!==P.__cacheKey){if(e[n]===void 0)e[n]={texture:$.createTexture(),usedTimes:0},Y.memory.textures++,p=!0;e[n].usedTimes++;let T0=e[P.__cacheKey];if(T0!==void 0){if(e[P.__cacheKey].usedTimes--,T0.usedTimes===0)w(B)}P.__cacheKey=n,P.__webglTexture=e[n].texture}return p}function $0(P,B,p){let t=$.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)t=$.TEXTURE_2D_ARRAY;if(B.isData3DTexture)t=$.TEXTURE_3D;let e=d(P,B),n=B.source;Q.bindTexture(t,P.__webglTexture,$.TEXTURE0+p);let T0=Z.get(n);if(n.version!==T0.__version||e===!0){Q.activeTexture($.TEXTURE0+p);let G0=i0.getPrimaries(i0.workingColorSpace),z0=B.colorSpace===""?null:i0.getPrimaries(B.colorSpace),y0=B.colorSpace===""||G0===z0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,B.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,B.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,y0);let Q0=z(B.image,!1,K.maxTextureSize);Q0=A0(B,Q0);let M0=X.convert(B.format,B.colorSpace),l0=X.convert(B.type),I0=R(B.internalFormat,M0,l0,B.colorSpace,B.isVideoTexture);V0(t,B);let O0,j0=B.mipmaps,p0=B.isVideoTexture!==!0,N1=T0.__version===void 0||e===!0,S=n.dataReady,J0=I(B,Q0);if(B.isDepthTexture){if(I0=L(B.format===1027,B.type),N1)if(p0)Q.texStorage2D($.TEXTURE_2D,1,I0,Q0.width,Q0.height);else Q.texImage2D($.TEXTURE_2D,0,I0,Q0.width,Q0.height,0,M0,l0,null)}else if(B.isDataTexture)if(j0.length>0){if(p0&&N1)Q.texStorage2D($.TEXTURE_2D,J0,I0,j0[0].width,j0[0].height);for(let o=0,a=j0.length;o<a;o++)if(O0=j0[o],p0){if(S)Q.texSubImage2D($.TEXTURE_2D,o,0,0,O0.width,O0.height,M0,l0,O0.data)}else Q.texImage2D($.TEXTURE_2D,o,I0,O0.width,O0.height,0,M0,l0,O0.data);B.generateMipmaps=!1}else if(p0){if(N1)Q.texStorage2D($.TEXTURE_2D,J0,I0,Q0.width,Q0.height);if(S)Q.texSubImage2D($.TEXTURE_2D,0,0,0,Q0.width,Q0.height,M0,l0,Q0.data)}else Q.texImage2D($.TEXTURE_2D,0,I0,Q0.width,Q0.height,0,M0,l0,Q0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(p0&&N1)Q.texStorage3D($.TEXTURE_2D_ARRAY,J0,I0,j0[0].width,j0[0].height,Q0.depth);for(let o=0,a=j0.length;o<a;o++)if(O0=j0[o],B.format!==1023)if(M0!==null)if(p0){if(S)if(B.layerUpdates.size>0){let F0=hJ(O0.width,O0.height,B.format,B.type);for(let H0 of B.layerUpdates){let b0=O0.data.subarray(H0*F0/O0.data.BYTES_PER_ELEMENT,(H0+1)*F0/O0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,o,0,0,H0,O0.width,O0.height,1,M0,b0)}B.clearLayerUpdates()}else Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,o,0,0,0,O0.width,O0.height,Q0.depth,M0,O0.data)}else Q.compressedTexImage3D($.TEXTURE_2D_ARRAY,o,I0,O0.width,O0.height,Q0.depth,0,O0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(p0){if(S)Q.texSubImage3D($.TEXTURE_2D_ARRAY,o,0,0,0,O0.width,O0.height,Q0.depth,M0,l0,O0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,o,I0,O0.width,O0.height,Q0.depth,0,M0,l0,O0.data)}else{if(p0&&N1)Q.texStorage2D($.TEXTURE_2D,J0,I0,j0[0].width,j0[0].height);for(let o=0,a=j0.length;o<a;o++)if(O0=j0[o],B.format!==1023)if(M0!==null)if(p0){if(S)Q.compressedTexSubImage2D($.TEXTURE_2D,o,0,0,O0.width,O0.height,M0,O0.data)}else Q.compressedTexImage2D($.TEXTURE_2D,o,I0,O0.width,O0.height,0,O0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(p0){if(S)Q.texSubImage2D($.TEXTURE_2D,o,0,0,O0.width,O0.height,M0,l0,O0.data)}else Q.texImage2D($.TEXTURE_2D,o,I0,O0.width,O0.height,0,M0,l0,O0.data)}else if(B.isDataArrayTexture)if(p0){if(N1)Q.texStorage3D($.TEXTURE_2D_ARRAY,J0,I0,Q0.width,Q0.height,Q0.depth);if(S)if(B.layerUpdates.size>0){let o=hJ(Q0.width,Q0.height,B.format,B.type);for(let a of B.layerUpdates){let F0=Q0.data.subarray(a*o/Q0.data.BYTES_PER_ELEMENT,(a+1)*o/Q0.data.BYTES_PER_ELEMENT);Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,a,Q0.width,Q0.height,1,M0,l0,F0)}B.clearLayerUpdates()}else Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,0,Q0.width,Q0.height,Q0.depth,M0,l0,Q0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,0,I0,Q0.width,Q0.height,Q0.depth,0,M0,l0,Q0.data);else if(B.isData3DTexture)if(p0){if(N1)Q.texStorage3D($.TEXTURE_3D,J0,I0,Q0.width,Q0.height,Q0.depth);if(S)Q.texSubImage3D($.TEXTURE_3D,0,0,0,0,Q0.width,Q0.height,Q0.depth,M0,l0,Q0.data)}else Q.texImage3D($.TEXTURE_3D,0,I0,Q0.width,Q0.height,Q0.depth,0,M0,l0,Q0.data);else if(B.isFramebufferTexture){if(N1)if(p0)Q.texStorage2D($.TEXTURE_2D,J0,I0,Q0.width,Q0.height);else{let{width:o,height:a}=Q0;for(let F0=0;F0<J0;F0++)Q.texImage2D($.TEXTURE_2D,F0,I0,o,a,0,M0,l0,null),o>>=1,a>>=1}}else if(j0.length>0){if(p0&&N1){let o=x0(j0[0]);Q.texStorage2D($.TEXTURE_2D,J0,I0,o.width,o.height)}for(let o=0,a=j0.length;o<a;o++)if(O0=j0[o],p0){if(S)Q.texSubImage2D($.TEXTURE_2D,o,0,0,M0,l0,O0)}else Q.texImage2D($.TEXTURE_2D,o,I0,M0,l0,O0);B.generateMipmaps=!1}else if(p0){if(N1){let o=x0(Q0);Q.texStorage2D($.TEXTURE_2D,J0,I0,o.width,o.height)}if(S)Q.texSubImage2D($.TEXTURE_2D,0,0,0,M0,l0,Q0)}else Q.texImage2D($.TEXTURE_2D,0,I0,M0,l0,Q0);if(M(B))V(t);if(T0.__version=n.version,B.onUpdate)B.onUpdate(B)}P.__version=B.version}function D0(P,B,p){if(B.image.length!==6)return;let t=d(P,B),e=B.source;Q.bindTexture($.TEXTURE_CUBE_MAP,P.__webglTexture,$.TEXTURE0+p);let n=Z.get(e);if(e.version!==n.__version||t===!0){Q.activeTexture($.TEXTURE0+p);let T0=i0.getPrimaries(i0.workingColorSpace),G0=B.colorSpace===""?null:i0.getPrimaries(B.colorSpace),z0=B.colorSpace===""||T0===G0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,B.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,B.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,z0);let y0=B.isCompressedTexture||B.image[0].isCompressedTexture,Q0=B.image[0]&&B.image[0].isDataTexture,M0=[];for(let a=0;a<6;a++){if(!y0&&!Q0)M0[a]=z(B.image[a],!0,K.maxCubemapSize);else M0[a]=Q0?B.image[a].image:B.image[a];M0[a]=A0(B,M0[a])}let l0=M0[0],I0=X.convert(B.format,B.colorSpace),O0=X.convert(B.type),j0=R(B.internalFormat,I0,O0,B.colorSpace),p0=B.isVideoTexture!==!0,N1=n.__version===void 0||t===!0,S=e.dataReady,J0=I(B,l0);V0($.TEXTURE_CUBE_MAP,B);let o;if(y0){if(p0&&N1)Q.texStorage2D($.TEXTURE_CUBE_MAP,J0,j0,l0.width,l0.height);for(let a=0;a<6;a++){o=M0[a].mipmaps;for(let F0=0;F0<o.length;F0++){let H0=o[F0];if(B.format!==1023)if(I0!==null)if(p0){if(S)Q.compressedTexSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,0,0,H0.width,H0.height,I0,H0.data)}else Q.compressedTexImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,j0,H0.width,H0.height,0,H0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(p0){if(S)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,0,0,H0.width,H0.height,I0,O0,H0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,j0,H0.width,H0.height,0,I0,O0,H0.data)}}}else{if(o=B.mipmaps,p0&&N1){if(o.length>0)J0++;let a=x0(M0[0]);Q.texStorage2D($.TEXTURE_CUBE_MAP,J0,j0,a.width,a.height)}for(let a=0;a<6;a++)if(Q0){if(p0){if(S)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,M0[a].width,M0[a].height,I0,O0,M0[a].data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,j0,M0[a].width,M0[a].height,0,I0,O0,M0[a].data);for(let F0=0;F0<o.length;F0++){let b0=o[F0].image[a].image;if(p0){if(S)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,0,0,b0.width,b0.height,I0,O0,b0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,j0,b0.width,b0.height,0,I0,O0,b0.data)}}else{if(p0){if(S)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,I0,O0,M0[a])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,j0,I0,O0,M0[a]);for(let F0=0;F0<o.length;F0++){let H0=o[F0];if(p0){if(S)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,0,0,I0,O0,H0.image[a])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,j0,I0,O0,H0.image[a])}}}if(M(B))V($.TEXTURE_CUBE_MAP);if(n.__version=e.version,B.onUpdate)B.onUpdate(B)}P.__version=B.version}function L0(P,B,p,t,e,n){let T0=X.convert(p.format,p.colorSpace),G0=X.convert(p.type),z0=R(p.internalFormat,T0,G0,p.colorSpace),y0=Z.get(B),Q0=Z.get(p);if(Q0.__renderTarget=B,!y0.__hasExternalTextures){let M0=Math.max(1,B.width>>n),l0=Math.max(1,B.height>>n);if(e===$.TEXTURE_3D||e===$.TEXTURE_2D_ARRAY)Q.texImage3D(e,n,z0,M0,l0,B.depth,0,T0,G0,null);else Q.texImage2D(e,n,z0,M0,l0,0,T0,G0,null)}if(Q.bindFramebuffer($.FRAMEBUFFER,P),B0(B))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,t,e,Q0.__webglTexture,0,K1(B));else if(e===$.TEXTURE_2D||e>=$.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=$.TEXTURE_CUBE_MAP_NEGATIVE_Z)$.framebufferTexture2D($.FRAMEBUFFER,t,e,Q0.__webglTexture,n);Q.bindFramebuffer($.FRAMEBUFFER,null)}function W0(P,B,p){if($.bindRenderbuffer($.RENDERBUFFER,P),B.depthBuffer){let t=B.depthTexture,e=t&&t.isDepthTexture?t.type:null,n=L(B.stencilBuffer,e),T0=B.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,G0=K1(B);if(B0(B))W.renderbufferStorageMultisampleEXT($.RENDERBUFFER,G0,n,B.width,B.height);else if(p)$.renderbufferStorageMultisample($.RENDERBUFFER,G0,n,B.width,B.height);else $.renderbufferStorage($.RENDERBUFFER,n,B.width,B.height);$.framebufferRenderbuffer($.FRAMEBUFFER,T0,$.RENDERBUFFER,P)}else{let t=B.textures;for(let e=0;e<t.length;e++){let n=t[e],T0=X.convert(n.format,n.colorSpace),G0=X.convert(n.type),z0=R(n.internalFormat,T0,G0,n.colorSpace),y0=K1(B);if(p&&B0(B)===!1)$.renderbufferStorageMultisample($.RENDERBUFFER,y0,z0,B.width,B.height);else if(B0(B))W.renderbufferStorageMultisampleEXT($.RENDERBUFFER,y0,z0,B.width,B.height);else $.renderbufferStorage($.RENDERBUFFER,z0,B.width,B.height)}}$.bindRenderbuffer($.RENDERBUFFER,null)}function k0(P,B){if(B&&B.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer($.FRAMEBUFFER,P),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let t=Z.get(B.depthTexture);if(t.__renderTarget=B,!t.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;u(B.depthTexture,0);let e=t.__webglTexture,n=K1(B);if(B.depthTexture.format===1026)if(B0(B))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,e,0,n);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,e,0);else if(B.depthTexture.format===1027)if(B0(B))W.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,e,0,n);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,e,0);else throw Error("Unknown depthTexture format")}function t0(P){let B=Z.get(P),p=P.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==P.depthTexture){let t=P.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(t){let e=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,t.removeEventListener("dispose",e)};t.addEventListener("dispose",e),B.__depthDisposeCallback=e}B.__boundDepthTexture=t}if(P.depthTexture&&!B.__autoAllocateDepthBuffer){if(p)throw Error("target.depthTexture not supported in Cube render targets");k0(B.__webglFramebuffer,P)}else if(p){B.__webglDepthbuffer=[];for(let t=0;t<6;t++)if(Q.bindFramebuffer($.FRAMEBUFFER,B.__webglFramebuffer[t]),B.__webglDepthbuffer[t]===void 0)B.__webglDepthbuffer[t]=$.createRenderbuffer(),W0(B.__webglDepthbuffer[t],P,!1);else{let e=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,n=B.__webglDepthbuffer[t];$.bindRenderbuffer($.RENDERBUFFER,n),$.framebufferRenderbuffer($.FRAMEBUFFER,e,$.RENDERBUFFER,n)}}else if(Q.bindFramebuffer($.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=$.createRenderbuffer(),W0(B.__webglDepthbuffer,P,!1);else{let t=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,e=B.__webglDepthbuffer;$.bindRenderbuffer($.RENDERBUFFER,e),$.framebufferRenderbuffer($.FRAMEBUFFER,t,$.RENDERBUFFER,e)}Q.bindFramebuffer($.FRAMEBUFFER,null)}function n0(P,B,p){let t=Z.get(P);if(B!==void 0)L0(t.__webglFramebuffer,P,P.texture,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,0);if(p!==void 0)t0(P)}function o0(P){let B=P.texture,p=Z.get(P),t=Z.get(B);P.addEventListener("dispose",A);let e=P.textures,n=P.isWebGLCubeRenderTarget===!0,T0=e.length>1;if(!T0){if(t.__webglTexture===void 0)t.__webglTexture=$.createTexture();t.__version=B.version,Y.memory.textures++}if(n){p.__webglFramebuffer=[];for(let G0=0;G0<6;G0++)if(B.mipmaps&&B.mipmaps.length>0){p.__webglFramebuffer[G0]=[];for(let z0=0;z0<B.mipmaps.length;z0++)p.__webglFramebuffer[G0][z0]=$.createFramebuffer()}else p.__webglFramebuffer[G0]=$.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){p.__webglFramebuffer=[];for(let G0=0;G0<B.mipmaps.length;G0++)p.__webglFramebuffer[G0]=$.createFramebuffer()}else p.__webglFramebuffer=$.createFramebuffer();if(T0)for(let G0=0,z0=e.length;G0<z0;G0++){let y0=Z.get(e[G0]);if(y0.__webglTexture===void 0)y0.__webglTexture=$.createTexture(),Y.memory.textures++}if(P.samples>0&&B0(P)===!1){p.__webglMultisampledFramebuffer=$.createFramebuffer(),p.__webglColorRenderbuffer=[],Q.bindFramebuffer($.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let G0=0;G0<e.length;G0++){let z0=e[G0];p.__webglColorRenderbuffer[G0]=$.createRenderbuffer(),$.bindRenderbuffer($.RENDERBUFFER,p.__webglColorRenderbuffer[G0]);let y0=X.convert(z0.format,z0.colorSpace),Q0=X.convert(z0.type),M0=R(z0.internalFormat,y0,Q0,z0.colorSpace,P.isXRRenderTarget===!0),l0=K1(P);$.renderbufferStorageMultisample($.RENDERBUFFER,l0,M0,P.width,P.height),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+G0,$.RENDERBUFFER,p.__webglColorRenderbuffer[G0])}if($.bindRenderbuffer($.RENDERBUFFER,null),P.depthBuffer)p.__webglDepthRenderbuffer=$.createRenderbuffer(),W0(p.__webglDepthRenderbuffer,P,!0);Q.bindFramebuffer($.FRAMEBUFFER,null)}}if(n){Q.bindTexture($.TEXTURE_CUBE_MAP,t.__webglTexture),V0($.TEXTURE_CUBE_MAP,B);for(let G0=0;G0<6;G0++)if(B.mipmaps&&B.mipmaps.length>0)for(let z0=0;z0<B.mipmaps.length;z0++)L0(p.__webglFramebuffer[G0][z0],P,B,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+G0,z0);else L0(p.__webglFramebuffer[G0],P,B,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0);if(M(B))V($.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(T0){for(let G0=0,z0=e.length;G0<z0;G0++){let y0=e[G0],Q0=Z.get(y0);if(Q.bindTexture($.TEXTURE_2D,Q0.__webglTexture),V0($.TEXTURE_2D,y0),L0(p.__webglFramebuffer,P,y0,$.COLOR_ATTACHMENT0+G0,$.TEXTURE_2D,0),M(y0))V($.TEXTURE_2D)}Q.unbindTexture()}else{let G0=$.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)G0=P.isWebGL3DRenderTarget?$.TEXTURE_3D:$.TEXTURE_2D_ARRAY;if(Q.bindTexture(G0,t.__webglTexture),V0(G0,B),B.mipmaps&&B.mipmaps.length>0)for(let z0=0;z0<B.mipmaps.length;z0++)L0(p.__webglFramebuffer[z0],P,B,$.COLOR_ATTACHMENT0,G0,z0);else L0(p.__webglFramebuffer,P,B,$.COLOR_ATTACHMENT0,G0,0);if(M(B))V(G0);Q.unbindTexture()}if(P.depthBuffer)t0(P)}function A1(P){let B=P.textures;for(let p=0,t=B.length;p<t;p++){let e=B[p];if(M(e)){let n=O(P),T0=Z.get(e).__webglTexture;Q.bindTexture(n,T0),V(n),Q.unbindTexture()}}}let j=[],T1=[];function Z1(P){if(P.samples>0){if(B0(P)===!1){let{textures:B,width:p,height:t}=P,e=$.COLOR_BUFFER_BIT,n=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,T0=Z.get(P),G0=B.length>1;if(G0)for(let z0=0;z0<B.length;z0++)Q.bindFramebuffer($.FRAMEBUFFER,T0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.RENDERBUFFER,null),Q.bindFramebuffer($.FRAMEBUFFER,T0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.TEXTURE_2D,null,0);Q.bindFramebuffer($.READ_FRAMEBUFFER,T0.__webglMultisampledFramebuffer),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,T0.__webglFramebuffer);for(let z0=0;z0<B.length;z0++){if(P.resolveDepthBuffer){if(P.depthBuffer)e|=$.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)e|=$.STENCIL_BUFFER_BIT}if(G0){$.framebufferRenderbuffer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.RENDERBUFFER,T0.__webglColorRenderbuffer[z0]);let y0=Z.get(B[z0]).__webglTexture;$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,y0,0)}if($.blitFramebuffer(0,0,p,t,0,0,p,t,e,$.NEAREST),q===!0){if(j.length=0,T1.length=0,j.push($.COLOR_ATTACHMENT0+z0),P.depthBuffer&&P.resolveDepthBuffer===!1)j.push(n),T1.push(n),$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,T1);$.invalidateFramebuffer($.READ_FRAMEBUFFER,j)}}if(Q.bindFramebuffer($.READ_FRAMEBUFFER,null),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,null),G0)for(let z0=0;z0<B.length;z0++){Q.bindFramebuffer($.FRAMEBUFFER,T0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.RENDERBUFFER,T0.__webglColorRenderbuffer[z0]);let y0=Z.get(B[z0]).__webglTexture;Q.bindFramebuffer($.FRAMEBUFFER,T0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+z0,$.TEXTURE_2D,y0,0)}Q.bindFramebuffer($.DRAW_FRAMEBUFFER,T0.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&q){let B=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT;$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,[B])}}}function K1(P){return Math.min(K.maxSamples,P.samples)}function B0(P){let B=Z.get(P);return P.samples>0&&J.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function z1(P){let B=Y.render.frame;if(G.get(P)!==B)G.set(P,B),P.update()}function A0(P,B){let{colorSpace:p,format:t,type:e}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return B;if(p!=="srgb-linear"&&p!=="")if(i0.getTransfer(p)==="srgb"){if(t!==1023||e!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",p);return B}function x0(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)H.width=P.naturalWidth||P.width,H.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)H.width=P.displayWidth,H.height=P.displayHeight;else H.width=P.width,H.height=P.height;return H}this.allocateTextureUnit=g,this.resetTextureUnits=h,this.setTexture2D=u,this.setTexture2DArray=c,this.setTexture3D=s,this.setTextureCube=v,this.rebindTextures=n0,this.setupRenderTarget=o0,this.updateRenderTargetMipmap=A1,this.updateMultisampleRenderTarget=Z1,this.setupDepthRenderbuffer=t0,this.setupFrameBufferTexture=L0,this.useMultisampledRTT=B0}function JY($,J){function Q(Z,K=""){let X,Y=i0.getTransfer(K);if(Z===1009)return $.UNSIGNED_BYTE;if(Z===1017)return $.UNSIGNED_SHORT_4_4_4_4;if(Z===1018)return $.UNSIGNED_SHORT_5_5_5_1;if(Z===35902)return $.UNSIGNED_INT_5_9_9_9_REV;if(Z===1010)return $.BYTE;if(Z===1011)return $.SHORT;if(Z===1012)return $.UNSIGNED_SHORT;if(Z===1013)return $.INT;if(Z===1014)return $.UNSIGNED_INT;if(Z===1015)return $.FLOAT;if(Z===1016)return $.HALF_FLOAT;if(Z===1021)return $.ALPHA;if(Z===1022)return $.RGB;if(Z===1023)return $.RGBA;if(Z===1024)return $.LUMINANCE;if(Z===1025)return $.LUMINANCE_ALPHA;if(Z===1026)return $.DEPTH_COMPONENT;if(Z===1027)return $.DEPTH_STENCIL;if(Z===1028)return $.RED;if(Z===1029)return $.RED_INTEGER;if(Z===1030)return $.RG;if(Z===1031)return $.RG_INTEGER;if(Z===1033)return $.RGBA_INTEGER;if(Z===33776||Z===33777||Z===33778||Z===33779)if(Y==="srgb")if(X=J.get("WEBGL_compressed_texture_s3tc_srgb"),X!==null){if(Z===33776)return X.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===33777)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===33778)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===33779)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(X=J.get("WEBGL_compressed_texture_s3tc"),X!==null){if(Z===33776)return X.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===33777)return X.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===33778)return X.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===33779)return X.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===35840||Z===35841||Z===35842||Z===35843)if(X=J.get("WEBGL_compressed_texture_pvrtc"),X!==null){if(Z===35840)return X.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===35841)return X.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===35842)return X.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===35843)return X.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===36196||Z===37492||Z===37496)if(X=J.get("WEBGL_compressed_texture_etc"),X!==null){if(Z===36196||Z===37492)return Y==="srgb"?X.COMPRESSED_SRGB8_ETC2:X.COMPRESSED_RGB8_ETC2;if(Z===37496)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:X.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===37808||Z===37809||Z===37810||Z===37811||Z===37812||Z===37813||Z===37814||Z===37815||Z===37816||Z===37817||Z===37818||Z===37819||Z===37820||Z===37821)if(X=J.get("WEBGL_compressed_texture_astc"),X!==null){if(Z===37808)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:X.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===37809)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:X.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===37810)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:X.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===37811)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:X.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===37812)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:X.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===37813)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:X.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===37814)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:X.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===37815)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:X.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===37816)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:X.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===37817)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:X.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===37818)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:X.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===37819)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:X.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===37820)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:X.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===37821)return Y==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:X.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===36492||Z===36494||Z===36495)if(X=J.get("EXT_texture_compression_bptc"),X!==null){if(Z===36492)return Y==="srgb"?X.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:X.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===36494)return X.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===36495)return X.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===36283||Z===36284||Z===36285||Z===36286)if(X=J.get("EXT_texture_compression_rgtc"),X!==null){if(Z===36492)return X.COMPRESSED_RED_RGTC1_EXT;if(Z===36284)return X.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===36285)return X.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===36286)return X.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===1020)return $.UNSIGNED_INT_24_8;return $[Z]!==void 0?$[Z]:null}return{convert:Q}}class T2 extends S1{constructor($=[]){super();this.isArrayCamera=!0,this.cameras=$}}class r0 extends O1{constructor(){super();this.isGroup=!0,this.type="Group"}}var QY={type:"move"};class S4{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new r0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new r0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new r0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C;return this._grip}dispatchEvent($){if(this._targetRay!==null)this._targetRay.dispatchEvent($);if(this._grip!==null)this._grip.dispatchEvent($);if(this._hand!==null)this._hand.dispatchEvent($);return this}connect($){if($&&$.hand){let J=this._hand;if(J)for(let Q of $.hand.values())this._getHandJoint(J,Q)}return this.dispatchEvent({type:"connected",data:$}),this}disconnect($){if(this.dispatchEvent({type:"disconnected",data:$}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update($,J,Q){let Z=null,K=null,X=null,Y=this._targetRay,W=this._grip,q=this._hand;if($&&J.session.visibilityState!=="visible-blurred"){if(q&&$.hand){X=!0;for(let N of $.hand.values()){let z=J.getJointPose(N,Q),M=this._getHandJoint(q,N);if(z!==null)M.matrix.fromArray(z.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=z.radius;M.visible=z!==null}let H=q.joints["index-finger-tip"],G=q.joints["thumb-tip"],U=H.position.distanceTo(G.position),F=0.02,D=0.005;if(q.inputState.pinching&&U>F+D)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:$.handedness,target:this});else if(!q.inputState.pinching&&U<=F-D)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:$.handedness,target:this})}else if(W!==null&&$.gripSpace){if(K=J.getPose($.gripSpace,Q),K!==null){if(W.matrix.fromArray(K.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,K.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(K.linearVelocity);else W.hasLinearVelocity=!1;if(K.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(K.angularVelocity);else W.hasAngularVelocity=!1}}if(Y!==null){if(Z=J.getPose($.targetRaySpace,Q),Z===null&&K!==null)Z=K;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(QY)}}}if(Y!==null)Y.visible=Z!==null;if(W!==null)W.visible=K!==null;if(q!==null)q.visible=X!==null;return this}_getHandJoint($,J){if($.joints[J.jointName]===void 0){let Q=new r0;Q.matrixAutoUpdate=!1,Q.visible=!1,$.joints[J.jointName]=Q,$.add(Q)}return $.joints[J.jointName]}}var ZY=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KY=`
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

}`;class P2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init($,J,Q){if(this.texture===null){let Z=new x1,K=$.properties.get(Z);if(K.__webglTexture=J.texture,J.depthNear!=Q.depthNear||J.depthFar!=Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh($){if(this.texture!==null){if(this.mesh===null){let J=$.cameras[0].viewport,Q=new W1({vertexShader:ZY,fragmentShader:KY,uniforms:{depthColor:{value:this.texture},depthWidth:{value:J.z},depthHeight:{value:J.w}}});this.mesh=new R0(new p5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I2 extends J6{constructor($,J){super();let Q=this,Z=null,K=1,X=null,Y="local-floor",W=1,q=null,H=null,G=null,U=null,F=null,D=null,N=new P2,z=J.getContextAttributes(),M=null,V=null,O=[],R=[],L=new N0,I=null,k=new S1;k.viewport=new s0;let A=new S1;A.viewport=new s0;let f=[k,A],w=new T2,E=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(d){let $0=O[d];if($0===void 0)$0=new S4,O[d]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(d){let $0=O[d];if($0===void 0)$0=new S4,O[d]=$0;return $0.getGripSpace()},this.getHand=function(d){let $0=O[d];if($0===void 0)$0=new S4,O[d]=$0;return $0.getHandSpace()};function h(d){let $0=R.indexOf(d.inputSource);if($0===-1)return;let D0=O[$0];if(D0!==void 0)D0.update(d.inputSource,d.frame,q||X),D0.dispatchEvent({type:d.type,data:d.inputSource})}function g(){Z.removeEventListener("select",h),Z.removeEventListener("selectstart",h),Z.removeEventListener("selectend",h),Z.removeEventListener("squeeze",h),Z.removeEventListener("squeezestart",h),Z.removeEventListener("squeezeend",h),Z.removeEventListener("end",g),Z.removeEventListener("inputsourceschange",b);for(let d=0;d<O.length;d++){let $0=R[d];if($0===null)continue;R[d]=null,O[d].disconnect($0)}E=null,T=null,N.reset(),$.setRenderTarget(M),F=null,U=null,G=null,Z=null,V=null,V0.stop(),Q.isPresenting=!1,$.setPixelRatio(I),$.setSize(L.width,L.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(d){if(K=d,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(d){if(Y=d,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||X},this.setReferenceSpace=function(d){q=d},this.getBaseLayer=function(){return U!==null?U:F},this.getBinding=function(){return G},this.getFrame=function(){return D},this.getSession=function(){return Z},this.setSession=async function(d){if(Z=d,Z!==null){if(M=$.getRenderTarget(),Z.addEventListener("select",h),Z.addEventListener("selectstart",h),Z.addEventListener("selectend",h),Z.addEventListener("squeeze",h),Z.addEventListener("squeezestart",h),Z.addEventListener("squeezeend",h),Z.addEventListener("end",g),Z.addEventListener("inputsourceschange",b),z.xrCompatible!==!0)await J.makeXRCompatible();if(I=$.getPixelRatio(),$.getSize(L),Z.renderState.layers===void 0){let $0={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:K};F=new XRWebGLLayer(Z,J,$0),Z.updateRenderState({baseLayer:F}),$.setPixelRatio(1),$.setSize(F.framebufferWidth,F.framebufferHeight,!1),V=new f1(F.framebufferWidth,F.framebufferHeight,{format:1023,type:1009,colorSpace:$.outputColorSpace,stencilBuffer:z.stencil})}else{let $0=null,D0=null,L0=null;if(z.depth)L0=z.stencil?J.DEPTH24_STENCIL8:J.DEPTH_COMPONENT24,$0=z.stencil?1027:1026,D0=z.stencil?1020:1014;let W0={colorFormat:J.RGBA8,depthFormat:L0,scaleFactor:K};G=new XRWebGLBinding(Z,J),U=G.createProjectionLayer(W0),Z.updateRenderState({layers:[U]}),$.setPixelRatio(1),$.setSize(U.textureWidth,U.textureHeight,!1),V=new f1(U.textureWidth,U.textureHeight,{format:1023,type:1009,depthTexture:new U9(U.textureWidth,U.textureHeight,D0,void 0,void 0,void 0,void 0,void 0,void 0,$0),stencilBuffer:z.stencil,colorSpace:$.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:U.ignoreDepthValues===!1})}V.isXRRenderTarget=!0,this.setFoveation(W),q=null,X=await Z.requestReferenceSpace(Y),V0.setContext(Z),V0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function b(d){for(let $0=0;$0<d.removed.length;$0++){let D0=d.removed[$0],L0=R.indexOf(D0);if(L0>=0)R[L0]=null,O[L0].disconnect(D0)}for(let $0=0;$0<d.added.length;$0++){let D0=d.added[$0],L0=R.indexOf(D0);if(L0===-1){for(let k0=0;k0<O.length;k0++)if(k0>=R.length){R.push(D0),L0=k0;break}else if(R[k0]===null){R[k0]=D0,L0=k0;break}if(L0===-1)break}let W0=O[L0];if(W0)W0.connect(D0)}}let u=new C,c=new C;function s(d,$0,D0){u.setFromMatrixPosition($0.matrixWorld),c.setFromMatrixPosition(D0.matrixWorld);let L0=u.distanceTo(c),W0=$0.projectionMatrix.elements,k0=D0.projectionMatrix.elements,t0=W0[14]/(W0[10]-1),n0=W0[14]/(W0[10]+1),o0=(W0[9]+1)/W0[5],A1=(W0[9]-1)/W0[5],j=(W0[8]-1)/W0[0],T1=(k0[8]+1)/k0[0],Z1=t0*j,K1=t0*T1,B0=L0/(-j+T1),z1=B0*-j;if($0.matrixWorld.decompose(d.position,d.quaternion,d.scale),d.translateX(z1),d.translateZ(B0),d.matrixWorld.compose(d.position,d.quaternion,d.scale),d.matrixWorldInverse.copy(d.matrixWorld).invert(),W0[10]===-1)d.projectionMatrix.copy($0.projectionMatrix),d.projectionMatrixInverse.copy($0.projectionMatrixInverse);else{let A0=t0+B0,x0=n0+B0,P=Z1-z1,B=K1+(L0-z1),p=o0*n0/x0*A0,t=A1*n0/x0*A0;d.projectionMatrix.makePerspective(P,B,p,t,A0,x0),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}}function v(d,$0){if($0===null)d.matrixWorld.copy(d.matrix);else d.matrixWorld.multiplyMatrices($0.matrixWorld,d.matrix);d.matrixWorldInverse.copy(d.matrixWorld).invert()}this.updateCamera=function(d){if(Z===null)return;let{near:$0,far:D0}=d;if(N.texture!==null){if(N.depthNear>0)$0=N.depthNear;if(N.depthFar>0)D0=N.depthFar}if(w.near=A.near=k.near=$0,w.far=A.far=k.far=D0,E!==w.near||T!==w.far)Z.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,T=w.far;k.layers.mask=d.layers.mask|2,A.layers.mask=d.layers.mask|4,w.layers.mask=k.layers.mask|A.layers.mask;let L0=d.parent,W0=w.cameras;v(w,L0);for(let k0=0;k0<W0.length;k0++)v(W0[k0],L0);if(W0.length===2)s(w,k,A);else w.projectionMatrix.copy(k.projectionMatrix);K0(d,w,L0)};function K0(d,$0,D0){if(D0===null)d.matrix.copy($0.matrixWorld);else d.matrix.copy(D0.matrixWorld),d.matrix.invert(),d.matrix.multiply($0.matrixWorld);if(d.matrix.decompose(d.position,d.quaternion,d.scale),d.updateMatrixWorld(!0),d.projectionMatrix.copy($0.projectionMatrix),d.projectionMatrixInverse.copy($0.projectionMatrixInverse),d.isPerspectiveCamera)d.fov=A8*2*Math.atan(1/d.projectionMatrix.elements[5]),d.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(U===null&&F===null)return;return W},this.setFoveation=function(d){if(W=d,U!==null)U.fixedFoveation=d;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=d},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(w)};let i=null;function X0(d,$0){if(H=$0.getViewerPose(q||X),D=$0,H!==null){let D0=H.views;if(F!==null)$.setRenderTargetFramebuffer(V,F.framebuffer),$.setRenderTarget(V);let L0=!1;if(D0.length!==w.cameras.length)w.cameras.length=0,L0=!0;for(let k0=0;k0<D0.length;k0++){let t0=D0[k0],n0=null;if(F!==null)n0=F.getViewport(t0);else{let A1=G.getViewSubImage(U,t0);if(n0=A1.viewport,k0===0)$.setRenderTargetTextures(V,A1.colorTexture,U.ignoreDepthValues?void 0:A1.depthStencilTexture),$.setRenderTarget(V)}let o0=f[k0];if(o0===void 0)o0=new S1,o0.layers.enable(k0),o0.viewport=new s0,f[k0]=o0;if(o0.matrix.fromArray(t0.transform.matrix),o0.matrix.decompose(o0.position,o0.quaternion,o0.scale),o0.projectionMatrix.fromArray(t0.projectionMatrix),o0.projectionMatrixInverse.copy(o0.projectionMatrix).invert(),o0.viewport.set(n0.x,n0.y,n0.width,n0.height),k0===0)w.matrix.copy(o0.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(L0===!0)w.cameras.push(o0)}let W0=Z.enabledFeatures;if(W0&&W0.includes("depth-sensing")){let k0=G.getDepthInformation(D0[0]);if(k0&&k0.isValid&&k0.texture)N.init($,k0,Z.renderState)}}for(let D0=0;D0<O.length;D0++){let L0=R[D0],W0=O[D0];if(L0!==null&&W0!==void 0)W0.update(L0,$0,q||X)}if(i)i(d,$0);if($0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:$0});D=null}let V0=new R2;V0.setAnimationLoop(X0),this.setAnimationLoop=function(d){i=d},this.dispose=function(){}}}var D6=new J5,XY=new g0;function WY($,J){function Q(M,V){if(M.matrixAutoUpdate===!0)M.updateMatrix();V.value.copy(M.matrix)}function Z(M,V){if(V.color.getRGB(M.fogColor.value,M2($)),V.isFog)M.fogNear.value=V.near,M.fogFar.value=V.far;else if(V.isFogExp2)M.fogDensity.value=V.density}function K(M,V,O,R,L){if(V.isMeshBasicMaterial)X(M,V);else if(V.isMeshLambertMaterial)X(M,V);else if(V.isMeshToonMaterial)X(M,V),U(M,V);else if(V.isMeshPhongMaterial)X(M,V),G(M,V);else if(V.isMeshStandardMaterial){if(X(M,V),F(M,V),V.isMeshPhysicalMaterial)D(M,V,L)}else if(V.isMeshMatcapMaterial)X(M,V),N(M,V);else if(V.isMeshDepthMaterial)X(M,V);else if(V.isMeshDistanceMaterial)X(M,V),z(M,V);else if(V.isMeshNormalMaterial)X(M,V);else if(V.isLineBasicMaterial){if(Y(M,V),V.isLineDashedMaterial)W(M,V)}else if(V.isPointsMaterial)q(M,V,O,R);else if(V.isSpriteMaterial)H(M,V);else if(V.isShadowMaterial)M.color.value.copy(V.color),M.opacity.value=V.opacity;else if(V.isShaderMaterial)V.uniformsNeedUpdate=!1}function X(M,V){if(M.opacity.value=V.opacity,V.color)M.diffuse.value.copy(V.color);if(V.emissive)M.emissive.value.copy(V.emissive).multiplyScalar(V.emissiveIntensity);if(V.map)M.map.value=V.map,Q(V.map,M.mapTransform);if(V.alphaMap)M.alphaMap.value=V.alphaMap,Q(V.alphaMap,M.alphaMapTransform);if(V.bumpMap){if(M.bumpMap.value=V.bumpMap,Q(V.bumpMap,M.bumpMapTransform),M.bumpScale.value=V.bumpScale,V.side===1)M.bumpScale.value*=-1}if(V.normalMap){if(M.normalMap.value=V.normalMap,Q(V.normalMap,M.normalMapTransform),M.normalScale.value.copy(V.normalScale),V.side===1)M.normalScale.value.negate()}if(V.displacementMap)M.displacementMap.value=V.displacementMap,Q(V.displacementMap,M.displacementMapTransform),M.displacementScale.value=V.displacementScale,M.displacementBias.value=V.displacementBias;if(V.emissiveMap)M.emissiveMap.value=V.emissiveMap,Q(V.emissiveMap,M.emissiveMapTransform);if(V.specularMap)M.specularMap.value=V.specularMap,Q(V.specularMap,M.specularMapTransform);if(V.alphaTest>0)M.alphaTest.value=V.alphaTest;let O=J.get(V),R=O.envMap,L=O.envMapRotation;if(R){if(M.envMap.value=R,D6.copy(L),D6.x*=-1,D6.y*=-1,D6.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)D6.y*=-1,D6.z*=-1;M.envMapRotation.value.setFromMatrix4(XY.makeRotationFromEuler(D6)),M.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=V.reflectivity,M.ior.value=V.ior,M.refractionRatio.value=V.refractionRatio}if(V.lightMap)M.lightMap.value=V.lightMap,M.lightMapIntensity.value=V.lightMapIntensity,Q(V.lightMap,M.lightMapTransform);if(V.aoMap)M.aoMap.value=V.aoMap,M.aoMapIntensity.value=V.aoMapIntensity,Q(V.aoMap,M.aoMapTransform)}function Y(M,V){if(M.diffuse.value.copy(V.color),M.opacity.value=V.opacity,V.map)M.map.value=V.map,Q(V.map,M.mapTransform)}function W(M,V){M.dashSize.value=V.dashSize,M.totalSize.value=V.dashSize+V.gapSize,M.scale.value=V.scale}function q(M,V,O,R){if(M.diffuse.value.copy(V.color),M.opacity.value=V.opacity,M.size.value=V.size*O,M.scale.value=R*0.5,V.map)M.map.value=V.map,Q(V.map,M.uvTransform);if(V.alphaMap)M.alphaMap.value=V.alphaMap,Q(V.alphaMap,M.alphaMapTransform);if(V.alphaTest>0)M.alphaTest.value=V.alphaTest}function H(M,V){if(M.diffuse.value.copy(V.color),M.opacity.value=V.opacity,M.rotation.value=V.rotation,V.map)M.map.value=V.map,Q(V.map,M.mapTransform);if(V.alphaMap)M.alphaMap.value=V.alphaMap,Q(V.alphaMap,M.alphaMapTransform);if(V.alphaTest>0)M.alphaTest.value=V.alphaTest}function G(M,V){M.specular.value.copy(V.specular),M.shininess.value=Math.max(V.shininess,0.0001)}function U(M,V){if(V.gradientMap)M.gradientMap.value=V.gradientMap}function F(M,V){if(M.metalness.value=V.metalness,V.metalnessMap)M.metalnessMap.value=V.metalnessMap,Q(V.metalnessMap,M.metalnessMapTransform);if(M.roughness.value=V.roughness,V.roughnessMap)M.roughnessMap.value=V.roughnessMap,Q(V.roughnessMap,M.roughnessMapTransform);if(V.envMap)M.envMapIntensity.value=V.envMapIntensity}function D(M,V,O){if(M.ior.value=V.ior,V.sheen>0){if(M.sheenColor.value.copy(V.sheenColor).multiplyScalar(V.sheen),M.sheenRoughness.value=V.sheenRoughness,V.sheenColorMap)M.sheenColorMap.value=V.sheenColorMap,Q(V.sheenColorMap,M.sheenColorMapTransform);if(V.sheenRoughnessMap)M.sheenRoughnessMap.value=V.sheenRoughnessMap,Q(V.sheenRoughnessMap,M.sheenRoughnessMapTransform)}if(V.clearcoat>0){if(M.clearcoat.value=V.clearcoat,M.clearcoatRoughness.value=V.clearcoatRoughness,V.clearcoatMap)M.clearcoatMap.value=V.clearcoatMap,Q(V.clearcoatMap,M.clearcoatMapTransform);if(V.clearcoatRoughnessMap)M.clearcoatRoughnessMap.value=V.clearcoatRoughnessMap,Q(V.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform);if(V.clearcoatNormalMap){if(M.clearcoatNormalMap.value=V.clearcoatNormalMap,Q(V.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(V.clearcoatNormalScale),V.side===1)M.clearcoatNormalScale.value.negate()}}if(V.dispersion>0)M.dispersion.value=V.dispersion;if(V.iridescence>0){if(M.iridescence.value=V.iridescence,M.iridescenceIOR.value=V.iridescenceIOR,M.iridescenceThicknessMinimum.value=V.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=V.iridescenceThicknessRange[1],V.iridescenceMap)M.iridescenceMap.value=V.iridescenceMap,Q(V.iridescenceMap,M.iridescenceMapTransform);if(V.iridescenceThicknessMap)M.iridescenceThicknessMap.value=V.iridescenceThicknessMap,Q(V.iridescenceThicknessMap,M.iridescenceThicknessMapTransform)}if(V.transmission>0){if(M.transmission.value=V.transmission,M.transmissionSamplerMap.value=O.texture,M.transmissionSamplerSize.value.set(O.width,O.height),V.transmissionMap)M.transmissionMap.value=V.transmissionMap,Q(V.transmissionMap,M.transmissionMapTransform);if(M.thickness.value=V.thickness,V.thicknessMap)M.thicknessMap.value=V.thicknessMap,Q(V.thicknessMap,M.thicknessMapTransform);M.attenuationDistance.value=V.attenuationDistance,M.attenuationColor.value.copy(V.attenuationColor)}if(V.anisotropy>0){if(M.anisotropyVector.value.set(V.anisotropy*Math.cos(V.anisotropyRotation),V.anisotropy*Math.sin(V.anisotropyRotation)),V.anisotropyMap)M.anisotropyMap.value=V.anisotropyMap,Q(V.anisotropyMap,M.anisotropyMapTransform)}if(M.specularIntensity.value=V.specularIntensity,M.specularColor.value.copy(V.specularColor),V.specularColorMap)M.specularColorMap.value=V.specularColorMap,Q(V.specularColorMap,M.specularColorMapTransform);if(V.specularIntensityMap)M.specularIntensityMap.value=V.specularIntensityMap,Q(V.specularIntensityMap,M.specularIntensityMapTransform)}function N(M,V){if(V.matcap)M.matcap.value=V.matcap}function z(M,V){let O=J.get(V).light;M.referencePosition.value.setFromMatrixPosition(O.matrixWorld),M.nearDistance.value=O.shadow.camera.near,M.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function YY($,J,Q,Z){let K={},X={},Y=[],W=$.getParameter($.MAX_UNIFORM_BUFFER_BINDINGS);function q(O,R){let L=R.program;Z.uniformBlockBinding(O,L)}function H(O,R){let L=K[O.id];if(L===void 0)N(O),L=G(O),K[O.id]=L,O.addEventListener("dispose",M);let I=R.program;Z.updateUBOMapping(O,I);let k=J.render.frame;if(X[O.id]!==k)F(O),X[O.id]=k}function G(O){let R=U();O.__bindingPointIndex=R;let L=$.createBuffer(),I=O.__size,k=O.usage;return $.bindBuffer($.UNIFORM_BUFFER,L),$.bufferData($.UNIFORM_BUFFER,I,k),$.bindBuffer($.UNIFORM_BUFFER,null),$.bindBufferBase($.UNIFORM_BUFFER,R,L),L}function U(){for(let O=0;O<W;O++)if(Y.indexOf(O)===-1)return Y.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function F(O){let R=K[O.id],L=O.uniforms,I=O.__cache;$.bindBuffer($.UNIFORM_BUFFER,R);for(let k=0,A=L.length;k<A;k++){let f=Array.isArray(L[k])?L[k]:[L[k]];for(let w=0,E=f.length;w<E;w++){let T=f[w];if(D(T,k,w,I)===!0){let h=T.__offset,g=Array.isArray(T.value)?T.value:[T.value],b=0;for(let u=0;u<g.length;u++){let c=g[u],s=z(c);if(typeof c==="number"||typeof c==="boolean")T.__data[0]=c,$.bufferSubData($.UNIFORM_BUFFER,h+b,T.__data);else if(c.isMatrix3)T.__data[0]=c.elements[0],T.__data[1]=c.elements[1],T.__data[2]=c.elements[2],T.__data[3]=0,T.__data[4]=c.elements[3],T.__data[5]=c.elements[4],T.__data[6]=c.elements[5],T.__data[7]=0,T.__data[8]=c.elements[6],T.__data[9]=c.elements[7],T.__data[10]=c.elements[8],T.__data[11]=0;else c.toArray(T.__data,b),b+=s.storage/Float32Array.BYTES_PER_ELEMENT}$.bufferSubData($.UNIFORM_BUFFER,h,T.__data)}}}$.bindBuffer($.UNIFORM_BUFFER,null)}function D(O,R,L,I){let k=O.value,A=R+"_"+L;if(I[A]===void 0){if(typeof k==="number"||typeof k==="boolean")I[A]=k;else I[A]=k.clone();return!0}else{let f=I[A];if(typeof k==="number"||typeof k==="boolean"){if(f!==k)return I[A]=k,!0}else if(f.equals(k)===!1)return f.copy(k),!0}return!1}function N(O){let R=O.uniforms,L=0,I=16;for(let A=0,f=R.length;A<f;A++){let w=Array.isArray(R[A])?R[A]:[R[A]];for(let E=0,T=w.length;E<T;E++){let h=w[E],g=Array.isArray(h.value)?h.value:[h.value];for(let b=0,u=g.length;b<u;b++){let c=g[b],s=z(c),v=L%I,K0=v%s.boundary,i=v+K0;if(L+=K0,i!==0&&I-i<s.storage)L+=I-i;h.__data=new Float32Array(s.storage/Float32Array.BYTES_PER_ELEMENT),h.__offset=L,L+=s.storage}}}let k=L%I;if(k>0)L+=I-k;return O.__size=L,O.__cache={},this}function z(O){let R={boundary:0,storage:0};if(typeof O==="number"||typeof O==="boolean")R.boundary=4,R.storage=4;else if(O.isVector2)R.boundary=8,R.storage=8;else if(O.isVector3||O.isColor)R.boundary=16,R.storage=12;else if(O.isVector4)R.boundary=16,R.storage=16;else if(O.isMatrix3)R.boundary=48,R.storage=48;else if(O.isMatrix4)R.boundary=64,R.storage=64;else if(O.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O);return R}function M(O){let R=O.target;R.removeEventListener("dispose",M);let L=Y.indexOf(R.__bindingPointIndex);Y.splice(L,1),$.deleteBuffer(K[R.id]),delete K[R.id],delete X[R.id]}function V(){for(let O in K)$.deleteBuffer(K[O]);Y=[],K={},X={}}return{bind:q,update:H,dispose:V}}class F9{constructor($={}){let{canvas:J=FZ(),context:Q=null,depth:Z=!0,stencil:K=!1,alpha:X=!1,antialias:Y=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:q=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:G=!1,reverseDepthBuffer:U=!1}=$;this.isWebGLRenderer=!0;let F;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=Q.getContextAttributes().alpha}else F=X;let D=new Uint32Array(4),N=new Int32Array(4),z=null,M=null,V=[],O=[];this.domElement=J,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let R=this,L=!1,I=0,k=0,A=null,f=-1,w=null,E=new s0,T=new s0,h=null,g=new q0(0),b=0,u=J.width,c=J.height,s=1,v=null,K0=null,i=new s0(0,0,u,c),X0=new s0(0,0,u,c),V0=!1,d=new v4,$0=!1,D0=!1,L0=new g0,W0=new g0,k0=new C,t0=new s0,n0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},o0=!1;function A1(){return A===null?s:1}let j=Q;function T1(_,y){return J.getContext(_,y)}try{let _={alpha:!0,depth:Z,stencil:K,antialias:Y,premultipliedAlpha:W,preserveDrawingBuffer:q,powerPreference:H,failIfMajorPerformanceCaveat:G};if("setAttribute"in J)J.setAttribute("data-engine","three.js r170");if(J.addEventListener("webglcontextlost",o,!1),J.addEventListener("webglcontextrestored",a,!1),J.addEventListener("webglcontextcreationerror",F0,!1),j===null){if(j=T1("webgl2",_),j===null)if(T1("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Z1,K1,B0,z1,A0,x0,P,B,p,t,e,n,T0,G0,z0,y0,Q0,M0,l0,I0,O0,j0,p0,N1;function S(){if(Z1=new _X(j),Z1.init(),j0=new JY(j,Z1),K1=new zX(j,Z1,$,j0),B0=new tW(j,Z1),K1.reverseDepthBuffer&&U)B0.buffers.depth.setReversed(!0);z1=new kX(j),A0=new pW,x0=new $Y(j,Z1,B0,A0,K1,j0,z1),P=new OX(R),B=new wX(R),p=new yZ(j),p0=new MX(j,p),t=new CX(j,p,z1,p0),e=new TX(j,t,p,z1),l0=new AX(j,K1,x0),y0=new RX(A0),n=new vW(R,P,B,Z1,K1,p0,y0),T0=new WY(R,A0),G0=new lW,z0=new iW(Z1),M0=new DX(R,P,B,B0,e,F,W),Q0=new aW(R,e,K1),N1=new YY(j,z1,K1,B0),I0=new NX(j,Z1,z1),O0=new LX(j,Z1,z1),z1.programs=n.programs,R.capabilities=K1,R.extensions=Z1,R.properties=A0,R.renderLists=G0,R.shadowMap=Q0,R.state=B0,R.info=z1}S();let J0=new I2(R,j);this.xr=J0,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let _=Z1.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=Z1.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return s},this.setPixelRatio=function(_){if(_===void 0)return;s=_,this.setSize(u,c,!1)},this.getSize=function(_){return _.set(u,c)},this.setSize=function(_,y,l=!0){if(J0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(u=_,c=y,J.width=Math.floor(_*s),J.height=Math.floor(y*s),l===!0)J.style.width=_+"px",J.style.height=y+"px";this.setViewport(0,0,_,y)},this.getDrawingBufferSize=function(_){return _.set(u*s,c*s).floor()},this.setDrawingBufferSize=function(_,y,l){u=_,c=y,s=l,J.width=Math.floor(_*l),J.height=Math.floor(y*l),this.setViewport(0,0,_,y)},this.getCurrentViewport=function(_){return _.copy(E)},this.getViewport=function(_){return _.copy(i)},this.setViewport=function(_,y,l,m){if(_.isVector4)i.set(_.x,_.y,_.z,_.w);else i.set(_,y,l,m);B0.viewport(E.copy(i).multiplyScalar(s).round())},this.getScissor=function(_){return _.copy(X0)},this.setScissor=function(_,y,l,m){if(_.isVector4)X0.set(_.x,_.y,_.z,_.w);else X0.set(_,y,l,m);B0.scissor(T.copy(X0).multiplyScalar(s).round())},this.getScissorTest=function(){return V0},this.setScissorTest=function(_){B0.setScissorTest(V0=_)},this.setOpaqueSort=function(_){v=_},this.setTransparentSort=function(_){K0=_},this.getClearColor=function(_){return _.copy(M0.getClearColor())},this.setClearColor=function(){M0.setClearColor.apply(M0,arguments)},this.getClearAlpha=function(){return M0.getClearAlpha()},this.setClearAlpha=function(){M0.setClearAlpha.apply(M0,arguments)},this.clear=function(_=!0,y=!0,l=!0){let m=0;if(_){let x=!1;if(A!==null){let Z0=A.texture.format;x=Z0===1033||Z0===1031||Z0===1029}if(x){let Z0=A.texture.type,U0=Z0===1009||Z0===1014||Z0===1012||Z0===1020||Z0===1017||Z0===1018,E0=M0.getClearColor(),w0=M0.getClearAlpha(),S0=E0.r,h0=E0.g,_0=E0.b;if(U0)D[0]=S0,D[1]=h0,D[2]=_0,D[3]=w0,j.clearBufferuiv(j.COLOR,0,D);else N[0]=S0,N[1]=h0,N[2]=_0,N[3]=w0,j.clearBufferiv(j.COLOR,0,N)}else m|=j.COLOR_BUFFER_BIT}if(y)m|=j.DEPTH_BUFFER_BIT;if(l)m|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);j.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){J.removeEventListener("webglcontextlost",o,!1),J.removeEventListener("webglcontextrestored",a,!1),J.removeEventListener("webglcontextcreationerror",F0,!1),G0.dispose(),z0.dispose(),A0.dispose(),P.dispose(),B.dispose(),e.dispose(),p0.dispose(),N1.dispose(),n.dispose(),J0.dispose(),J0.removeEventListener("sessionstart",O5),J0.removeEventListener("sessionend",A$),W6.stop()};function o(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function a(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let _=z1.autoReset,y=Q0.enabled,l=Q0.autoUpdate,m=Q0.needsUpdate,x=Q0.type;S(),z1.autoReset=_,Q0.enabled=y,Q0.autoUpdate=l,Q0.needsUpdate=m,Q0.type=x}function F0(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function H0(_){let y=_.target;y.removeEventListener("dispose",H0),b0(y)}function b0(_){R1(_),A0.remove(_)}function R1(_){let y=A0.get(_).programs;if(y!==void 0){if(y.forEach(function(l){n.releaseProgram(l)}),_.isShaderMaterial)n.releaseShaderCache(_)}}this.renderBufferDirect=function(_,y,l,m,x,Z0){if(y===null)y=n0;let U0=x.isMesh&&x.matrixWorld.determinant()<0,E0=lQ(_,y,l,m,x);B0.setMaterial(m,U0);let w0=l.index,S0=1;if(m.wireframe===!0){if(w0=t.getWireframeAttribute(l),w0===void 0)return;S0=2}let h0=l.drawRange,_0=l.attributes.position,a0=h0.start*S0,H1=(h0.start+h0.count)*S0;if(Z0!==null)a0=Math.max(a0,Z0.start*S0),H1=Math.min(H1,(Z0.start+Z0.count)*S0);if(w0!==null)a0=Math.max(a0,0),H1=Math.min(H1,w0.count);else if(_0!==void 0&&_0!==null)a0=Math.max(a0,0),H1=Math.min(H1,_0.count);let V1=H1-a0;if(V1<0||V1===1/0)return;p0.setup(x,m,E0,l,w0);let c1,$1=I0;if(w0!==null)c1=p.get(w0),$1=O0,$1.setIndex(c1);if(x.isMesh)if(m.wireframe===!0)B0.setLineWidth(m.wireframeLinewidth*A1()),$1.setMode(j.LINES);else $1.setMode(j.TRIANGLES);else if(x.isLine){let C0=m.linewidth;if(C0===void 0)C0=1;if(B0.setLineWidth(C0*A1()),x.isLineSegments)$1.setMode(j.LINES);else if(x.isLineLoop)$1.setMode(j.LINE_LOOP);else $1.setMode(j.LINE_STRIP)}else if(x.isPoints)$1.setMode(j.POINTS);else if(x.isSprite)$1.setMode(j.TRIANGLES);if(x.isBatchedMesh)if(x._multiDrawInstances!==null)$1.renderMultiDrawInstances(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount,x._multiDrawInstances);else if(!Z1.get("WEBGL_multi_draw")){let{_multiDrawStarts:C0,_multiDrawCounts:I5,_multiDrawCount:J1}=x,H5=w0?p.get(w0).bytesPerElement:1,L6=A0.get(m).currentProgram.getUniforms();for(let r1=0;r1<J1;r1++)L6.setValue(j,"_gl_DrawID",r1),$1.render(C0[r1]/H5,I5[r1])}else $1.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else if(x.isInstancedMesh)$1.renderInstances(a0,V1,x.count);else if(l.isInstancedBufferGeometry){let C0=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,I5=Math.min(l.instanceCount,C0);$1.renderInstances(a0,V1,I5)}else $1.render(a0,V1)};function P1(_,y,l){if(_.transparent===!0&&_.side===2&&_.forceSinglePass===!1)_.side=1,_.needsUpdate=!0,$4(_,y,l),_.side=0,_.needsUpdate=!0,$4(_,y,l),_.side=2;else $4(_,y,l)}this.compile=function(_,y,l=null){if(l===null)l=_;if(M=z0.get(l),M.init(y),O.push(M),l.traverseVisible(function(x){if(x.isLight&&x.layers.test(y.layers)){if(M.pushLight(x),x.castShadow)M.pushShadow(x)}}),_!==l)_.traverseVisible(function(x){if(x.isLight&&x.layers.test(y.layers)){if(M.pushLight(x),x.castShadow)M.pushShadow(x)}});M.setupLights();let m=new Set;return _.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;let Z0=x.material;if(Z0)if(Array.isArray(Z0))for(let U0=0;U0<Z0.length;U0++){let E0=Z0[U0];P1(E0,l,x),m.add(E0)}else P1(Z0,l,x),m.add(Z0)}),O.pop(),M=null,m},this.compileAsync=function(_,y,l=null){let m=this.compile(_,y,l);return new Promise((x)=>{function Z0(){if(m.forEach(function(U0){if(A0.get(U0).currentProgram.isReady())m.delete(U0)}),m.size===0){x(_);return}setTimeout(Z0,10)}if(Z1.get("KHR_parallel_shader_compile")!==null)Z0();else setTimeout(Z0,10)})};let e0=null;function P5(_){if(e0)e0(_)}function O5(){W6.stop()}function A$(){W6.start()}let W6=new R2;if(W6.setAnimationLoop(P5),typeof self<"u")W6.setContext(self);this.setAnimationLoop=function(_){e0=_,J0.setAnimationLoop(_),_===null?W6.stop():W6.start()},J0.addEventListener("sessionstart",O5),J0.addEventListener("sessionend",A$),this.render=function(_,y){if(y!==void 0&&y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(J0.enabled===!0&&J0.isPresenting===!0){if(J0.cameraAutoUpdate===!0)J0.updateCamera(y);y=J0.getCamera()}if(_.isScene===!0)_.onBeforeRender(R,_,y,A);if(M=z0.get(_,O.length),M.init(y),O.push(M),W0.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),d.setFromProjectionMatrix(W0),D0=this.localClippingEnabled,$0=y0.init(this.clippingPlanes,D0),z=G0.get(_,V.length),z.init(),V.push(z),J0.enabled===!0&&J0.isPresenting===!0){let Z0=R.xr.getDepthSensingMesh();if(Z0!==null)H7(Z0,y,-1/0,R.sortObjects)}if(H7(_,y,0,R.sortObjects),z.finish(),R.sortObjects===!0)z.sort(v,K0);if(o0=J0.enabled===!1||J0.isPresenting===!1||J0.hasDepthSensing()===!1,o0)M0.addToRenderList(z,_);if(this.info.render.frame++,$0===!0)y0.beginShadows();let l=M.state.shadowsArray;if(Q0.render(l,_,y),$0===!0)y0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:m,transmissive:x}=z;if(M.setupLights(),y.isArrayCamera){let Z0=y.cameras;if(x.length>0)for(let U0=0,E0=Z0.length;U0<E0;U0++){let w0=Z0[U0];P$(m,x,_,w0)}if(o0)M0.render(_);for(let U0=0,E0=Z0.length;U0<E0;U0++){let w0=Z0[U0];T$(z,_,w0,w0.viewport)}}else{if(x.length>0)P$(m,x,_,y);if(o0)M0.render(_);T$(z,_,y)}if(A!==null)x0.updateMultisampleRenderTarget(A),x0.updateRenderTargetMipmap(A);if(_.isScene===!0)_.onAfterRender(R,_,y);if(p0.resetDefaultState(),f=-1,w=null,O.pop(),O.length>0){if(M=O[O.length-1],$0===!0)y0.setGlobalState(R.clippingPlanes,M.state.camera)}else M=null;if(V.pop(),V.length>0)z=V[V.length-1];else z=null};function H7(_,y,l,m){if(_.visible===!1)return;if(_.layers.test(y.layers)){if(_.isGroup)l=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(y)}else if(_.isLight){if(M.pushLight(_),_.castShadow)M.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||d.intersectsSprite(_)){if(m)t0.setFromMatrixPosition(_.matrixWorld).applyMatrix4(W0);let U0=e.update(_),E0=_.material;if(E0.visible)z.push(_,U0,E0,l,t0.z,null)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||d.intersectsObject(_)){let U0=e.update(_),E0=_.material;if(m){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();t0.copy(_.boundingSphere.center)}else{if(U0.boundingSphere===null)U0.computeBoundingSphere();t0.copy(U0.boundingSphere.center)}t0.applyMatrix4(_.matrixWorld).applyMatrix4(W0)}if(Array.isArray(E0)){let w0=U0.groups;for(let S0=0,h0=w0.length;S0<h0;S0++){let _0=w0[S0],a0=E0[_0.materialIndex];if(a0&&a0.visible)z.push(_,U0,a0,l,t0.z,_0)}}else if(E0.visible)z.push(_,U0,E0,l,t0.z,null)}}}let Z0=_.children;for(let U0=0,E0=Z0.length;U0<E0;U0++)H7(Z0[U0],y,l,m)}function T$(_,y,l,m){let{opaque:x,transmissive:Z0,transparent:U0}=_;if(M.setupLightsView(l),$0===!0)y0.setGlobalState(R.clippingPlanes,l);if(m)B0.viewport(E.copy(m));if(x.length>0)e8(x,y,l);if(Z0.length>0)e8(Z0,y,l);if(U0.length>0)e8(U0,y,l);B0.buffers.depth.setTest(!0),B0.buffers.depth.setMask(!0),B0.buffers.color.setMask(!0),B0.setPolygonOffset(!1)}function P$(_,y,l,m){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[m.id]===void 0)M.state.transmissionRenderTarget[m.id]=new f1(1,1,{generateMipmaps:!0,type:Z1.has("EXT_color_buffer_half_float")||Z1.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:i0.workingColorSpace});let Z0=M.state.transmissionRenderTarget[m.id],U0=m.viewport||E;Z0.setSize(U0.z,U0.w);let E0=R.getRenderTarget();if(R.setRenderTarget(Z0),R.getClearColor(g),b=R.getClearAlpha(),b<1)R.setClearColor(16777215,0.5);if(R.clear(),o0)M0.render(l);let w0=R.toneMapping;R.toneMapping=0;let S0=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(M.setupLightsView(m),$0===!0)y0.setGlobalState(R.clippingPlanes,m);if(e8(_,l,m),x0.updateMultisampleRenderTarget(Z0),x0.updateRenderTargetMipmap(Z0),Z1.has("WEBGL_multisampled_render_to_texture")===!1){let h0=!1;for(let _0=0,a0=y.length;_0<a0;_0++){let H1=y[_0],V1=H1.object,c1=H1.geometry,$1=H1.material,C0=H1.group;if($1.side===2&&V1.layers.test(m.layers)){let I5=$1.side;$1.side=1,$1.needsUpdate=!0,I$(V1,l,m,c1,$1,C0),$1.side=I5,$1.needsUpdate=!0,h0=!0}}if(h0===!0)x0.updateMultisampleRenderTarget(Z0),x0.updateRenderTargetMipmap(Z0)}if(R.setRenderTarget(E0),R.setClearColor(g,b),S0!==void 0)m.viewport=S0;R.toneMapping=w0}function e8(_,y,l){let m=y.isScene===!0?y.overrideMaterial:null;for(let x=0,Z0=_.length;x<Z0;x++){let U0=_[x],E0=U0.object,w0=U0.geometry,S0=m===null?U0.material:m,h0=U0.group;if(E0.layers.test(l.layers))I$(E0,y,l,w0,S0,h0)}}function I$(_,y,l,m,x,Z0){if(_.onBeforeRender(R,y,l,m,x,Z0),_.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),x.onBeforeRender(R,y,l,m,_,Z0),x.transparent===!0&&x.side===2&&x.forceSinglePass===!1)x.side=1,x.needsUpdate=!0,R.renderBufferDirect(l,y,m,x,_,Z0),x.side=0,x.needsUpdate=!0,R.renderBufferDirect(l,y,m,x,_,Z0),x.side=2;else R.renderBufferDirect(l,y,m,x,_,Z0);_.onAfterRender(R,y,l,m,x,Z0)}function $4(_,y,l){if(y.isScene!==!0)y=n0;let m=A0.get(_),x=M.state.lights,Z0=M.state.shadowsArray,U0=x.state.version,E0=n.getParameters(_,x.state,Z0,y,l),w0=n.getProgramCacheKey(E0),S0=m.programs;if(m.environment=_.isMeshStandardMaterial?y.environment:null,m.fog=y.fog,m.envMap=(_.isMeshStandardMaterial?B:P).get(_.envMap||m.environment),m.envMapRotation=m.environment!==null&&_.envMap===null?y.environmentRotation:_.envMapRotation,S0===void 0)_.addEventListener("dispose",H0),S0=new Map,m.programs=S0;let h0=S0.get(w0);if(h0!==void 0){if(m.currentProgram===h0&&m.lightsStateVersion===U0)return x$(_,E0),h0}else E0.uniforms=n.getUniforms(_),_.onBeforeCompile(E0,R),h0=n.acquireProgram(E0,w0),S0.set(w0,h0),m.uniforms=E0.uniforms;let _0=m.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)_0.clippingPlanes=y0.uniform;if(x$(_,E0),m.needsLights=uQ(_),m.lightsStateVersion=U0,m.needsLights)_0.ambientLightColor.value=x.state.ambient,_0.lightProbe.value=x.state.probe,_0.directionalLights.value=x.state.directional,_0.directionalLightShadows.value=x.state.directionalShadow,_0.spotLights.value=x.state.spot,_0.spotLightShadows.value=x.state.spotShadow,_0.rectAreaLights.value=x.state.rectArea,_0.ltc_1.value=x.state.rectAreaLTC1,_0.ltc_2.value=x.state.rectAreaLTC2,_0.pointLights.value=x.state.point,_0.pointLightShadows.value=x.state.pointShadow,_0.hemisphereLights.value=x.state.hemi,_0.directionalShadowMap.value=x.state.directionalShadowMap,_0.directionalShadowMatrix.value=x.state.directionalShadowMatrix,_0.spotShadowMap.value=x.state.spotShadowMap,_0.spotLightMatrix.value=x.state.spotLightMatrix,_0.spotLightMap.value=x.state.spotLightMap,_0.pointShadowMap.value=x.state.pointShadowMap,_0.pointShadowMatrix.value=x.state.pointShadowMatrix;return m.currentProgram=h0,m.uniformsList=null,h0}function S$(_){if(_.uniformsList===null){let y=_.currentProgram.getUniforms();_.uniformsList=k8.seqWithValue(y.seq,_.uniforms)}return _.uniformsList}function x$(_,y){let l=A0.get(_);l.outputColorSpace=y.outputColorSpace,l.batching=y.batching,l.batchingColor=y.batchingColor,l.instancing=y.instancing,l.instancingColor=y.instancingColor,l.instancingMorph=y.instancingMorph,l.skinning=y.skinning,l.morphTargets=y.morphTargets,l.morphNormals=y.morphNormals,l.morphColors=y.morphColors,l.morphTargetsCount=y.morphTargetsCount,l.numClippingPlanes=y.numClippingPlanes,l.numIntersection=y.numClipIntersection,l.vertexAlphas=y.vertexAlphas,l.vertexTangents=y.vertexTangents,l.toneMapping=y.toneMapping}function lQ(_,y,l,m,x){if(y.isScene!==!0)y=n0;x0.resetTextureUnits();let Z0=y.fog,U0=m.isMeshStandardMaterial?y.environment:null,E0=A===null?R.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:"srgb-linear",w0=(m.isMeshStandardMaterial?B:P).get(m.envMap||U0),S0=m.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,h0=!!l.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),_0=!!l.morphAttributes.position,a0=!!l.morphAttributes.normal,H1=!!l.morphAttributes.color,V1=0;if(m.toneMapped){if(A===null||A.isXRRenderTarget===!0)V1=R.toneMapping}let c1=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,$1=c1!==void 0?c1.length:0,C0=A0.get(m),I5=M.state.lights;if($0===!0){if(D0===!0||_!==w){let K5=_===w&&m.id===f;y0.setState(m,_,K5)}}let J1=!1;if(m.version===C0.__version){if(C0.needsLights&&C0.lightsStateVersion!==I5.state.version)J1=!0;else if(C0.outputColorSpace!==E0)J1=!0;else if(x.isBatchedMesh&&C0.batching===!1)J1=!0;else if(!x.isBatchedMesh&&C0.batching===!0)J1=!0;else if(x.isBatchedMesh&&C0.batchingColor===!0&&x.colorTexture===null)J1=!0;else if(x.isBatchedMesh&&C0.batchingColor===!1&&x.colorTexture!==null)J1=!0;else if(x.isInstancedMesh&&C0.instancing===!1)J1=!0;else if(!x.isInstancedMesh&&C0.instancing===!0)J1=!0;else if(x.isSkinnedMesh&&C0.skinning===!1)J1=!0;else if(!x.isSkinnedMesh&&C0.skinning===!0)J1=!0;else if(x.isInstancedMesh&&C0.instancingColor===!0&&x.instanceColor===null)J1=!0;else if(x.isInstancedMesh&&C0.instancingColor===!1&&x.instanceColor!==null)J1=!0;else if(x.isInstancedMesh&&C0.instancingMorph===!0&&x.morphTexture===null)J1=!0;else if(x.isInstancedMesh&&C0.instancingMorph===!1&&x.morphTexture!==null)J1=!0;else if(C0.envMap!==w0)J1=!0;else if(m.fog===!0&&C0.fog!==Z0)J1=!0;else if(C0.numClippingPlanes!==void 0&&(C0.numClippingPlanes!==y0.numPlanes||C0.numIntersection!==y0.numIntersection))J1=!0;else if(C0.vertexAlphas!==S0)J1=!0;else if(C0.vertexTangents!==h0)J1=!0;else if(C0.morphTargets!==_0)J1=!0;else if(C0.morphNormals!==a0)J1=!0;else if(C0.morphColors!==H1)J1=!0;else if(C0.toneMapping!==V1)J1=!0;else if(C0.morphTargetsCount!==$1)J1=!0}else J1=!0,C0.__version=m.version;let H5=C0.currentProgram;if(J1===!0)H5=$4(m,y,x);let L6=!1,r1=!1,G8=!1,D1=H5.getUniforms(),B5=C0.uniforms;if(B0.useProgram(H5.program))L6=!0,r1=!0,G8=!0;if(m.id!==f)f=m.id,r1=!0;if(L6||w!==_){if(B0.buffers.depth.getReversed())L0.copy(_.projectionMatrix),DZ(L0),MZ(L0),D1.setValue(j,"projectionMatrix",L0);else D1.setValue(j,"projectionMatrix",_.projectionMatrix);D1.setValue(j,"viewMatrix",_.matrixWorldInverse);let c5=D1.map.cameraPosition;if(c5!==void 0)c5.setValue(j,k0.setFromMatrixPosition(_.matrixWorld));if(K1.logarithmicDepthBuffer)D1.setValue(j,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)D1.setValue(j,"isOrthographic",_.isOrthographicCamera===!0);if(w!==_)w=_,r1=!0,G8=!0}if(x.isSkinnedMesh){D1.setOptional(j,x,"bindMatrix"),D1.setOptional(j,x,"bindMatrixInverse");let K5=x.skeleton;if(K5){if(K5.boneTexture===null)K5.computeBoneTexture();D1.setValue(j,"boneTexture",K5.boneTexture,x0)}}if(x.isBatchedMesh){if(D1.setOptional(j,x,"batchingTexture"),D1.setValue(j,"batchingTexture",x._matricesTexture,x0),D1.setOptional(j,x,"batchingIdTexture"),D1.setValue(j,"batchingIdTexture",x._indirectTexture,x0),D1.setOptional(j,x,"batchingColorTexture"),x._colorsTexture!==null)D1.setValue(j,"batchingColorTexture",x._colorsTexture,x0)}let H8=l.morphAttributes;if(H8.position!==void 0||H8.normal!==void 0||H8.color!==void 0)l0.update(x,l,H5);if(r1||C0.receiveShadow!==x.receiveShadow)C0.receiveShadow=x.receiveShadow,D1.setValue(j,"receiveShadow",x.receiveShadow);if(m.isMeshGouraudMaterial&&m.envMap!==null)B5.envMap.value=w0,B5.flipEnvMap.value=w0.isCubeTexture&&w0.isRenderTargetTexture===!1?-1:1;if(m.isMeshStandardMaterial&&m.envMap===null&&y.environment!==null)B5.envMapIntensity.value=y.environmentIntensity;if(r1){if(D1.setValue(j,"toneMappingExposure",R.toneMappingExposure),C0.needsLights)mQ(B5,G8);if(Z0&&m.fog===!0)T0.refreshFogUniforms(B5,Z0);T0.refreshMaterialUniforms(B5,m,s,c,M.state.transmissionRenderTarget[_.id]),k8.upload(j,S$(C0),B5,x0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)k8.upload(j,S$(C0),B5,x0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)D1.setValue(j,"center",x.center);if(D1.setValue(j,"modelViewMatrix",x.modelViewMatrix),D1.setValue(j,"normalMatrix",x.normalMatrix),D1.setValue(j,"modelMatrix",x.matrixWorld),m.isShaderMaterial||m.isRawShaderMaterial){let K5=m.uniformsGroups;for(let c5=0,n5=K5.length;c5<n5;c5++){let y$=K5[c5];N1.update(y$,H5),N1.bind(y$,H5)}}return H5}function mQ(_,y){_.ambientLightColor.needsUpdate=y,_.lightProbe.needsUpdate=y,_.directionalLights.needsUpdate=y,_.directionalLightShadows.needsUpdate=y,_.pointLights.needsUpdate=y,_.pointLightShadows.needsUpdate=y,_.spotLights.needsUpdate=y,_.spotLightShadows.needsUpdate=y,_.rectAreaLights.needsUpdate=y,_.hemisphereLights.needsUpdate=y}function uQ(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}if(this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(_,y,l){A0.get(_.texture).__webglTexture=y,A0.get(_.depthTexture).__webglTexture=l;let m=A0.get(_);if(m.__hasExternalTextures=!0,m.__autoAllocateDepthBuffer=l===void 0,!m.__autoAllocateDepthBuffer){if(Z1.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),m.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(_,y){let l=A0.get(_);l.__webglFramebuffer=y,l.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(_,y=0,l=0){A=_,I=y,k=l;let m=!0,x=null,Z0=!1,U0=!1;if(_){let w0=A0.get(_);if(w0.__useDefaultFramebuffer!==void 0)B0.bindFramebuffer(j.FRAMEBUFFER,null),m=!1;else if(w0.__webglFramebuffer===void 0)x0.setupRenderTarget(_);else if(w0.__hasExternalTextures)x0.rebindTextures(_,A0.get(_.texture).__webglTexture,A0.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let _0=_.depthTexture;if(w0.__boundDepthTexture!==_0){if(_0!==null&&A0.has(_0)&&(_.width!==_0.image.width||_.height!==_0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x0.setupDepthRenderbuffer(_)}}let S0=_.texture;if(S0.isData3DTexture||S0.isDataArrayTexture||S0.isCompressedArrayTexture)U0=!0;let h0=A0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(h0[y]))x=h0[y][l];else x=h0[y];Z0=!0}else if(_.samples>0&&x0.useMultisampledRTT(_)===!1)x=A0.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(h0))x=h0[l];else x=h0;E.copy(_.viewport),T.copy(_.scissor),h=_.scissorTest}else E.copy(i).multiplyScalar(s).floor(),T.copy(X0).multiplyScalar(s).floor(),h=V0;if(B0.bindFramebuffer(j.FRAMEBUFFER,x)&&m)B0.drawBuffers(_,x);if(B0.viewport(E),B0.scissor(T),B0.setScissorTest(h),Z0){let w0=A0.get(_.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+y,w0.__webglTexture,l)}else if(U0){let w0=A0.get(_.texture),S0=y||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,w0.__webglTexture,l||0,S0)}f=-1},this.readRenderTargetPixels=function(_,y,l,m,x,Z0,U0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let E0=A0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&U0!==void 0)E0=E0[U0];if(E0){B0.bindFramebuffer(j.FRAMEBUFFER,E0);try{let w0=_.texture,S0=w0.format,h0=w0.type;if(!K1.textureFormatReadable(S0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K1.textureTypeReadable(h0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=_.width-m&&(l>=0&&l<=_.height-x))j.readPixels(y,l,m,x,j0.convert(S0),j0.convert(h0),Z0)}finally{let w0=A!==null?A0.get(A).__webglFramebuffer:null;B0.bindFramebuffer(j.FRAMEBUFFER,w0)}}},this.readRenderTargetPixelsAsync=async function(_,y,l,m,x,Z0,U0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let E0=A0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&U0!==void 0)E0=E0[U0];if(E0){let w0=_.texture,S0=w0.format,h0=w0.type;if(!K1.textureFormatReadable(S0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K1.textureTypeReadable(h0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(y>=0&&y<=_.width-m&&(l>=0&&l<=_.height-x)){B0.bindFramebuffer(j.FRAMEBUFFER,E0);let _0=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,_0),j.bufferData(j.PIXEL_PACK_BUFFER,Z0.byteLength,j.STREAM_READ),j.readPixels(y,l,m,x,j0.convert(S0),j0.convert(h0),0);let a0=A!==null?A0.get(A).__webglFramebuffer:null;B0.bindFramebuffer(j.FRAMEBUFFER,a0);let H1=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await VZ(j,H1,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,_0),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Z0),j.deleteBuffer(_0),j.deleteSync(H1),Z0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,y=null,l=0){if(_.isTexture!==!0)w8("WebGLRenderer: copyFramebufferToTexture function signature has changed."),y=arguments[0]||null,_=arguments[1];let m=Math.pow(2,-l),x=Math.floor(_.image.width*m),Z0=Math.floor(_.image.height*m),U0=y!==null?y.x:0,E0=y!==null?y.y:0;x0.setTexture2D(_,0),j.copyTexSubImage2D(j.TEXTURE_2D,l,0,0,U0,E0,x,Z0),B0.unbindTexture()},this.copyTextureToTexture=function(_,y,l=null,m=null,x=0){if(_.isTexture!==!0)w8("WebGLRenderer: copyTextureToTexture function signature has changed."),m=arguments[0]||null,_=arguments[1],y=arguments[2],x=arguments[3]||0,l=null;let Z0,U0,E0,w0,S0,h0,_0,a0,H1,V1=_.isCompressedTexture?_.mipmaps[x]:_.image;if(l!==null)Z0=l.max.x-l.min.x,U0=l.max.y-l.min.y,E0=l.isBox3?l.max.z-l.min.z:1,w0=l.min.x,S0=l.min.y,h0=l.isBox3?l.min.z:0;else Z0=V1.width,U0=V1.height,E0=V1.depth||1,w0=0,S0=0,h0=0;if(m!==null)_0=m.x,a0=m.y,H1=m.z;else _0=0,a0=0,H1=0;let c1=j0.convert(y.format),$1=j0.convert(y.type),C0;if(y.isData3DTexture)x0.setTexture3D(y,0),C0=j.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)x0.setTexture2DArray(y,0),C0=j.TEXTURE_2D_ARRAY;else x0.setTexture2D(y,0),C0=j.TEXTURE_2D;j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,y.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,y.unpackAlignment);let I5=j.getParameter(j.UNPACK_ROW_LENGTH),J1=j.getParameter(j.UNPACK_IMAGE_HEIGHT),H5=j.getParameter(j.UNPACK_SKIP_PIXELS),L6=j.getParameter(j.UNPACK_SKIP_ROWS),r1=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,V1.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,V1.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,w0),j.pixelStorei(j.UNPACK_SKIP_ROWS,S0),j.pixelStorei(j.UNPACK_SKIP_IMAGES,h0);let G8=_.isDataArrayTexture||_.isData3DTexture,D1=y.isDataArrayTexture||y.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let B5=A0.get(_),H8=A0.get(y),K5=A0.get(B5.__renderTarget),c5=A0.get(H8.__renderTarget);B0.bindFramebuffer(j.READ_FRAMEBUFFER,K5.__webglFramebuffer),B0.bindFramebuffer(j.DRAW_FRAMEBUFFER,c5.__webglFramebuffer);for(let n5=0;n5<E0;n5++){if(G8)j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,A0.get(_).__webglTexture,x,h0+n5);if(_.isDepthTexture){if(D1)j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,A0.get(y).__webglTexture,x,H1+n5);j.blitFramebuffer(w0,S0,Z0,U0,_0,a0,Z0,U0,j.DEPTH_BUFFER_BIT,j.NEAREST)}else if(D1)j.copyTexSubImage3D(C0,x,_0,a0,H1+n5,w0,S0,Z0,U0);else j.copyTexSubImage2D(C0,x,_0,a0,H1+n5,w0,S0,Z0,U0)}B0.bindFramebuffer(j.READ_FRAMEBUFFER,null),B0.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(D1)if(_.isDataTexture||_.isData3DTexture)j.texSubImage3D(C0,x,_0,a0,H1,Z0,U0,E0,c1,$1,V1.data);else if(y.isCompressedArrayTexture)j.compressedTexSubImage3D(C0,x,_0,a0,H1,Z0,U0,E0,c1,V1.data);else j.texSubImage3D(C0,x,_0,a0,H1,Z0,U0,E0,c1,$1,V1);else if(_.isDataTexture)j.texSubImage2D(j.TEXTURE_2D,x,_0,a0,Z0,U0,c1,$1,V1.data);else if(_.isCompressedTexture)j.compressedTexSubImage2D(j.TEXTURE_2D,x,_0,a0,V1.width,V1.height,c1,V1.data);else j.texSubImage2D(j.TEXTURE_2D,x,_0,a0,Z0,U0,c1,$1,V1);if(j.pixelStorei(j.UNPACK_ROW_LENGTH,I5),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,J1),j.pixelStorei(j.UNPACK_SKIP_PIXELS,H5),j.pixelStorei(j.UNPACK_SKIP_ROWS,L6),j.pixelStorei(j.UNPACK_SKIP_IMAGES,r1),x===0&&y.generateMipmaps)j.generateMipmap(C0);B0.unbindTexture()},this.copyTextureToTexture3D=function(_,y,l=null,m=null,x=0){if(_.isTexture!==!0)w8("WebGLRenderer: copyTextureToTexture3D function signature has changed."),l=arguments[0]||null,m=arguments[1]||null,_=arguments[2],y=arguments[3],x=arguments[4]||0;return w8('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,y,l,m,x)},this.initRenderTarget=function(_){if(A0.get(_).__webglFramebuffer===void 0)x0.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)x0.setTextureCube(_,0);else if(_.isData3DTexture)x0.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)x0.setTexture2DArray(_,0);else x0.setTexture2D(_,0);B0.unbindTexture()},this.resetState=function(){I=0,k=0,A=null,B0.reset(),p0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace($){this._outputColorSpace=$;let J=this.getContext();J.drawingBufferColorspace=i0._getDrawingBufferColorSpace($),J.unpackColorSpace=i0._getUnpackColorSpace()}}class m4{constructor($,J=0.00025){this.isFogExp2=!0,this.name="",this.color=new q0($),this.density=J}clone(){return new m4(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class S8 extends O1{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new J5,this.environmentIntensity=1,this.environmentRotation=new J5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy($,J){if(super.copy($,J),$.background!==null)this.background=$.background.clone();if($.environment!==null)this.environment=$.environment.clone();if($.fog!==null)this.fog=$.fog.clone();if(this.backgroundBlurriness=$.backgroundBlurriness,this.backgroundIntensity=$.backgroundIntensity,this.backgroundRotation.copy($.backgroundRotation),this.environmentIntensity=$.environmentIntensity,this.environmentRotation.copy($.environmentRotation),$.overrideMaterial!==null)this.overrideMaterial=$.overrideMaterial.clone();return this.matrixAutoUpdate=$.matrixAutoUpdate,this}toJSON($){let J=super.toJSON($);if(this.fog!==null)J.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)J.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)J.object.backgroundIntensity=this.backgroundIntensity;if(J.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)J.object.environmentIntensity=this.environmentIntensity;return J.object.environmentRotation=this.environmentRotation.toArray(),J}}class u4 extends x1{constructor($=null,J=1,Q=1,Z,K,X,Y,W,q=1003,H=1003,G,U){super(null,X,Y,W,q,H,Z,K,G,U);this.isDataTexture=!0,this.image={data:$,width:J,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class d6 extends M1{constructor($,J,Q,Z=1){super($,J,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy($){return super.copy($),this.meshPerAttribute=$.meshPerAttribute,this}toJSON(){let $=super.toJSON();return $.meshPerAttribute=this.meshPerAttribute,$.isInstancedBufferAttribute=!0,$}}var p6=new g0,fJ=new g0,L4=[],bJ=new Q6,qY=new g0,R8=new R0,O8=new N5;class V9 extends R0{constructor($,J,Q){super($,J);this.isInstancedMesh=!0,this.instanceMatrix=new d6(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<Q;Z++)this.setMatrixAt(Z,qY)}computeBoundingBox(){let $=this.geometry,J=this.count;if(this.boundingBox===null)this.boundingBox=new Q6;if($.boundingBox===null)$.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<J;Q++)this.getMatrixAt(Q,p6),bJ.copy($.boundingBox).applyMatrix4(p6),this.boundingBox.union(bJ)}computeBoundingSphere(){let $=this.geometry,J=this.count;if(this.boundingSphere===null)this.boundingSphere=new N5;if($.boundingSphere===null)$.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<J;Q++)this.getMatrixAt(Q,p6),O8.copy($.boundingSphere).applyMatrix4(p6),this.boundingSphere.union(O8)}copy($,J){if(super.copy($,J),this.instanceMatrix.copy($.instanceMatrix),$.morphTexture!==null)this.morphTexture=$.morphTexture.clone();if($.instanceColor!==null)this.instanceColor=$.instanceColor.clone();if(this.count=$.count,$.boundingBox!==null)this.boundingBox=$.boundingBox.clone();if($.boundingSphere!==null)this.boundingSphere=$.boundingSphere.clone();return this}getColorAt($,J){J.fromArray(this.instanceColor.array,$*3)}getMatrixAt($,J){J.fromArray(this.instanceMatrix.array,$*16)}getMorphAt($,J){let Q=J.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=Q.length+1,X=$*K+1;for(let Y=0;Y<Q.length;Y++)Q[Y]=Z[X+Y]}raycast($,J){let Q=this.matrixWorld,Z=this.count;if(R8.geometry=this.geometry,R8.material=this.material,R8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(O8.copy(this.boundingSphere),O8.applyMatrix4(Q),$.ray.intersectsSphere(O8)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,p6),fJ.multiplyMatrices(Q,p6),R8.matrixWorld=fJ,R8.raycast($,L4);for(let X=0,Y=L4.length;X<Y;X++){let W=L4[X];W.instanceId=K,W.object=this,J.push(W)}L4.length=0}}setColorAt($,J){if(this.instanceColor===null)this.instanceColor=new d6(new Float32Array(this.instanceMatrix.count*3).fill(1),3);J.toArray(this.instanceColor.array,$*3)}setMatrixAt($,J){J.toArray(this.instanceMatrix.array,$*16)}setMorphAt($,J){let Q=J.morphTargetInfluences,Z=Q.length+1;if(this.morphTexture===null)this.morphTexture=new u4(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,X=0;for(let q=0;q<Q.length;q++)X+=Q[q];let Y=this.geometry.morphTargetsRelative?1:1-X,W=Z*$;K[W]=Y,K.set(Q,W+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class r6 extends k5{static get type(){return"LineBasicMaterial"}constructor($){super();this.isLineBasicMaterial=!0,this.color=new q0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.linewidth=$.linewidth,this.linecap=$.linecap,this.linejoin=$.linejoin,this.fog=$.fog,this}}var x4=new C,y4=new C,vJ=new g0,B8=new s6,k4=new N5,r7=new C,pJ=new C;class S2 extends O1{constructor($=new Y1,J=new r6){super();this.isLine=!0,this.type="Line",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[0];for(let Z=1,K=J.count;Z<K;Z++)x4.fromBufferAttribute(J,Z-1),y4.fromBufferAttribute(J,Z),Q[Z]=Q[Z-1],Q[Z]+=x4.distanceTo(y4);$.setAttribute("lineDistance",new m0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,K=$.params.Line.threshold,X=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(k4.copy(Q.boundingSphere),k4.applyMatrix4(Z),k4.radius+=K,$.ray.intersectsSphere(k4)===!1)return;vJ.copy(Z).invert(),B8.copy($.ray).applyMatrix4(vJ);let Y=K/((this.scale.x+this.scale.y+this.scale.z)/3),W=Y*Y,q=this.isLineSegments?2:1,H=Q.index,U=Q.attributes.position;if(H!==null){let F=Math.max(0,X.start),D=Math.min(H.count,X.start+X.count);for(let N=F,z=D-1;N<z;N+=q){let M=H.getX(N),V=H.getX(N+1),O=A4(this,$,B8,W,M,V);if(O)J.push(O)}if(this.isLineLoop){let N=H.getX(D-1),z=H.getX(F),M=A4(this,$,B8,W,N,z);if(M)J.push(M)}}else{let F=Math.max(0,X.start),D=Math.min(U.count,X.start+X.count);for(let N=F,z=D-1;N<z;N+=q){let M=A4(this,$,B8,W,N,N+1);if(M)J.push(M)}if(this.isLineLoop){let N=A4(this,$,B8,W,D-1,F);if(N)J.push(N)}}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}}function A4($,J,Q,Z,K,X){let Y=$.geometry.attributes.position;if(x4.fromBufferAttribute(Y,K),y4.fromBufferAttribute(Y,X),Q.distanceSqToSegment(x4,y4,r7,pJ)>Z)return;r7.applyMatrix4($.matrixWorld);let q=J.ray.origin.distanceTo(r7);if(q<J.near||q>J.far)return;return{distance:q,point:pJ.clone().applyMatrix4($.matrixWorld),index:K,face:null,faceIndex:null,barycoord:null,object:$}}var gJ=new C,lJ=new C;class x8 extends S2{constructor($,J){super($,J);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[];for(let Z=0,K=J.count;Z<K;Z+=2)gJ.fromBufferAttribute(J,Z),lJ.fromBufferAttribute(J,Z+1),Q[Z]=Z===0?0:Q[Z-1],Q[Z+1]=Q[Z]+gJ.distanceTo(lJ);$.setAttribute("lineDistance",new m0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class x2 extends k5{static get type(){return"PointsMaterial"}constructor($){super();this.isPointsMaterial=!0,this.color=new q0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.alphaMap=$.alphaMap,this.size=$.size,this.sizeAttenuation=$.sizeAttenuation,this.fog=$.fog,this}}var mJ=new g0,J9=new s6,T4=new N5,P4=new C;class D9 extends O1{constructor($=new Y1,J=new x2){super();this.isPoints=!0,this.type="Points",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,K=$.params.Points.threshold,X=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(T4.copy(Q.boundingSphere),T4.applyMatrix4(Z),T4.radius+=K,$.ray.intersectsSphere(T4)===!1)return;mJ.copy(Z).invert(),J9.copy($.ray).applyMatrix4(mJ);let Y=K/((this.scale.x+this.scale.y+this.scale.z)/3),W=Y*Y,q=Q.index,G=Q.attributes.position;if(q!==null){let U=Math.max(0,X.start),F=Math.min(q.count,X.start+X.count);for(let D=U,N=F;D<N;D++){let z=q.getX(D);P4.fromBufferAttribute(G,z),uJ(P4,z,W,Z,$,J,this)}}else{let U=Math.max(0,X.start),F=Math.min(G.count,X.start+X.count);for(let D=U,N=F;D<N;D++)P4.fromBufferAttribute(G,D),uJ(P4,D,W,Z,$,J,this)}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}}function uJ($,J,Q,Z,K,X,Y){let W=J9.distanceSqToPoint($);if(W<Q){let q=new C;J9.closestPointToPoint($,q),q.applyMatrix4(Z);let H=K.ray.origin.distanceTo(q);if(H<K.near||H>K.far)return;X.push({distance:H,distanceToRay:Math.sqrt(W),point:q,index:J,face:null,faceIndex:null,barycoord:null,object:Y})}}class y8 extends x1{constructor($,J,Q,Z,K,X,Y,W,q){super($,J,Q,Z,K,X,Y,W,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class d4 extends Y1{constructor($=[new N0(0,-0.5),new N0(0.5,0),new N0(0,0.5)],J=12,Q=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:$,segments:J,phiStart:Q,phiLength:Z},J=Math.floor(J),Z=I1(Z,0,Math.PI*2);let K=[],X=[],Y=[],W=[],q=[],H=1/J,G=new C,U=new N0,F=new C,D=new C,N=new C,z=0,M=0;for(let V=0;V<=$.length-1;V++)switch(V){case 0:z=$[V+1].x-$[V].x,M=$[V+1].y-$[V].y,F.x=M*1,F.y=-z,F.z=M*0,N.copy(F),F.normalize(),W.push(F.x,F.y,F.z);break;case $.length-1:W.push(N.x,N.y,N.z);break;default:z=$[V+1].x-$[V].x,M=$[V+1].y-$[V].y,F.x=M*1,F.y=-z,F.z=M*0,D.copy(F),F.x+=N.x,F.y+=N.y,F.z+=N.z,F.normalize(),W.push(F.x,F.y,F.z),N.copy(D)}for(let V=0;V<=J;V++){let O=Q+V*H*Z,R=Math.sin(O),L=Math.cos(O);for(let I=0;I<=$.length-1;I++){G.x=$[I].x*R,G.y=$[I].y,G.z=$[I].x*L,X.push(G.x,G.y,G.z),U.x=V/J,U.y=I/($.length-1),Y.push(U.x,U.y);let k=W[3*I+0]*R,A=W[3*I+1],f=W[3*I+0]*L;q.push(k,A,f)}}for(let V=0;V<J;V++)for(let O=0;O<$.length-1;O++){let R=O+V*$.length,L=R,I=R+$.length,k=R+$.length+1,A=R+1;K.push(L,I,A),K.push(k,A,I)}this.setIndex(K),this.setAttribute("position",new m0(X,3)),this.setAttribute("uv",new m0(Y,2)),this.setAttribute("normal",new m0(q,3))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new d4($.points,$.segments,$.phiStart,$.phiLength)}}class j8 extends Y1{constructor($=1,J=32,Q=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:$,segments:J,thetaStart:Q,thetaLength:Z},J=Math.max(3,J);let K=[],X=[],Y=[],W=[],q=new C,H=new N0;X.push(0,0,0),Y.push(0,0,1),W.push(0.5,0.5);for(let G=0,U=3;G<=J;G++,U+=3){let F=Q+G/J*Z;q.x=$*Math.cos(F),q.y=$*Math.sin(F),X.push(q.x,q.y,q.z),Y.push(0,0,1),H.x=(X[U]/$+1)/2,H.y=(X[U+1]/$+1)/2,W.push(H.x,H.y)}for(let G=1;G<=J;G++)K.push(G,G+1,0);this.setIndex(K),this.setAttribute("position",new m0(X,3)),this.setAttribute("normal",new m0(Y,3)),this.setAttribute("uv",new m0(W,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new j8($.radius,$.segments,$.thetaStart,$.thetaLength)}}class i1 extends Y1{constructor($=1,J=1,Q=1,Z=32,K=1,X=!1,Y=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:$,radiusBottom:J,height:Q,radialSegments:Z,heightSegments:K,openEnded:X,thetaStart:Y,thetaLength:W};let q=this;Z=Math.floor(Z),K=Math.floor(K);let H=[],G=[],U=[],F=[],D=0,N=[],z=Q/2,M=0;if(V(),X===!1){if($>0)O(!0);if(J>0)O(!1)}this.setIndex(H),this.setAttribute("position",new m0(G,3)),this.setAttribute("normal",new m0(U,3)),this.setAttribute("uv",new m0(F,2));function V(){let R=new C,L=new C,I=0,k=(J-$)/Q;for(let A=0;A<=K;A++){let f=[],w=A/K,E=w*(J-$)+$;for(let T=0;T<=Z;T++){let h=T/Z,g=h*W+Y,b=Math.sin(g),u=Math.cos(g);L.x=E*b,L.y=-w*Q+z,L.z=E*u,G.push(L.x,L.y,L.z),R.set(b,k,u).normalize(),U.push(R.x,R.y,R.z),F.push(h,1-w),f.push(D++)}N.push(f)}for(let A=0;A<Z;A++)for(let f=0;f<K;f++){let w=N[f][A],E=N[f+1][A],T=N[f+1][A+1],h=N[f][A+1];if($>0||f!==0)H.push(w,E,h),I+=3;if(J>0||f!==K-1)H.push(E,T,h),I+=3}q.addGroup(M,I,0),M+=I}function O(R){let L=D,I=new N0,k=new C,A=0,f=R===!0?$:J,w=R===!0?1:-1;for(let T=1;T<=Z;T++)G.push(0,z*w,0),U.push(0,w,0),F.push(0.5,0.5),D++;let E=D;for(let T=0;T<=Z;T++){let g=T/Z*W+Y,b=Math.cos(g),u=Math.sin(g);k.x=f*u,k.y=z*w,k.z=f*b,G.push(k.x,k.y,k.z),U.push(0,w,0),I.x=b*0.5+0.5,I.y=u*0.5*w+0.5,F.push(I.x,I.y),D++}for(let T=0;T<Z;T++){let h=L+T,g=E+T;if(R===!0)H.push(g,g+1,h);else H.push(g+1,g,h);A+=3}q.addGroup(M,A,R===!0?1:2),M+=A}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new i1($.radiusTop,$.radiusBottom,$.height,$.radialSegments,$.heightSegments,$.openEnded,$.thetaStart,$.thetaLength)}}class h8 extends Y1{constructor($=1,J=32,Q=16,Z=0,K=Math.PI*2,X=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:$,widthSegments:J,heightSegments:Q,phiStart:Z,phiLength:K,thetaStart:X,thetaLength:Y},J=Math.max(3,Math.floor(J)),Q=Math.max(2,Math.floor(Q));let W=Math.min(X+Y,Math.PI),q=0,H=[],G=new C,U=new C,F=[],D=[],N=[],z=[];for(let M=0;M<=Q;M++){let V=[],O=M/Q,R=0;if(M===0&&X===0)R=0.5/J;else if(M===Q&&W===Math.PI)R=-0.5/J;for(let L=0;L<=J;L++){let I=L/J;G.x=-$*Math.cos(Z+I*K)*Math.sin(X+O*Y),G.y=$*Math.cos(X+O*Y),G.z=$*Math.sin(Z+I*K)*Math.sin(X+O*Y),D.push(G.x,G.y,G.z),U.copy(G).normalize(),N.push(U.x,U.y,U.z),z.push(I+R,1-O),V.push(q++)}H.push(V)}for(let M=0;M<Q;M++)for(let V=0;V<J;V++){let O=H[M][V+1],R=H[M][V],L=H[M+1][V],I=H[M+1][V+1];if(M!==0||X>0)F.push(O,R,I);if(M!==Q-1||W<Math.PI)F.push(R,L,I)}this.setIndex(F),this.setAttribute("position",new m0(D,3)),this.setAttribute("normal",new m0(N,3)),this.setAttribute("uv",new m0(z,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new h8($.radius,$.widthSegments,$.heightSegments,$.phiStart,$.phiLength,$.thetaStart,$.thetaLength)}}class t6 extends Y1{constructor($=1,J=0.4,Q=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:$,tube:J,radialSegments:Q,tubularSegments:Z,arc:K},Q=Math.floor(Q),Z=Math.floor(Z);let X=[],Y=[],W=[],q=[],H=new C,G=new C,U=new C;for(let F=0;F<=Q;F++)for(let D=0;D<=Z;D++){let N=D/Z*K,z=F/Q*Math.PI*2;G.x=($+J*Math.cos(z))*Math.cos(N),G.y=($+J*Math.cos(z))*Math.sin(N),G.z=J*Math.sin(z),Y.push(G.x,G.y,G.z),H.x=$*Math.cos(N),H.y=$*Math.sin(N),U.subVectors(G,H).normalize(),W.push(U.x,U.y,U.z),q.push(D/Z),q.push(F/Q)}for(let F=1;F<=Q;F++)for(let D=1;D<=Z;D++){let N=(Z+1)*F+D-1,z=(Z+1)*(F-1)+D-1,M=(Z+1)*(F-1)+D,V=(Z+1)*F+D;X.push(N,z,V),X.push(z,M,V)}this.setIndex(X),this.setAttribute("position",new m0(Y,3)),this.setAttribute("normal",new m0(W,3)),this.setAttribute("uv",new m0(q,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new t6($.radius,$.tube,$.radialSegments,$.tubularSegments,$.arc)}}class M9 extends W1{static get type(){return"RawShaderMaterial"}constructor($){super($);this.isRawShaderMaterial=!0}}class q1 extends k5{static get type(){return"MeshStandardMaterial"}constructor($){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new q0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new N0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new J5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.defines={STANDARD:""},this.color.copy($.color),this.roughness=$.roughness,this.metalness=$.metalness,this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.emissive.copy($.emissive),this.emissiveMap=$.emissiveMap,this.emissiveIntensity=$.emissiveIntensity,this.bumpMap=$.bumpMap,this.bumpScale=$.bumpScale,this.normalMap=$.normalMap,this.normalMapType=$.normalMapType,this.normalScale.copy($.normalScale),this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.roughnessMap=$.roughnessMap,this.metalnessMap=$.metalnessMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.envMapIntensity=$.envMapIntensity,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.flatShading=$.flatShading,this.fog=$.fog,this}}function I4($,J,Q){if(!$||!Q&&$.constructor===J)return $;if(typeof J.BYTES_PER_ELEMENT==="number")return new J($);return Array.prototype.slice.call($)}function GY($){return ArrayBuffer.isView($)&&!($ instanceof DataView)}class f8{constructor($,J,Q,Z){this.parameterPositions=$,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new J.constructor(Q),this.sampleValues=J,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate($){let J=this.parameterPositions,Q=this._cachedIndex,Z=J[Q],K=J[Q-1];Q:{$:{let X;J:{Z:if(!($<Z)){for(let Y=Q+2;;){if(Z===void 0){if($<K)break Z;return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===Y)break;if(K=Z,Z=J[++Q],$<Z)break $}X=J.length;break J}if(!($>=K)){let Y=J[1];if($<Y)Q=2,K=Y;for(let W=Q-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===W)break;if(Z=K,K=J[--Q-1],$>=K)break $}X=Q,Q=0;break J}break Q}while(Q<X){let Y=Q+X>>>1;if($<J[Y])X=Y;else Q=Y+1}if(Z=J[Q],K=J[Q-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,K,Z)}return this.interpolate_(Q,K,$,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_($){let J=this.resultBuffer,Q=this.sampleValues,Z=this.valueSize,K=$*Z;for(let X=0;X!==Z;++X)J[X]=Q[K+X];return J}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class y2 extends f8{constructor($,J,Q,Z){super($,J,Q,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_($,J,Q){let Z=this.parameterPositions,K=$-2,X=$+1,Y=Z[K],W=Z[X];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=$,Y=2*J-Q;break;case 2402:K=Z.length-2,Y=J+Z[K]-Z[K+1];break;default:K=$,Y=Q}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:X=$,W=2*Q-J;break;case 2402:X=1,W=Q+Z[1]-Z[0];break;default:X=$-1,W=J}let q=(Q-J)*0.5,H=this.valueSize;this._weightPrev=q/(J-Y),this._weightNext=q/(W-Q),this._offsetPrev=K*H,this._offsetNext=X*H}interpolate_($,J,Q,Z){let K=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,W=$*Y,q=W-Y,H=this._offsetPrev,G=this._offsetNext,U=this._weightPrev,F=this._weightNext,D=(Q-J)/(Z-J),N=D*D,z=N*D,M=-U*z+2*U*N-U*D,V=(1+U)*z+(-1.5-2*U)*N+(-0.5+U)*D+1,O=(-1-F)*z+(1.5+F)*N+0.5*D,R=F*z-F*N;for(let L=0;L!==Y;++L)K[L]=M*X[H+L]+V*X[q+L]+O*X[W+L]+R*X[G+L];return K}}class j2 extends f8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let K=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,W=$*Y,q=W-Y,H=(Q-J)/(Z-J),G=1-H;for(let U=0;U!==Y;++U)K[U]=X[q+U]*G+X[W+U]*H;return K}}class h2 extends f8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($){return this.copySampleValue_($-1)}}class A5{constructor($,J,Q,Z){if($===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(J===void 0||J.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+$);this.name=$,this.times=I4(J,this.TimeBufferType),this.values=I4(Q,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON($){let J=$.constructor,Q;if(J.toJSON!==this.toJSON)Q=J.toJSON($);else{Q={name:$.name,times:I4($.times,Array),values:I4($.values,Array)};let Z=$.getInterpolation();if(Z!==$.DefaultInterpolation)Q.interpolation=Z}return Q.type=$.ValueTypeName,Q}InterpolantFactoryMethodDiscrete($){return new h2(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodLinear($){return new j2(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodSmooth($){return new y2(this.times,this.values,this.getValueSize(),$)}setInterpolation($){let J;switch($){case 2300:J=this.InterpolantFactoryMethodDiscrete;break;case 2301:J=this.InterpolantFactoryMethodLinear;break;case 2302:J=this.InterpolantFactoryMethodSmooth;break}if(J===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if($!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=J,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift($){if($!==0){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]+=$}return this}scale($){if($!==1){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]*=$}return this}trim($,J){let Q=this.times,Z=Q.length,K=0,X=Z-1;while(K!==Z&&Q[K]<$)++K;while(X!==-1&&Q[X]>J)--X;if(++X,K!==0||X!==Z){if(K>=X)X=Math.max(X,1),K=X-1;let Y=this.getValueSize();this.times=Q.slice(K,X),this.values=this.values.slice(K*Y,X*Y)}return this}validate(){let $=!0,J=this.getValueSize();if(J-Math.floor(J)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),$=!1;let Q=this.times,Z=this.values,K=Q.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),$=!1;let X=null;for(let Y=0;Y!==K;Y++){let W=Q[Y];if(typeof W==="number"&&isNaN(W)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,W),$=!1;break}if(X!==null&&X>W){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,W,X),$=!1;break}X=W}if(Z!==void 0){if(GY(Z))for(let Y=0,W=Z.length;Y!==W;++Y){let q=Z[Y];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,q),$=!1;break}}}return $}optimize(){let $=this.times.slice(),J=this.values.slice(),Q=this.getValueSize(),Z=this.getInterpolation()===2302,K=$.length-1,X=1;for(let Y=1;Y<K;++Y){let W=!1,q=$[Y],H=$[Y+1];if(q!==H&&(Y!==1||q!==$[0]))if(!Z){let G=Y*Q,U=G-Q,F=G+Q;for(let D=0;D!==Q;++D){let N=J[G+D];if(N!==J[U+D]||N!==J[F+D]){W=!0;break}}}else W=!0;if(W){if(Y!==X){$[X]=$[Y];let G=Y*Q,U=X*Q;for(let F=0;F!==Q;++F)J[U+F]=J[G+F]}++X}}if(K>0){$[X]=$[K];for(let Y=K*Q,W=X*Q,q=0;q!==Q;++q)J[W+q]=J[Y+q];++X}if(X!==$.length)this.times=$.slice(0,X),this.values=J.slice(0,X*Q);else this.times=$,this.values=J;return this}clone(){let $=this.times.slice(),J=this.values.slice(),Z=new this.constructor(this.name,$,J);return Z.createInterpolant=this.createInterpolant,Z}}A5.prototype.TimeBufferType=Float32Array;A5.prototype.ValueBufferType=Float32Array;A5.prototype.DefaultInterpolation=2301;class e6 extends A5{constructor($,J,Q){super($,J,Q)}}e6.prototype.ValueTypeName="bool";e6.prototype.ValueBufferType=Array;e6.prototype.DefaultInterpolation=2300;e6.prototype.InterpolantFactoryMethodLinear=void 0;e6.prototype.InterpolantFactoryMethodSmooth=void 0;class f2 extends A5{}f2.prototype.ValueTypeName="color";class b2 extends A5{}b2.prototype.ValueTypeName="number";class v2 extends f8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let K=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,W=(Q-J)/(Z-J),q=$*Y;for(let H=q+Y;q!==H;q+=4)L5.slerpFlat(K,0,X,q-Y,X,q,W);return K}}class N9 extends A5{InterpolantFactoryMethodLinear($){return new v2(this.times,this.values,this.getValueSize(),$)}}N9.prototype.ValueTypeName="quaternion";N9.prototype.InterpolantFactoryMethodSmooth=void 0;class $8 extends A5{constructor($,J,Q){super($,J,Q)}}$8.prototype.ValueTypeName="string";$8.prototype.ValueBufferType=Array;$8.prototype.DefaultInterpolation=2300;$8.prototype.InterpolantFactoryMethodLinear=void 0;$8.prototype.InterpolantFactoryMethodSmooth=void 0;class p2 extends A5{}p2.prototype.ValueTypeName="vector";var dJ={enabled:!1,files:{},add:function($,J){if(this.enabled===!1)return;this.files[$]=J},get:function($){if(this.enabled===!1)return;return this.files[$]},remove:function($){delete this.files[$]},clear:function(){this.files={}}};class g2{constructor($,J,Q){let Z=this,K=!1,X=0,Y=0,W=void 0,q=[];this.onStart=void 0,this.onLoad=$,this.onProgress=J,this.onError=Q,this.itemStart=function(H){if(Y++,K===!1){if(Z.onStart!==void 0)Z.onStart(H,X,Y)}K=!0},this.itemEnd=function(H){if(X++,Z.onProgress!==void 0)Z.onProgress(H,X,Y);if(X===Y){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(H){if(Z.onError!==void 0)Z.onError(H)},this.resolveURL=function(H){if(W)return W(H);return H},this.setURLModifier=function(H){return W=H,this},this.addHandler=function(H,G){return q.push(H,G),this},this.removeHandler=function(H){let G=q.indexOf(H);if(G!==-1)q.splice(G,2);return this},this.getHandler=function(H){for(let G=0,U=q.length;G<U;G+=2){let F=q[G],D=q[G+1];if(F.global)F.lastIndex=0;if(F.test(H))return D}return null}}}var HY=new g2;class c4{constructor($){this.manager=$!==void 0?$:HY,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync($,J){let Q=this;return new Promise(function(Z,K){Q.load($,Z,J,K)})}parse(){}setCrossOrigin($){return this.crossOrigin=$,this}setWithCredentials($){return this.withCredentials=$,this}setPath($){return this.path=$,this}setResourcePath($){return this.resourcePath=$,this}setRequestHeader($){return this.requestHeader=$,this}}c4.DEFAULT_MATERIAL_NAME="__DEFAULT";class l2 extends c4{constructor($){super($)}load($,J,Q,Z){if(this.path!==void 0)$=this.path+$;$=this.manager.resolveURL($);let K=this,X=dJ.get($);if(X!==void 0)return K.manager.itemStart($),setTimeout(function(){if(J)J(X);K.manager.itemEnd($)},0),X;let Y=T8("img");function W(){if(H(),dJ.add($,this),J)J(this);K.manager.itemEnd($)}function q(G){if(H(),Z)Z(G);K.manager.itemError($),K.manager.itemEnd($)}function H(){Y.removeEventListener("load",W,!1),Y.removeEventListener("error",q,!1)}if(Y.addEventListener("load",W,!1),Y.addEventListener("error",q,!1),$.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return K.manager.itemStart($),Y.src=$,Y}}class z9 extends c4{constructor($){super($)}load($,J,Q,Z){let K=new x1,X=new l2(this.manager);return X.setCrossOrigin(this.crossOrigin),X.setPath(this.path),X.load($,function(Y){if(K.image=Y,K.needsUpdate=!0,J!==void 0)J(K)},Q,Z),K}}class n4 extends O1{constructor($,J=1){super();this.isLight=!0,this.type="Light",this.color=new q0($),this.intensity=J}dispose(){}copy($,J){return super.copy($,J),this.color.copy($.color),this.intensity=$.intensity,this}toJSON($){let J=super.toJSON($);if(J.object.color=this.color.getHex(),J.object.intensity=this.intensity,this.groundColor!==void 0)J.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)J.object.distance=this.distance;if(this.angle!==void 0)J.object.angle=this.angle;if(this.decay!==void 0)J.object.decay=this.decay;if(this.penumbra!==void 0)J.object.penumbra=this.penumbra;if(this.shadow!==void 0)J.object.shadow=this.shadow.toJSON();if(this.target!==void 0)J.object.target=this.target.uuid;return J}}class R9 extends n4{constructor($,J,Q){super($,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(O1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q0(J)}copy($,J){return super.copy($,J),this.groundColor.copy($.groundColor),this}}var t7=new g0,cJ=new C,nJ=new C;class O9{constructor($){this.camera=$,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new N0(512,512),this.map=null,this.mapPass=null,this.matrix=new g0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new v4,this._frameExtents=new N0(1,1),this._viewportCount=1,this._viewports=[new s0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices($){let J=this.camera,Q=this.matrix;cJ.setFromMatrixPosition($.matrixWorld),J.position.copy(cJ),nJ.setFromMatrixPosition($.target.matrixWorld),J.lookAt(nJ),J.updateMatrixWorld(),t7.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),this._frustum.setFromProjectionMatrix(t7),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(t7)}getViewport($){return this._viewports[$]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy($){return this.camera=$.camera.clone(),this.intensity=$.intensity,this.bias=$.bias,this.radius=$.radius,this.mapSize.copy($.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let $={};if(this.intensity!==1)$.intensity=this.intensity;if(this.bias!==0)$.bias=this.bias;if(this.normalBias!==0)$.normalBias=this.normalBias;if(this.radius!==1)$.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)$.mapSize=this.mapSize.toArray();return $.camera=this.camera.toJSON(!1).object,delete $.camera.matrix,$}}var iJ=new g0,E8=new C,e7=new C;class m2 extends O9{constructor(){super(new S1(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new N0(4,2),this._viewportCount=6,this._viewports=[new s0(2,1,1,1),new s0(0,1,1,1),new s0(3,1,1,1),new s0(1,1,1,1),new s0(3,0,1,1),new s0(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices($,J=0){let Q=this.camera,Z=this.matrix,K=$.distance||Q.far;if(K!==Q.far)Q.far=K,Q.updateProjectionMatrix();E8.setFromMatrixPosition($.matrixWorld),Q.position.copy(E8),e7.copy(Q.position),e7.add(this._cubeDirections[J]),Q.up.copy(this._cubeUps[J]),Q.lookAt(e7),Q.updateMatrixWorld(),Z.makeTranslation(-E8.x,-E8.y,-E8.z),iJ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iJ)}}class O6 extends n4{constructor($,J,Q=0,Z=2){super($,J);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=Z,this.shadow=new m2}get power(){return this.intensity*4*Math.PI}set power($){this.intensity=$/(4*Math.PI)}dispose(){this.shadow.dispose()}copy($,J){return super.copy($,J),this.distance=$.distance,this.decay=$.decay,this.shadow=$.shadow.clone(),this}}class u2 extends O9{constructor(){super(new I8(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class B9 extends n4{constructor($,J){super($,J);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(O1.DEFAULT_UP),this.updateMatrix(),this.target=new O1,this.shadow=new u2}dispose(){this.shadow.dispose()}copy($){return super.copy($),this.target=$.target.clone(),this.shadow=$.shadow.clone(),this}}class E9 extends Y1{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy($){return super.copy($),this.instanceCount=$.instanceCount,this}toJSON(){let $=super.toJSON();return $.instanceCount=this.instanceCount,$.isInstancedBufferGeometry=!0,$}}class b8{constructor($=!0){this.autoStart=$,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oJ(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let $=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let J=oJ();$=(J-this.oldTime)/1000,this.oldTime=J,this.elapsedTime+=$}return $}}function oJ(){return performance.now()}var w9="\\[\\]\\.:\\/",UY=new RegExp("["+w9+"]","g"),_9="[^"+w9+"]",FY="[^"+w9.replace("\\.","")+"]",VY=/((?:WC+[\/:])*)/.source.replace("WC",_9),DY=/(WCOD+)?/.source.replace("WCOD",FY),MY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_9),NY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_9),zY=new RegExp("^"+VY+DY+MY+NY+"$"),RY=["material","materials","bones","map"];class d2{constructor($,J,Q){let Z=Q||X1.parseTrackName(J);this._targetGroup=$,this._bindings=$.subscribe_(J,Z)}getValue($,J){this.bind();let Q=this._targetGroup.nCachedObjects_,Z=this._bindings[Q];if(Z!==void 0)Z.getValue($,J)}setValue($,J){let Q=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=Q.length;Z!==K;++Z)Q[Z].setValue($,J)}bind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].bind()}unbind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].unbind()}}class X1{constructor($,J,Q){this.path=J,this.parsedPath=Q||X1.parseTrackName(J),this.node=X1.findNode($,this.parsedPath.nodeName),this.rootNode=$,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create($,J,Q){if(!($&&$.isAnimationObjectGroup))return new X1($,J,Q);else return new X1.Composite($,J,Q)}static sanitizeNodeName($){return $.replace(/\s/g,"_").replace(UY,"")}static parseTrackName($){let J=zY.exec($);if(J===null)throw Error("PropertyBinding: Cannot parse trackName: "+$);let Q={nodeName:J[2],objectName:J[3],objectIndex:J[4],propertyName:J[5],propertyIndex:J[6]},Z=Q.nodeName&&Q.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=Q.nodeName.substring(Z+1);if(RY.indexOf(K)!==-1)Q.nodeName=Q.nodeName.substring(0,Z),Q.objectName=K}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+$);return Q}static findNode($,J){if(J===void 0||J===""||J==="."||J===-1||J===$.name||J===$.uuid)return $;if($.skeleton){let Q=$.skeleton.getBoneByName(J);if(Q!==void 0)return Q}if($.children){let Q=function(K){for(let X=0;X<K.length;X++){let Y=K[X];if(Y.name===J||Y.uuid===J)return Y;let W=Q(Y.children);if(W)return W}return null},Z=Q($.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct($,J){$[J]=this.targetObject[this.propertyName]}_getValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)$[J++]=Q[Z]}_getValue_arrayElement($,J){$[J]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray($,J){this.resolvedProperty.toArray($,J)}_setValue_direct($,J){this.targetObject[this.propertyName]=$[J]}_setValue_direct_setNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]=$[J++]}_setValue_array_setNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]=$[J++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]=$[J++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement($,J){this.resolvedProperty[this.propertyIndex]=$[J]}_setValue_arrayElement_setNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray($,J){this.resolvedProperty.fromArray($,J)}_setValue_fromArray_setNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound($,J){this.bind(),this.getValue($,J)}_setValue_unbound($,J){this.bind(),this.setValue($,J)}bind(){let $=this.node,J=this.parsedPath,Q=J.objectName,Z=J.propertyName,K=J.propertyIndex;if(!$)$=X1.findNode(this.rootNode,J.nodeName),this.node=$;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!$){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let q=J.objectIndex;switch(Q){case"materials":if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}$=$.material.materials;break;case"bones":if(!$.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}$=$.skeleton.bones;for(let H=0;H<$.length;H++)if($[H].name===q){q=H;break}break;case"map":if("map"in $){$=$.map;break}if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}$=$.material.map;break;default:if($[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}$=$[Q]}if(q!==void 0){if($[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,$);return}$=$[q]}}let X=$[Z];if(X===void 0){let q=J.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+Z+" but it wasn't found.",$);return}let Y=this.Versioning.None;if(this.targetObject=$,$.needsUpdate!==void 0)Y=this.Versioning.NeedsUpdate;else if($.matrixWorldNeedsUpdate!==void 0)Y=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!$.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!$.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if($.morphTargetDictionary[K]!==void 0)K=$.morphTargetDictionary[K]}W=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=K}else if(X.fromArray!==void 0&&X.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))W=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=Z;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}X1.Composite=d2;X1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};X1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};X1.prototype.GetterByBindingType=[X1.prototype._getValue_direct,X1.prototype._getValue_array,X1.prototype._getValue_arrayElement,X1.prototype._getValue_toArray];X1.prototype.SetterByBindingTypeAndVersioning=[[X1.prototype._setValue_direct,X1.prototype._setValue_direct_setNeedsUpdate,X1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X1.prototype._setValue_array,X1.prototype._setValue_array_setNeedsUpdate,X1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X1.prototype._setValue_arrayElement,X1.prototype._setValue_arrayElement_setNeedsUpdate,X1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X1.prototype._setValue_fromArray,X1.prototype._setValue_fromArray_setNeedsUpdate,X1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SG=new Float32Array(1);class Z6{constructor($=1,J=0,Q=0){return this.radius=$,this.phi=J,this.theta=Q,this}set($,J,Q){return this.radius=$,this.phi=J,this.theta=Q,this}copy($){return this.radius=$.radius,this.phi=$.phi,this.theta=$.theta,this}makeSafe(){return this.phi=Math.max(0.000001,Math.min(Math.PI-0.000001,this.phi)),this}setFromVector3($){return this.setFromCartesianCoords($.x,$.y,$.z)}setFromCartesianCoords($,J,Q){if(this.radius=Math.sqrt($*$+J*J+Q*Q),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2($,Q),this.phi=Math.acos(I1(J/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class C9 extends J6{constructor($,J=null){super();this.object=$,this.domElement=J,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var c2={type:"change"},k9={type:"start"},i2={type:"end"},i4=new s6,n2=new Y5,OY=Math.cos(70*d0.DEG2RAD),C1=new C,o1=2*Math.PI,G1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},L9=0.000001;class A9 extends C9{constructor($,J=null){super($,J);if(this.state=G1.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:z6.ROTATE,MIDDLE:z6.DOLLY,RIGHT:z6.PAN},this.touches={ONE:R6.ROTATE,TWO:R6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new L5,this._lastTargetPosition=new C,this._quat=new L5().setFromUnitVectors($.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Z6,this._sphericalDelta=new Z6,this._scale=1,this._panOffset=new C,this._rotateStart=new N0,this._rotateEnd=new N0,this._rotateDelta=new N0,this._panStart=new N0,this._panEnd=new N0,this._panDelta=new N0,this._dollyStart=new N0,this._dollyEnd=new N0,this._dollyDelta=new N0,this._dollyDirection=new C,this._mouse=new N0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=EY.bind(this),this._onPointerDown=BY.bind(this),this._onPointerUp=wY.bind(this),this._onContextMenu=PY.bind(this),this._onMouseWheel=LY.bind(this),this._onKeyDown=kY.bind(this),this._onTouchStart=AY.bind(this),this._onTouchMove=TY.bind(this),this._onMouseDown=_Y.bind(this),this._onMouseMove=CY.bind(this),this._interceptControlDown=IY.bind(this),this._interceptControlUp=SY.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(c2),this.update(),this.state=G1.NONE}update($=null){let J=this.object.position;if(C1.copy(J).sub(this.target),C1.applyQuaternion(this._quat),this._spherical.setFromVector3(C1),this.autoRotate&&this.state===G1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(Z)){if(Q<-Math.PI)Q+=o1;else if(Q>Math.PI)Q-=o1;if(Z<-Math.PI)Z+=o1;else if(Z>Math.PI)Z-=o1;if(Q<=Z)this._spherical.theta=Math.max(Q,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+Z)/2?Math.max(Q,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=X!=this._spherical.radius}if(C1.setFromSpherical(this._spherical),C1.applyQuaternion(this._quatInverse),J.copy(this.target).add(C1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let Y=C1.length();X=this._clampDistance(Y*this._scale);let W=Y-X;this.object.position.addScaledVector(this._dollyDirection,W),this.object.updateMatrixWorld(),K=!!W}else if(this.object.isOrthographicCamera){let Y=new C(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let W=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=W!==this.object.zoom;let q=new C(this._mouse.x,this._mouse.y,0);q.unproject(this.object),this.object.position.sub(q).add(Y),this.object.updateMatrixWorld(),X=C1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(i4.origin.copy(this.object.position),i4.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(i4.direction))<OY)this.object.lookAt(this.target);else n2.setFromNormalAndCoplanarPoint(this.object.up,this.target),i4.intersectPlane(n2,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>L9||8*(1-this._lastQuaternion.dot(this.object.quaternion))>L9||this._lastTargetPosition.distanceToSquared(this.target)>L9)return this.dispatchEvent(c2),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return o1/60*this.autoRotateSpeed*$;else return o1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){C1.setFromMatrixColumn(J,0),C1.multiplyScalar(-$),this._panOffset.add(C1)}_panUp($,J){if(this.screenSpacePanning===!0)C1.setFromMatrixColumn(J,1);else C1.setFromMatrixColumn(J,0),C1.crossVectors(this.object.up,C1);C1.multiplyScalar($),this._panOffset.add(C1)}_pan($,J){let Q=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;C1.copy(Z).sub(this.target);let K=C1.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*K/Q.clientHeight,this.object.matrix),this._panUp(2*J*K/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),Z=$-Q.left,K=J-Q.top,X=Q.width,Y=Q.height;this._mouse.x=Z/X*2-1,this._mouse.y=-(K/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(o1*this._rotateDelta.x/J.clientHeight),this._rotateUp(o1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(o1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-o1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(o1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-o1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._rotateStart.set(Q,Z)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panStart.set(Q,Z)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,K=Math.sqrt(Q*Q+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),Z=0.5*($.pageX+Q.x),K=0.5*($.pageY+Q.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(o1*this._rotateDelta.x/J.clientHeight),this._rotateUp(o1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panEnd.set(Q,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,K=Math.sqrt(Q*Q+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,Y=($.pageY+J.y)*0.5;this._updateZoomParameters(X,Y)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new N0,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function BY($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function EY($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function wY($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(i2),this.state=G1.NONE;break;case 1:let J=this._pointers[0],Q=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Q.x,pageY:Q.y});break}}function _Y($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case z6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=G1.DOLLY;break;case z6.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=G1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=G1.ROTATE}break;case z6.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=G1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=G1.PAN}break;default:this.state=G1.NONE}if(this.state!==G1.NONE)this.dispatchEvent(k9)}function CY($){switch(this.state){case G1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case G1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case G1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function LY($){if(this.enabled===!1||this.enableZoom===!1||this.state!==G1.NONE)return;$.preventDefault(),this.dispatchEvent(k9),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(i2)}function kY($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function AY($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case R6.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=G1.TOUCH_ROTATE;break;case R6.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=G1.TOUCH_PAN;break;default:this.state=G1.NONE}break;case 2:switch(this.touches.TWO){case R6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=G1.TOUCH_DOLLY_PAN;break;case R6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=G1.TOUCH_DOLLY_ROTATE;break;default:this.state=G1.NONE}break;default:this.state=G1.NONE}if(this.state!==G1.NONE)this.dispatchEvent(k9)}function TY($){switch(this._trackPointer($),this.state){case G1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case G1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case G1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case G1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=G1.NONE}}function PY($){if(this.enabled===!1)return;$.preventDefault()}function IY($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function SY($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var s4=["drone","free","site","far","bird"],xY={site:{label:"Site",offset:[40,9,-22],frame:150},far:{label:"Far",offset:[-320,4,260],frame:120}},yY=new Z6(110,d0.degToRad(97),Math.PI/4),o4={theta:Math.atan2(-380,300),distance:484,height:22,zoom:1};function o2($){let J=$.deltaY*($.deltaMode===1?16:$.deltaMode===2?400:1);return Math.exp(d0.clamp(J,-150,150)*0.0013)}var s2=($,J,Q)=>$+(J-$)*(1-Math.exp(-Q*12));class T9{camera;canvas;keys;subject;help;siteCameras;mode="drone";swarmShot=!1;controls;orbitOffset=new C().setFromSpherical(yY);orbitLast=new C;lastUserMove=0;fly={yaw:0,pitch:0,velocity:new C,speed:60,drag:null};swarm={...o4,drag:null};swarmZoom=o4.zoom;swarmTarget=new C;swarmSpread=200;tmp=new C;buttons;aim=new C;birdSpot=new C;zoom={site:1,far:1,bird:1};zoomGoal={site:1,far:1,bird:1};auto=null;lastVehicle=new C;push=1;aerialBearing=0;constructor($,J,Q,Z,K,X=xY){this.camera=$;this.canvas=J;this.keys=Q;this.subject=Z;this.help=K;this.siteCameras=X;let Y=new A9($,J);Y.enabled=!1,Y.enableDamping=!0,Y.dampingFactor=0.08,Y.enablePan=!1,Y.rotateSpeed=0.45,Y.zoomSpeed=0.7,Y.minDistance=25,Y.maxDistance=1500,Y.minPolarAngle=d0.degToRad(68),Y.maxPolarAngle=d0.degToRad(104),Y.addEventListener("start",()=>{this.lastUserMove=performance.now()}),Y.addEventListener("end",()=>{this.lastUserMove=performance.now()}),this.controls=Y,this.buttons=Array.from(document.querySelectorAll("[data-cam]"));for(let W of this.buttons){W.onclick=()=>this.set(W.dataset.cam??"drone");let q=s4.indexOf(W.dataset.cam)+1;if(q>0&&!W.querySelector(".key"))W.insertAdjacentHTML("afterbegin",`<span class="key">${q}</span>`)}this.wireFly(),this.wireSwarm(),this.wireSite()}setAutoCut($){if($)this.auto={shot:"swarm",since:performance.now(),phase:"falling",landedAt:0,still:0,turn:0,saved:{swarmShot:this.swarmShot,orbit:this.orbitOffset.clone()}},this.subject.vehicle(this.lastVehicle),this.cut("swarm");else if(this.auto){let{saved:J}=this.auto;this.auto=null,this.push=1,this.swarmShot=J.swarmShot,this.orbitOffset.copy(J.orbit),this.set(this.mode==="free"?"free":"drone",!0)}}cut($){let J=this.auto;if(!J)return;if(J.shot=$,J.since=performance.now(),J.turn+=1,$==="swarm"||$==="chase"){if(this.swarmShot=$==="swarm",$==="chase"){let Q=J.phase==="landed";this.orbitOffset.setFromSpherical(new Z6(Q?120:160,d0.degToRad(Q?78:97),Math.PI/4+J.turn*1.9)),this.lastUserMove=0}this.set("drone",!0)}else{if($==="aerial")this.aerialBearing=Math.atan2(260,-320)+(J.turn%2?0.9:-0.6);this.set($==="wide"?"far":$==="aerial"?"bird":$==="deck"?"site":$)}}updateAutoCut($){let J=this.auto;if(!J)return;let Q=performance.now(),Z=Q-J.since,K=this.subject.vehicle(this.tmp),X=$>0?K.distanceTo(this.lastVehicle)/$:0;this.lastVehicle.copy(K);let Y=K.y-this.subject.site(new C).y;if(this.push=1.1-0.18*Math.min(Z/7000,1),J.still=X<0.8&&Y<120?J.still+$:0,J.phase!=="landed"&&J.still>0.6)J.phase="landed",J.landedAt=Q;if(J.phase==="falling"){if(Y<260)return J.phase="final",this.cut("aerial");if(J.shot==="swarm"&&(Y<1150&&Z>2500||Z>6000))return this.cut("chase");if(J.shot==="chase"&&Z>3800&&Y<700)this.cut("wide");return}if(J.phase==="final"){if(Z>14000)J.phase="landed";return}if(J.landedAt&&Q-J.landedAt<3500)return;let W=["deck","chase","wide","aerial","bird"];if(J.shot==="aerial"&&J.turn<=5)return this.cut("deck");if(Z>(J.shot==="deck"||J.shot==="chase"?4500:5500)){let q=W.indexOf(J.shot);this.cut(W[(q+1)%W.length]??"wide")}}label($){if($==="site"||$==="far")return this.siteCameras[$].label;return{drone:"Drone",free:"Free",bird:"Bird's-eye",fixed:"Fixed"}[$]}setSwarmShot($){this.swarmShot=$,this.set(this.mode,!0)}set($,J=!1){let Q=!J&&this.mode==="drone";this.mode=$;let Z=$==="drone"&&!this.swarmShot;if(this.controls.enabled=Z,$==="free")this.enterFly();if($==="site"||$==="far"||$==="bird")this.subject.vehicle(this.aim),this.birdSpot.copy(this.aim);let K=$==="drone"&&this.swarmShot?"swarm":$==="fixed"?"drone":$;if(this.help.show(K,this.label($),s4.map((X)=>this.label(X))),Z&&(!Q||J)){let X=this.subject.vehicle(new C);this.orbitLast.copy(X),this.controls.target.copy(X),this.camera.position.copy(X).add(this.orbitOffset),this.controls.update()}for(let X of this.buttons)X.classList.toggle("on",X.dataset.cam===$)}pose($,J,Q=50){this.mode="fixed",this.camera.position.set(...$),this.camera.lookAt(new C(...J)),this.camera.fov=Q}headingDegrees(){let $=this.camera.getWorldDirection(this.tmp);if(Math.hypot($.x,$.z)<=0.05)return null;return d0.radToDeg(Math.atan2(-$.z,$.x))}distanceToVehicle(){return this.camera.position.distanceTo(this.subject.vehicle(this.tmp))}enterFly(){let $=new J5().setFromQuaternion(this.camera.quaternion,"YXZ");this.fly.yaw=$.y,this.fly.pitch=$.x,this.fly.velocity.set(0,0,0)}faceVehicle(){let $=this.subject.vehicle(new C).sub(this.camera.position).normalize();this.fly.yaw=Math.atan2(-$.x,-$.z),this.fly.pitch=Math.asin(d0.clamp($.y,-1,1))}wireFly(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(this.mode!=="free"||J.button!==0)return;this.fly.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.fly.drag;if(!Q)return;this.fly.yaw-=(J.clientX-Q.x)*0.0028,this.fly.pitch=d0.clamp(this.fly.pitch-(J.clientY-Q.y)*0.0028,-1.5,1.5),this.fly.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{this.fly.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(this.mode!=="free")return;J.preventDefault(),this.fly.speed=d0.clamp(this.fly.speed*(J.deltaY<0?1.25:0.8),5,1500),this.help.note(`Flying speed ${Math.round(this.fly.speed)} m/s`)},{passive:!1})}updateFly($){let{camera:J,keys:Q,fly:Z}=this;J.quaternion.setFromEuler(new J5(Z.pitch,Z.yaw,0,"YXZ"));let K=new C(0,0,-1).applyQuaternion(J.quaternion),X=new C(1,0,0).applyQuaternion(J.quaternion),Y=new C().addScaledVector(K,Q.pair("KeyW","KeyS")).addScaledVector(X,Q.pair("KeyD","KeyA")).addScaledVector(new C(0,1,0),Q.pair("KeyE","KeyQ"));if(Y.lengthSq()>0)Y.normalize().multiplyScalar(Z.speed*(Q.shift()?4:1));if(Z.velocity.lerp(Y,1-Math.exp(-$*6)),J.position.addScaledVector(Z.velocity,$),J.position.y<2)J.position.y=2;J.fov=50}get swarmActive(){return this.swarmShot&&this.mode==="drone"}clampSwarm(){let $=this.swarm;$.distance=d0.clamp($.distance,140,1600),$.height=d0.clamp($.height,4,600),$.zoom=d0.clamp($.zoom,0.45,2.5)}wireSwarm(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(!this.swarmActive||J.button!==0)return;this.swarm.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.swarm.drag;if(!Q)return;this.swarm.theta-=(J.clientX-Q.x)*0.004,this.swarm.height*=Math.exp((J.clientY-Q.y)*0.006),this.clampSwarm(),this.swarm.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{if(!this.swarm.drag)return;this.swarm.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(!this.swarmActive)return;J.preventDefault(),this.swarmZoom=d0.clamp(this.swarmZoom*o2(J),0.45,2.5)},{passive:!1}),$.addEventListener("dblclick",()=>{if(!this.swarmActive)return;Object.assign(this.swarm,o4),this.swarmZoom=o4.zoom,this.help.note("Camera back to the default shot")})}updateSwarm($){let{camera:J,keys:Q,swarm:Z}=this,K=[this.subject.vehicle(new C),...this.subject.swarm()],X=K.reduce((G,U)=>G.add(U),new C).multiplyScalar(1/K.length),Y=Math.max(...K.map((G)=>G.distanceTo(X)),40);this.swarmTarget.lerp(X,1-Math.exp(-$*3)),this.swarmSpread+=(Y-this.swarmSpread)*(1-Math.exp(-$*2)),Z.theta+=Q.pair("KeyA","KeyD")*0.6*$,Z.height*=Math.exp(Q.pair("KeyE","KeyQ")*1.2*$),Z.distance*=Math.exp(Q.pair("KeyS","KeyW")*1*$),this.clampSwarm();let q=this.subject.site(new C).add(new C(Math.sin(Z.theta)*Z.distance,Z.height,Math.cos(Z.theta)*Z.distance));J.position.copy(q),J.lookAt(this.swarmTarget),J.fov=d0.clamp(d0.radToDeg(2*Math.atan((this.swarmSpread+70)*Z.zoom/q.distanceTo(this.swarmTarget))),3,70);let H=this.subject.shake();if(H>0.01)J.position.add(new C((Math.random()-0.5)*H,(Math.random()-0.5)*H,0))}wireSite(){this.canvas.addEventListener("wheel",($)=>{let J=this.mode;if(J!=="site"&&J!=="far"&&J!=="bird")return;$.preventDefault(),this.zoomGoal[J]=d0.clamp(this.zoomGoal[J]*o2($),0.25,4)},{passive:!1})}updateSite($,J,Q){let{camera:Z}=this;Z.position.copy(this.subject.site(this.tmp)).add(new C(...J.offset));let K=this.auto?.shot==="wide",X=this.subject.vehicle(new C),Y=this.subject.site(new C),W=K?X.clone().lerp(Y,0.35):X;this.aim.lerp(W,1-Math.exp(-$*2.5)),Z.lookAt(this.aim);let q=Math.max(Z.position.distanceTo(this.aim),1),H=(K?Math.max(X.distanceTo(Y)*1.5+160,280):J.frame)*Q*this.push;Z.fov=d0.clamp(d0.radToDeg(2*Math.atan(H/2/q)),4,70),this.addShake()}updateBird($){if(this.auto?.shot==="aerial")return this.updateAerial($);let{camera:J}=this,Q=this.subject.site(new C),Z=this.subject.vehicle(this.tmp),K=new C(Q.x+0.35*(Z.x-Q.x),Q.y,Q.z+0.35*(Z.z-Q.z));this.aim.lerp(K,1-Math.exp(-$*2));let X=Math.max(Z.y-Q.y+250,420)*this.zoom.bird,Y=new C(this.aim.x,Q.y+X,this.aim.z+0.12*X);this.birdSpot.lerp(Y,1-Math.exp(-$*1.5)),J.position.copy(this.birdSpot),J.lookAt(this.aim);let W=Math.hypot(Z.x-Q.x,Z.z-Q.z),q=(Math.max(W,70)+60)*this.push*(this.auto?1.8:1);J.fov=d0.clamp(d0.radToDeg(2*Math.atan(q/J.position.distanceTo(this.aim))),10,75),this.addShake()}updateAerial($){let{camera:J}=this,Q=this.subject.site(new C),Z=this.subject.vehicle(new C);this.aerialBearing+=0.025*$;let K=Q.clone().lerp(Z,0.4);this.aim.lerp(K,1-Math.exp(-$*2)),J.position.set(Q.x+Math.cos(this.aerialBearing)*760,Q.y+430,Q.z+Math.sin(this.aerialBearing)*760),J.lookAt(this.aim);let X=Math.max(Z.distanceTo(Q)*1.3,240)*this.push;J.fov=d0.clamp(d0.radToDeg(2*Math.atan(X/J.position.distanceTo(this.aim))),8,60)}addShake(){let $=this.subject.shake();if($>0.01)this.camera.position.add(new C((Math.random()-0.5)*$,(Math.random()-0.5)*$,0))}updateDrone($){let{camera:J,keys:Q,controls:Z}=this,K=this.subject.vehicle(this.tmp);J.position.add(K.clone().sub(this.orbitLast)),this.orbitLast.copy(K);let X=Q.pair("KeyA","KeyD")*1.1*$,Y=Q.pair("KeyE","KeyQ")*0.7*$,W=Q.pair("KeyS","KeyW")*1.3*$;if(X||Y||W){let H=new Z6().setFromVector3(J.position.clone().sub(K));H.theta+=X,H.phi=d0.clamp(H.phi-Y,Z.minPolarAngle,Z.maxPolarAngle),H.radius=d0.clamp(H.radius*Math.exp(W),Z.minDistance,Z.maxDistance),J.position.copy(K).add(new C().setFromSpherical(H)),this.lastUserMove=performance.now()}Z.target.copy(K),Z.autoRotate=performance.now()-this.lastUserMove>6000,Z.autoRotateSpeed=0.5,Z.update($);let q=this.subject.floor();if(J.position.y<q)J.position.y=q;this.orbitOffset.copy(J.position).sub(K),J.fov=45}update($){this.updateAutoCut($);for(let Q of["site","far","bird"])this.zoom[Q]=s2(this.zoom[Q],this.zoomGoal[Q],$);if(this.swarm.zoom=s2(this.swarm.zoom,this.swarmZoom,$),this.mode==="drone"&&this.swarmShot)this.updateSwarm($);else if(this.mode==="free")this.updateFly($);else if(this.mode==="drone")this.updateDrone($);else if(this.mode==="site"||this.mode==="far")this.updateSite($,this.siteCameras[this.mode],this.zoom[this.mode]);else if(this.mode==="bird")this.updateBird($);let J=this.camera;if(this.mode==="drone"&&!this.swarmShot)J.setViewOffset(J.aspect,1,0,0.19,J.aspect,1);else if(J.view?.enabled)J.clearViewOffset();J.up.set(0,1,0),J.updateProjectionMatrix()}}function r($,J){let Q=document.getElementById($);if(!Q)throw Error(`The page has no #${$}`);if(J&&!(Q instanceof J))throw Error(`#${$} is not a ${J.name}`);return Q}function v8($,J=document){return Array.from(J.querySelectorAll($))}function J8($){let J=$.target;return J instanceof HTMLInputElement||J instanceof HTMLSelectElement||J instanceof HTMLTextAreaElement}var g5={get($){try{return localStorage.getItem($)}catch{return null}},set($,J){try{localStorage.setItem($,J)}catch{}}};var jY=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  attribute float aSeed;
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSeed;
  void main() {
    vSeed = aSeed;
    if (aAlpha <= 0.0) {
      // Spent: nothing to draw, so no sprite to fill (and discard) at all.
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    // Puffs the camera is about to fly through fade away instead of filling the screen.
    gl_PointSize = min(aSize * 900.0 / max(dist, 0.1), 360.0);
    vAlpha = aAlpha * smoothstep(1.5 * aSize, 5.0 * aSize, dist);
    vColor = aColor;
    gl_Position = projectionMatrix * mv;
  }
`,hY=`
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
`;class B6{count;points;pos;vel;life;maxLife;size0;size1;alpha0;color;color1;drag;buoy;fadeIn;cooling;sizeAttr;alphaAttr;colorAttr;posAttr;seedAttr;next=0;constructor($,J,Q){this.count=J;this.pos=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J).fill(1),this.size0=new Float32Array(J),this.size1=new Float32Array(J),this.alpha0=new Float32Array(J),this.color=new Float32Array(J*3),this.color1=new Float32Array(J*3),this.drag=new Float32Array(J),this.buoy=new Float32Array(J),this.fadeIn=new Float32Array(J).fill(8),this.cooling=new Float32Array(J).fill(3);let Z=new Y1;this.posAttr=new M1(this.pos,3),this.sizeAttr=new M1(new Float32Array(J),1),this.alphaAttr=new M1(new Float32Array(J),1),this.colorAttr=new M1(new Float32Array(J*3),3),Z.setAttribute("position",this.posAttr),Z.setAttribute("aSize",this.sizeAttr),Z.setAttribute("aAlpha",this.alphaAttr),Z.setAttribute("aColor",this.colorAttr);let K=12139;this.seedAttr=new M1(Float32Array.from({length:J},()=>(K=K*16807%2147483647)/2147483647),1),Z.setAttribute("aSeed",this.seedAttr),this.points=new D9(Z,new W1({vertexShader:jY,fragmentShader:hY,transparent:!0,depthWrite:!1,blending:Q?h4:j4})),this.points.frustumCulled=!1,$.add(this.points)}emit($,J,Q={}){let{life:Z=3,size0:K=2,size1:X=12,alpha:Y=0.5,color:W=[0.8,0.8,0.8],color1:q=null,drag:H=0.6,buoy:G=1,instant:U=!1,cooling:F=0.3333333333333333}=Q,D=this.next;this.next=(this.next+1)%this.count,this.pos[D*3]=$.x,this.pos[D*3+1]=$.y,this.pos[D*3+2]=$.z,this.vel[D*3]=J.x,this.vel[D*3+1]=J.y,this.vel[D*3+2]=J.z,this.life[D]=Z,this.maxLife[D]=Z,this.size0[D]=K,this.size1[D]=X,this.alpha0[D]=Y,this.color.set(W,D*3),this.color1.set(q??W,D*3),this.drag[D]=H,this.buoy[D]=G,this.fadeIn[D]=U?1000:8,this.cooling[D]=1/F}clear(){this.life.fill(0)}update($,J){let Q=this.sizeAttr.array,Z=this.alphaAttr.array,K=this.colorAttr.array,X=this.life,Y=this.pos,W=this.vel,q=this.count,H=-1;for(let U=0;U<this.count;U++){if((X[U]??0)<=0){Z[U]=0;continue}if(U<q)q=U;H=U,X[U]=(X[U]??0)-$;let F=1-(X[U]??0)/(this.maxLife[U]??1),D=this.drag[U]??0,N=Math.exp(-D*$),z=D>0.000001?(1-N)/D:$,M=this.buoy[U]??0;for(let V=0;V<3;V++){let O=V===0?J.x:V===2?J.z:0,R=W[U*3+V]??0;Y[U*3+V]=(Y[U*3+V]??0)+O*$+(R-O)*z+(V===1?0.5*M*$*$:0),W[U*3+V]=O+(R-O)*N+(V===1?M*$:0)}if(Y[U*3+1]=Math.max(Y[U*3+1]??0,0.5),M<-5&&(Y[U*3+1]??0)<=0.5)X[U]=0;Q[U]=(this.size0[U]??0)+((this.size1[U]??0)-(this.size0[U]??0))*Math.sqrt(F),Z[U]=(this.alpha0[U]??0)*Math.min(F*(this.fadeIn[U]??8),1)*(1-F)*(1-F);for(let V=0;V<3;V++){let O=this.color[U*3+V]??0;K[U*3+V]=O+((this.color1[U*3+V]??0)-O)*Math.min(F*(this.cooling[U]??3),1)}}let G=H-q+1;if(this.points.geometry.setDrawRange(Math.max(q,0),Math.max(G,0)),this.points.visible=G>0,G<=0)return;for(let[U,F]of[[this.posAttr,3],[this.sizeAttr,1],[this.alphaAttr,1],[this.colorAttr,3]])U.clearUpdateRanges(),U.addUpdateRange(q*F,G*F),U.needsUpdate=!0}}var fY=()=>({deck:!1,y:0}),a2=new C,p8=new C,r2=new C,bY=new C,Q8=($)=>$.set(Math.random()-0.5,Math.random()-0.3,Math.random()-0.5).normalize();class P9{scene;surface;fire;smoke;shake=0;debris=[];light=new O6(16742960,0,2000,1.5);constructor($,J=fY){this.scene=$;this.surface=J;this.fire=new B6($,1600,!0),this.smoke=new B6($,6000,!1),$.add(this.light)}setSurface($){this.surface=$}explode($,J,Q=1,Z=Q){for(let X=0;X<700*Q;X++){let Y=Q8(p8).multiplyScalar((10+Math.random()*45)*Math.sqrt(Q));this.fire.emit(a2.copy($).addScaledVector(Q8(r2),Math.random()*6),Y.addScaledVector(J,0.2),{life:0.8+Math.random()*1.6,size0:6,size1:22+Math.random()*18,alpha:0.9,color:[1,0.85,0.5],color1:[0.9,0.25,0.05],drag:2.5,buoy:8})}for(let X=0;X<500*Q;X++)this.smoke.emit(a2.copy($).addScaledVector(Q8(r2),Math.random()*10),Q8(p8).multiplyScalar(5+Math.random()*20),{life:6+Math.random()*8,size0:8,size1:45+Math.random()*40,alpha:0.55,color:[0.12,0.1,0.09],color1:[0.32,0.31,0.3],drag:0.6,buoy:3});let K=new q1({color:2763306,roughness:0.8,metalness:0.4,emissive:4198400});for(let X=0;X<40*Q;X++){let Y=new R0(new F1(0.4+Math.random()*2,0.2+Math.random(),0.4+Math.random()*3),K);Y.position.copy($),Y.castShadow=!0,this.scene.add(Y),this.debris.push({mesh:Y,v:Q8(new C).multiplyScalar(15+Math.random()*40).add(new C(0,10,0)),w:Q8(new C).multiplyScalar(6),state:"flying",age:0})}this.light.position.copy($),this.light.intensity=Math.max(this.light.intensity,3000000*Z),this.shake=Math.max(this.shake,1.6*Q)}splash($,J=1){for(let Q=0;Q<900*J;Q++){let Z=Math.random()*Math.PI*2,K=5+Math.random()*25;this.smoke.emit($,p8.set(Math.cos(Z)*K,15+Math.random()*45,Math.sin(Z)*K),{life:2+Math.random()*3,size0:2,size1:14,alpha:0.7,color:[0.92,0.95,0.97],drag:0.4,buoy:-12})}this.shake=Math.max(this.shake,0.6*J)}plop($,J){for(let Q=0;Q<30+30*J;Q++){let Z=Math.random()*Math.PI*2,K=1+Math.random()*3;this.smoke.emit($,p8.set(Math.cos(Z)*K,6+Math.random()*10*(0.6+J*0.4),Math.sin(Z)*K),{life:1.1+Math.random()*1,size0:0.6,size1:4+2*J,alpha:0.7,color:[0.93,0.96,0.98],drag:0.5,buoy:-9.8})}for(let Q=0;Q<16+12*J;Q++){let Z=Math.random()*Math.PI*2,K=4+Math.random()*5;this.smoke.emit($,p8.set(Math.cos(Z)*K,1+Math.random()*2,Math.sin(Z)*K),{life:1.2+Math.random()*0.8,size0:1,size1:5+2*J,alpha:0.45,color:[0.9,0.94,0.96],drag:1.2,buoy:-3})}}removeDebris($){this.scene.remove($.mesh),$.mesh.geometry.dispose()}clear(){this.fire.clear(),this.smoke.clear();for(let $ of this.debris)this.removeDebris($);this.debris=[],this.light.intensity=0}update($,J){this.fire.update($,J),this.smoke.update($,J),this.light.intensity*=Math.exp(-$*3),this.shake*=Math.exp(-$*2.5);let Q=[];for(let Z of this.debris){Z.age+=$;let K=Z.mesh.position;if(Z.state==="flying"){if(Z.v.y-=9.81*$,K.addScaledVector(Z.v,$),Z.mesh.rotation.x+=Z.w.x*$,Z.mesh.rotation.y+=Z.w.y*$,Math.random()<0.3)this.smoke.emit(K,bY,{life:2.5,size0:1.5,size1:7,alpha:0.35,color:[0.15,0.13,0.12],color1:[0.4,0.4,0.4],drag:1,buoy:2});let X=this.surface(K);if(Z.v.y<0&&K.y<=X.y)if(Z.age=0,X.deck)K.y=X.y+0.15,Z.state="resting";else this.plop(new C(K.x,X.y+0.2,K.z),Math.min(Z.mesh.geometry.parameters.depth,2)),Z.state="sinking",Z.v.set(Z.v.x*0.1,-1.2,Z.v.z*0.1)}else if(Z.state==="sinking"){if(K.addScaledVector(Z.v,$),Z.mesh.scale.setScalar(Math.max(1-Z.age/1.5,0.01)),Z.age>1.5)Q.push(Z)}else{let X=this.surface(K);if(X.deck)K.y=X.y+0.15;if(Z.age>6)Z.mesh.scale.setScalar(Math.max(1-(Z.age-6)/1.5,0.01));if(Z.age>7.5)Q.push(Z)}}if(Q.length){for(let Z of Q)this.removeDebris(Z);this.debris=this.debris.filter((Z)=>!Q.includes(Z))}}}class Z8 extends R0{constructor(){let $=Z8.SkyShader,J=new W1({name:$.name,uniforms:m1.clone($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:c6,depthWrite:!1});super(new F1(1,1,1),J);this.isSky=!0}}Z8.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:0.005},mieDirectionalG:{value:0.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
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

		}`};var vY=`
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
`,pY=`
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
`;function gY($=128){let Q=12345,K=Array.from({length:256},()=>(Q=Q*16807%2147483647)/2147483647),X=(q,H)=>K[(H+16)%16*16+(q+16)%16]??0,Y=new Uint8Array($*$*4);for(let q=0;q<$;q++)for(let H=0;H<$;H++){let G=H/$*16,U=q/$*16,F=Math.floor(G),D=Math.floor(U),N=(G-F)*(G-F)*(3-2*(G-F)),z=(U-D)*(U-D)*(3-2*(U-D)),M=X(F,D)+(X(F+1,D)-X(F,D))*N,V=X(F,D+1)+(X(F+1,D+1)-X(F,D+1))*N,O=Math.round((M+(V-M)*z)*255);Y.set([O,O,O,255],(q*$+H)*4)}let W=new u4(Y,$,$);return W.wrapS=W.wrapT=n6,W.magFilter=W2,W.minFilter=Y2,W.generateMipmaps=!0,W.needsUpdate=!0,W}var a4=420,lY=500;class I9{group=new r0;clouds=[];uniforms={uNoise:{value:gY()},uSun:{value:new C(0,1,0)},uLit:{value:new q0(2.6,2.6,2.6)},uSky:{value:new q0(1,1,1)},uOpacity:{value:0.9},uTime:{value:0},uThickness:{value:a4}};material;tmp=new C;dist=new Float64Array(256);constructor(){this.material=new W1({uniforms:m1.merge([Y0.fog,{}]),vertexShader:vY,fragmentShader:pY,transparent:!0,depthWrite:!1,fog:!0}),Object.assign(this.material.uniforms,this.uniforms);let $=new E9;$.setAttribute("position",new m0([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),$.setIndex([0,1,2,0,2,3]);let J=7,Q=()=>(J=J*16807%2147483647)/2147483647;for(let Z=0;Z<120;Z++){let K=Q()*Math.PI*2,X=Z<8?Q()*900:600+Math.sqrt(Q())*17000,Y=500+Q()*1100,W=0.4+Q()*0.6,q=Math.round(14+Y/55),H=new Float32Array(q*4),G=new Float32Array(q*2),U=Q()*Math.PI;for(let M=0;M<q;M++){let V=Q()*2-1,O=(Q()*2-1)*0.5,R=Math.pow(Q(),1.6)*a4*W*(1-0.8*V*V),L=(90+Q()*120)*(1-0.4*(R/a4))*(0.6+Y/1600),I=V*Y/2,k=O*Y/2,A=Math.cos(U)*I-Math.sin(U)*k,f=Math.sin(U)*I+Math.cos(U)*k;H.set([A,R+L*0.35,f,L],M*4),G.set([Q()*10,R/a4],M*2)}let F=$.clone();F.instanceCount=q,F.setAttribute("aPuff",new d6(new Float32Array(H),4)),F.setAttribute("aSeed",new d6(new Float32Array(G),2));let D=new R0(F,this.material);D.frustumCulled=!1,this.group.add(D);let N=lY+Y/2+250,z=X<N?N+0.6*X:X;this.clouds.push({mesh:D,offset:new C(Math.cos(K)*X,0,Math.sin(K)*X),clear:new C(Math.cos(K)*z,0,Math.sin(K)*z),puffs:H,seeds:G,rank:Q(),order:Uint16Array.from({length:q},(M,V)=>V),sortedFor:null})}}configure($){this.uniforms.uSun.value.copy($.sun).normalize(),this.uniforms.uLit.value.copy($.lit),this.uniforms.uSky.value.copy($.sky),this.uniforms.uOpacity.value=$.opacity;let J=Math.min(Math.max($.stretch,0),1);for(let Q of this.clouds)Q.mesh.visible=Q.rank<$.coverage,Q.mesh.position.lerpVectors(Q.clear,Q.offset,J).setY($.base),Q.mesh.scale.set(1+0.4*$.stretch,1+$.stretch,1+0.4*$.stretch),Q.sortedFor=null}update($,J){this.uniforms.uTime.value=$;let Q=this.dist;for(let Z of this.clouds){if(!Z.mesh.visible)continue;let K=Z.mesh.worldToLocal(this.tmp.copy(J));if(Z.sortedFor?.equals(K))continue;let X=Z.mesh.geometry.instanceCount;for(let F=0;F<X;F++){let D=(Z.puffs[F*4]??0)-K.x,N=(Z.puffs[F*4+1]??0)-K.y,z=(Z.puffs[F*4+2]??0)-K.z;Q[F]=D*D+N*N+z*z}let Y=Z.order,W=Z.sortedFor===null;for(let F=1;F<X;F++){let D=Y[F]??0,N=Q[D]??0,z=F-1;while(z>=0&&(Q[Y[z]??0]??0)<N)Y[z+1]=Y[z]??0,z--;if(z!==F-1)Y[z+1]=D,W=!0}if(Z.sortedFor=(Z.sortedFor??new C).copy(K),!W)continue;let q=Z.mesh.geometry.getAttribute("aPuff"),H=Z.mesh.geometry.getAttribute("aSeed"),G=q.array,U=H.array;for(let F=0;F<X;F++){let D=Y[F]??0;for(let N=0;N<4;N++)G[F*4+N]=Z.puffs[D*4+N]??0;U[F*2]=Z.seeds[D*2]??0,U[F*2+1]=Z.seeds[D*2+1]??0}q.needsUpdate=H.needsUpdate=!0}}}class S9 extends R0{constructor($,J={}){super($);this.isWater=!0;let Q=this,Z=J.textureWidth!==void 0?J.textureWidth:512,K=J.textureHeight!==void 0?J.textureHeight:512,X=J.clipBias!==void 0?J.clipBias:0,Y=J.alpha!==void 0?J.alpha:1,W=J.time!==void 0?J.time:0,q=J.waterNormals!==void 0?J.waterNormals:null,H=J.sunDirection!==void 0?J.sunDirection:new C(0.70707,0.70707,0),G=new q0(J.sunColor!==void 0?J.sunColor:16777215),U=new q0(J.waterColor!==void 0?J.waterColor:8355711),F=J.eye!==void 0?J.eye:new C(0,0,0),D=J.distortionScale!==void 0?J.distortionScale:20,N=J.side!==void 0?J.side:aJ,z=J.fog!==void 0?J.fog:!1,M=new Y5,V=new C,O=new C,R=new C,L=new g0,I=new C(0,0,-1),k=new s0,A=new C,f=new C,w=new s0,E=new g0,T=new S1,h=new f1(Z,K),g={name:"MirrorShader",uniforms:m1.merge([Y0.fog,Y0.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new g0},sunColor:{value:new q0(8355711)},sunDirection:{value:new C(0.70707,0.70707,0)},eye:{value:new C},waterColor:{value:new q0(5592405)}}]),vertexShader:`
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
				}`},b=new W1({name:g.name,uniforms:m1.clone(g.uniforms),vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,lights:!0,side:N,fog:z});b.uniforms.mirrorSampler.value=h.texture,b.uniforms.textureMatrix.value=E,b.uniforms.alpha.value=Y,b.uniforms.time.value=W,b.uniforms.normalSampler.value=q,b.uniforms.sunColor.value=G,b.uniforms.waterColor.value=U,b.uniforms.sunDirection.value=H,b.uniforms.distortionScale.value=D,b.uniforms.eye.value=F,Q.material=b,Q.onBeforeRender=function(u,c,s){if(O.setFromMatrixPosition(Q.matrixWorld),R.setFromMatrixPosition(s.matrixWorld),L.extractRotation(Q.matrixWorld),V.set(0,0,1),V.applyMatrix4(L),A.subVectors(O,R),A.dot(V)>0)return;A.reflect(V).negate(),A.add(O),L.extractRotation(s.matrixWorld),I.set(0,0,-1),I.applyMatrix4(L),I.add(R),f.subVectors(O,I),f.reflect(V).negate(),f.add(O),T.position.copy(A),T.up.set(0,1,0),T.up.applyMatrix4(L),T.up.reflect(V),T.lookAt(f),T.far=s.far,T.updateMatrixWorld(),T.projectionMatrix.copy(s.projectionMatrix),E.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),E.multiply(T.projectionMatrix),E.multiply(T.matrixWorldInverse),M.setFromNormalAndCoplanarPoint(V,O),M.applyMatrix4(T.matrixWorldInverse),k.set(M.normal.x,M.normal.y,M.normal.z,M.constant);let v=T.projectionMatrix;w.x=(Math.sign(k.x)+v.elements[8])/v.elements[0],w.y=(Math.sign(k.y)+v.elements[9])/v.elements[5],w.z=-1,w.w=(1+v.elements[10])/v.elements[14],k.multiplyScalar(2/k.dot(w)),v.elements[2]=k.x,v.elements[6]=k.y,v.elements[10]=k.z+1-X,v.elements[14]=k.w,F.setFromMatrixPosition(s.matrixWorld);let K0=u.getRenderTarget(),i=u.xr.enabled,X0=u.shadowMap.autoUpdate;if(Q.visible=!1,u.xr.enabled=!1,u.shadowMap.autoUpdate=!1,u.setRenderTarget(h),u.state.buffers.depth.setMask(!0),u.autoClear===!1)u.clear();u.render(c,T),Q.visible=!0,u.xr.enabled=i,u.shadowMap.autoUpdate=X0,u.setRenderTarget(K0);let V0=s.viewport;if(V0!==void 0)u.state.viewport(V0)}}}var mY="https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/waternormals.jpg",K8=6,uY=`
  uniform float uSimTime;
  uniform vec4 uWaves[6];      // dir.x, dir.y, amplitude, wavenumber (simulator frame)
  uniform float uOmega[6];
  uniform float uPhase[6];
  varying float vCrest;
  varying vec2 vSlope;
`,dY=`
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
`;function cY($){let J=$.uniforms;J.uSimTime={value:0},J.uWaves={value:Array.from({length:K8},()=>new s0(1,0,0,0.1))},J.uOmega={value:Array(K8).fill(0)},J.uPhase={value:Array.from({length:K8},()=>Math.random()*6.283)},J.uFoam={value:0.3},J.uAmp={value:1},J.uHaze={value:new q0(0.7,0.78,0.85)};let Q=$.vertexShader;Q=Q.replace("varying vec4 worldPosition;","varying vec4 worldPosition;"+uY),Q=Q.replace(/mirrorCoord = modelMatrix \* vec4\( position, 1\.0 \);[\s\S]*?gl_Position = projectionMatrix \* mvPosition;/,dY),$.vertexShader=Q;let Z=$.fragmentShader;return Z=Z.replace("varying vec4 worldPosition;",`varying vec4 worldPosition;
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
    vec3 outgoingLight = albedo;`),$.fragmentShader=Z,$.needsUpdate=!0,J}function nY(){let $=[],J=220,Q=256;for(let X=0;X<=220;X++){let Y=X===0?0:Math.pow(X/220,2.6)*30000;for(let W=0;W<256;W++){let q=W/256*Math.PI*2;$.push(Math.cos(q)*Y,Math.sin(q)*Y,0)}}let Z=[];for(let X=0;X<220;X++)for(let Y=0;Y<256;Y++){let W=X*256+Y,q=X*256+(Y+1)%256,H=(X+1)*256+Y,G=(X+1)*256+(Y+1)%256;Z.push(W,H,q,q,H,G)}let K=new Y1;return K.setAttribute("position",new m0($,3)),K.setAttribute("normal",new m0(new Float32Array($.length).map((X,Y)=>Y%3===2?1:0),3)),K.setIndex(Z),K}class x9{mesh;u;constructor($){let J=new z9().load(mY,(Q)=>{Q.wrapS=Q.wrapT=n6});this.mesh=new S9(nY(),{textureWidth:1024,textureHeight:1024,waterNormals:J,sunDirection:new C(0.7,0.7,0),sunColor:16777215,waterColor:731702,distortionScale:3.7,fog:!0}),this.mesh.rotation.x=-Math.PI/2,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.u=cY(this.mesh.material),$.add(this.mesh)}look($){let J=this.u;J.sunDirection.value.copy($.sun),J.sunColor.value.set($.sunColor).multiplyScalar($.sunDim),J.waterColor.value.copy($.waterColor),J.uHaze.value.copy($.haze),J.distortionScale.value=$.distortion,J.size.value=$.rippleSize,J.uFoam.value=$.foam}setWaves($,J,Q){let Z=this.u;for(let K=0;K<K8;K++){let[X,Y,W]=$[K]??[0,10,0],q=2*Math.PI/Y;Z.uWaves.value[K]?.set(Math.cos(J+W),Math.sin(J+W),X,q*q/9.81),Z.uOmega.value[K]=q}Z.uAmp.value=Math.max(Q,0.15)}setPhases($){$.forEach((J,Q)=>{if(Q<K8)this.u.uPhase.value[Q]=J})}update($,J){this.u.uSimTime.value=J,this.u.time.value=$*0.6}level($,J){let Q=this.u,Z=Q.uSimTime.value,K=0;for(let X=0;X<K8;X++){let Y=Q.uWaves.value[X];if(!Y)continue;K+=Y.z*Math.cos(Y.w*(Y.x*$+Y.y*J)-(Q.uOmega.value[X]??0)*Z+(Q.uPhase.value[X]??0))}return K}}function e2($,J,Q){return Math.min(Math.max(($-10)/8,(J-3)/6,(Q-2)/3,0),1)}var iY={storm:0,rain:0,wind:0,waveHeight:0,mars:!1,timeOfDay:0.38,waves:{trains:[],direction:0,crest:0}};function t2($,J,Q,Z,K,X){let Y=J*6;$[Y]=Q,$[Y+1]=Z,$[Y+2]=K,$[Y+3]=Q-X.x,$[Y+4]=Z-X.y,$[Y+5]=K-X.z}class y9{scene;root=new r0;ocean;sun=new C;onLightning=null;look=iY;sky=new Z8;envScene=new S8;envSky=new Z8;pmrem;envMap=null;sunLight=new B9(16777215,3);hemi=new R9(12572927,1714746,0.9);hemiBase=0.9;clouds=new I9;rain;drops;streaks;streakItems;bolt;flashLevel=0;restrike=null;lightningTimer=3;fall=new C;streak=new C;step=new C;tail=new C;constructor($,J){this.scene=J;this.root.rotation.x=-Math.PI/2,J.add(this.root),this.sky.scale.setScalar(45000),J.add(this.sky),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);let Q=this.sunLight.shadow.camera;Q.left=Q.bottom=-90,Q.right=Q.top=90,Q.near=10,Q.far=1200,this.sunLight.shadow.bias=-0.0005,J.add(this.sunLight,this.sunLight.target),J.add(this.hemi),this.bolt=new x8(new Y1,new r6({color:new q0(7,7.5,9),transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.bolt.frustumCulled=!1,this.bolt.visible=!1,J.add(this.bolt),this.pmrem=new P8($),this.envSky.scale.setScalar(1000),this.envScene.add(this.envSky),this.ocean=new x9(J),J.add(this.clouds.group),[this.rain,this.drops]=this.buildRain(),J.add(this.rain),[this.streaks,this.streakItems]=this.buildStreaks(),J.add(this.streaks)}buildRain(){let J=new Y1;J.setAttribute("position",new m0(new Float32Array(54000),3));let Q=new x8(J,new r6({color:11188424,transparent:!0,opacity:0.35,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:9000},()=>new C((Math.random()-0.5)*240,Math.random()*160,(Math.random()-0.5)*240));return[Q,Z]}buildStreaks(){let J=new Y1;J.setAttribute("position",new m0(new Float32Array(3000),3));let Q=new x8(J,new r6({color:16777215,transparent:!0,opacity:0.12,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:500},()=>new C((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600));return[Q,Z]}configure($){this.look=$;let{storm:J,rain:Q,mars:Z}=$,K=6+40*Math.sin(Math.PI*$.timeOfDay),X=285;this.sun.setFromSphericalCoords(1,d0.degToRad(90-K),d0.degToRad(X));for(let U of[this.sky,this.envSky]){let F=U.material.uniforms;if((F.sunPosition?.value).copy(this.sun),F.turbidity)F.turbidity.value=Z?12:2+14*J;if(F.rayleigh)F.rayleigh.value=Z?0.6:1.2+J*1.5;if(F.mieCoefficient)F.mieCoefficient.value=0.005+0.03*J;if(F.mieDirectionalG)F.mieDirectionalG.value=0.85}this.envMap?.dispose(),this.envMap=this.pmrem.fromScene(this.envScene).texture,this.scene.environment=this.envMap;let Y=1-0.75*J;this.sunLight.intensity=3.2*Y,this.sunLight.color.set(Z?16765608:16773856),this.hemi.intensity=0.5+0.6*Y,this.hemiBase=this.hemi.intensity,this.hemi.color.set(Z?15250572:12572927),this.sunLight.position.copy(this.sun).multiplyScalar(600);let W=Z?new q0(0.78,0.55,0.38):new q0(0.68,0.76,0.84).lerp(new q0(0.28,0.31,0.35),J);this.scene.fog=new m4(W,0.00006+0.0006*J+0.0002*Q);let q=$.wind;this.ocean.look({sun:this.sun,sunColor:Z?16765608:16773336,sunDim:Y,waterColor:new q0(Z?5911584:932685).lerp(new q0(1845806),J*0.7),haze:W,distortion:Z?0.5:2.5+0.35*q,rippleSize:Z?0.5:1.2+0.08*q,foam:Z?0:Math.min(Math.max(q-6,0)*0.05+0.6*J,1)}),this.ocean.setWaves($.waves.trains,$.waves.direction,$.waves.crest);let H=Z?new q0(2.2,1.7,1.25):new q0(3.6,3.45,3.2).multiplyScalar(1-0.85*J),G=Z?new q0(1.1,0.75,0.55):new q0(1.6,1.75,2.05).lerp(new q0(0.6,0.63,0.68),J);this.clouds.configure({coverage:Z?0.12:0.35+0.65*J,base:Z?3200:1500-900*J,stretch:J,lit:H,sky:G,opacity:Z?0.35:0.92,sun:this.sun}),this.rain.visible=Q>0.05&&!Z,this.rain.material.opacity=0.15+0.35*Q}waterLevel($,J){return this.ocean.level($,J)}update($,J,Q,Z,K,X){if(this.ocean.update(J,Q),this.clouds.update(J,Z),this.sunLight.target.position.copy(X),this.sunLight.position.copy(X).addScaledVector(this.sun,600),this.rain.visible){let Y=this.rain.geometry.attributes.position,W=this.fall.set(K.x,-28,K.z),q=this.streak.copy(W).multiplyScalar(0.035),H=Y.array;for(let G=0;G<this.drops.length;G++){let U=this.drops[G];if(U.addScaledVector(W,$),U.y<-2)U.y+=160,U.x=(Math.random()-0.5)*240,U.z=(Math.random()-0.5)*240;let F=U.x+Z.x,D=U.y+Z.y-60,N=U.z+Z.z;t2(H,G,F,D,N,q)}Y.needsUpdate=!0}{let Y=this.streaks.geometry.attributes.position;this.streaks.material.opacity=Math.min(0.02+K.length()*0.006,0.18)*(this.look.mars?2:1);let W=this.step.copy(K).multiplyScalar($),q=this.tail.copy(K).multiplyScalar(0.25),H=Y.array;for(let G=0;G<this.streakItems.length;G++){let U=this.streakItems[G];if(U.add(W),Math.abs(U.x)>300||Math.abs(U.z)>300)U.set((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600);let F=U.x+Z.x,D=U.y+Z.y-200,N=U.z+Z.z;t2(H,G,F,D,N,q)}Y.needsUpdate=!0}if(this.flashLevel*=Math.exp(-$*9),this.restrike!==null){if(this.restrike-=$,this.restrike<=0)this.flashLevel=Math.max(this.flashLevel,0.7),this.restrike=null}if(this.hemi.intensity=this.hemiBase+1.6*this.flashLevel,this.bolt.material.opacity=this.flashLevel,this.bolt.visible=this.flashLevel>0.03,this.look.storm>0.5){if(this.lightningTimer-=$,this.lightningTimer<0){this.lightningTimer=3+Math.random()*8/this.look.storm;let Y=Math.random()*Math.PI*2,W=2500+Math.random()*4000;this.strike(new C(Z.x+Math.cos(Y)*W,0,Z.z+Math.sin(Y)*W)),this.onLightning?.(W)}}}strike($){let J=900+Math.random()*500,Q=[],Z=new C($.x+(Math.random()-0.5)*300,J,$.z+(Math.random()-0.5)*300),K=26;for(let X=1;X<=K;X++){let Y=X/K,W=new C(d0.lerp(Z.x,$.x,1/(K-X+1))+(Math.random()-0.5)*90,J*(1-Y),d0.lerp(Z.z,$.z,1/(K-X+1))+(Math.random()-0.5)*90);if(Q.push(Z.x,Z.y,Z.z,W.x,W.y,W.z),Math.random()<0.18&&X<K-4){let q=W.clone(),H=new C(Math.random()-0.5,-0.8,Math.random()-0.5).normalize();for(let G=0;G<4;G++){let U=q.clone().addScaledVector(H,40+Math.random()*40).add(new C((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));Q.push(q.x,q.y,q.z,U.x,U.y,U.z),q=U}}Z=W}this.bolt.geometry.dispose(),this.bolt.geometry=new Y1,this.bolt.geometry.setAttribute("position",new m0(Q,3)),this.flashLevel=1,this.restrike=0.08+Math.random()*0.12}}class j9{fire;smoke;nozzle=new C;dir=new C;side=new C;other=new C;vel=new C;ground=new C;p=new C;v=new C;swirl=0;constructor($){this.fire=new B6($,3000,!0),this.smoke=new B6($,9000,!1),this.fire.points.renderOrder=1}clear(){this.fire.clear(),this.smoke.clear()}update($,J){this.fire.update($,J),this.smoke.update($,J)}emit($,J,Q,Z,K){if(Q.thrust<0.01)return;let X=$.nozzle(this.nozzle),Y=$.exhaustDir(this.dir),W=this.vel.set(Q.vx,Q.vz,-Q.vy),q=$.plumeLength,H=d0.clamp(q/20,0.4,3),G=$.exhaustRadius??0,U=this.side.set(1,0,0);if(Math.abs(Y.x)>0.9)U.set(0,0,1);U.cross(Y).normalize();let F=this.other.copy(Y).cross(U);this.swirl+=Z*(4+3*Math.sin(this.swirl*0.37));let D=(K?180:450)*(0.4+0.6*Q.thrust),N=Math.floor(D*Z)+(Math.random()<D*Z%1?1:0);for(let E=0;E<N;E++){let T=Math.random()*Math.PI*2,h=G*Math.sqrt(Math.random()),g=this.p.copy(X).addScaledVector(Y,q*(0.72+0.2*Math.random())).addScaledVector(U,Math.cos(T)*h).addScaledVector(F,Math.sin(T)*h),b=4*(0.8+0.4*Math.random()),u=this.v.copy(W).addScaledVector(Y,Math.max(-W.dot(Y),0)+80+50*Math.random()).addScaledVector(U,Math.cos(this.swirl)*b+(Math.random()-0.5)*1.5).addScaledVector(F,Math.sin(this.swirl)*b+(Math.random()-0.5)*1.5);this.smoke.emit(g,u,{life:1+Math.random()*0.7,size0:1.6*H+0.5*G,size1:(11+5*Math.random())*H+G,alpha:K?0.08:0.16,instant:!0,cooling:0.35,color:K?[1.8,1.25,0.9]:[2.8,2.2,1.7],color1:K?[1.4,1,0.72]:[2,2.05,2.2],drag:1.5,buoy:K?0.3:2})}let z=J.surfaceAt(X).y,M=X.y-z,V=this.ground.copy(X);V.y=z+0.5;let O=q*1.6+2;if(M<O){let E=Math.pow(1-Math.max(M,0)/O,1.2)*Q.thrust,T=Math.round(50*E*Z*60);for(let h=0;h<T;h++){let g=Math.random()*Math.PI*2,b=35+Math.random()*40,u=1+Math.random()*2+G;this.fire.emit(this.p.set(V.x+Math.cos(g)*u,V.y+1.5,V.z+Math.sin(g)*u),this.v.set(Math.cos(g)*b,0.5+Math.random()*2,Math.sin(g)*b),{life:0.35+Math.random()*0.3,size0:3*H,size1:(10+6*Math.random())*H,alpha:0.4*E,instant:!0,cooling:0.6,color:[3.2,1.6,0.45],color1:[1.8,0.5,0.08],drag:2,buoy:1.5})}}let R=40;if(M>=R)return;let L=Math.pow(1-Math.max(M,0)/R,1.5)*Q.thrust,I=Math.min(M<O?1-M/O:0,1),k=K?[0.75,0.52,0.36]:[1.7+0.5*I,1.7-0.15*I,1.75-0.6*I],A=K?[0.7,0.5,0.36]:[1.4,1.42,1.48],f=Math.round(45*L*Z*60);for(let E=0;E<f;E++){let T=Math.random()*Math.PI*2,h=30+Math.random()*50;this.smoke.emit(this.p.set(V.x+Math.cos(T)*4,V.y,V.z+Math.sin(T)*4),this.v.set(Math.cos(T)*h,2+Math.random()*6,Math.sin(T)*h),{life:3+Math.random()*3,size0:5,size1:32+Math.random()*18,alpha:0.5*L,color:k,color1:A,drag:1.4,buoy:3})}let w=Math.round(14*L*Z*60);for(let E=0;E<w;E++){let T=Math.random()*Math.PI*2,h=6+Math.random()*14;this.smoke.emit(this.p.set(V.x+Math.cos(T)*h,V.y+2,V.z+Math.sin(T)*h),this.v.set(Math.cos(T)*6,8+Math.random()*14,Math.sin(T)*6),{life:4+Math.random()*3,size0:8,size1:40+Math.random()*20,alpha:0.4*L,color:k,color1:A,drag:1.2,buoy:4})}}puffs($,J){let Q=$.thrusterPuffs(J);for(let{position:Z,direction:K}of Q)this.smoke.emit(Z,this.v.copy(K).multiplyScalar(18),{life:0.6,size0:0.6,size1:4,alpha:0.6,color:[0.95,0.97,1],drag:2,buoy:0});return Q.length}}class h9{held=new Set;constructor(){window.addEventListener("keydown",($)=>{if(!J8($))this.held.add($.code)}),window.addEventListener("keyup",($)=>this.held.delete($.code)),window.addEventListener("blur",()=>this.held.clear())}axis($){return this.held.has($)?1:0}pair($,J){return this.axis($)-this.axis(J)}shift(){return this.held.has("ShiftLeft")||this.held.has("ShiftRight")}}class f9{simulator;params;policy=null;state=null;obs=[];acc=0;steps=0;out=null;confidence=[];constructor($,J){this.simulator=$;this.params=J}get active(){return this.state!==null}get confidenceSeries(){return this.confidence}launch(){this.state=this.simulator.reset(this.params),this.obs=this.simulator.firstObservation(this.state),this.acc=0,this.steps=0,this.confidence.length=0,this.out=null}stop(){this.state=null}frame($,J,Q){let Z=this.state;if(!Z)return null;let K=this.simulator;if(J&&K.outcome(Z)===V8&&this.policy){this.acc+=$*Q;while(this.acc>=K.controlDt&&K.outcome(Z)===V8)if(this.acc-=K.controlDt,this.out=this.policy.act(this.obs),this.obs=K.step(Z,this.out.action,this.params),this.steps++,this.steps%2===0)this.confidence.push(this.out.confidence)}return K.frameOf(Z,this.params,this.out?.action??null,this.out?.value??0,this.out?.confidence??0.5)}}var r4=32,oY=31,sY=`
uniform mat4 partMatrices[${r4}];
attribute float partIndex;
`,aY=`#include <beginnormal_vertex>
objectNormal = transpose( inverse( mat3( partMatrices[ int( partIndex + 0.5 ) ] ) ) ) * objectNormal;`,rY=`#include <begin_vertex>
transformed = ( partMatrices[ int( partIndex + 0.5 ) ] * vec4( transformed, 1.0 ) ).xyz;`;function tY($){let J=$;return!!(J.isMeshBasicMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial||J.isMeshStandardMaterial)}var $Q=($)=>$ instanceof v5;function v9($){let J=$;return["map","alphaMap","aoMap","lightMap","bumpMap","normalMap","emissiveMap","roughnessMap","metalnessMap","specularMap","displacementMap"].some((Q)=>!!J[Q])}function eY($){let J=$.material;if(Array.isArray(J)||!tY(J))return!1;if($.isInstancedMesh||$.isSkinnedMesh)return!1;if(Object.keys($.geometry.morphAttributes).length||!$.geometry.getAttribute("position"))return!1;if($.onBeforeRender!==O1.prototype.onBeforeRender||$.layers.mask!==1)return!1;if(J.alphaTest>0||J.alphaMap||J.vertexColors||J.onBeforeCompile!==k5.prototype.onBeforeCompile)return!1;if(J.transparent&&(J.depthWrite||v9(J)||J.blending!==j4))return!1;if(!$Q(J)&&!$.geometry.getAttribute("normal"))return!1;if(v9(J)&&!$.geometry.getAttribute("uv"))return!1;return!0}function b9($,J){$.onBeforeCompile=(Q)=>{Q.uniforms.partMatrices=J,Q.vertexShader=sY+Q.vertexShader.replace("#include <beginnormal_vertex>",aY).replace("#include <begin_vertex>",rY)}}var t4=new g0,g8=new g0,$q=new N5,Jq=new g0().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);class JQ{root;parts;mesh;matrices={value:new Float32Array(r4*16)};constructor($,J,Q){this.root=$;this.parts=J;let Z=v9(Q),K=!$Q(Q),X=Qq(J.map((q)=>q.mesh.geometry),K,Z);X.boundingSphere=new N5;let Y=Q.clone();b9(Y,this.matrices),this.mesh=new R0(X,Y);let W=J[0].mesh;if(this.mesh.castShadow=W.castShadow,this.mesh.receiveShadow=W.receiveShadow,this.mesh.renderOrder=W.renderOrder,this.mesh.frustumCulled=W.frustumCulled,this.mesh.castShadow){let q=new g4({depthPacking:q2});b9(q,this.matrices);let H=new l4;b9(H,this.matrices),this.mesh.customDepthMaterial=q,this.mesh.customDistanceMaterial=H}$.add(this.mesh);for(let q of J)q.mesh.layers.set(oY)}update(){t4.copy(this.root.matrixWorld).invert();let $=this.matrices.value,J=this.mesh.geometry.boundingSphere;J.makeEmpty();let Q=!1;this.parts.forEach((Z,K)=>{if(Z.path.every((X)=>X.visible))g8.multiplyMatrices(t4,Z.mesh.matrixWorld),J.union($q.copy(Z.sphere).applyMatrix4(g8)),Q=!0;else g8.copy(Jq);g8.toArray($,K*16)}),this.mesh.visible=Q}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose()}}function Qq($,J,Q){let Z=$.map((N)=>N.getAttribute("position").count),K=Z.reduce((N,z)=>N+z,0),X=$.reduce((N,z,M)=>N+(z.index?z.index.count:Z[M]),0),Y=new Float32Array(K*3),W=J?new Float32Array(K*3):null,q=Q?new Float32Array(K*2):null,H=new Float32Array(K),G=K>65535?new Uint32Array(X):new Uint16Array(X),U=0,F=0;$.forEach((N,z)=>{let M=Z[z],V=(O,R,L)=>{let I=N.getAttribute(O);if(R)for(let k=0;k<M;k++)for(let A=0;A<L;A++)R[(U+k)*L+A]=I.getComponent(k,A)};if(V("position",Y,3),V("normal",W,3),V("uv",q,2),H.fill(z,U,U+M),N.index)for(let O=0;O<N.index.count;O++)G[F++]=N.index.getX(O)+U;else for(let O=0;O<M;O++)G[F++]=U+O;U+=M});let D=new Y1;if(D.setAttribute("position",new M1(Y,3)),W)D.setAttribute("normal",new M1(W,3));if(q)D.setAttribute("uv",new M1(q,2));return D.setAttribute("partIndex",new M1(H,1)),D.setIndex(new M1(G,1)),D}class e4{batches=[];constructor($){$.updateMatrixWorld(!0),t4.copy($.matrixWorld).invert();let J=new Map;$.traverse((Q)=>{let Z=Q;if(!Z.isMesh||!eY(Z))return;if(g8.multiplyMatrices(t4,Z.matrixWorld).determinant()<0)return;let K=Z.material,X=`${K.uuid}|${Z.castShadow}|${Z.receiveShadow}|${Z.renderOrder}|${Z.frustumCulled}`,Y=[];for(let q=Z;q&&q!==$;q=q.parent)Y.push(q);if(!Z.geometry.boundingSphere)Z.geometry.computeBoundingSphere();let W=J.get(X)??{material:K,parts:[]};W.parts.push({mesh:Z,path:Y,sphere:Z.geometry.boundingSphere.clone()}),J.set(X,W)});for(let{material:Q,parts:Z}of J.values()){if(Z.length<2)continue;for(let K=0;K<Z.length;K+=r4){let X=Z.slice(K,K+r4);if(X.length>1)this.batches.push(new JQ($,X,Q))}}this.update()}update(){for(let $ of this.batches)$.update()}dispose(){for(let $ of this.batches)$.dispose()}}var Zq=1,QQ=($,J)=>$.length<=J?$:[...new Set(Array.from({length:J},(Q,Z)=>Math.round(Z/Math.max(J-1,1)*($.length-1))))].map((Q)=>$[Q]).filter((Q)=>!!Q),ZQ=($,J,Q,Z)=>$.outcomeOf(J,Q,Z)===Zq;function p9($,J,Q,Z){for(let K=Math.min(Z,J.length-1);K>=0;K--){let X=J[K];if(!X)continue;for(let Y=0;Y<X.R;Y++)if(ZQ($,X,Q,Y))return{exam:K,attempt:Y}}return null}function KQ($,J,Q,Z,{earlierLandings:K=!0,leaveOut:X,few:Y}={}){let W=$.bestExam,q=p9($,J,Q,W)??{exam:$.exams.length-1,attempt:0,none:!0},H=[],G=[];for(let M=0;M<q.exam;M++){let V=J[M];if(!V)continue;for(let O=0;O<V.R;O++)if(ZQ($,V,Q,O))G.push({exam:M,attempt:O});else if(!X?.has($.outcomeOf(V,Q,O)))H.push({exam:M,attempt:O})}let U=G[0]??null,F=[];if(U&&K){F.push({...U,label:`Checkpoint ${U.exam+1} · first landing ever`});let M=(L)=>{let I=J[L.exam];return I?$.endOf(I,Q,L.attempt):0},V=M(q),O=G.filter((L)=>M(L)<=V),R=O.length>=2?O:G;for(let L of[0.3333333333333333,0.6666666666666666]){let I=U.exam+L*(q.exam-U.exam),k=R.filter((A)=>!F.some((f)=>f.exam===A.exam&&f.attempt===A.attempt)).sort((A,f)=>Math.abs(A.exam-I)-Math.abs(f.exam-I))[0];if(k)F.push({...k,label:`Checkpoint ${k.exam+1} lands`})}}let D=(M)=>{let V=J[M.exam];return!!V&&!!Y?.outcomes.has($.outcomeOf(V,Q,M.attempt))},N=Y?QQ(H.filter(D),Y.most):[],z=[...N,...QQ(H.filter((M)=>!D(M)),Z-F.length-N.length)];return{scenario:Q,hero:q,first:U,others:[...z,...F]}}class g9{specs;brand;count=r("sc-count");sub=r("sc-sub");talliesEl=r("sc-tallies");status=r("sc-status");tallies={};real=null;ended=0;story={count:0,practice:0,seconds:0,hero:0,landedAt:null};constructor($,J){this.specs=$;this.brand=J}show($,J,Q,Z,K=null){let X=$.exam(J.hero.exam);this.real=K,this.story={count:J.others.length+1,practice:Q,seconds:X.seconds,hero:J.hero.exam,landedAt:null},this.count.textContent=`${this.story.count} attempts`,this.sub.innerHTML=J.hero.none?`No landing yet in ${$.scenario(J.scenario).title.toLowerCase()}`:`Filmed out of <b>~${E5(Q)} practice flights</b> up to the best model<br>`+(J.first?`First landing after ~${E5(Z)} flights (${X5($.exam(J.first.exam).seconds)}) · `:"")+`best model after ${X5(X.seconds)} of training`}reset(){this.tallies=Object.fromEntries(this.specs.map(($)=>[$.key,0])),this.ended=0,this.story.landedAt=null,this.render()}add($){if(this.ended+=1,$)this.tallies[$]=(this.tallies[$]??0)+1;this.render()}heroLanded($){this.story.landedAt=$,this.render()}tally($){if(!this.real)return String(this.tallies[$]??0);let J=this.story.landedAt!==null?1:Math.min(this.ended/Math.max(this.story.count,1),1);return E5((this.real[$]??0)*J)}heroDetail(){return`Best model · checkpoint ${this.story.hero+1} · after ~${E5(this.story.practice)} practice flights · ${X5(this.story.seconds)} of training`}render(){this.talliesEl.innerHTML=this.specs.map(($)=>`<span class="${$.tone}"><b>${this.tally($.key)}</b>${$.label}</span>`).join("")}overlay=($,J,Q)=>{let Z=Math.min(J,Q)/1080,K=44*Z,{landedAt:X,practice:Y,seconds:W,count:q}=this.story;$.save();let H=$.createLinearGradient(0,0,0,220*Z);H.addColorStop(0,"rgba(16,23,19,0.7)"),H.addColorStop(1,"rgba(16,23,19,0)"),$.fillStyle=H,$.fillRect(0,0,J,220*Z),$.fillStyle="#a3aca4",$.font=`500 ${18*Z}px "Geist Mono", monospace`,$.fillText(`✳ ${this.brand}`,K,K+14*Z),$.fillStyle="#f1f2e9",$.font=`400 ${40*Z}px Geist, sans-serif`,$.fillText(X!==null?"Best model lands.":"From the first try to the best model",K,K+62*Z),$.fillStyle="#b5d7b4",$.font=`400 ${24*Z}px Geist, sans-serif`,$.fillText(X!==null?`After ~${E5(Y)} practice flights · ${X5(W)} of training`:`${q} of ~${E5(Y)} practice flights · one AI pilot learning`,K,K+100*Z);let G=$.createLinearGradient(0,Q-160*Z,0,Q);G.addColorStop(0,"rgba(16,23,19,0)"),G.addColorStop(1,"rgba(16,23,19,0.75)"),$.fillStyle=G,$.fillRect(0,Q-160*Z,J,160*Z);let U=Math.min(190*Z,(J-2*K)/Math.max(this.specs.length,1));this.specs.forEach((F,D)=>{let N=K+D*U;$.fillStyle=F.color,$.font=`400 ${44*Z}px Geist, sans-serif`,$.fillText(this.tally(F.key),N,Q-K-28*Z),$.fillStyle="#a3aca4",$.font=`500 ${16*Z}px "Geist Mono", monospace`,$.fillText(F.label.toUpperCase(),N,Q-K)}),$.restore()}}var $7={speed:8,hold:1.1,total:45};function XQ($,J,Q,Z=$7){let K=$.length-1;if(K<=0)return[0];let X=(q)=>q.reduce((H,G)=>H+($[G]??0)/Z.speed+Z.hold,0),Y=(q)=>{let H=K/(q-1),G=new Set(J.filter((U)=>U>=0&&U<=K).concat(0,K));for(let U=1;U<q-1;U++){let F=U*H;if([...G].some((N)=>Math.abs(N-F)<H/2))continue;let D=Q.filter((N)=>!G.has(N)&&Math.abs(N-F)<H/2).sort((N,z)=>Math.abs(N-F)-Math.abs(z-F))[0];G.add(D??Math.round(F))}return[...G].sort((U,F)=>U-F)},W=Y(2);for(let q=3;q<=K+1;q++){let H=Y(q);if(X(H)>Z.total)break;W=H}return W}var WQ=["#b5d7b4","#8fb8d8","#c3a6dd","#e9d29a","#e58f7c","#d9a066","#d7a3b8","#7fc8c0","#f1f2e9","#a3aca4"],l9=($)=>WQ[$%WQ.length]??"#ffffff",Kq=($)=>({skill:`How often it ${$.itDoes}, in every exam scenario, with the training curriculum behind it`,outcomes:`How each exam attempt ends: watch the ways of failing give way to ${$.nouns}`,strategy:$===S5?"How it flies the scenario: when it lights the engine, how hard it lands, how much fuel it saves":"How it flies the scenario: when it lights the engines, how it arrives, how much propellant it saves"}),YQ=($)=>$==="skill"||$==="outcomes"||$==="strategy",l8='"Geist Mono", ui-monospace, monospace',J7="Geist, system-ui, sans-serif",Q5=($)=>`${Math.round(100*$)}%`,T5={get($,J){let Q=g5.get(`hoverslam.lc.${$}`);try{return Q===null?J:JSON.parse(Q)}catch{return J}},set($,J){g5.set(`hoverslam.lc.${$}`,JSON.stringify(J))}};function m9($,J,Q=2){if(!J)return[...$];return $.map((Z,K)=>{if(Z===null)return null;let X=0,Y=0;for(let W=Math.max(0,K-Q);W<=Math.min($.length-1,K+Q);W++){let q=$[W];if(q!==null&&q!==void 0)X+=q,Y++}return X/Y})}class u9{config;onSeek;canvas=r("chart-canvas",HTMLCanvasElement);tip=r("lc-tip");legend=r("lc-legend");kpis=r("lc-kpis");caption=r("lc-caption");smoothBox=r("lc-smooth",HTMLInputElement);view;hidden;curriculum;smooth;hover=null;highlight=null;cells=[];badges=[];maxSteps=1;run=null;exam=0;milestones=[];focus=0;viewerScenario=-1;words;constructor($,J){this.config=$;this.onSeek=J;this.words=$.success??S5;let Q=T5.get("view","skill");this.view=YQ(Q)?Q:"skill",this.hidden={skill:new Set(T5.get("hidden.skill",[])),outcomes:new Set(T5.get("hidden.outcomes",[])),strategy:new Set(T5.get("hidden.strategy",[]))},this.curriculum=T5.get("curriculum",!0),this.smooth=T5.get("smooth",!0);for(let Z of document.querySelectorAll("[data-view]"))Z.onclick=()=>{if(YQ(Z.dataset.view))this.view=Z.dataset.view;T5.set("view",this.view),Z.blur(),this.render()};this.smoothBox.checked=this.smooth,this.smoothBox.onchange=()=>{this.smooth=this.smoothBox.checked,T5.set("smooth",this.smooth),this.smoothBox.blur(),this.draw()},this.canvas.addEventListener("mousemove",(Z)=>this.onMove(Z)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.classList.remove("show"),this.draw()}),this.canvas.addEventListener("click",()=>{if(this.hover!==null)this.onSeek(this.hover)})}kindColor($){return this.config.kinds[$]?.color??"#e9d29a"}update($,J,Q,Z){if($!==this.run||Q!==this.viewerScenario)this.focus=Q;this.run=$,this.exam=J,this.milestones=Z,this.viewerScenario=Q,this.render()}render(){if(!this.run)return;for(let $ of document.querySelectorAll("[data-view]"))$.classList.toggle("on",$.dataset.view===this.view);this.caption.textContent=Kq(this.words)[this.view],this.renderKpis(this.run),this.renderLegend(this.run),this.draw()}save($){T5.set(`hidden.${$}`,[...this.hidden[$]])}focusStats($,J){return $.exams[J]?.stats[$.scenario(this.focus).key]??{}}renderKpis($){let J=this.exam,Q=$.scenario(this.focus),Z=$.exam(J),K=(F)=>$.exams[F]?.stats[Q.key]?.[this.words.stat]??0,X=K(J),Y=J>0?X-K(J-1):0,W=0,q=0;for(let F=0;F<=J;F++)if(K(F)>W)W=K(F),q=F;let H=$.scenarios.filter((F)=>F.in_training),G=H.reduce((F,D)=>F+(Z.stats[D.key]?.[this.words.stat]??0),0)/Math.max(H.length,1),U=Math.abs(Y)<0.005?"":`<i class="${Y>0?"up":"down"}">${Y>0?"▲":"▼"} ${Math.round(100*Math.abs(Y))}</i>`;this.kpis.innerHTML=[[`${Q5(X)}${U}`,`${Q.title} ${this.words.scenarioDoes}`],[Q5(W),W>0?`best so far · ckpt ${q+1}`:"best so far"],[Q5(G),"all trained scenarios"],[Q5(Z.difficulty),"curriculum level"],[w5(Z.steps),`steps · ${X5(Z.seconds)}`]].map(([F,D])=>`<div class="kpi"><b>${F}</b><span>${D}</span></div>`).join("")}renderLegend($){let J=$.exam(this.exam),Q=this.hidden[this.view],Z=(G,U,F,D,N=!1)=>`<button class="chip${Q.has(G)?" off":""}" data-key="${G}" title="Click to show or hide · double-click to show only this">`+`<em style="${N?`border-top:2px dashed ${U}`:`background:${U}`}"></em><span>${F}</span><b>${D}</b></button>`,K=()=>`<label class="lc-pick">Scenario<select id="lc-scenario">${$.scenarios.map((G,U)=>`<option value="${U}"${U===this.focus?" selected":""}>${G.title}</option>`).join("")}</select></label>`,X="";if(this.view==="skill")X+='<div class="lc-quick"><button data-quick="all">All</button><button data-quick="trained">Trained</button><button data-quick="none">None</button></div>',X+=$.scenarios.map((G,U)=>Z(G.key,l9(U),G.title,Q5(J.stats[G.key]?.[this.words.stat]??0),!G.in_training)).join(""),X+=`<button class="chip${this.curriculum?"":" off"}" data-curriculum title="The difficulty the self-paced curriculum trains at"><em class="area"></em><span>Curriculum</span><b>${Q5(J.difficulty)}</b></button>`;else if(this.view==="outcomes"){let G=this.focusStats($,this.exam);X+=K()+this.config.outcomes.map((U)=>Z(U.key,U.color,U.title,Q5(G[`rate_${U.key}`]??0))).join("")}else{let G=this.focusStats($,this.exam);X+=K()+this.config.metrics.map((U)=>Z(U.key,U.color,U.title,G[U.key]!==void 0?U.format(G[U.key]??0):"–")).join("")}this.legend.innerHTML=X;let Y=Array.from(this.legend.querySelectorAll(".chip[data-key]")),W=Y.map((G)=>G.dataset.key??"");for(let G of Y){let U=G.dataset.key??"";G.onclick=()=>{if(Q.has(U))Q.delete(U);else Q.add(U);this.save(this.view),this.render()},G.ondblclick=()=>{Q.clear();for(let F of W)if(F!==U)Q.add(F);this.save(this.view),this.render()},G.onmouseenter=()=>{this.highlight=U,this.draw()},G.onmouseleave=()=>{this.highlight=null,this.draw()}}for(let G of this.legend.querySelectorAll("[data-quick]"))G.onclick=()=>{if(Q.clear(),G.dataset.quick==="none")for(let U of W)Q.add(U);if(G.dataset.quick==="trained"){for(let U of $.scenarios)if(!U.in_training)Q.add(U.key)}this.save(this.view),this.render()};let q=this.legend.querySelector("[data-curriculum]");if(q)q.onclick=()=>{this.curriculum=!this.curriculum,T5.set("curriculum",this.curriculum),this.render()};let H=this.legend.querySelector("#lc-scenario");if(H)H.onchange=()=>{this.focus=Number(H.value),H.blur(),this.render()}}draw(){let $=this.run,J=this.canvas,Q=J.clientWidth,Z=J.clientHeight;if(!$||!Q||!Z)return;let K=window.devicePixelRatio||1;if(J.width!==Math.round(Q*K)||J.height!==Math.round(Z*K))J.width=Math.round(Q*K),J.height=Math.round(Z*K);let X=J.getContext("2d");if(!X)return;if(X.setTransform(K,0,0,K,0,0),X.clearRect(0,0,Q,Z),this.maxSteps=Math.max($.exams.at(-1)?.steps??1,1),this.cells=[],this.view==="skill")this.drawSkill(X,$,Q,Z);else if(this.view==="outcomes")this.drawOutcomes(X,$,Q,Z);else this.drawStrategy(X,$,Q,Z)}xOf($,J){return $.x+Math.sqrt(J/this.maxSteps)*$.w}grid($,J,Q,Z){$.font=`10px ${l8}`,$.lineWidth=1;for(let K of Q){let X=J.y+J.h-K*J.h;if($.strokeStyle=K===0?"rgba(255,255,255,0.22)":"rgba(255,255,255,0.07)",$.beginPath(),$.moveTo(J.x,X),$.lineTo(J.x+J.w,X),$.stroke(),Z)$.fillStyle="rgba(255,255,255,0.45)",$.textAlign="right",$.fillText(Z(K),J.x-6,X+3)}$.textAlign="left"}stepAxis($,J){$.font=`10px ${l8}`,$.fillStyle="rgba(255,255,255,0.4)";let Q=[1e6,1e7,50000000,1e8,250000000,500000000,1e9,2000000000,4000000000,8000000000,16000000000].filter((K)=>K<this.maxSteps*0.97),Z=-1e9;$.textAlign="center";for(let K of Q){let X=this.xOf(J,K);if(X-Z<52||X<J.x+16||X>J.x+J.w-100)continue;$.fillText(w5(K),X,J.y+J.h+14),Z=X}$.textAlign="right",$.fillText(`${w5(this.maxSteps)} steps`,J.x+J.w,J.y+J.h+14),$.textAlign="left"}markers($,J,Q,Z=[]){let K=J.exams;if(!Q.lane){for(let Y of this.milestones){let W=this.xOf(Q,K[Y.exam]?.steps??0);$.globalAlpha=Y.exam<=this.exam?0.95:0.35,$.fillStyle=this.kindColor(Y.kind),$.beginPath(),$.moveTo(W,Q.y+Q.h+1),$.lineTo(W+4,Q.y+Q.h+7),$.lineTo(W-4,Q.y+Q.h+7),$.fill()}$.globalAlpha=1}let X=(Y,W,q)=>{let H=this.xOf(Q,K[Y]?.steps??0);$.strokeStyle=W,$.setLineDash(q),$.beginPath(),$.moveTo(H,Q.y),$.lineTo(H,Q.y+Q.h),$.stroke(),$.setLineDash([]);for(let[G,U]of Z){let F=G[Y];if(F===null||F===void 0)continue;$.fillStyle=U,$.beginPath(),$.arc(H,Q.y+Q.h-F*Q.h,3,0,Math.PI*2),$.fill(),$.strokeStyle="#101713",$.lineWidth=1.5,$.stroke(),$.lineWidth=1}};if($.lineWidth=1,X(this.exam,"rgba(255,255,255,0.85)",[3,3]),this.hover!==null&&this.hover!==this.exam)X(this.hover,"rgba(181,215,180,0.6)",[])}path($,J,Q,Z,{color:K,width:X=1.6,alpha:Y=1,dash:W=[],fill:q=null}){let H=[];Z.forEach((F,D)=>{if(F!==null)H.push([this.xOf(Q,J.exams[D]?.steps??0),Q.y+Q.h-Math.min(Math.max(F,0),1)*Q.h])});let G=H[0],U=H.at(-1);if(!G||!U)return;if($.globalAlpha=Y,q){$.fillStyle=q,$.beginPath(),$.moveTo(G[0],Q.y+Q.h);for(let[F,D]of H)$.lineTo(F,D);$.lineTo(U[0],Q.y+Q.h),$.closePath(),$.fill()}$.strokeStyle=K,$.lineWidth=X,$.setLineDash(W),$.lineJoin="round",$.beginPath(),H.forEach(([F,D],N)=>N?$.lineTo(F,D):$.moveTo(F,D)),$.stroke(),$.setLineDash([]),$.globalAlpha=1}lane($,J,Q){let Z=[-1e9,-1e9];this.badges=[],this.milestones.forEach((K,X)=>{let Y=this.xOf(Q,J.exams[K.exam]?.steps??0),W=Z.findIndex((U)=>Y-U>=19);if(W<0)W=(Z[0]??0)<=(Z[1]??0)?0:1;Z[W]=Y;let q=Q.y-13-W*19,H=this.kindColor(K.kind),G=K.exam<=this.exam||K.exam===this.hover;$.globalAlpha=G?0.6:0.2,$.strokeStyle=H,$.beginPath(),$.moveTo(Y,q+8),$.lineTo(Y,Q.y),$.stroke(),$.globalAlpha=G?1:0.32,$.fillStyle=H,$.beginPath(),$.arc(Y,q,K.exam===this.hover?9.5:8,0,Math.PI*2),$.fill(),$.fillStyle="#101713",$.font=`600 9px ${l8}`,$.textAlign="center",$.fillText(String(X+1),Y,q+3),$.textAlign="left",$.globalAlpha=1,this.badges.push({x:Y,y:q,exam:K.exam})})}drawSkill($,J,Q,Z){let K={x:40,y:48,w:Q-52,h:Z-72,lane:!0};if(this.cells.push(K),this.lane($,J,K),this.grid($,K,[0,0.25,0.5,0.75,1],(Y)=>Y===0.25||Y===0.75?"":Q5(Y)),this.curriculum)this.path($,J,K,J.exams.map((Y)=>Y.difficulty),{color:"rgba(181,215,180,0.35)",width:1,dash:[2,3],fill:"rgba(181,215,180,0.06)"});let X=[];J.scenarios.forEach((Y,W)=>{if(this.hidden.skill.has(Y.key))return;let q=l9(W),H=m9(J.exams.map((U)=>U.stats[Y.key]?.[this.words.stat]??0),this.smooth),G=this.highlight?this.highlight===Y.key:W===this.focus;this.path($,J,K,H,{color:q,width:G?2.6:1.4,alpha:this.highlight&&!G?0.25:G?1:0.7,dash:Y.in_training?[]:[4,3]}),X.push([H,q])}),this.stepAxis($,K),this.markers($,J,K,X)}drawOutcomes($,J,Q,Z){let K=J.scenario(this.focus).key,X={x:40,y:48,w:Q-52,h:Z-72,lane:!0};this.cells.push(X),this.lane($,J,X);let Y=this.config.outcomes.filter((G)=>!this.hidden.outcomes.has(G.key)),W=Y.map((G)=>m9(J.exams.map((U)=>U.stats[K]?.[`rate_${G.key}`]??0),this.smooth)),q=J.exams,H=q.map(()=>0);Y.forEach((G,U)=>{let F=W[U]??[],D=H.map((M,V)=>M+(F[V]??0));$.globalAlpha=this.highlight&&this.highlight!==G.key?0.25:0.88,$.fillStyle=G.color,$.beginPath(),q.forEach((M,V)=>{let O=this.xOf(X,M.steps),R=X.y+X.h-Math.min(D[V]??0,1)*X.h;if(V)$.lineTo(O,R);else $.moveTo(O,R)});for(let M=q.length-1;M>=0;M--)$.lineTo(this.xOf(X,q[M]?.steps??0),X.y+X.h-Math.min(H[M]??0,1)*X.h);$.closePath(),$.fill(),$.globalAlpha=1;let N=-1,z=0;if(q.forEach((M,V)=>{let O=F[V]??0,R=this.xOf(X,M.steps);if(O>N&&R>X.x+30&&R<X.x+X.w-90)N=O,z=V}),N*X.h>16)$.fillStyle="rgba(16,23,19,0.85)",$.font=`500 11px ${J7}`,$.fillText(G.title,this.xOf(X,q[z]?.steps??0)-20,X.y+X.h-((H[z]??0)+N/2)*X.h+4);H=D}),this.grid($,X,[0,0.25,0.5,0.75,1],(G)=>G===0.25||G===0.75?"":Q5(G)),this.stepAxis($,X),this.markers($,J,X)}drawStrategy($,J,Q,Z){let K=J.scenario(this.focus).key,X=this.config.metrics.filter((F)=>!this.hidden.strategy.has(F.key));if(!X.length){$.fillStyle="rgba(255,255,255,0.5)",$.font=`12px ${J7}`,$.fillText("Switch a measure on in the legend.",20,30);return}let Y=Math.min(X.length,3),W=Math.ceil(X.length/Y),q=26,H=18,G=(Q-12-q*(Y-1))/Y,U=(Z-6-H*(W-1))/W;X.forEach((F,D)=>{let N={x:D%Y*(G+q)+6,y:Math.floor(D/Y)*(U+H)+30,w:G-6,h:U-44};this.cells.push(N);let z=J.exams.map((R)=>R.stats[K]?.[F.key]??null),M=Math.max(...z.filter((R)=>R!==null),0.000001)*1.12,V=m9(z,this.smooth).map((R)=>R===null?null:R/M);$.globalAlpha=this.highlight&&this.highlight!==F.key?0.3:1,$.font=`500 12px ${J7}`,$.fillStyle="rgba(255,255,255,0.88)",$.fillText(F.title,N.x,N.y-16);let O=z[this.hover??this.exam];if($.font=`500 12px ${l8}`,$.fillStyle=F.color,$.textAlign="right",$.fillText(O!==null&&O!==void 0?F.format(O):"–",N.x+N.w,N.y-16),$.textAlign="left",F.better)$.font=`10px ${J7}`,$.fillStyle="rgba(255,255,255,0.38)",$.fillText(F.better,N.x,N.y-4);this.grid($,N,[0,0.5,1]),this.path($,J,N,V,{color:F.color,width:1.8,fill:`${F.color}1f`}),$.font=`10px ${l8}`,$.fillStyle="rgba(255,255,255,0.35)",$.fillText(F.format(M/1.12),N.x+2,N.y+10),$.globalAlpha=1,this.markers($,J,N,[[V,F.color]])})}onMove($){let J=this.run;if(!J)return;let Q=this.canvas.getBoundingClientRect(),Z=$.clientX-Q.left,K=$.clientY-Q.top,X=this.cells.find((G)=>Z>=G.x-8&&Z<=G.x+G.w+8&&K>=G.y-30&&K<=G.y+G.h+20)??this.cells[0];if(!X)return;let Y=Math.min(Math.max((Z-X.x)/X.w,0),1),W=Y*Y*this.maxSteps,q=0;J.exams.forEach((G,U)=>{if(Math.abs(G.steps-W)<Math.abs((J.exams[q]?.steps??0)-W))q=U});let H=X.lane?this.badges.find((G)=>Math.hypot(G.x-Z,G.y-K)<10):void 0;if(H)q=H.exam;if(q!==this.hover)this.hover=q,this.draw();this.showTip(J,q,Z,K,Q.width)}showTip($,J,Q,Z,K){let X=$.exam(J),Y=(G,U,F)=>`<div class="tr"><em style="background:${G}"></em><span>${U}</span><b>${F}</b></div>`,W="";if(this.view==="skill"){if(W=$.scenarios.map((G,U)=>({s:G,k:U,v:X.stats[G.key]?.[this.words.stat]??0})).filter(({s:G})=>!this.hidden.skill.has(G.key)).sort((G,U)=>U.v-G.v).map(({s:G,k:U,v:F})=>Y(l9(U),G.title,Q5(F))).join(""),this.curriculum)W+=Y("rgba(181,215,180,0.4)","Curriculum",Q5(X.difficulty))}else if(this.view==="outcomes"){let G=this.focusStats($,J);W=this.config.outcomes.filter((U)=>!this.hidden.outcomes.has(U.key)).map((U)=>Y(U.color,U.title,Q5(G[`rate_${U.key}`]??0))).join("")}else{let G=this.focusStats($,J);W=this.config.metrics.filter((U)=>!this.hidden.strategy.has(U.key)).map((U)=>Y(U.color,U.title,G[U.key]!==void 0?U.format(G[U.key]??0):"–")).join(""),W+=Y("#b5d7b4",this.words.title,Q5(G[this.words.stat]??0))}let q=this.milestones.map((G,U)=>({m:G,n:U})).filter(({m:G})=>G.exam===J).map(({m:G,n:U})=>`<div class="tm" style="--c:${this.kindColor(G.kind)}"><b>${U+1}</b><span>${G.title}<i>${G.detail}</i></span></div>`).join("");this.tip.innerHTML=`<div class="th"><b>Checkpoint ${J+1}</b><span>${w5(X.steps)} steps · ${X5(X.seconds)}</span></div>`+q+W+`<div class="tf">${J===this.exam?"Shown in 3D now":"Click to watch this checkpoint"}</div>`,this.tip.classList.add("show");let H=this.tip.offsetWidth;this.tip.style.left=`${Q+16+H>K?Q-H-16:Q+16}px`,this.tip.style.top=`${Math.max(4,Z-40)}px`}}class d9{kinds;onSeek;words;slider=r("exam",HTMLInputElement);marks=r("marks");list=r("milestone-list");count=r("ms-count");checkpoint=r("checkpoint");score=r("exam-score");constructor($,J,Q=S5){this.kinds=$;this.onSeek=J;this.words=Q;this.slider.oninput=()=>J(Number(this.slider.value))}color($){return this.kinds[$.kind]?.color??"var(--warn)"}load($,J){this.slider.max=String($.exams.length-1);let Q=$.exams.length;this.marks.innerHTML=J.map((Z,K)=>`<button class="mark" style="left:${100*Z.exam/Math.max(Q-1,1)}%;background:${this.color(Z)}" data-exam="${Z.exam}" title="${K+1}. ${Z.title}: ${Z.detail}"></button>`).join(""),this.list.innerHTML=J.length?J.map((Z,K)=>`<li data-exam="${Z.exam}" style="--c:${this.color(Z)}"><span><em>${K+1}</em>${w5($.exams[Z.exam]?.steps??0)}</span><b>${Z.title}</b><i>${Z.detail}</i></li>`).join(""):"<li><i>No milestones yet: the model is still learning.</i></li>";for(let Z of document.querySelectorAll("#marks [data-exam], #milestone-list [data-exam]"))Z.onclick=()=>this.onSeek(Number(Z.dataset.exam))}show($,J,Q,Z){this.slider.value=String(J);let K=$.exam(J);this.checkpoint.innerHTML=`<b>Checkpoint ${J+1}</b> / ${$.exams.length} · ${w5(K.steps)} steps · `+`${X5(K.seconds)} of training · curriculum ${(100*K.difficulty).toFixed(0)}%`;let X=K.stats[$.scenario(Q).key]??{};this.score.textContent=`${Math.round(100*(X[this.words.stat]??0))}% of ${$.index.seeds} exam attempts ${this.words.attemptsDo}`;let Y=Z.filter((q)=>q.exam<=J),W=Y.at(-1);for(let q of this.list.querySelectorAll("li[data-exam]"))q.classList.toggle("ahead",Number(q.dataset.exam)>J),q.classList.toggle("now",W!==void 0&&Number(q.dataset.exam)===W.exam);for(let q of this.marks.querySelectorAll(".mark"))q.classList.toggle("ahead",Number(q.dataset.exam)>J);this.count.textContent=Z.length?`${Y.length} / ${Z.length} reached`:""}}var X8=($)=>{let J=Math.abs($);return J>=100?$.toFixed(0):J>=10?$.toFixed(1):$.toFixed(2)};function qQ($,J){return $.find(([Q])=>J<Q)?.[1]??$.at(-1)?.[1]??""}function Xq($){if($.unit==="deg"&&$.hi>=360)return[0,360];let J=Math.min($.lo,$.nominal,$.easy),Q=Math.max($.hi,$.nominal,$.easy);if(J===Q)return[J*0.5,Q*1.5||1];let Z=Q-J;if(J<0&&Q>0){let K=Math.max(-J,Q)*1.25;return[-K,K]}return[J>=0?Math.max(0,J-Z*0.25):J-Z*0.25,Q+Z*0.5]}var Wq=($)=>`
  <svg class="dial" data-dial="${$}" viewBox="-32 -32 64 64" aria-label="Drag to set the direction">
    <circle r="29" class="ring" />
    ${[0,90,180,270].map((J)=>`<line class="tick" x1="0" y1="-29" x2="0" y2="-25" transform="rotate(${J})" />`).join("")}
    <g class="ship"><path d="M -4 7 L -4 -5 L 0 -9 L 4 -5 L 4 7 Z" /></g>
    <g class="arrow"><line x1="0" y1="10" x2="0" y2="-20" /><path d="M -5 -15 L 0 -23 L 5 -15 Z" /></g>
  </svg>`;class c9{root;table;values;vocabulary;hooks;byName;paired;view=0;constructor($,J,Q,Z,K){this.root=$;this.table=J;this.values=Q;this.vocabulary=Z;this.hooks=K;this.byName=new Map(J.map((X)=>[X.name,X])),this.paired=new Set(Object.values(Z.compasses).map((X)=>X.magnitude)),this.render()}value($){return this.values[$]??0}formatParam($,J){let Q=this.vocabulary,Z=Q.words[$.name];if(Z)return`${qQ(Z,J)}${$.unit==="0-1"?"":` · ${X8(J)} ${$.unit}`}`;if(Q.percent.has($.name))return`${Math.round(J*100)}%`;let K=Q.formats?.[$.name];if(K)return K(J);if($.unit==="kg")return`${(J/1000).toFixed(1)} t`;if($.unit==="N")return`${(J/1000).toFixed(J>=1e5?0:1)} kN`;if($.unit==="N/m")return`${(J/1000).toFixed(0)} kN/m`;if($.unit==="N·s/m")return`${(J/1000).toFixed(0)} kN·s/m`;if($.unit==="x")return`×${J.toFixed(2)}`;if($.unit==="-")return X8(J);return`${X8(J)} ${$.unit}`}render(){let $=new Map;for(let Q of this.table)$.set(Q.group,[...$.get(Q.group)??[],Q]);let J=this.root.querySelector("details")?new Set(Array.from(this.root.querySelectorAll("details[open]")).map((Q)=>Q.dataset.group)):new Set(this.vocabulary.openGroups);if(this.root.innerHTML=this.vocabulary.groups.filter((Q)=>$.has(Q)).map((Q)=>{let Z=this.vocabulary.compasses,K=[...$.get(Q)??[]].sort((Y,W)=>Number(!!Z[W.name])-Number(!!Z[Y.name])),X=Q==="planet"&&this.vocabulary.planets?this.planetRow():K.map((Y)=>this.row(Y)).join("");return`<details data-group="${Q}" ${J.has(Q)?"open":""}><summary>${Q}</summary>${X}</details>`}).join(""),this.table.some((Q)=>Q.train))this.root.insertAdjacentHTML("afterbegin",`<div class="trained-legend">
          <span title="Conditions real boosters fly in"><span class="swatch"></span>Realistic</span>
          <span title="No real mission would try this"><span class="swatch beyond"></span>Beyond real limits</span>
        </div>`);this.wire(),this.refresh()}head($,J){let Q=this.hooks.nextLaunch(J)?'<i title="Applies at the next launch">⟲</i>':"";return`<div class="ctl-head"><span class="name">${$}${Q}</span><span class="val" data-val="${J}"></span></div>`}slider($){let[J,Q]=Xq($),Z=J<0&&Q>0?"bipolar":"",K=(q)=>Math.min(Math.max((q-J)/(Q-J),0),1),[X=J,Y=Q]=$.train??[],W=$.train?` style="--t0:${K(X).toFixed(4)};--t1:${K(Y).toFixed(4)}"`:"";return`<input type="range" class="${Z}${$.train?" zoned":""}"${W} min="${J}" max="${Q}" step="${(Q-J)/400}" value="${this.value($.name)}" data-param="${$.name}" />`}untrained($,J){if(!$.train)return!1;let[Q=$.lo,Z=$.hi]=$.train,K=Math.max(Math.abs(Z-Q),Math.abs($.hi-$.lo),0.000000001)*0.005;return J<Q-K||J>Z+K}row($){let J=this.vocabulary;if(this.paired.has($.name)||$.name==="gravity"&&J.planets)return"";let Q=J.compasses[$.name];if(Q){let K=this.byName.get(Q.magnitude);if(!K)return"";return`<div class="ctl compass-row" title="${$.help}. Drag the compass; it turns with the camera, so the arrow points the real way on screen.">
        ${Wq($.name)}
        <div class="compass-side">${this.head(Q.title,Q.magnitude)}${this.slider(K)}<div class="sub" data-sub="${$.name}"></div></div>
      </div>`}let Z=J.titles[$.name]??$.name.replaceAll("_"," ");if($.unit==="count"){let K=[];for(let Y=Math.min($.lo,$.nominal);Y<=Math.max($.hi,$.nominal);Y++)K.push(Y);let X=J.notes?.[$.name];return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}
        <div class="segmented" data-param="${$.name}">${K.map((Y)=>`<button data-value="${Y}">${Y}</button>`).join("")}</div>${X?`<div class="sub">${X}</div>`:""}</div>`}return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}${this.slider($)}</div>`}planetRow(){let $=this.vocabulary.planets??{},J=["air_density","scale_height"].map((Q)=>this.byName.get(Q)).filter((Q)=>!!Q);return`<div class="ctl" title="Gravity and air of the world it lands on">${this.head("Planet","gravity")}
      <div class="segmented" data-planet>${Object.keys($).map((Q)=>`<button data-value="${Q}">${Q}</button>`).join("")}</div></div>
      ${J.map((Q)=>this.row(Q)).join("")}`}wire(){for(let $ of this.root.querySelectorAll("input[type=range]"))$.oninput=()=>this.set($.dataset.param??"",Number($.value));for(let $ of this.root.querySelectorAll(".segmented[data-param] button"))$.onclick=()=>{this.set($.parentElement?.dataset.param??"",Number($.dataset.value)),$.blur()};for(let $ of this.root.querySelectorAll("[data-planet] button"))$.onclick=()=>{for(let[J,Q]of Object.entries(this.vocabulary.planets?.[$.dataset.value??""]??{}))this.set(J,Q);this.render(),$.blur()};for(let $ of this.root.querySelectorAll("svg.dial")){let J=$.dataset.dial??"",Q=(Z)=>{let K=$.getBoundingClientRect(),X=Z.clientX-(K.left+K.width/2),Y=Z.clientY-(K.top+K.height/2);if(Math.hypot(X,Y)<3)return;let W=Math.atan2(-X,-Y)*180/Math.PI;this.set(J,(Math.round(W+this.view)%360+360)%360)};$.onpointerdown=(Z)=>{$.setPointerCapture(Z.pointerId),$.classList.add("dragging"),Q(Z),$.onpointermove=Q},$.onpointerup=()=>{$.onpointermove=null,$.classList.remove("dragging")}}}set($,J){if(!$)return;this.values[$]=J,this.refresh(),this.hooks.onChange($)}refresh(){let $=this.vocabulary;for(let Q of this.root.querySelectorAll("[data-val]")){let Z=this.byName.get(Q.dataset.val??"");if(!Z)continue;Q.textContent=Z.name==="gravity"?`${this.value("gravity").toFixed(2)} m/s²`:this.paired.has(Z.name)?`${X8(this.value(Z.name))} ${Z.unit}`:this.formatParam(Z,this.value(Z.name));let K=this.untrained(Z,this.value(Z.name));Q.classList.toggle("untrained",K),Q.title=K&&Z.train?`Beyond real limits (realistic: ${X8(Z.train[0]??Z.lo)} to ${X8(Z.train[1]??Z.hi)} ${Z.unit})`:""}for(let Q of this.root.querySelectorAll("input[type=range]")){let Z=this.byName.get(Q.dataset.param??"");if(document.activeElement!==Q)Q.value=String(this.value(Q.dataset.param??""));Q.classList.toggle("beyond",!!Z&&this.untrained(Z,this.value(Z.name)))}for(let Q of this.root.querySelectorAll(".segmented[data-param]")){let Z=this.byName.get(Q.dataset.param??"");for(let K of Q.querySelectorAll("button"))K.classList.toggle("on",Number(K.dataset.value)===this.value(Q.dataset.param??"")),K.classList.toggle("untrained",!!Z&&this.untrained(Z,Number(K.dataset.value)))}let J=Object.entries($.planets??{}).find(([,Q])=>Math.abs((Q.gravity??0)-this.value("gravity"))<0.05)?.[0];for(let Q of this.root.querySelectorAll("[data-planet] button"))Q.classList.toggle("on",Q.dataset.value===J);for(let[Q,Z]of Object.entries($.compasses)){let K=this.root.querySelector(`[data-sub="${Q}"]`);if(!K)continue;let X=this.value(Q)+180,Y=qQ($.words[Z.magnitude]??[],this.value(Z.magnitude)),W=this.value(Z.magnitude)<0.05;K.textContent=W?Y:Z.from?`${Y} from ${$.sideOf(X)}`:`${Y}, rolling in from ${$.sideOf(X)}`}this.turn(this.view,!0)}turn($,J=!1){if(!J&&Math.abs($-this.view)<0.2)return;this.view=$;for(let Q of this.root.querySelectorAll("svg.dial")){let Z=Q.dataset.dial??"",K=this.vocabulary.compasses[Z],X=K?this.byName.get(K.magnitude):void 0;if(!K||!X)continue;let Y=Math.min(this.value(K.magnitude)/Math.max(X.hi,0.000001),1);Q.querySelector(".ship")?.setAttribute("transform",`rotate(${$})`),Q.querySelector(".arrow")?.setAttribute("transform",`rotate(${$-this.value(Z)}) scale(${0.55+0.45*Y})`),Q.classList.toggle("still",Y<0.02)}}}var n9=["supercut","test","watch"],Yq=99,GQ=0.75;class i9{mission;params;services;cameras;landing;model;parts;learning;timeline;supercutView;live;controls=null;mode="watch";run=null;exam=0;scenario=0;attempt=0;t=0;playing=!0;speed=1;flight=null;milestones=[];ghostsOn=!1;ghosts=[];frame={};ghostFrame={};prev=null;lastIndex=-1;happened=new Set;endHold=0;fired=!1;autoRestart=!1;confidence=null;lapse=null;lapseAt=0;lapseWanted=!0;advancing=!1;plan=null;lastBoom=0;labelLandedAt=0;elapsed=0;clock=new b8;swarmPoints=[];wind=new C;anchor=new C;worldTimer=null;success;constructor($,J,Q){this.mission=$;this.params=J;this.services=Q;let{stage:Z,environment:K,effects:X,sound:Y,keyboard:W,help:q}=Q;this.success=$.success??S5,this.landing=$.createSite(K),this.model=$.createVehicle(K.root),this.parts=new e4(this.model.group),Z.onPrepare(()=>{this.parts.update();for(let G of this.ghosts)if(G.model.group.visible)G.parts.update()}),X.setSurface((G)=>this.landing.surfaceAt(G)),K.onLightning=(G)=>Y.thunder(G);let H={vehicle:(G)=>this.model.group.getWorldPosition(G),swarm:()=>{let G=this.ghosts.filter((U)=>U.model.group.visible);while(this.swarmPoints.length<G.length)this.swarmPoints.push(new C);return G.map((U,F)=>U.model.group.getWorldPosition(this.swarmPoints[F]))},site:(G)=>this.landing.anchor(G),floor:()=>this.landing.floor(),shake:()=>X.shake};this.cameras=new T9(Z.camera,Z.canvas,W,H,q,$.siteCameras),this.learning=new u9({...$.learning,kinds:$.milestones.kinds,success:this.success},(G)=>void this.seek(G)),this.timeline=new d9($.milestones.kinds,(G)=>void this.seek(G),this.success),this.supercutView=new g9($.tallies,$.brand),this.live=new f9($.simulator,J.values()),Z.onResize(()=>this.learning.draw()),this.wire(),this.cameras.set("drone",!0)}async start(){let $=r("loading"),J=new URLSearchParams(location.search),Q=await this.services.runs.list(),Z=Q.find((q)=>q.name===J.get("run")),K=J.has("runs")?Q:[Z??Q.find((q)=>q.best)??Q[0]].filter((q)=>q!==void 0),X=r("run",HTMLSelectElement);X.innerHTML=K.map((q)=>`<option value="${q.name}">${q.name} · ${q.exams} exams</option>`).join(""),X.style.display=K.length>1?"":"none";let Y=K[0];if(!Y){$.textContent="No runs yet. Fetch one with `bun run fetch NAME`, then reload.";return}X.value=Y.name,X.onchange=()=>{this.loadRun(X.value),X.blur()},this.animate(),await this.loadRun(Y.name);let W=J.get("mode");await this.setMode(n9.find((q)=>q===W)??n9.find((q)=>document.body.classList.contains(q))??"watch")}pickable($){return $.scenarios.map((J,Q)=>[Q,J.title]).filter(([J])=>!this.mission.hiddenScenarios.has($.scenario(J).key))}async loadRun($){let J=r("loading");J.style.display="flex",J.textContent=`Loading ${$}…`;let Q=await this.services.runs.open($);this.run=Q,r("scenario",HTMLSelectElement).innerHTML=this.pickable(Q).map(([K,X])=>`<option value="${K}">${X}</option>`).join(""),this.milestones=h$(Q,this.mission.milestones.book,Object.keys(this.mission.milestones.kinds),this.success.stat);let Z=Q.bestExam;r("model-facts").textContent=`${E5(F8.pilotParameters(Q.index.policy_layout))}-parameter neural pilot · `+`~${E5(K4(Q,Z,this.mission.simulator.controlDt))} practice flights · ${X5(Q.exam(Z).seconds)} on one GPU`,this.timeline.load(Q,this.milestones),this.scenario=0,await Q.loadScenario(0),await this.setExam(0),await this.setScenario(0),J.style.display="none",Q.warmUp()}async setExam($){let J=this.run;if(!J)return;if(this.exam=Math.max(0,Math.min(J.exams.length-1,$)),this.flight=await J.flightsOf(this.exam),this.restart(),this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.mode==="watch"){let Q=this.milestones.map((Z,K)=>({milestone:Z,number:K+1})).filter(({milestone:Z})=>Z.exam===this.exam);this.services.announcer.milestones(Q,this.milestones.length,this.mission.milestones.kinds)}if(this.ghostsOn)await this.buildGhosts();if(this.mode==="test")await this.loadPolicy()}async seek($){if(this.lapse)this.lapseWanted=!1,this.stopLapse();await this.setExam($)}scenarioParams(){return this.run?.scenario(this.scenario).params??{}}async setScenario($){let J=this.run;if(!J)return;await J.loadScenario($),this.scenario=$,r("scenario",HTMLSelectElement).value=String($);let Q=J.scenario($);this.configureWorld(Q.params);let Z=this.mission.comHeight(null,Q.params);this.model.setComHeight(Z);for(let K of this.ghosts)K.model.setComHeight(Z);r("scenario-tag").textContent=Q.in_training?"":"NEVER TRAINED ON",this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.restart()}configureWorld($){this.services.environment.configure(this.mission.look($)),this.landing.configure($)}restart(){if(this.mode==="test"){this.launch();return}this.restartVisuals()}restartVisuals(){let{effects:$,exhaust:J,announcer:Q}=this.services;if(this.t=0,this.landing.resetEffects(),this.endHold=0,this.fired=!1,this.lastIndex=-1,this.happened=new Set,$.clear(),J.clear(),this.model.group.visible=!0,this.model.reset(),Q.clear(),this.prev=null,this.flight&&this.run&&this.mode!=="test")this.confidence=this.run.series(this.flight,this.scenario,this.attempt,"confidence");if(this.plan)this.resetSupercut()}async setMode($){let J=this.mode==="supercut";this.mode=$;for(let Q of n9)document.body.classList.toggle(Q,Q===$);for(let Q of v8("[data-mode]"))Q.classList.toggle("on",Q.dataset.mode===$);if(r("charts").classList.remove("open"),r("charts-toggle").classList.remove("on"),$!=="test")this.live.stop();if(this.lapse)this.stopLapse();if(r("watch-next").classList.remove("show"),$==="supercut"){await this.buildSupercut();return}if(J)this.plan=null,this.cameras.setSwarmShot(!1),await this.setExam(this.exam),await this.buildGhosts();if($==="test")this.fillPilots(!0),this.applyPreset(this.scenario),await this.loadPolicy(),this.launch();else if(await this.setScenario(this.scenario),this.lapseWanted)await this.startLapse()}async startLapse(){let $=this.run;if(!$)return;let J=$.bestExam,Q=await Promise.all($.exams.slice(0,J+1).map((X,Y)=>$.flightsOf(Y))),Z=(X)=>this.outcome($.outcomeOf(X,this.scenario,this.attempt))?.name===this.success.outcome,K=Q.findIndex(Z);this.lapse=XQ(Q.map((X)=>$.endOf(X,this.scenario,this.attempt)/$.hz),K>=0?[K]:[],this.milestones.map((X)=>X.exam)),this.lapseAt=0,this.setSpeed($7.speed),this.playing=!0,r("play").textContent="❚❚",r("lapse").classList.add("on"),r("watch-next").classList.remove("show"),await this.setExam(this.lapse[0]??0)}stopLapse(){this.lapse=null,this.setSpeed(1),r("lapse").classList.remove("on")}async advanceLapse(){let $=this.lapse?.[this.lapseAt+1];if($===void 0){this.stopLapse(),r("watch-next").classList.add("show");return}this.advancing=!0,this.lapseAt+=1,this.autoRestart=!0,await this.setExam($),this.advancing=!1}setSpeed($){this.speed=$,r("speed",HTMLSelectElement).value=String($)}fillPilots($){let J=this.run;if(!J)return;let Q=J.exams.length-1,Z=J.bestExam,K=(W)=>W===Z?"Best model":W===Q?"Final checkpoint":`Checkpoint ${W+1}`,X=r("pilot",HTMLSelectElement);if(X.innerHTML=J.exams.map((W,q)=>({e:W,i:q})).filter(({i:W})=>!J.packed||W===Z).reverse().map(({e:W,i:q})=>`<option value="${q}">${K(q)} · ${w5(W.steps)} steps</option>`).join(""),$)this.exam=Z;let Y=X.closest("label");if(Y)Y.style.display=J.packed?"none":"";X.value=String(this.exam)}async loadPolicy(){let $=this.run;if(!$)return;let J=await fetch($.policyUrl(this.exam));if(!J.ok)throw Error(`Cannot load the model: ${J.status}`);this.live.policy=F8.fromBuffer(await J.arrayBuffer(),$.index.policy_layout),r("pilot",HTMLSelectElement).value=String(this.exam)}applyPreset($){let J=this.run;if(!J)return;this.live.params=this.params.values(J.scenario($).params),this.controls=new c9(r("sandbox-sliders"),this.params.specs,this.live.params,this.mission.controls,{nextLaunch:(Z)=>this.mission.startOnly.has(Z)||this.params.spec(Z)?.group==="start",onChange:(Z)=>{let K=this.params.spec(Z)?.group??"";if(this.mission.worldGroups.has(K)||Z.startsWith("wind"))this.scheduleWorldUpdate()}});let Q=r("sandbox-preset",HTMLSelectElement);Q.innerHTML=this.pickable(J).map(([Z,K])=>`<option value="${Z}">${K}</option>`).join(""),Q.value=String($),this.configureWorld(this.live.params)}scheduleWorldUpdate(){if(this.worldTimer)clearTimeout(this.worldTimer);this.worldTimer=setTimeout(()=>this.configureWorld(this.live.params),150)}launch(){this.live.launch(),this.model.setComHeight(this.mission.comHeight(null,this.live.params)),this.restartVisuals()}clearGhosts(){for(let $ of this.ghosts)$.parts.dispose(),$.model.dispose(),$.model.group.traverse((J)=>J.geometry?.dispose());this.ghosts=[]}ghostModel($,J){let Q=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:$,opacity:J});return{model:Q,parts:new e4(Q.group)}}async buildGhosts(){this.clearGhosts();let $=this.run;if(!this.ghostsOn||!$)return;let J=Math.min(10,this.exam+1),Q=[...new Set(Array.from({length:J},(K,X)=>Math.round(X/Math.max(J-1,1)*this.exam)))],Z=this.mission.comHeight(null,this.scenarioParams());for(let K of Q){if(K===this.exam)continue;let X=this.exam?K/this.exam:0,{model:Y,parts:W}=this.ghostModel(new q0().setHSL(0.33*X,0.9,0.55));Y.setComHeight(Z),this.ghosts.push({exam:K,attempt:null,label:null,model:Y,parts:W,flight:await $.flightsOf(K),ended:!1})}}async buildSupercut($=null){let J=this.run;if(!J)return;let Q=r("loading");Q.style.display="flex",Q.textContent="Gathering every attempt…";let Z=await Promise.all(J.exams.map((F,D)=>J.flightsOf(D)));Q.style.display="none";let K=J.bestExam,X=(F)=>p9(J,Z,F,K)!==null,Y=$??J.scenarios.findIndex((F)=>F.key===this.mission.supercutScenario);if(Y<0||!X(Y))Y=this.pickable(J).find(([F])=>X(F))?.[0]??Math.max(Y,0);let W=r("supercut-scenario",HTMLSelectElement);W.innerHTML=this.pickable(J).map(([F,D])=>`<option value="${F}" ${X(F)?"":"disabled"}>${D}${X(F)?"":" · no landing yet"}</option>`).join(""),W.value=String(Y);let q=KQ(J,Z,Y,Yq,{earlierLandings:this.mission.supercutLandings,leaveOut:this.mission.supercutLeavesOut,few:this.mission.supercutFew});await J.loadScenario(Y),this.scenario=Y,this.attempt=q.hero.attempt,this.exam=q.hero.exam,this.flight=Z[q.hero.exam]??null;let H=J.scenario(Y).params;this.configureWorld(H);let G=this.mission.comHeight(null,H);this.model.setComHeight(G),this.clearGhosts();for(let F of q.others){let D=q.hero.exam>1?F.exam/(q.hero.exam-1):0,N=F.label?new q0().setHSL(0.33,0.55,0.62):new q0().setHSL(0.11*D,0.85,0.55),z=Z[F.exam];if(!z)continue;let{model:M,parts:V}=this.ghostModel(N,F.label?0.8:0.55);M.setComHeight(G),this.ghosts.push({exam:F.exam,attempt:F.attempt,label:F.label??null,model:M,parts:V,flight:z,ended:!1})}this.plan=q;let U=this.mission.simulator.controlDt;this.supercutView.show(J,q,K4(J,q.hero.exam,U),q.first?K4(J,q.first.exam,U):0,this.trainingTallies(J.exams[q.hero.exam]?.totals)),this.setSpeed(1),this.playing=!0,this.cameras.setSwarmShot(!0),this.restart()}trainingTallies($){if(!$)return null;let J={};for(let Q of this.mission.outcomes)if(Q.tally)J[Q.tally]=(J[Q.tally]??0)+($[Q.name]??0);return J}resetSupercut(){this.supercutView.reset();for(let $ of this.ghosts)$.ended=!1,$.model.group.visible=!0}outcome($){return this.mission.outcomes[Math.round($)]}ghostEnded($,J){let Q=this.outcome(J.outcome);if(!Q)return;this.supercutView.add(Q.tally);let{effects:Z,sound:K}=this.services,X=$.model.group.getWorldPosition(new C),Y=performance.now(),W=this.services.stage.camera.position.distanceTo(X);if(Q.effect==="splash"){if(Z.splash(new C(X.x,0.5,X.z),0.35),Y-this.lastBoom>220)K.splash(W*1.5,GQ)}else if(Q.effect!=="none"){if(Z.explode(X,new C(J.vx,J.vz,-J.vy),0.3,0.03),Y-this.lastBoom>220)K.explosion(W*1.5,GQ)}if(this.lastBoom=Y,$.label&&Q.name===this.success.outcome)this.services.announcer.callout($.label,"good"),this.labelLandedAt=Y}async startRecording($){let{recorder:J,sound:Q}=this.services;if(J.active||!this.run)return;let Z=this.recordOptions();if(Z.sound&&!Q.enabled)r("sound").click();if(await new Promise((K)=>setTimeout(K,300)),document.body.classList.add("recording"),this.supercutView.status.textContent="Recording… it stops by itself after the landing",J.start($,{audio:Z.sound?Q.recordingStream():null,overlay:Z.titles?this.supercutView.overlay:()=>{return},filename:`${this.mission.brand.split("/").pop()?.trim().toLowerCase()??"video"}-${this.run.name}-${this.run.scenario(this.scenario).key}`,scale:Z.scale}),Z.camera==="auto")this.cameras.setAutoCut(!0);else this.cameras.set(Z.camera);this.playing=!0,this.restart()}recordOptions(){return{camera:r("rec-camera",HTMLSelectElement).value,scale:r("rec-quality",HTMLSelectElement).value==="2"?2:1,titles:r("rec-titles",HTMLInputElement).checked,sound:r("rec-sound",HTMLInputElement).checked}}wireRecordOptions(){r("rec-landscape").insertAdjacentHTML("afterend",'<button id="rec-square" title="1080×1080 for Instagram and X feeds">● Record 1:1</button>');let $=["drone","site","far","bird"].map((Z)=>`<option value="${Z}">${Z==="drone"?"Wide, every attempt":this.cameras.label(Z)}</option>`);this.supercutView.status.insertAdjacentHTML("beforebegin",`<div id="rec-options">
        <label title="Cut between the cameras by itself like a broadcast, or keep one camera throughout">Camera<select id="rec-camera"><option value="auto">Auto-cut</option>${$.join("")}</select></label>
        <label title="1080p, or 4K (each side doubled; larger files)">Quality<select id="rec-quality"><option value="1">1080p</option><option value="2">4K</option></select></label>
        <label><input type="checkbox" id="rec-titles" />Titles</label>
        <label><input type="checkbox" id="rec-sound" />Sound</label>
      </div>`);let J=[["rec-camera","value","auto"],["rec-quality","value","1"],["rec-titles","checked","1"],["rec-sound","checked","1"]],Q=()=>{let Z=this.recordOptions(),K=[Z.sound?"sound":"",Z.titles?"titles":""].filter(Boolean).join(" and ");this.supercutView.status.textContent=`Records from the start to the landing${K?`, with ${K}`:""}.`};for(let[Z,K,X]of J){let Y=r(Z),W=g5.get(`hoverslam.${Z}`)??X;if(K==="checked")Y.checked=W==="1";else if([...Y.options].some((q)=>q.value===W))Y.value=W;Y.onchange=()=>{g5.set(`hoverslam.${Z}`,K==="checked"?Y.checked?"1":"0":Y.value),Q(),Y.blur()}}Q(),r("rec-square").onclick=()=>void this.startRecording("square")}async finishRecording(){let $=await this.services.recorder.stop();if(this.cameras.setAutoCut(!1),document.body.classList.remove("recording"),$)this.supercutView.status.textContent=`Saved ${$.name} · ${$.seconds.toFixed(0)} s · ${($.blob.size/1e6).toFixed(1)} MB`}wire(){let{sound:$}=this.services,J=r("play"),Q=()=>{this.playing=!this.playing,J.textContent=this.playing?"❚❚":"▶"};J.onclick=Q,r("restart").onclick=()=>this.restart();for(let[V,O]of[["top","--top-h"],["timeline","--bottom-h"],["telemetry","--telemetry-h"]]){let R=r(V);new ResizeObserver(()=>document.body.style.setProperty(O,`${R.offsetHeight}px`)).observe(R)}let Z=r("scenario",HTMLSelectElement);Z.onchange=()=>{this.setScenario(Number(Z.value)),Z.blur()};let K=r("attempt",HTMLSelectElement);K.onchange=()=>{this.attempt=Number(K.value),this.restart()};let X=r("speed",HTMLSelectElement);X.onchange=()=>{this.speed=Number(X.value),X.blur()};let Y=r("lapse");Y.onclick=()=>{if(this.lapseWanted=!this.lapse,this.lapse)this.stopLapse();else this.startLapse();Y.blur()};for(let V of v8("[data-goto]"))V.onclick=()=>void this.setMode(V.dataset.goto??"test");let W=r("rec-toggle");W.onclick=()=>{W.classList.toggle("on",r("supercut-panel").classList.toggle("open")),W.blur()};let q=r("ghosts",HTMLInputElement);this.ghostsOn=q.checked,q.onchange=async()=>{this.ghostsOn=q.checked,await this.buildGhosts(),this.restart()};let H=r("charts"),G=r("charts-toggle");G.onclick=()=>{H.classList.toggle("open"),G.classList.toggle("on",H.classList.contains("open")),setTimeout(()=>this.learning.draw(),380)};for(let V of v8("[data-mode]"))V.onclick=()=>void this.setMode(V.dataset.mode??"watch");let U=r("supercut-scenario",HTMLSelectElement);U.onchange=()=>{this.buildSupercut(Number(U.value)),U.blur()},r("rec-vertical").onclick=()=>void this.startRecording("vertical"),r("rec-landscape").onclick=()=>void this.startRecording("landscape"),this.wireRecordOptions();let F=r("pilot",HTMLSelectElement);F.onchange=async()=>{await this.setExam(Number(F.value)),this.launch(),F.blur()},r("sandbox-launch").onclick=()=>this.launch();let D=r("sandbox"),N=r("sandbox-fold");N.onclick=()=>N.classList.toggle("on",!D.classList.toggle("folded"));let z=r("sandbox-preset",HTMLSelectElement);z.onchange=()=>{this.applyPreset(Number(z.value)),z.blur()},window.addEventListener("keydown",(V)=>{if(J8(V))return;let O=s4[Number(V.key)-1];if(/^[1-9]$/.test(V.key)&&O)this.cameras.set(O);if(V.code==="KeyF"&&this.cameras.mode==="free")this.cameras.faceVehicle();if(V.key===" ")V.preventDefault(),Q();if(V.key==="ArrowRight"&&this.mode==="watch")this.seek(this.exam+1);if(V.key==="ArrowLeft"&&this.mode==="watch")this.seek(this.exam-1);if(V.key==="r")this.restart();if(V.key==="t"&&this.mode==="watch")Y.click();if(V.key==="g")q.checked=!q.checked,q.dispatchEvent(new Event("change"))});let M=r("sound");M.onclick=()=>{if($.enabled)$.stop(),M.textContent="\uD83D\uDD07 Sound";else $.start(),M.textContent="\uD83D\uDD0A Sound";M.classList.toggle("on",$.enabled)},r("mix").onclick=()=>r("mixer").classList.toggle("open");for(let V of v8("#mixer input"))V.oninput=()=>{$.setVolume(V.dataset.bus,Number(V.value));let O=V.nextElementSibling;if(O)O.textContent=`${Math.round(Number(V.value)*100)}%`}}debug(){return{viewer:this,pose:($,J,Q)=>this.cameras.pose($,J,Q),camera:($)=>this.cameras.set($)}}detectEvents($,J,Q){let{announcer:Z,sound:K}=this.services,X=this.cameras.distanceToVehicle();if(!$){let W=this.mission.attemptStart;if(Z.callout(W.callout),!this.autoRestart)W.sound?.(K,X);this.autoRestart=!1;return}let Y={height:Q,happened:(W)=>this.happened.has(W)};for(let W of this.mission.events){if(W.once&&this.happened.has(W.key))continue;if(!W.happens($,J,Y))continue;if(this.happened.add(W.key),W.callout)Z.callout(W.callout,W.tone??"");W.sound?.(K,X,$,J)}}attemptEnded($){let{effects:J,sound:Q,announcer:Z}=this.services,K=this.outcome($.outcome);if(!K)return;if(this.plan){if(this.supercutView.add(K.tally),K.name===this.success.outcome)this.supercutView.heroLanded(this.t);r("sc-next").classList.add("show")}Z.showBanner(K.banner,K.tone,this.plan&&K.name===this.success.outcome?this.supercutView.heroDetail():void 0);let X=this.model.group.getWorldPosition(new C),Y=new C($.vx,$.vz,-$.vy),W=this.services.stage.camera.position.distanceTo(X);if(K.effect==="none")return;if(this.model.group.visible=!1,K.effect==="splash")J.splash(new C(X.x,0.5,X.z)),Q.splash(W);else J.explode(K.effect==="explode-low"?X.add(new C(0,-8,0)):X,Y),Q.explosion(W)}animate=()=>{requestAnimationFrame(this.animate);let{stage:$,environment:J,effects:Q,exhaust:Z,sound:K,recorder:X,hud:Y}=this.services,W=Math.min(this.clock.getDelta(),0.05);this.elapsed+=W;let q=this.run;if(!q||!this.flight){$.render();return}if(this.playing)this.t+=W*this.speed;let H=this.mode==="test"&&this.live.active,G=H?this.live.frame(W,this.playing,this.speed):q.frame(this.flight,this.scenario,this.attempt,this.t,this.frame);if(!G){$.render();return}let U=H?this.live.params:this.scenarioParams();if(H)this.confidence=this.live.confidenceSeries;this.model.setComHeight(this.mission.comHeight(G,U));let F=this.mission.readout(G,U);this.landing.update(G,this.elapsed);let D=this.wind.set(G.wind_x,G.wind_z,-G.wind_y);J.update(W,this.elapsed,G.t+this.endHold,$.camera.position,D,this.landing.anchor(this.anchor));let N=this.mission.airDensity(G,U);if(G.ended)G.thrust=0;if(this.model.update(G,W,this.elapsed,N,U),J.root.updateMatrixWorld(!0),G.index!==this.lastIndex)this.detectEvents(this.prev,G,F.altitude),this.prev={...G},this.lastIndex=G.index;let z=J.look;if(!G.ended&&this.playing){if(Z.emit(this.model,this.landing,G,W*this.speed,z.mars),Z.puffs(this.model,G)&&Math.random()<0.08)K.rcs(this.cameras.distanceToVehicle())}if(G.ended&&!this.fired)this.fired=!0,this.attemptEnded(G);if(G.ended){this.endHold+=W;let M=this.plan!==null&&this.endHold<25&&(this.ghosts.some((V)=>V.label&&!V.ended)||performance.now()-this.labelLandedAt<4000);if(X.active&&this.endHold>4.5&&!M)this.finishRecording();if(this.lapse&&!this.plan){if(this.endHold>$7.hold&&!this.advancing)this.advanceLapse()}else if(this.endHold>(this.plan?7:5)&&!M)this.autoRestart=!0,this.restart()}if(!H)for(let M of this.ghosts){let V=q.frame(M.flight,this.scenario,M.attempt??this.attempt,this.t,this.ghostFrame);if(!V)continue;if(V.ended)V.thrust=0;M.model.update(V,W,this.elapsed,N,U);let O=this.outcome(V.outcome);if(V.ended&&!M.ended){if(M.ended=!0,this.plan)this.ghostEnded(M,V)}M.model.group.visible=!V.ended||O?.name===this.success.outcome}if(this.playing)this.landing.emitEffects(W*this.speed,Z.smoke);if(Z.update(this.playing?W*this.speed:0,D),Q.update(W,D),this.cameras.update(W),H&&this.controls){let M=this.cameras.headingDegrees();if(M!==null)this.controls.turn(M)}Y.update(G,F,this.confidence),K.update({time:this.elapsed,thrust:G.ended?0:G.thrust,distance:this.cameras.distanceToVehicle(),airspeed:G.ended?0:Math.hypot(G.vx-G.wind_x,G.vy-G.wind_y,G.vz-G.wind_z),windSpeed:Math.hypot(G.wind_x,G.wind_y),rain:z.rain,waveHeight:z.waveHeight,sea:z.sea,storm:z.storm,timeScale:this.playing?this.speed:0}),$.render(),X.capture()}}var qq=`
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  void main() {
    vLocal = position;
    // The camera actually rendering this pass (the main view or the water's mirror), in unit space.
    vCamLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Gq=`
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
      // At sea level the flame is a column: it widens to about twice the bell within a couple of metres and
      // then barely grows, with no pointed tip; in thin air it opens into a widening cone.
      float column = EXIT * (1.0 + 1.2 * (1.0 - exp(-8.0 * s)) + 0.3 * s) * (1.0 + uPress);
      float cone = EXIT + z * uSpread;
      float R = mix(column, cone, uThin) * mix(1.0, 0.6 + 0.8 * lumps, smoothstep(0.05, 0.4, s));
      float u = r / max(R * (0.8 + 0.4 * turb), 1e-3);
      float inside = (1.0 - smoothstep(mix(0.6, 0.35, uThin), 1.0, u)) * smoothstep(0.0, 0.2, z);
      // It stays open and fades out: over its last 40% it thins and tears into tongues that become the trail.
      inside *= mix(1.0, smoothstep(0.3, 0.7, lumps), smoothstep(0.5, 1.0, s)) * (1.0 - smoothstep(0.6, 1.05, s + 0.25 * (turb - 0.5)));
      // White only for the first fifth or so, then yellow-orange, cooling along its length; hottest on the axis.
      float temp = exp(-3.0 * s) * (1.0 - smoothstep(0.45, 1.0, u)) * mix(1.0, 0.6, uThin);
      vec3 glow = flame(temp) * inside * (2.2 + 6.0 * pow(max(temp, 0.0), 3.0)) * pulse;
      // The core: a short, very bright cone at the nozzle, from the bell's width down to a third of it in ~3 m.
      float coreR = EXIT * (1.0 - 0.7 * min(z / 3.0, 1.0));
      float core = (1.0 - smoothstep(0.6, 1.0, r / max(coreR, 0.05))) * (1.0 - smoothstep(2.4, 3.2, z)) * smoothstep(0.0, 0.15, z);
      glow += vec3(0.95, 0.96, 1.0) * core * 7.0 * pulse;
      // Faint Mach disks in the first few metres at sea level.
      float disks = pow(max(0.5 + 0.5 * cos(6.2831 * (z - 0.6) / 1.9), 0.0), 10.0) * uDiamonds * exp(-z / 3.5) * (1.0 - smoothstep(0.2, 0.6, u));
      glow += vec3(1.0, 0.97, 0.9) * disks * 5.0;
      // A thin warm glow hugs the jet (the bloom adds the rest); a wide round halo would read as a candle.
      float halo = exp(-pow(r / (R * 1.5 + 0.3), 2.0)) * (1.0 - smoothstep(0.2, 0.8, s)) * smoothstep(0.0, 1.0, z);
      glow += vec3(1.0, 0.42, 0.12) * halo * 0.08 * pulse * (1.0 - uTrail); // none for ghosts
      // Translucent: the outer flame lets much of the sky through, the hot middle less.
      float sigma = inside * (0.12 + 0.38 * (1.0 - smoothstep(0.3, 0.9, u)));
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
`;class o9{exitZ;followed;pivot=new r0;length=0;mesh;glowScale=1;uniforms={uScale:{value:new C(1,1,10)},uFlame:{value:10},uTime:{value:0},uThrottle:{value:0},uThin:{value:0},uSpread:{value:0.1},uPress:{value:0},uDiamonds:{value:0},uTrail:{value:1},uSteps:{value:40},uTint:{value:new q0(1,1,1)}};constructor($,J,Q=!1){this.exitZ=$;this.followed=Q;if(J)this.uniforms.uTint.value.lerp(J,0.2),this.uniforms.uSteps.value=28,this.glowScale=0.55;this.uniforms.uTrail.value=Q?0:1;let Z=new i1(1,1,1,24,1,!1);Z.rotateX(Math.PI/2),Z.translate(0,0,-0.5),this.mesh=new R0(Z,new W1({uniforms:this.uniforms,vertexShader:qq,fragmentShader:Gq,transparent:!0,depthWrite:!1,blending:tJ,blendSrc:eJ,blendDst:$2,side:c6})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.pivot.add(this.mesh)}update({thrust:$,airDensity:J,airspeed:Q,time:Z,dim:K=1}){let X=Math.min(Math.max(1-J/1.225,0),1),Y=0.5*J*Q*Q,W=$>0.01?(6+20*$)*(1+1.5*X)/(1+Y/20000):0,q=0.07+0.55*X+0.05*Math.min(Y/20000,2),H=0.3*Math.min(Y/20000,2);if(this.length=W,this.mesh.visible=W>0,W>0){let G=W*(this.followed?1.15:1+0.6*(1-X)),F=(Math.max(1.1500000000000001*(1+H)*1.4,X*(0.46+W*q))*1.5+0.3)*1.3+0.07*W;this.mesh.scale.set(F,F,G),this.mesh.position.set(0,0,this.exitZ),this.uniforms.uScale.value.set(F,F,G),this.uniforms.uFlame.value=W,this.uniforms.uThin.value=X,this.uniforms.uSpread.value=q,this.uniforms.uPress.value=H,this.uniforms.uDiamonds.value=(1-X)*$*(J>0.5?1:0)}this.uniforms.uThrottle.value=(0.4+0.6*$)*(1-0.5*X)*K*this.glowScale,this.uniforms.uTime.value=Z}direction($=new C){return $.set(0,0,-1).transformDirection(this.pivot.matrixWorld)}}var Q7={vertical:{width:1080,height:1920,label:"9:16"},landscape:{width:1920,height:1080,label:"16:9"},square:{width:1080,height:1080,label:"1:1"}};function Hq(){return["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find((J)=>typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(J))??"video/webm"}class s9{stage;session=null;constructor($){this.stage=$;$.onResize(()=>{if(this.session)this.fitPreview(this.session.format)})}get active(){return this.session!==null}start($,{audio:J=null,overlay:Q=()=>{return},filename:Z="recording",scale:K=1}={}){let X=Q7[$].width*K,Y=Q7[$].height*K,W=document.createElement("canvas");W.width=X,W.height=Y;let q=W.getContext("2d");if(!q)throw Error("No 2D canvas for recording");let{renderer:H,composer:G,camera:U}=this.stage;H.setPixelRatio(1),H.setSize(X,Y,!1),G.setPixelRatio(1),G.setSize(X,Y),U.aspect=X/Y,U.updateProjectionMatrix(),this.fitPreview($);let F=W.captureStream(30);if(J)for(let M of J.getAudioTracks())F.addTrack(M);let D=Hq(),N=[],z=new MediaRecorder(F,{mimeType:D,videoBitsPerSecond:K===2?45000000:14000000,audioBitsPerSecond:192000});z.ondataavailable=(M)=>{if(M.data.size)N.push(M.data)},z.start(250),this.session={format:$,scale:K,canvas:W,ctx:q,overlay:Q,filename:Z,media:z,mime:D,chunks:N,startedAt:performance.now()}}fitPreview($){let{width:J,height:Q}=Q7[$],Z=Math.min(window.innerWidth/J,window.innerHeight/Q),K=this.stage.canvas;K.style.width=`${J*Z}px`,K.style.height=`${Q*Z}px`,K.style.left=`${(window.innerWidth-J*Z)/2}px`,K.style.top=`${(window.innerHeight-Q*Z)/2}px`,K.style.right=K.style.bottom="auto"}capture(){let $=this.session;if(!$)return;$.ctx.drawImage(this.stage.canvas,0,0,$.canvas.width,$.canvas.height),$.overlay($.ctx,$.canvas.width,$.canvas.height,(performance.now()-$.startedAt)/1000)}async stop(){let $=this.session;if(!$)return null;this.session=null;let J=new Promise((W)=>{$.media.onstop=()=>W()});$.media.stop(),await J;let Q=new Blob($.chunks,{type:$.mime.split(";")[0]}),Z=$.mime.startsWith("video/mp4")?"mp4":"webm",K=URL.createObjectURL(Q),X=document.createElement("a");X.href=K,X.download=`${$.filename}-${Q7[$.format].label.replace(":","x")}${$.scale===2?"-4k":""}.${Z}`,document.body.appendChild(X),X.click(),X.remove(),setTimeout(()=>URL.revokeObjectURL(K),60000);let Y=this.stage.canvas;return Y.style.width=Y.style.height=Y.style.left=Y.style.top=Y.style.right=Y.style.bottom="",this.stage.fitWindow(),{blob:Q,name:X.download,seconds:(performance.now()-$.startedAt)/1000}}}var Z7={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class q5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Uq=new I8(-1,1,1,-1,0,1);class HQ extends Y1{constructor(){super();this.setAttribute("position",new m0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new m0([0,2,0,0,2,0],2))}}var Fq=new HQ;class E6{constructor($){this._mesh=new R0(Fq,$)}dispose(){this._mesh.geometry.dispose()}render($){$.render(this._mesh,Uq)}get material(){return this._mesh.material}set material($){this._mesh.material=$}}class a9 extends q5{constructor($,J){super();if(this.textureID=J!==void 0?J:"tDiffuse",$ instanceof W1)this.uniforms=$.uniforms,this.material=$;else if($)this.uniforms=m1.clone($.uniforms),this.material=new W1({name:$.name!==void 0?$.name:"unspecified",defines:Object.assign({},$.defines),uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader});this.fsQuad=new E6(this.material)}render($,J,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class K7 extends q5{constructor($,J){super();this.scene=$,this.camera=J,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render($,J,Q){let Z=$.getContext(),K=$.state;K.buffers.color.setMask(!1),K.buffers.depth.setMask(!1),K.buffers.color.setLocked(!0),K.buffers.depth.setLocked(!0);let X,Y;if(this.inverse)X=0,Y=1;else X=1,Y=0;if(K.buffers.stencil.setTest(!0),K.buffers.stencil.setOp(Z.REPLACE,Z.REPLACE,Z.REPLACE),K.buffers.stencil.setFunc(Z.ALWAYS,X,4294967295),K.buffers.stencil.setClear(Y),K.buffers.stencil.setLocked(!0),$.setRenderTarget(Q),this.clear)$.clear();if($.render(this.scene,this.camera),$.setRenderTarget(J),this.clear)$.clear();$.render(this.scene,this.camera),K.buffers.color.setLocked(!1),K.buffers.depth.setLocked(!1),K.buffers.color.setMask(!0),K.buffers.depth.setMask(!0),K.buffers.stencil.setLocked(!1),K.buffers.stencil.setFunc(Z.EQUAL,1,4294967295),K.buffers.stencil.setOp(Z.KEEP,Z.KEEP,Z.KEEP),K.buffers.stencil.setLocked(!0)}}class r9 extends q5{constructor(){super();this.needsSwap=!1}render($){$.state.buffers.stencil.setLocked(!1),$.state.buffers.stencil.setTest(!1)}}class t9{constructor($,J){if(this.renderer=$,this._pixelRatio=$.getPixelRatio(),J===void 0){let Q=$.getSize(new N0);this._width=Q.width,this._height=Q.height,J=new f1(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:i6}),J.texture.name="EffectComposer.rt1"}else this._width=J.width,this._height=J.height;this.renderTarget1=J,this.renderTarget2=J.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new a9(Z7),this.copyPass.material.blending=rJ,this.clock=new b8}swapBuffers(){let $=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=$}addPass($){this.passes.push($),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass($,J){this.passes.splice(J,0,$),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass($){let J=this.passes.indexOf($);if(J!==-1)this.passes.splice(J,1)}isLastEnabledPass($){for(let J=$+1;J<this.passes.length;J++)if(this.passes[J].enabled)return!1;return!0}render($){if($===void 0)$=this.clock.getDelta();let J=this.renderer.getRenderTarget(),Q=!1;for(let Z=0,K=this.passes.length;Z<K;Z++){let X=this.passes[Z];if(X.enabled===!1)continue;if(X.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(Z),X.render(this.renderer,this.writeBuffer,this.readBuffer,$,Q),X.needsSwap){if(Q){let Y=this.renderer.getContext(),W=this.renderer.state.buffers.stencil;W.setFunc(Y.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,$),W.setFunc(Y.EQUAL,1,4294967295)}this.swapBuffers()}if(K7!==void 0){if(X instanceof K7)Q=!0;else if(X instanceof r9)Q=!1}}this.renderer.setRenderTarget(J)}reset($){if($===void 0){let J=this.renderer.getSize(new N0);this._pixelRatio=this.renderer.getPixelRatio(),this._width=J.width,this._height=J.height,$=this.renderTarget1.clone(),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=$,this.renderTarget2=$.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize($,J){this._width=$,this._height=J;let Q=this._width*this._pixelRatio,Z=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,Z),this.renderTarget2.setSize(Q,Z);for(let K=0;K<this.passes.length;K++)this.passes[K].setSize(Q,Z)}setPixelRatio($){this._pixelRatio=$,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var UQ={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class e9 extends q5{constructor(){super();let $=UQ;this.uniforms=m1.clone($.uniforms),this.material=new M9({name:$.name,uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader}),this.fsQuad=new E6(this.material),this._outputColorSpace=null,this._toneMapping=null}render($,J,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=$.toneMappingExposure,this._outputColorSpace!==$.outputColorSpace||this._toneMapping!==$.toneMapping){if(this._outputColorSpace=$.outputColorSpace,this._toneMapping=$.toneMapping,this.material.defines={},i0.getTransfer(this._outputColorSpace)===G2)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===J2)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Q2)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Z2)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===f4)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===K2)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===X2)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $$ extends q5{constructor($,J,Q=null,Z=null,K=null){super();this.scene=$,this.camera=J,this.overrideMaterial=Q,this.clearColor=Z,this.clearAlpha=K,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new q0}render($,J,Q){let Z=$.autoClear;$.autoClear=!1;let K,X;if(this.overrideMaterial!==null)X=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)$.getClearColor(this._oldClearColor),$.setClearColor(this.clearColor,$.getClearAlpha());if(this.clearAlpha!==null)K=$.getClearAlpha(),$.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)$.clearDepth();if($.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);if($.render(this.scene,this.camera),this.clearColor!==null)$.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)$.setClearAlpha(K);if(this.overrideMaterial!==null)this.scene.overrideMaterial=X;$.autoClear=Z}}var FQ={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class w6 extends q5{constructor($,J,Q,Z){super();this.strength=J!==void 0?J:1,this.radius=Q,this.threshold=Z,this.resolution=$!==void 0?new N0($.x,$.y):new N0(256,256),this.clearColor=new q0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let K=Math.round(this.resolution.x/2),X=Math.round(this.resolution.y/2);this.renderTargetBright=new f1(K,X,{type:i6}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let G=0;G<this.nMips;G++){let U=new f1(K,X,{type:i6});U.texture.name="UnrealBloomPass.h"+G,U.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(U);let F=new f1(K,X,{type:i6});F.texture.name="UnrealBloomPass.v"+G,F.texture.generateMipmaps=!1,this.renderTargetsVertical.push(F),K=Math.round(K/2),X=Math.round(X/2)}let Y=FQ;this.highPassUniforms=m1.clone(Y.uniforms),this.highPassUniforms.luminosityThreshold.value=Z,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new W1({uniforms:this.highPassUniforms,vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader}),this.separableBlurMaterials=[];let W=[3,5,7,9,11];K=Math.round(this.resolution.x/2),X=Math.round(this.resolution.y/2);for(let G=0;G<this.nMips;G++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(W[G])),this.separableBlurMaterials[G].uniforms.invSize.value=new N0(1/K,1/X),K=Math.round(K/2),X=Math.round(X/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=J,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let q=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=q,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let H=Z7;this.copyUniforms=m1.clone(H.uniforms),this.blendMaterial=new W1({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,blending:h4,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new q0,this.oldClearAlpha=1,this.basic=new v5,this.fsQuad=new E6(null)}dispose(){for(let $=0;$<this.renderTargetsHorizontal.length;$++)this.renderTargetsHorizontal[$].dispose();for(let $=0;$<this.renderTargetsVertical.length;$++)this.renderTargetsVertical[$].dispose();this.renderTargetBright.dispose();for(let $=0;$<this.separableBlurMaterials.length;$++)this.separableBlurMaterials[$].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize($,J){let Q=Math.round($/2),Z=Math.round(J/2);this.renderTargetBright.setSize(Q,Z);for(let K=0;K<this.nMips;K++)this.renderTargetsHorizontal[K].setSize(Q,Z),this.renderTargetsVertical[K].setSize(Q,Z),this.separableBlurMaterials[K].uniforms.invSize.value=new N0(1/Q,1/Z),Q=Math.round(Q/2),Z=Math.round(Z/2)}render($,J,Q,Z,K){$.getClearColor(this._oldClearColor),this.oldClearAlpha=$.getClearAlpha();let X=$.autoClear;if($.autoClear=!1,$.setClearColor(this.clearColor,0),K)$.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,$.setRenderTarget(null),$.clear(),this.fsQuad.render($);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,$.setRenderTarget(this.renderTargetBright),$.clear(),this.fsQuad.render($);let Y=this.renderTargetBright;for(let W=0;W<this.nMips;W++)this.fsQuad.material=this.separableBlurMaterials[W],this.separableBlurMaterials[W].uniforms.colorTexture.value=Y.texture,this.separableBlurMaterials[W].uniforms.direction.value=w6.BlurDirectionX,$.setRenderTarget(this.renderTargetsHorizontal[W]),$.clear(),this.fsQuad.render($),this.separableBlurMaterials[W].uniforms.colorTexture.value=this.renderTargetsHorizontal[W].texture,this.separableBlurMaterials[W].uniforms.direction.value=w6.BlurDirectionY,$.setRenderTarget(this.renderTargetsVertical[W]),$.clear(),this.fsQuad.render($),Y=this.renderTargetsVertical[W];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,$.setRenderTarget(this.renderTargetsHorizontal[0]),$.clear(),this.fsQuad.render($),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,K)$.state.buffers.stencil.setTest(!0);if(this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else $.setRenderTarget(Q),this.fsQuad.render($);$.setClearColor(this._oldClearColor,this.oldClearAlpha),$.autoClear=X}getSeperableBlurMaterial($){let J=[];for(let Q=0;Q<$;Q++)J.push(0.39894*Math.exp(-0.5*Q*Q/($*$))/$);return new W1({defines:{KERNEL_RADIUS:$},uniforms:{colorTexture:{value:null},invSize:{value:new N0(0.5,0.5)},direction:{value:new N0(0.5,0.5)},gaussianCoefficients:{value:J}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial($){return new W1({defines:{NUM_MIPS:$},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}w6.BlurDirectionX=new N0(1,0);w6.BlurDirectionY=new N0(0,1);class J${renderer;scene=new S8;camera;composer;bloom;resizeListeners=[];prepareListeners=[];constructor($){let J=new F9({antialias:!1,powerPreference:"high-performance"});J.setPixelRatio(Math.min(window.devicePixelRatio,2)),J.setSize(window.innerWidth,window.innerHeight),J.toneMapping=f4,J.toneMappingExposure=0.42,J.shadowMap.enabled=!0,J.shadowMap.type=sJ,J.shadowMap.autoUpdate=!1,$.appendChild(J.domElement),this.renderer=J,this.scene.matrixWorldAutoUpdate=!1,this.camera=new S1(40,window.innerWidth/window.innerHeight,0.8,60000),this.composer=new t9(J),this.composer.addPass(new $$(this.scene,this.camera)),this.bloom=new w6(new N0(window.innerWidth,window.innerHeight),0.5,0.35,2.5),this.composer.addPass(this.bloom),this.composer.addPass(new e9),window.addEventListener("resize",()=>this.fitWindow())}get canvas(){return this.renderer.domElement}onResize($){this.resizeListeners.push($)}onPrepare($){this.prepareListeners.push($)}fitWindow(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(window.innerWidth,window.innerHeight);for(let $ of this.resizeListeners)$()}render(){this.scene.updateMatrixWorld();for(let $ of this.prepareListeners)$();this.renderer.shadowMap.needsUpdate=!0,this.composer.render()}}class Q${callouts=r("callouts");banner=r("banner");card=r("milestone-card");cardTimer=null;callout($,J=""){let Q=document.createElement("div");Q.className=`callout ${J}`,Q.textContent=$,this.callouts.prepend(Q),setTimeout(()=>Q.classList.add("fade"),3500),setTimeout(()=>Q.remove(),4500)}showBanner($,J,Q){if(this.banner.textContent=$,Q){let Z=document.createElement("small");Z.textContent=Q,this.banner.append(Z)}this.banner.className=`show ${J}`}clear(){this.banner.className="",this.callouts.innerHTML=""}milestones($,J,Q){if(!$.length)return;let Z=0;if(this.cardTimer)clearTimeout(this.cardTimer);let K=()=>{let X=$[Z++];if(!X){this.card.classList.remove("show");return}let{milestone:Y,number:W}=X,q=Q[Y.kind]??{label:"Milestone",color:"var(--warn)"};this.card.style.setProperty("--c",q.color),this.card.innerHTML=`<div class="num">${W}</div><div class="kind">Milestone ${W} of ${J} · ${q.label}</div><div class="title">${Y.title}</div><div class="detail">${Y.detail}</div>`,this.card.classList.add("show"),this.cardTimer=setTimeout(K,4200)};K()}}var Vq={drone:["Drone camera",[["Drag","orbit the booster"],["Scroll","zoom"],["A D","circle around"],["W S","closer / farther"],["Q E","lower / higher"]],"Left alone, it slowly circles."],swarm:["Supercut camera",[["Drag","move around the ship"],["Scroll","zoom in / out"],["A D","circle the ship"],["W S","closer / farther"],["Q E","lower / higher"],["Double-click","default shot"]],"Your shot is what gets recorded."],free:["Free camera",[["W A S D","fly"],["Q E","down / up"],["Shift","fly faster"],["Drag","look around"],["Scroll","flying speed"],["F","face the booster"]],""],site:["Site camera",[["Scroll","zoom in / out"]],"Stands at the landing site and turns to follow the booster."],far:["Far camera",[["Scroll","zoom in / out"]],"A long lens far off, following the booster."],bird:["Bird's-eye view",[["Scroll","higher / lower"]],"From above, coming down with the booster."]},Dq=($)=>($.includes(" ")&&$.length<9?$.split(" "):[$]).map((J)=>`<kbd>${J}</kbd>`).join("");class Z${card=r("cam-help");title=r("cam-help-title");list=r("cam-help-list");fold=r("cam-help-fold");hint=r("cam-hint");hintTimer=null;constructor(){this.setFolded(g5.get("hoverslam.camHelpFolded")!=="");let $=r("cam-help-head");$.onclick=()=>{this.toggle(),$.blur()},window.addEventListener("keydown",(J)=>{if(J.code==="KeyH"&&!J8(J))this.toggle()})}show($,J,Q=["Drone","Free"]){let[Z,K,X]=Vq[$];this.title.textContent=J&&$!=="swarm"&&$!=="drone"&&$!=="free"?`${J} camera`:Z;let Y=Q.map((W,q)=>`<kbd>${q+1}</kbd>`).join("");this.list.innerHTML=K.map(([W,q])=>`<dt>${Dq(W)}</dt><dd>${q}</dd>`).join("")+`<dt>${Y}</dt><dd>${Q.join(" / ")}</dd>`+(X?`<div class="note">${X}</div>`:"")}note($){if(this.hint.textContent=$,this.hint.classList.add("show"),this.hintTimer)clearTimeout(this.hintTimer);this.hintTimer=setTimeout(()=>this.hint.classList.remove("show"),2500)}toggle(){this.setFolded(!this.card.classList.contains("folded"))}setFolded($){this.card.classList.toggle("folded",$),this.fold.textContent=$?"Show":"Hide",g5.set("hoverslam.camHelpFolded",$?"1":"")}}class K${time=r("t-time");speed=r("t-speed");alt=r("t-alt");altUnit=r("t-alt-unit");vs=r("t-vs");dist=r("t-dist");throttleBar=r("bar-throttle");fuelBar=r("bar-fuel");throttle=r("v-throttle");fuel=r("v-fuel");gimbalDot=r("gimbal-dot");gimbalDeg=r("gimbal-deg");wind=r("wind");windArrow=r("wind-arrow");confFill=r("conf-fill");confValue=r("conf-value");spark=r("spark",HTMLCanvasElement);shown=new Map;styled=new Map;sparkDrawn={data:null,length:-1,index:-1};text($,J){if(this.shown.get($)===J)return;this.shown.set($,J),$.textContent=J}style($,J,Q){let Z=this.styled.get($)??{};if(Z[J]===Q)return;Z[J]=Q,this.styled.set($,Z),$.style[J]=Q}update($,J,Q){let{altitude:Z}=J;this.text(this.time,`T+ ${String(Math.floor($.t/60)).padStart(2,"0")}:${String(Math.floor($.t%60)).padStart(2,"0")}`),this.text(this.speed,Math.round(Math.hypot($.vx,$.vy,$.vz)*3.6).toLocaleString()),this.text(this.alt,Z>1000?(Z/1000).toFixed(2):String(Math.round(Z))),this.text(this.altUnit,Z>1000?"KM":"M"),this.text(this.vs,`${$.vz>=0?"▲":"▼"} ${Math.abs($.vz).toFixed(1)} m/s`),this.text(this.dist,`${J.distanceToTarget.toFixed(1)} m from target`),this.style(this.throttleBar,"width",`${100*$.thrust}%`),this.style(this.fuelBar,"width",`${100*$.fuel}%`),this.text(this.throttle,$.engine_on>0.5?`${Math.round(100*$.thrust)}%`:$.starting>0.5?"IGN":"OFF"),this.text(this.fuel,`${Math.round(100*$.fuel)}%`),this.style(this.gimbalDot,"transform",`translate(${$.gimbal_x*26}px, ${-$.gimbal_y*26}px)`),this.text(this.gimbalDeg,`${($.gimbal_x*J.gimbalRange).toFixed(1)}° ${($.gimbal_y*J.gimbalRange).toFixed(1)}°`),this.text(this.wind,`${Math.hypot($.wind_x,$.wind_y).toFixed(0)} m/s`),this.style(this.windArrow,"transform",`rotate(${-Math.atan2($.wind_y,$.wind_x)}rad)`);let K=Math.max(0,Math.min(1,$.confidence));this.style(this.confFill,"height",`${100*K}%`),this.style(this.confFill,"background",K>0.6?"#b5d7b4":K>0.3?"#e9d29a":"#e58f7c"),this.text(this.confValue,`${Math.round(100*K)}%`),this.drawSpark(Q,$.index)}drawSpark($,J){let Q=this.sparkDrawn,Z=$?.length??0;if(Q.data===$&&Q.length===Z&&Q.index===J)return;this.sparkDrawn={data:$,length:Z,index:J};let K=this.spark,X=K.getContext("2d");if(!X)return;let{width:Y,height:W}=K;if(X.clearRect(0,0,Y,W),!$||$.length<2)return;X.strokeStyle="rgba(255,255,255,0.15)",X.beginPath(),X.moveTo(0,W/2),X.lineTo(Y,W/2),X.stroke(),X.lineWidth=2,X.strokeStyle="#b5d7b4",X.beginPath();let q=Math.min(J+1,$.length);for(let H=0;H<q;H++){let G=H/($.length-1)*Y,U=W-($[H]??0)*(W-4)-2;if(H)X.lineTo(G,U);else X.moveTo(G,U)}X.stroke()}}var VQ={control:{label:"Control",color:"#c3a6dd"},aim:{label:"Aim",color:"#8fb8d8"},catch:{label:"Catch",color:"#b5d7b4"},weather:{label:"Weather",color:"#7fc8c0"},finesse:{label:"Finesse",color:"#e9d29a"},curriculum:{label:"Curriculum",color:"#a3aca4"}},DQ=($)=>{let J=[],Q=(W,q,H,G,U)=>J.push({kind:W,key:q,title:H,detail:G,reached:U}),Z=(W)=>$.stats(W,"calm"),K=(W,q)=>$.rate(W,q),X=(W)=>(Z(W).rate_caught??0)+(Z(W).rate_slid??0)+(Z(W).rate_crushed??0);Q("control","engines","Lights the landing burn","Starts its engines on purpose in calm conditions",(W)=>(Z(W).starts??0)>=0.9),Q("control","upright","Stays upright","Nine of ten calm attempts end without losing control",(W)=>(Z(W).rate_lost??1)<0.1),Q("control","commits","Commits to the approach","Stops hovering until the clock runs out",(W)=>(Z(W).rate_timeout??1)<0.05&&(Z(W).starts??0)>=0.9),Q("aim","home","Comes home","Most calm attempts reach the tower instead of crashing on the ground",(W)=>(Z(W).rate_ground??1)<0.25),Q("aim","clear","Misses the tower","Fewer than one calm attempt in ten strikes the tower or its arms",(W)=>(Z(W).rate_struck??1)<0.1&&(Z(W).rate_ground??1)<0.25),Q("aim","rails","Finds the rails","A calm attempt brings its pins down on the arms",(W)=>X(W)>0),Q("aim","rails50","Lands on the arms","Half of calm attempts bring their pins down on the arms",(W)=>X(W)>=0.5),Q("catch","first","First catch","A catch in any exam scenario",(W)=>Object.keys(W.stats).some((q)=>K(W,q)>0)),Q("catch","calm10","Catches one in ten","10% of calm attempts are caught",(W)=>K(W,"calm")>=0.1),Q("catch","calm50","Catches half","50% of calm attempts are caught",(W)=>K(W,"calm")>=0.5),Q("catch","calm90","Reliable in calm weather","90% of calm attempts are caught",(W)=>K(W,"calm")>=0.9),Q("catch","every","Caught in every condition","At least one catch in every trained scenario",(W)=>$.landedIn(W)===$.trained.length);let Y=[["sea_breeze","First catch in a sea breeze"],["gusty","First catch in gusts"],["engine_out","Caught with an engine out"],["low_propellant","Caught on fumes"],["late_divert","Saves a late divert"],["roll_error","Rolls round and is caught"],["degraded","Caught half-blind"],["abort","Sets down at the abort site when the catch is called off"],["slow_arms","Waits for slow arms"]];for(let[W,q]of Y)if($.has(W))Q("weather",`first_${W}`,q,`A success in the ${$.title(W).toLowerCase()} exam`,(H)=>$.lands(H,W));Q("weather","all","Masters every condition","90% success averaged over all trained scenarios",(W)=>$.trainedLandingRate(W)>=0.9),Q("finesse","centred","Dead centre","Calm catches within 15 cm of the middle of the arms",(W)=>K(W,"calm")>=0.3&&(Z(W).miss_across??9)<0.15),Q("finesse","gentle","Gentle on the rails","Calm catches settle on the rails below 0.7 m/s",(W)=>K(W,"calm")>=0.3&&(Z(W).contact_sink??9)<0.7),Q("finesse","fuel","Saves propellant","Calm catches with more than a third of the propellant left",(W)=>K(W,"calm")>=0.3&&(Z(W).propellant_left??0)>0.33);for(let W of[0.25,0.5,0.75,1])Q("curriculum",`level${W}`,W<1?`Curriculum at ${W*100}%`:"Full difficulty",W<1?`Earned harder training conditions: ${W*100}% of the full range`:"Trains from the full range of heights, distances, weather and faults",(q)=>(q.difficulty??0)>=W);return J};var Mq=9.80665,E1=69,c0=4.5,u1=[{name:"centre",count:3,radius:0.95,phase:Math.PI/2,gimballed:!0,relight:!0},{name:"inner",count:10,radius:2.45,phase:0,gimballed:!0,relight:!0},{name:"outer",count:20,radius:4.16,phase:Math.PI/20,gimballed:!1,relight:!1}],s1=u1.flatMap(($,J)=>Array.from({length:$.count},(Q,Z)=>{let K=$.phase+2*Math.PI*Z/$.count;return{ring:J,position:[$.radius*Math.cos(K),$.radius*Math.sin(K)],tangent:[-Math.sin(K),Math.cos(K)],gimballed:$.gimballed}})),MQ=Math.PI*0.42250000000000004,Nq=1630,zQ=1.6,X$=101325,zq=4,Rq=3000,K6=E1-3,z5=2.4,X6=new O7({azimuths:[0,Math.PI/2,Math.PI,3*Math.PI/2],height:K6,radius:c0+z5/2,area:4.9*z5,maxDeflection:u0(20),stallFalloff:u0(4),dragArea:2.5,inducedDrag:1}),X7=[0,Math.PI],l5=K6-3.5,W8=5,NQ=3.6,Oq=1141,Bq=422.6,Eq=6,wq=40,RQ=c0-0.004,m8=1.8412;function W7($){let J=$*NQ/(1+NQ),Q=$-J,Z=Math.PI*RQ**2;return[{mass:J,floor:Eq,depth:J/(Oq*Z)},{mass:Q,floor:wq,depth:Q/(Bq*Z)}]}function OQ($,J){let Q=RQ,Z=m8*Math.max($.depth,0.001)/Q,K=2*Math.tanh(Z)/(m8*(m8**2-1)*(Math.max($.depth,0.001)/Q)),X=Math.sqrt(J*m8/Q*Math.tanh(Z)),Y=$.floor+$.depth-2*Q/m8*Math.tanh(Z/2);return{share:K,omega:X,height:Y}}function BQ($){let J=s1.length*Nq,Q=zq*Rq;return{engines:J,fins:Q,tube:$-J-Q}}function _q($){let{engines:J,fins:Q,tube:Z}=BQ($);return(J*zQ+Q*K6+Z*(E1/2))/$}function W$($,J){let[Q,Z]=W7(J);return($*_q($)+Q.mass*(Q.floor+Q.depth/2)+Z.mass*(Z.floor+Z.depth/2))/($+J)}function EQ($,J){let{engines:Q,fins:Z,tube:K}=BQ($),X=W$($,J),[Y,W]=W7(J),q=s1.reduce((F,D)=>F+D.position[0]**2+D.position[1]**2,0)/s1.length,H=c0+z5/2,G=K*(c0**2/2+E1**2/12+(E1/2-X)**2)+Q*(q/2+(zQ-X)**2)+Z*(H**2/2+(K6-X)**2)+Y.mass*(Y.floor+Y.depth/2-X)**2+W.mass*(W.floor+W.depth/2-X)**2,U=K*c0**2+Q*q+Z*H**2;return[G,G,U]}function wQ($,J,Q){let Z=Q+X$*MQ;return Math.max($*Z-J*MQ,0)}var _Q=($,J,Q)=>$*J/(Q*Mq);var Cq=4,CQ=22,u8={heading:u0(-34),halfWidth:6.2,height:143,mountDistance:30,mountHalfWidth:10,mountTop:CQ,armLength:36,armWidth:2.5,armDepth:7,closedFace:c0+0.1,openAngle:u0(15),closeAngle:u0(10),bumper:0.1,bumperTravel:0.4,railTop:CQ+Cq+l5,carriageRange:[-60,30],abortSite:[1020*Math.cos(u0(4)),1020*Math.sin(u0(4))],abortRadius:150,groundElevation:2.5};class _6{g;u;v;get minOpen(){return-this.g.closeAngle/this.g.openAngle}constructor($=u8){this.g=$;this.u=[Math.cos($.heading),Math.sin($.heading)],this.v=[-Math.sin($.heading),Math.cos($.heading)]}get pinHeading(){return this.g.heading+Math.PI/2}catchPoint($=0){let J=this.g.mountDistance;return[J*this.u[0],J*this.u[1],this.g.railTop+$]}local($){return[$[0]*this.u[0]+$[1]*this.u[1],$[0]*this.v[0]+$[1]*this.v[1],$[2]]}arms($){let J=this.g,Q=[1,-1].map((Z,K)=>{let X=P0($.open[K],this.minOpen,1)*J.openAngle,Y=[J.halfWidth,Z*(J.closedFace+J.armWidth/2)],W=[Math.cos(X),Z*Math.sin(X)],q=[-Math.sin(X),Z*Math.cos(X)];return{hinge:this.world(Y),along:this.world(W),out:this.world(q)}});return{railTop:J.railTop+$.carriage,poses:Q}}armCoordinates($,J){let Q=$[0]-J.hinge[0],Z=$[1]-J.hinge[1];return[Q*J.along[0]+Z*J.along[1],Q*J.out[0]+Z*J.out[1]]}touchesArm($,J,Q){let Z=this.g;if($.p[2]>Q||$.p[2]<Q-Z.armDepth)return!1;let[K,X]=this.armCoordinates($.p,J);return K>-$.r&&K<Z.armLength+$.r&&Math.abs(X)<Z.armWidth/2+$.r}overRail($,J){let[Q,Z]=this.armCoordinates($,J);return Q>=0&&Q<=this.g.armLength&&Math.abs(Z)<=this.g.armWidth/2}touchesTower($){let[J,Q,Z]=this.local($.p),K=this.g.halfWidth+$.r;return Z<this.g.height&&Math.abs(J)<K&&Math.abs(Q)<K}terrainAt($){let J=this.g,[Q,Z,K]=this.local($.p),X=J.mountHalfWidth+$.r;if(K<J.mountTop&&Math.abs(Q-J.mountDistance)<X&&Math.abs(Z)<X)return"mount";return K<0?"ground":"air"}atAbortSite($){return Math.hypot($[0]-this.g.abortSite[0],$[1]-this.g.abortSite[1])<=this.g.abortRadius}wakeShadow($,J){if($[2]>this.g.height)return 0;let Q=$[0]*Math.cos(J)+$[1]*Math.sin(J),Z=-$[0]*Math.sin(J)+$[1]*Math.cos(J),K=2*this.g.halfWidth;if(Q<0)return 0;let X=K*(1+Q/(5*K));return Math.exp(-Q/(10*K))*Math.exp(-((Z/X)**2))}stallOpening($,J,Q,Z){let K=this.g,X=J===0?1:-1,[Y,W]=this.local($),q=Y-K.halfWidth,H=K.closedFace+K.armWidth/2-X*W,G=K.armWidth/2+c0+K.bumper;if(q<-c0||q>K.armLength+c0)return this.minOpen;let U=Math.hypot(q,H);if(G>U)return Z;let F=Math.asin(G/U)-Math.atan2(H,q);return P0(F/K.openAngle,this.minOpen,Z)}bodyStall($,J,Q,Z,K){let X=this.g.railTop+Z,Y=this.minOpen;for(let W of[X,X-this.g.armDepth]){let q=(W-$[2])/Math.max(J[2],0.1);if(q<0||q>E1)continue;Y=Math.max(Y,this.stallOpening([$[0]+J[0]*q,$[1]+J[1]*q,W],Q,Z,K))}return Y}world($){return[$[0]*this.u[0]+$[1]*this.v[0],$[0]*this.u[1]+$[1]*this.v[1]]}}var Lq=new F1(1,1,1),R5=new C,d8=new C,Z5=new C,c8=new g0,Y$=[1,0,0];function q$($){let J=$>>>0||1;return()=>{return J^=J<<13,J^=J>>>17,J^=J<<5,(J>>>0)/4294967296}}class G5{spread;warm;matrices=[];colors=[];random;constructor($,J=0.12,Q=0.05){this.spread=J;this.warm=Q;this.random=q$($)}tint($=1){let J=$*(1-this.spread/2+this.random()*this.spread),Q=this.random()*this.warm;return new q0(J*(1+Q),J,J*(1-Q))}member($,J,Q,Z,K=[0,0,1],X,Y=0,W=0){R5.set(J[0]-$[0],J[1]-$[1],J[2]-$[2]);let q=R5.length();if(q<0.000001)return;if(R5.divideScalar(q),Z5.set(K[0],K[1],K[2]),Z5.addScaledVector(R5,-Z5.dot(R5)),Z5.lengthSq()<0.000001){if(Z5.set(Y$[0],Y$[1],Y$[2]).addScaledVector(R5,-R5.x),Z5.lengthSq()<0.000001)Z5.set(0,1,0).addScaledVector(R5,-R5.y)}Z5.normalize(),d8.crossVectors(Z5,R5),c8.makeBasis(R5.clone().multiplyScalar(q),d8.clone().multiplyScalar(Q),Z5.clone().multiplyScalar(Z)),c8.setPosition(($[0]+J[0])/2+d8.x*Y+Z5.x*W,($[1]+J[1])/2+d8.y*Y+Z5.y*W,($[2]+J[2])/2+d8.z*Y+Z5.z*W),this.matrices.push(c8.clone()),this.colors.push(X??this.tint())}ibeam($,J,Q,Z,K=[0,0,1],X,Y=0){let W=X??this.tint(),q=Math.min(0.08+Q*0.06,Q/4);this.member($,J,Z,q,K,W,0,Y+Q/2-q/2),this.member($,J,Z,q,K,W,0,Y-Q/2+q/2),this.member($,J,Math.max(Z*0.12,0.04),Q-2*q,K,W,0,Y)}box($,J,Q,Z=0){let K=Math.cos(Z),X=Math.sin(Z);c8.set(K*J[0],-X*J[1],0,$[0],X*J[0],K*J[1],0,$[1],0,0,J[2],$[2],0,0,0,1),this.matrices.push(c8.clone()),this.colors.push(Q??this.tint())}get count(){return this.matrices.length}mesh($,J=!0){let Q=new V9(Lq,$,this.matrices.length);if(this.matrices.forEach((Z,K)=>{Q.setMatrixAt(K,Z),Q.setColorAt(K,this.colors[K])}),Q.instanceMatrix.needsUpdate=!0,Q.instanceColor)Q.instanceColor.needsUpdate=!0;return Q.computeBoundingSphere(),Q.castShadow=J,Q.receiveShadow=!0,Q}}function C6($,J,Q){let Z=document.createElement("canvas");Z.width=$,Z.height=J;let K=Z.getContext("2d");if(!K)throw Error("No 2D canvas");Q(K);let X=new y8(Z);return X.colorSpace=b4,X.wrapS=X.wrapT=n6,X.anisotropy=8,X}function G$($,J,Q,Z,K,X,Y=Math.random){$.fillStyle=Q,$.fillRect(0,0,J,J);for(let W=0;W<Z;W++){let q=(Y()-0.5)*X;$.fillStyle=`rgba(${K[0]+q},${K[1]+q},${K[2]+q},${0.25+Y()*0.3})`,$.fillRect(Y()*J,Y()*J,1+Y()*4,1+Y()*4)}}function v1($,J,Q,Z,K=12){let X=new R0(new i1(Q,Q,1,K),Z);return o8(X,$,J),X.castShadow=X.receiveShadow=!0,X}var n8=new C,i8=new C,kq=new C(0,1,0);function o8($,J,Q){if(J instanceof C)n8.copy(J);else n8.set(J[0],J[1],J[2]);if(Q instanceof C)i8.copy(Q);else i8.set(Q[0],Q[1],Q[2]);let Z=n8.distanceTo(i8);$.position.copy(n8).add(i8).multiplyScalar(0.5),$.quaternion.setFromUnitVectors(kq,i8.sub(n8).divideScalar(Math.max(Z,0.000001))),$.scale.set(1,Math.max(Z,0.000001),1)}function AQ(){let $=new q1({color:6119524,roughness:0.72,metalness:0.55}),J=new q1({color:4540235,roughness:0.7,metalness:0.6}),Q=new q1({color:1907998,roughness:0.95,metalness:0}),Z=new q1({color:13148210,roughness:0.55,metalness:0.35}),K=new q1({color:13224908,roughness:0.45,metalness:0.5}),X=new q1({color:14211804,roughness:0.2,metalness:0.95}),Y=new q1({color:2763564,roughness:0.5,metalness:0.8}),W=C6(256,256,(H)=>{H.fillStyle="#8c9196",H.fillRect(0,0,256,256);for(let U=0;U<256;U+=8){let F=H.createLinearGradient(U,0,U+8,0);F.addColorStop(0,"rgba(255,255,255,0.18)"),F.addColorStop(0.5,"rgba(0,0,0,0.12)"),F.addColorStop(1,"rgba(255,255,255,0.18)"),H.fillStyle=F,H.fillRect(U,0,8,256)}let G=H.createLinearGradient(0,256,0,0);G.addColorStop(0,"rgba(90,80,60,0.35)"),G.addColorStop(0.3,"rgba(90,80,60,0)"),H.fillStyle=G,H.fillRect(0,0,256,256)}),q=new q1({map:W,roughness:0.6,metalness:0.4});return{steel:$,darkSteel:J,rubber:Q,sled:Z,insulated:K,chrome:X,cable:Y,cladding:q}}var Y8=103,H$=3.6,Y7=19,U$=[-9.4,-10.4],F$=9,LQ=2,s8=1.1,kQ=2,Aq=-11,m5=7.2,a8=2.5,Tq=8.5,a1=1.6,r8=[-15,0,0],u5=[13,12,10];class V${g;m;group=new r0;carriage=new r0;arms;actuators=[];liftCables=[];lugWorld=new C;direction=new C;end=new C;constructor($,J){this.g=$;this.m=J;this.group.add(this.lattice(),this.crown(),this.backOfTower()),this.group.add(this.shipArm()),this.arms=[this.arm(1),this.arm(-1)],this.buildCarriage(),this.group.add(this.carriage)}update($,J,Q){let Z=this.g;this.carriage.position.z=Z.railTop+$;let K=[J,Q];this.arms.forEach((W,q)=>{W.rotation.z=(q===0?1:-1)*K[q]*Z.openAngle}),this.actuators.forEach((W,q)=>{let H=this.arms[q];this.lugWorld.copy(W.lug).applyEuler(H.rotation).add(H.position),this.direction.copy(this.lugWorld).sub(W.anchor).normalize(),this.end.copy(W.anchor).addScaledVector(this.direction,6),o8(W.barrel,W.anchor,this.end),this.end.copy(W.anchor).addScaledVector(this.direction,5.5),o8(W.rod,this.end,this.lugWorld)});let X=Z.height+2,Y=Z.railTop+$+kQ;for(let[W,q]of this.liftCables.entries()){let H=(W%2?1:-1)*(a8+(W<2?0:0.5));o8(q,[m5,H,X],[m5,H,Y])}}lattice(){let $=this.g,J=new G5(11,0.1,0.06),Q=$.halfWidth-s8/2,Z=$.height/F$,K=Z/LQ;for(let H=0;H<F$;H++){let G=J.tint(1),U=H*Z;for(let[F,D]of[[1,1],[1,-1],[-1,1],[-1,-1]])if(J.box([F*Q,D*Q,U+Z/2],[s8,s8,Z],G),H>0)J.box([F*Q,D*Q,U],[s8+0.36,s8+0.36,0.5],G);for(let F=0;F<4;F++){let D=F*Math.PI/2,N=[Math.cos(D),Math.sin(D),0],z=[-Math.sin(D),Math.cos(D),0],M=(R,L)=>[N[0]*Q+z[0]*R,N[1]*Q+z[1]*R,L];for(let R=0;R<LQ;R++){let L=U+R*K+(H===0&&R===0?0.6:0),I=U+(R+1)*K;if(R===0)J.ibeam(M(-Q,L+0.45),M(Q,L+0.45),0.9,0.6,N,G);else J.ibeam(M(-Q,L),M(Q,L),0.7,0.45,N,G);J.ibeam(M(-Q,L+0.5),M(Q,I-0.3),0.5,0.42,N,G,0),J.ibeam(M(Q,L+0.5),M(-Q,I-0.3),0.5,0.42,N,G,-0.18)}let V=U+(H===0?1.05:0.45),O=(F+1)*Math.PI/2;J.ibeam([N[0]*Q,N[1]*Q,V],[Math.cos(O)*Q,Math.sin(O)*Q,V],0.4,0.34,[0,0,1],G)}}for(let H=0;H<4;H++){let G=H*Math.PI/2,U=[Math.cos(G),Math.sin(G),0],F=[-Math.sin(G),Math.cos(G),0];J.ibeam([U[0]*Q-F[0]*Q,U[1]*Q-F[1]*Q,$.height-0.75],[U[0]*Q+F[0]*Q,U[1]*Q+F[1]*Q,$.height-0.75],1,0.7,U)}let X=1.9,Y=J.tint(1.12);for(let[H,G]of[[1,1],[1,-1],[-1,1],[-1,-1]])J.box([H*X,G*X,$.height/2],[0.4,0.4,$.height-1.4],Y);for(let H=3.3;H<$.height-2;H+=3.3){for(let U=0;U<4;U++){let F=U*Math.PI/2,D=[Math.cos(F),Math.sin(F),0],N=[-Math.sin(F),Math.cos(F),0];J.member([D[0]*X-N[0]*X,D[1]*X-N[1]*X,H],[D[0]*X+N[0]*X,D[1]*X+N[1]*X,H],0.22,0.3,D,Y)}let G=Math.round(H/3.3)%2?1:-1;J.member([-X,G*(X-0.6),H-3.3+0.2],[X,G*(X-0.6),H-0.1],1.1,0.18,[0,0,1],Y)}for(let H=1;H<F$;H++)J.box([0,0,H*Z+1.6],[2*X-0.1,2*X-0.1,0.16],Y);let W=new r0;W.add(J.mesh(this.m.steel));let q=new R0(new F1(2*$.halfWidth+3,2*$.halfWidth+3,1.2),this.m.cladding);return q.material=new q1({color:10131085,roughness:0.95}),q.position.z=0.35,q.receiveShadow=q.castShadow=!0,W.add(q),W}crown(){let $=this.g,J=new r0,Q=new G5(23,0.08,0.04),Z=$.height,K=$.halfWidth;Q.box([0,0,Z-0.05],[2*K,2*K,0.5]);for(let W=0;W<4;W++){let q=W*Math.PI/2,H=[Math.cos(q),Math.sin(q),0],G=[-Math.sin(q),Math.cos(q),0],U=K-0.15;Q.member([H[0]*U-G[0]*U,H[1]*U-G[1]*U,Z+1.3],[H[0]*U+G[0]*U,H[1]*U+G[1]*U,Z+1.3],0.1,0.1,[0,0,1]);for(let F=-4;F<=4;F++){let D=F/4*U;Q.box([H[0]*U+G[0]*D,H[1]*U+G[1]*D,Z+0.75],[0.1,0.1,1.1])}}let X=[];for(let W of[m5-a1,-(m5-a1)])for(let q of[-a8-0.25,a8+0.25]){X.push([W,q,Z+2]);for(let H of[-0.45,0.45])Q.box([W,q+H,Z+1.15],[2*a1+0.8,0.18,2.1]);Q.box([W,q,Z+0.45],[2*a1+1.2,1.4,0.4])}Q.ibeam([-(m5-a1),0,Z+0.85],[m5-a1,0,Z+0.85],0.8,0.6),J.add(Q.mesh(this.m.darkSteel));let Y=new i1(a1,a1,0.5,32);for(let W of X){let q=new R0(Y,this.m.steel);q.position.set(W[0],W[1],W[2]),q.castShadow=!0,J.add(q),J.add(v1([-(m5-a1),W[1],Z+2+a1],[m5-a1,W[1],Z+2+a1],0.08,this.m.cable,6))}return J.add(v1([0,0,Z+1.25],[0,0,Z+3],0.12,this.m.chrome,8)),J.add(v1([-K+0.8,-K+0.8,Z+0.2],[-K+0.8,-K+0.8,Z+4.2],0.08,this.m.steel,6)),J.add(v1([-K+0.8,-K+1.6,Z+4],[-K+0.8,-K,Z+4],0.05,this.m.steel,6)),J}backOfTower(){let $=this.g,J=new r0,Q=new R0(new F1(u5[0],u5[1],u5[2]),this.m.cladding);Q.position.set(r8[0],r8[1],u5[2]/2-0.2);let Z=new R0(new F1(u5[0]+0.6,u5[1]+0.6,0.5),this.m.darkSteel);Z.position.set(r8[0],r8[1],u5[2]-0.2+0.2);for(let q of[Q,Z])q.castShadow=q.receiveShadow=!0;J.add(Q,Z);let K=-(m5-a1)-a1;for(let q of[-a8-0.25,a8+0.25])J.add(v1([r8[0]+u5[0]/2-1.2,q,u5[2]],[K,q,$.height+2],0.08,this.m.cable,6));let X=-$.halfWidth-0.6;[[-1.2,0.42],[0,0.36],[1,0.28]].forEach(([q,H],G)=>{let U=Y8-2.2-G*1,F=U$[0]+1.1;J.add(v1([X,q,0],[X,q,U],H,this.m.insulated,14)),J.add(v1([X,q,U],[F,q,U],H,this.m.insulated,14)),J.add(v1([F,q,U],[F,U$[1]+0.8,U],H,this.m.insulated,14))});let W=new G5(31);for(let q=6;q<Y8-3;q+=8)W.member([X+0.45,-1.8,q],[X+0.45,1.6,q],0.3,0.3);return J.add(W.mesh(this.m.darkSteel)),J}shipArm(){let $=this.g,J=new G5(41,0.08,0.04),Q=2.2,Z=3,[K,X]=U$,Y=K+Y7,W=Y8+1.5,q=Y8-1.5;for(let G of[-0.9000000000000001,0.9000000000000001]){J.member([K,X+G,W-0.2],[Y,X+G,W-0.2],0.4,0.4),J.member([K,X+G,q+0.2],[Y,X+G,q+0.2],0.4,0.4);for(let U=0;U<8;U++){let F=K+U*Y7/8,D=K+(U+1)*Y7/8;J.member([F,X+G,U%2?W-0.2:q+0.2],[D,X+G,U%2?q+0.2:W-0.2],0.26,0.26),J.member([F,X+G,q+0.2],[F,X+G,W-0.2],0.24,0.24)}}J.box([(K+Y)/2,X,W+0.05],[Y7,2.1,0.15]),J.box([K,X,Y8],[1.4,1.4,5]);for(let G of[W+0.7,q-0.7])J.member([K,X,G],[K,-$.halfWidth+2.2,G],0.9,0.6),J.member([K,-$.halfWidth+2.2,G],[-$.halfWidth+0.3,-$.halfWidth+2.2,G],0.9,0.6);J.box([Y-0.8,X,Y8-0.6],[2.4,2,3.8],J.tint(1.2));let H=new r0;H.add(J.mesh(this.m.darkSteel));for(let[G,U]of[[-0.45,0.3],[0.45,0.24]])H.add(v1([K,X+G,W+0.45],[Y-2,X+G,W+0.45],U,this.m.insulated,12));return H}arm($){let J=this.g,Q=J.armLength,Z=J.armWidth,K=J.armDepth,X=-$,Y=new G5(51+$,0.08,0.05),W=Z/2-0.25,q=-0.8,H=J.mountDistance-J.halfWidth+3,G=(R)=>-K+0.3+Math.max(0,(R-H)/(Q-H))*(K-H$),U=0.3,F=14,D=(Q-0.3)/14;for(let R of[W,-W]){Y.member([0.3,R,-0.8],[Q,R,-0.8],0.5,0.6),Y.member([0.3,R,G(0.3)],[H,R,G(H)],0.5,0.6),Y.member([H,R,G(H)],[Q,R,G(Q)],0.5,0.6);for(let L=0;L<14;L++){let I=0.3+L*D,k=I+D;Y.member([I,R,-1],[I,R,G(I)+0.2],0.28,0.34,[1,0,0]),Y.member([I,R,L%2?-1:G(I)+0.2],[k,R,L%2?G(k)+0.2:-1],0.3,0.36,[0,1,0])}}for(let R=0;R<14;R++){let L=0.3+R*D,I=L+D;Y.member([L,W,G(L)+0.1],[I,-W,G(I)+0.1],0.22,0.22)}Y.box([Q-0.3,0,-H$/2],[0.6,Z-0.3,H$-0.1]),Y.box([1.5,0,-K/2],[2.4,Z-0.3,K-0.1]),Y.box([Q/2+1,0,-0.45],[Q-2,Z-0.1,0.3]),Y.box([7,$*(Z/2+0.45),-3.5],[1.4,0.9,1.2]);for(let R of[X*0.45,X*1])Y.member([2.5,R,-0.2],[Q-0.6,R,-0.2],0.14,0.2);let N=new r0;N.add(Y.mesh(this.m.steel));let z=J.mountDistance-J.halfWidth,M=new R0(new F1(3.4,0.95,0.22),this.m.sled);M.position.set(z,X*(Z/2-0.5),-0.14);let V=new R0(new F1(2.9,0.72,0.04),this.m.rubber);V.position.set(z,X*(Z/2-0.5),-0.02),N.add(M,V);for(let R of[-1.1,1.1])N.add(v1([z+R,X*(Z/2-0.5),-0.2],[z+R,X*(Z/2-0.5),-1.6],0.16,this.m.chrome,10));let O=new F1(1.8,0.3,1.4);for(let R of[z-5.5,z+5.5]){let L=new R0(O,this.m.rubber);L.position.set(R,X*(Z/2-0.07),-2.2),N.add(L)}return N.traverse((R)=>{if(R instanceof R0)R.castShadow=R.receiveShadow=!0}),N.position.set(J.halfWidth,$*(J.closedFace+Z/2),0),N}buildCarriage(){let $=this.g,J=new G5(61,0.08,0.04),Q=$.halfWidth+0.1,Z=kQ,K=Aq,X=(Z+K)/2,Y=Z-K;for(let H of[1,-1])J.box([Q+0.8,H*($.halfWidth-0.5),X],[1.6,2.6,Y]),J.box([Q+2.2,H*($.closedFace+$.armWidth/2),1.05],[3,$.armWidth+0.8,1.3]),J.box([Q+2.2,H*($.closedFace+$.armWidth/2),-$.armDepth-0.9],[3,$.armWidth+0.8,1.3]),J.box([-Q-0.7,H*($.halfWidth-0.4),X],[1.4,2,Y]),J.box([$.halfWidth-0.5,H*(Q+0.5),X],[2.6,1,Y-0.3]),J.box([-$.halfWidth+0.4,H*(Q+0.7),X],[2,1.4,Y-0.3]);let W=$.closedFace-0.2,q=Q+0.6;J.box([q,0,Z-0.9],[1.2,2*W,1.8]),J.box([q,0,K+0.8],[1.2,2*W,1.6]),J.ibeam([q,-W,K+1.6],[q,W,Z-1.8],0.6,0.5,[1,0,0],void 0,0.1),J.ibeam([q,W,K+1.6],[q,-W,Z-1.8],0.6,0.5,[1,0,0],void 0,-0.12);for(let H of[1,-1]){let G=H*(Q+0.5),U=[0,H,0],F=-$.halfWidth+1.4,D=$.halfWidth-1.8,N=(F+D)/2;for(let z of[Z-0.6,X,K+0.6])J.ibeam([F,G,z],[D,G,z],0.7,0.6,U);for(let[z,M]of[[F,N],[N,D]])J.ibeam([z,G,K+0.9],[M,G,Z-0.9],0.5,0.45,U,void 0,-0.1),J.ibeam([M,G,K+0.9],[z,G,Z-0.9],0.5,0.45,U,void 0,0.08);J.box([N,G,X],[0.7,0.8,Y-0.4]),J.box([-2,H*(Q+1.6),-3.5],[1.6,2,1.6])}this.carriage.add(J.mesh(this.m.darkSteel)),this.arms.forEach((H,G)=>{let U=G===0?1:-1;this.carriage.add(H);let F=v1([0,0,0],[0,0,1],0.42,this.m.darkSteel,14),D=v1([0,0,0],[0,0,1],0.2,this.m.chrome,12);this.carriage.add(F,D),this.actuators.push({barrel:F,rod:D,anchor:new C(-2,U*Tq,-3.5),lug:new C(7,U*($.armWidth/2+0.7),-3.5)})});for(let H=0;H<4;H++){let G=v1([0,0,0],[0,0,1],0.07,this.m.cable,6);G.castShadow=!1,this.liftCables.push(G),this.group.add(G)}this.carriage.position.z=$.railTop,this.update(0,1,1)}}function D$($,J){let Q=q$($*7+J);return C6(256,512,(Z)=>{Z.fillStyle=`rgb(${J},${J+2},${J+5})`,Z.fillRect(0,0,256,512);for(let X=0;X<$;X++){let Y=X*512/$,W=J-12+Q()*24;Z.fillStyle=`rgba(${W},${W+2},${W+4},0.5)`,Z.fillRect(0,Y,256,512/$),Z.fillStyle="rgba(70,68,64,0.5)",Z.fillRect(0,Y,256,2)}for(let X=0;X<256;X+=2)Z.fillStyle=`rgba(255,255,255,${0.06*(1+Math.sin(X/256*Math.PI*6))})`,Z.fillRect(X,0,2,512);let K=Z.createLinearGradient(0,512,0,300);K.addColorStop(0,"rgba(110,95,70,0.4)"),K.addColorStop(1,"rgba(110,95,70,0)"),Z.fillStyle=K,Z.fillRect(0,300,256,212)})}function M$($,J,Q,Z=0,K){let X=new r0,Y=new R0(new i1($,$,J,48,1,!0),Q);Y.rotation.x=Math.PI/2,Y.position.z=J/2-0.3;let W=new R0(new h8($,48,12,0,Math.PI*2,0,Math.PI/2),Q);if(W.rotation.x=Math.PI/2,W.scale.set(1,0.35,1),W.position.z=J-0.3,X.add(Y,W),K){let q=new t6($+0.08,0.14,6,48);for(let H=1;H<=Z;H++){let G=new R0(q,K);G.position.z=H/(Z+1)*J,X.add(G)}}return X.traverse((q)=>{if(q instanceof R0)q.castShadow=q.receiveShadow=!0}),X}function Pq($,J,Q,Z){let K=new r0,X=$+1.2,Y=new R0(new i1($,$,J,32,1,!0),Q);Y.rotation.z=Math.PI/2,Y.position.z=X,K.add(Y);for(let W of[1,-1]){let q=new R0(new h8($,32,12,0,Math.PI*2,0,Math.PI/2),Q);q.rotation.z=-W*(Math.PI/2),q.scale.set(1,0.4,1),q.position.set(W*J/2,0,X),K.add(q);let H=new R0(new F1(1.2,$*1.8,X),Z);H.position.set(W*J*0.3,0,X/2-0.3),K.add(H)}return K.traverse((W)=>{if(W instanceof R0)W.castShadow=W.receiveShadow=!0}),K}function TQ($,J,Q){let Z=new r0,K=D$(14,196);K.repeat.set(3,1);let X=D$(8,214);X.repeat.set(4,1);let Y=new q1({map:K,roughness:0.32,metalness:0.75,side:$6}),W=new q1({map:X,roughness:0.4,metalness:0.6,side:$6}),q=D$(6,204),H=new q1({map:q,roughness:0.38,metalness:0.7,side:$6}),G=new r0;G.position.set(-22,128,0),G.rotation.z=$.heading,Z.add(G);let U=new G5(81,0.04,0.02);U.box([0,0,-0.1],[92,58,0.6]);for(let M=0;M<4;M++){let V=M$(6.4,30,W,4,J.steel);V.position.set(-31+M*15,14,0),G.add(V);let O=M$(4.6,26,Y);O.position.set(-31+M*15,-1,0),G.add(O),U.box([-31+M*15,-1,0.8],[10.5,10.5,1.6])}for(let M=0;M<6;M++){let V=Pq(2.1,21,H,J.darkSteel);V.rotation.z=Math.PI/2,V.position.set(28+M%3*6.2,-18+Math.floor(M/3)*26,0),G.add(V)}G.add(U.mesh(new q1({color:10131085,roughness:0.95}),!1));let F=new G5(83,0.1,0.03);for(let M=0;M<3;M++)F.box([12+M*5,-20,2.5],[4,9,5]);G.add(F.mesh(J.cladding));for(let M=0;M<4;M++){let V=M$(2.6,21,H),[O,R]=Q(-30-M*7,-30);V.position.set(O,R,0),Z.add(V)}let D=new G5(87,0.08,0.04),N=[],z=[[G.position.x+6*Math.cos($.heading)+32*Math.sin($.heading),G.position.y+6*Math.sin($.heading)-32*Math.cos($.heading)],Q(-12,16),Q(-3,9.5)];for(let M=0;M+1<z.length;M++){let[V,O]=z[M],[R,L]=z[M+1],I=Math.hypot(R-V,L-O),k=(R-V)/I,A=(L-O)/I,f=Math.max(1,Math.round(I/9)),w=5.5;for(let E=0;E<=f;E++){let T=V+k*I*E/f,h=O+A*I*E/f;D.member([T,h,-0.3],[T,h,5.5],0.4,0.4),D.member([T-A*1.6,h+k*1.6,5.5],[T+A*1.6,h-k*1.6,5.5],0.35,0.45)}for(let E of[-1.1,-0.35,0.35,1.1])N.push([[V-A*E,O+k*E,6.05],[R-A*E,L+k*E,6.05]])}return Z.add(D.mesh(J.darkSteel)),N.forEach(([M,V],O)=>Z.add(v1(M,V,O%4===0?0.42:0.3,J.insulated,10))),Z}var d1=u8;function PQ($,J){return $.repeat.set(J,J),$}class N${environment;site=new r0;tower=new _6(d1);mechazilla;probe=new C;beacon=new O6(16724000,0,120,2);constructor($){this.environment=$;let J=AQ(),Q=new q1({map:PQ(C6(512,512,(G)=>G$(G,512,"#8d8a83",9000,[130,126,118],40)),30),roughness:0.95}),Z=new q1({map:PQ(C6(512,512,(G)=>G$(G,512,"#8a8a5c",12000,[110,112,70],60)),60),roughness:1}),K=(G,U)=>{let F=G.clone();return F.polygonOffset=!0,F.polygonOffsetFactor=-U,F.polygonOffsetUnits=-4*U,F},X=this.tower.u,Y=40000,W=new R0(new p5(40000,40000),Z);W.position.set(0,0,-0.05),W.receiveShadow=!0,$.ocean.mesh.visible=!1;let q=new R0(new p5(260,220),K(Q,2));q.position.set(X[0]*20,X[1]*20+40,0.01),q.rotation.z=d1.heading,q.receiveShadow=!0,this.site.add(W,q),this.mechazilla=new V$(d1,J),this.mechazilla.group.rotation.z=d1.heading,this.mechazilla.group.add(this.beacon),this.beacon.position.set(0,0,d1.height+3.2),this.site.add(this.mechazilla.group);let H=this.tower.v;this.site.add(TQ(d1,J,(G,U)=>[G*X[0]+U*H[0],G*X[1]+U*H[1]])),$.root.position.y=d1.groundElevation,$.root.add(this.site)}configure($){}update($,J){this.mechazilla.update($.carriage??0,$.arm_a??1,$.arm_b??1),this.beacon.intensity=Math.sin(J*3)>0.7?400:0}anchor($){let J=this.tower.catchPoint();return this.environment.root.localToWorld($.set(J[0],J[1],d1.mountTop))}floor(){return d1.groundElevation+2}surfaceAt($){let J=this.environment.root.worldToLocal(this.probe.copy($)),[Q,Z]=this.tower.local([J.x,J.y,J.z]);if(Math.abs(Q-d1.mountDistance)<d1.mountHalfWidth&&Math.abs(Z)<d1.mountHalfWidth)return{deck:!0,y:d1.groundElevation+d1.mountTop};return{deck:!0,y:d1.groundElevation}}resetEffects(){}emitEffects($,J){}}var Iq=2,z$=1.4;function R$($,J,Q){let Z=document.createElement("canvas");Z.width=$,Z.height=J;let K=Z.getContext("2d");if(!K)throw Error("No 2D canvas");Q(K);let X=new y8(Z);return X.colorSpace=b4,X}function Sq(){let $=R$(1024,2048,(J)=>{J.fillStyle="#b9bcbf",J.fillRect(0,0,1024,2048);let Q=Math.round(E1/1.83);for(let X=0;X<Q;X++){let Y=2048-X*2048/Q,W=175+Math.random()*25;J.fillStyle=`rgba(${W},${W+2},${W+5},0.55)`,J.fillRect(0,Y-2048/Q,1024,2048/Q),J.fillStyle="rgba(60,58,55,0.45)",J.fillRect(0,Y-2,1024,3)}let Z=J.createLinearGradient(0,2048,0,0);Z.addColorStop(0,"rgba(22,18,14,0.95)"),Z.addColorStop(0.18,"rgba(40,32,24,0.75)"),Z.addColorStop(0.35,"rgba(90,70,50,0.35)"),Z.addColorStop(0.6,"rgba(120,100,80,0.12)"),Z.addColorStop(1,"rgba(120,100,80,0)"),J.fillStyle=Z,J.fillRect(0,0,1024,2048);for(let X=0;X<420;X++){let Y=Math.random()*1024,W=150+Math.random()*1100,q=J.createLinearGradient(0,2048,0,2048-W);q.addColorStop(0,`rgba(25,18,12,${0.2+Math.random()*0.35})`),q.addColorStop(1,"rgba(25,18,12,0)"),J.fillStyle=q,J.fillRect(Y,2048-W,2+Math.random()*9,W)}let K=J.createLinearGradient(0,0,0,220);K.addColorStop(0,"rgba(150,110,60,0.45)"),K.addColorStop(0.5,"rgba(80,90,140,0.25)"),K.addColorStop(1,"rgba(80,90,140,0)"),J.fillStyle=K,J.fillRect(0,0,1024,220)});return $.anisotropy=8,$}function xq(){return R$(256,256,($)=>{$.clearRect(0,0,256,256),$.strokeStyle="#9da0a2",$.lineWidth=6;for(let J=0;J<=256;J+=24)$.beginPath(),$.moveTo(J,0),$.lineTo(J,256),$.stroke(),$.beginPath(),$.moveTo(0,J),$.lineTo(256,J),$.stroke();$.lineWidth=14,$.strokeRect(0,0,256,256)})}function yq(){let $=[],J=0.22,Q=0.65,Z=1.6;for(let Y=0;Y<=20;Y++){let W=Y/20;$.push(new N0(0.22+0.43000000000000005*(1-Math.pow(1-W,1.7)),-W*1.6))}let K=new d4($,32);K.rotateX(Math.PI/2);let X=R$(256,128,(Y)=>{let W=Y.createLinearGradient(0,0,0,128);W.addColorStop(0,"#3a2e28"),W.addColorStop(0.6,"#6a5444"),W.addColorStop(1,"#a59a8a"),Y.fillStyle=W,Y.fillRect(0,0,256,128);for(let q=0;q<256;q+=3)Y.fillStyle=`rgba(0,0,0,${0.12+Math.random()*0.1})`,Y.fillRect(q,0,1,128)});return{bell:K,length:1.6,bellMat:new q1({map:X,roughness:0.5,metalness:0.8,side:$6}),innerMat:new q1({color:1709330,roughness:0.8,metalness:0.4,side:c6}),lip:new t6(0.65,0.03,6,32),lipMat:new q1({color:10130570,roughness:0.35,metalness:0.9})}}class O${group=new r0;model=new r0;engines=[];fins=[];glow=null;plumeLen=0;burnRadius=0;constructor($,{ghost:J=!1,tint:Q=new q0(1,1,1),opacity:Z=0.28}={}){$.add(this.group),this.group.add(this.model);let K=new v5({color:Q,transparent:!0,opacity:Z,depthWrite:!1}),X=(V)=>J?K:new q1(V),Y=J?K:new q1({map:Sq(),roughness:0.38,metalness:0.85}),W=X({color:2302755,roughness:0.7,metalness:0.5}),q=J?16:72,H=new i1(c0,c0,E1-1.5,q,1,!0);H.rotateX(Math.PI/2);let G=new R0(H,Y);G.position.z=1.5+(E1-1.5)/2;let U=new R0(new j8(c0,q),X({color:7301990,roughness:0.6,metalness:0.8}));U.position.z=E1;let F=new R0(new i1(c0,c0*1.02,1.5,q,1,!0),W);F.rotation.x=Math.PI/2,F.position.z=0.75;let D=new R0(new j8(c0,q),X({color:3025446,roughness:0.95,metalness:0.1,side:$6}));if(D.position.z=0.05,this.model.add(G,U,F,D),!J){for(let R of[Math.PI/4,5*Math.PI/4]){let L=new R0(new F1(0.5,0.25,E1*0.62),Y);L.position.set(Math.cos(R)*(c0+0.12),Math.sin(R)*(c0+0.12),E1*0.38),L.rotation.z=R,this.model.add(L)}let V=new R0(new F1(0.4,0.3,E1-8),Y),O=3*Math.PI/4;V.position.set(Math.cos(O)*(c0+0.1),Math.sin(O)*(c0+0.1),(E1-8)/2+4),V.rotation.z=O,this.model.add(V)}let N=yq();for(let V of s1){let O=new r0;if(O.position.set(V.position[0],V.position[1],0.1),!J){let L=new R0(N.bell,N.bellMat),I=new R0(N.bell,N.innerMat);I.scale.set(0.98,0.98,1);let k=new R0(N.lip,N.lipMat);k.position.z=-N.length,O.add(L,I,k)}let R=null;if(u1[V.ring].relight)R=new o9(-N.length/z$,J?Q:void 0,!J),R.pivot.scale.setScalar(z$),O.add(R.pivot);this.model.add(O),this.engines.push({group:O,ring:V.ring,plume:R,tangent:V.tangent})}let z=J?K:new q1({map:xq(),color:9409172,transparent:!0,alphaTest:0.4,side:$6,metalness:0.85,roughness:0.4}),M=X({color:8159106,roughness:0.45,metalness:0.9});for(let V of X6.geometry.azimuths){let O=new r0;O.position.set(Math.cos(V)*c0,Math.sin(V)*c0,K6),O.rotation.z=V;let R=new r0;if(R.position.x=z5/2+0.1,R.add(new R0(new p5(z5,4.9),z)),!J){let L=new R0(new F1(z5+0.2,0.25,0.6),M);L.position.y=2.45;let I=L.clone();I.position.y=-2.45,R.add(L,I);let k=new R0(new F1(0.6,1.4,2.2),M);k.position.x=-z5/2-0.2,R.add(k)}O.add(R),this.model.add(O),this.fins.push(R)}for(let V of X7){let O=new R0(new F1(W8-c0+0.3,1,0.8),X({color:3947582,roughness:0.5,metalness:0.9})),R=(c0+W8)/2;O.position.set(Math.cos(V)*R,Math.sin(V)*R,l5),O.rotation.z=V,this.model.add(O)}if(!J)this.model.traverse((V)=>{if(V instanceof R0)V.castShadow=!0}),this.glow=new O6(16754784,0,600,2),this.glow.position.set(0,0,-20),this.model.add(this.glow)}get plumeLength(){return this.plumeLen}get exhaustRadius(){return this.burnRadius}setComHeight(){}reset(){}update($,J,Q,Z,K){this.group.position.set($.x,$.y,$.z),this.group.quaternion.set($.qx,$.qy,$.qz,$.qw);let X=X6.mix([$.fin_x,$.fin_y,$.fin_roll]);this.fins.forEach((D,N)=>{D.rotation.x=(X[N]??0)*0.35});let Y=[$.centre_lit,$.inner_lit,$.outer_lit],W=[0,0,0],q=d0.degToRad(K.gimbal_range??15)*Iq,H=($.gimbal_roll??0)*q/3,G=Math.hypot($.vx-$.wind_x,$.vy-$.wind_y,$.vz-$.wind_z),U=0;for(let D of this.engines){let N=W[D.ring]<(Y[D.ring]??0);if(W[D.ring]+=1,u1[D.ring].gimballed){let z=$.gimbal_x*q+H*D.tangent[0],M=$.gimbal_y*q+H*D.tangent[1];D.group.rotation.set(-M,z,0)}if(D.plume)D.plume.update({thrust:N?$.thrust:0,airDensity:Z,airspeed:G,time:Q}),U=Math.max(U,D.plume.length*z$)}this.plumeLen=U;let F=($.centre_lit??0)+($.inner_lit??0);if(this.burnRadius=($.inner_lit??0)>0?u1[1].radius:F>0?u1[0].radius:0,this.glow)this.glow.intensity=F>0?900*F*(0.6+0.4*$.thrust)*(0.9+0.1*Math.random()):0}nozzle($){return this.model.localToWorld($.set(0,0,-1.6))}exhaustDir($){let J=this.engines.find((Q)=>Q.plume);return J?.plume?J.plume.direction($):$.set(0,-1,0)}thrusterPuffs(){return[]}dispose(){this.group.parent?.remove(this.group)}}var yQ=0.01,jQ=5,d5=yQ*jQ,B$=90,jq=10,_$=5,G7=[0,5,10,20,40,60],q7=_$+Math.max(...G7),E$=($,J)=>G7.flatMap((Q)=>$[J+Q]??[]),w$=0.3333333333333333,IQ=1,SQ=47,hq=new z7({length:E1,axialArea:Math.PI*c0**2,lateralArea:E1*2*c0,crossflowDrag:1.2,crossflowFactor:0.64,baseArea:Math.PI*c0**2,sideLoad:"slender-body",finArea:0,finDrop:0,finMaxDeflection:u0(20),finStallFalloff:u0(4),finDragArea:0,finInducedDrag:0,legDragArea:0,plumeShield:0.8,plumeThrustScale:0.5}),k1={FLYING:V8,CAUGHT:1,SLID:2,CRUSHED:3,STRUCK:4,MOUNT:5,GROUND:6,SET_DOWN:7,LOST:8,TIMEOUT:9};var fq=["centre_ring","inner_ring","outer_ring","throttle","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll"],bq=["carriage","arm_a","arm_b"],vq=["rel_x","rel_y","rel_z","rel_x_fine","rel_y_fine","rel_z_fine","vel_x","vel_y","vel_z","vel_x_fine","vel_y_fine","vel_z_fine","up_x","up_y","up_z","pins_x","pins_y","pins_z","gyro_x","gyro_y","gyro_z","accel_x","accel_y","accel_z","propellant","throttle","centre_lit","inner_lit","outer_lit","centre_starting","inner_starting","outer_starting","centre_starts","inner_starts","outer_starts","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll","time","min_throttle","thrust_to_weight","gravity","go","arm_a","arm_b","arm_a_rate","arm_b_rate","carriage","carriage_rate","rail_load_a","rail_load_b"],WF=vq.length*G7.length,hQ=["rel_x","rel_y","rel_z","rel_x_fine","rel_y_fine","rel_z_fine","vel_x","vel_y","vel_z","vel_x_fine","vel_y_fine","vel_z_fine","up_x","up_y","up_z","pins_x","pins_y","pins_z","spin_x","spin_y","spin_z","centre_lit","inner_lit","outer_lit","throttle","time","go","arm_a","arm_b","arm_a_rate","arm_b_rate","carriage","carriage_rate","rail_load_a","rail_load_b"],YF=hQ.length*G7.length;class fQ{triggerRadius;triggerHeight;constructor($=4,J=20){this.triggerRadius=$;this.triggerHeight=J}act($,J){let Q=(Y)=>$[hQ.indexOf(Y)]??0,Z=Math.hypot(Q("rel_x")*50,Q("rel_y")*50),K=Q("rel_z")*100,X=Q("go")>0.5&&Z<this.triggerRadius&&K>0&&K<this.triggerHeight;return[P0(-Q("carriage"),-1,1),X?1:-1,X?1:-1]}}function pq($){let J=$.start_altitude,Q=P0((J-200)/900,0,1),Z=P0((J-200)/4800,0,1);return{altitude:J,speed:Math.max(20+($.start_speed-20)*Q,0),offset:Math.max(Z*$.start_offset,Math.min($.start_offset,10)),lateral:Math.max(Z*$.start_lateral_speed,Math.min($.start_lateral_speed,1))}}var xQ=($,J)=>W$(J.dry_mass,$.propellant),gq=($,J)=>X$*R7($,J)/1.225,t8=($,J)=>U1($.pos,Y6(q6($.quat),J)),lq=($)=>X7.map((J)=>t8($,[W8*Math.cos(J),W8*Math.sin(J),l5])),mq=($)=>t8($,[0,0,l5]),p1=($,J)=>s1.reduce((Q,Z,K)=>Q+(Z.ring===J?$.lit[K]:0),0);function uq($){let J=Array.from({length:SQ},(Z,K)=>({p:t8($,[0,0,E1*K/(SQ-1)]),r:c0})),Q=X6.geometry.azimuths.map((Z)=>({p:t8($,[(c0+z5)*Math.cos(Z),(c0+z5)*Math.sin(Z),K6]),r:0}));return[...J,...Q]}class C${rng;tower;towerPilot;controlDt=d5;constructor($=new E7,J=new _6,Q=new fQ){this.rng=$;this.tower=J;this.towerPilot=Q}reset($){let J=this.rng,Q=pq($),Z=u0($.start_bearing)+J.gaussian()*0.15,K=Q.offset*(0.6+0.8*J.uniform()),X=Z+Math.PI+J.gaussian()*0.8,Y=[J.gaussian(),J.gaussian(),0],W=t1(Y)+0.000000001,q=u0($.start_tilt),H=this.tower.pinHeading+(J.uniform()<0.5?-1:1)*u0($.start_roll)*J.uniform(),G=[J.gaussian(),J.gaussian(),J.gaussian()],U=t1(G)+0.000000001,F=J.uniform()*6.283,D=J.uniform()*6.283,N=s1.map(()=>J.uniform()<$.relight_failure?1:0),z=J.uniform()<$.engine_out_chance?J.uniform()*40:-1,M=J.uniform()<$.catch_abort_chance?0:1,V=[Math.cos(q/2),Math.sin(q/2)*Y[0]/W,Math.sin(q/2)*Y[1]/W,0],O=[Math.cos(H/2),0,0,Math.sin(H/2)],R=g$($,J),L=this.tower.catchPoint();return this.place($,{pos:[L[0]+K*Math.cos(Z),L[1]+K*Math.sin(Z),Q.altitude],vel:[Q.lateral*Math.cos(X),Q.lateral*Math.sin(X),-Q.speed],quat:D7(V,O),omega:_5(G,u0($.start_spin)/U),...R,propellant:$.propellant,misalign:[u0($.thrust_misalignment)*Math.cos(F),u0($.thrust_misalignment)*Math.sin(F)],comXY:[$.com_offset*Math.cos(D),$.com_offset*Math.sin(D)],micro:l$($,J),dead:N,engineOutAt:z,go:M,bias:[J.gaussian()*u0($.gyro_bias),J.gaussian()*u0($.gyro_bias),J.gaussian()*u0($.gyro_bias),J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias]})}place($,J){let Q=Math.round($.max_ignitions),Z={t:0,pos:[...J.pos],vel:[...J.vel],quat:[...J.quat],omega:[...J.omega??[0,0,0]],propellant:J.propellant??$.propellant,throttle:0,lit:s1.map(()=>0),dead:J.dead?[...J.dead]:s1.map(()=>0),igniteTimer:[0,0,0],ignitionsLeft:u1.map((Y)=>Y.relight?Q:0),gimbal:[0,0,0],fins:X6.geometry.azimuths.map(()=>0),finCommand:[0,0,0],engineOutAt:J.engineOutAt??-1,gust:J.gust??[0,0],turb:J.turb??[0,0,0],updraft:J.updraft??0,micro:J.micro??[0,0,0],misalign:J.misalign??[0,0],comXY:J.comXY??[0,0],gpsOut:0,gpsHold:[0,0,0],specificForce:[0,0,0],slosh:[0,0,0,0,0,0,0,0],go:J.go??1,carriage:J.carriage??0,carriageRate:0,armOpen:J.armOpen?[...J.armOpen]:[1,1],armRate:[0,0],railLoad:[0,0],contact:0,outcome:k1.FLYING,bias:J.bias??[0,0,0,0,0,0],buffer:[],towerBuffer:[]};Z.gpsHold=this.relative(Z);let K=this.sense(Z,$);Z.buffer=Array.from({length:q7},()=>K.slice());let X=this.towerSense(Z,$);return Z.towerBuffer=Array.from({length:q7},()=>X.slice()),Z}firstObservation($){return E$($.buffer,0)}towerObservation($,J){let Q=P0(Math.round(J.tower_latency/d5),0,_$-1);return E$($.towerBuffer,Q)}outcome($){return $.outcome}step($,J,Q){let Z=this.towerPilot.act(this.towerObservation($,Q),Q),K=this.decode(J,Q);this.engineLogic($,K,Q,d5),this.towerLogic($,Z,Q,d5),p$($,Q,d5,this.rng);for(let Y=0;Y<jQ;Y++)this.physicsStep($,K,Q);if($.gpsOut>0){if(this.rng.uniform()<0.5*d5)$.gpsOut=0}else if(this.rng.uniform()<Q.gps_dropout*d5)$.gpsOut=1;if(!$.gpsOut)$.gpsHold=this.relative($);$.outcome=this.judge($,Q),$.buffer.unshift(this.sense($,Q).map((Y)=>Number.isFinite(Y)?Y:0)),$.buffer.length=q7,$.towerBuffer.unshift(this.towerSense($,Q)),$.towerBuffer.length=q7;let X=P0(Math.round(Q.sensor_latency/d5),0,_$-1);return E$($.buffer,X)}frameOf($,J,Q,Z,K){let X=this.windAt($,J),Y=p1($,0)+p1($,1)+p1($,2),W=u0(J.gimbal_range);return{x:$.pos[0],y:$.pos[1],z:$.pos[2],qw:$.quat[0],qx:$.quat[1],qy:$.quat[2],qz:$.quat[3],vx:$.vel[0],vy:$.vel[1],vz:$.vel[2],thrust:Y>0?$.throttle:0,engine_on:Y>0?1:0,starting:$.igniteTimer.some((q)=>q>0)?1:0,gimbal_x:$.gimbal[0]/W,gimbal_y:$.gimbal[1]/W,gimbal_roll:$.gimbal[2]/(w$*W),fin_x:$.finCommand[0],fin_y:$.finCommand[1],fin_roll:$.finCommand[2],rcs_x:0,rcs_y:0,rcs_z:0,fuel:$.propellant/Math.max(J.propellant,1),wind_x:X[0],wind_y:X[1],wind_z:X[2],contacts:$.contact>0?2:0,value:Z,confidence:K,t:$.t,outcome:$.outcome,gps_out:$.gpsOut,centre_lit:p1($,0),inner_lit:p1($,1),outer_lit:p1($,2),go:$.go,carriage:$.carriage,arm_a:$.armOpen[0],arm_b:$.armOpen[1],com_z:xQ($,J),ended:$.outcome!==k1.FLYING,index:Math.round($.t/d5)}}arms($){return this.tower.arms(this.armState($))}windAt($,J){let Q=t8($,[0,0,E1/2]),Z=v$(Q[2],$.t,$,J),K=1-J.tower_wake*this.tower.wakeShadow(Q,u0(J.wind_direction));return[Z[0]*K,Z[1]*K,Z[2]]}decode($,J){let Q=fq.map((Y,W)=>P0(($[W]??0)+J.actuator_noise*this.rng.gaussian(),-1,1)),Z=J.min_throttle,K=u0(J.gimbal_range),X=[Q[7],Q[8],Q[9]];return{rings:[Q[0],Q[1],Q[2]],throttle:Z+(1-Z)*(Q[3]+1)/2,gimbal:[Q[4]*K,Q[5]*K,Q[6]*w$*K],fins:X6.mix(X),finCommand:X}}engineLogic($,J,Q,Z){let K=$.specificForce[2]>=Q.ullage_min;if(u1.forEach((X,Y)=>{let W=p1($,Y)>0,q=$.igniteTimer[Y]>0;if(X.relight&&J.rings[Y]>0.3&&!W&&!q&&$.ignitionsLeft[Y]>0&&$.propellant>0&&$.contact===0){if($.ignitionsLeft[Y]-=1,K)$.igniteTimer[Y]=Q.ignition_delay}let G=$.igniteTimer[Y],U=G>0&&G-Z<=0.0001;if(G=U?0:Math.max(G-Z,0),$.igniteTimer[Y]=G,U){if(p1($,0)+p1($,1)+p1($,2)===0)$.throttle=Q.min_throttle;s1.forEach((F,D)=>{if(F.ring===Y&&!$.dead[D])$.lit[D]=1})}if(W&&J.rings[Y]<-0.3)s1.forEach((F,D)=>F.ring===Y&&($.lit[D]=0))}),$.engineOutAt>=0&&$.t>=$.engineOutAt){let X=s1.map((Y,W)=>W).filter((Y)=>$.lit[Y]);if(X.length>0){let Y=X[Math.min(Math.floor(this.rng.uniform()*X.length),X.length-1)];$.lit[Y]=0,$.dead[Y]=1,$.engineOutAt=-1}}if($.propellant<=0||$.contact>0)$.lit=$.lit.map(()=>0)}towerLogic($,J,Q,Z){let K=bq.map((G,U)=>P0((J[U]??0)+Q.tower_actuator_noise*this.rng.gaussian(),-1,1)),[X,Y]=this.tower.g.carriageRange,W=P0($.carriage+K[0]*Q.carriage_speed*Z,X,Y);$.carriageRate=(W-$.carriage)/Z,$.carriage=W;let q=J4(q6($.quat),2),H=[$.armOpen[0],$.armOpen[1]];[0,1].forEach((G)=>{let U=$.go>0?-K[G+1]:1,F=Z/Q.arm_close_time,D=P0($.armOpen[G]+U*F,this.tower.minOpen,1),N=this.tower.bodyStall($.pos,q,G,$.carriage,1);$.armOpen[G]=Math.max(D,Math.min(N,$.armOpen[G]+F))}),$.armRate=[($.armOpen[0]-H[0])/Z,($.armOpen[1]-H[1])/Z]}armState($){return{carriage:$.carriage,open:$.armOpen}}physicsStep($,J,Q){let Z=yQ,K=Q.dry_mass+$.propellant,X=xQ($,Q),Y=EQ(Q.dry_mass,$.propellant),W=q6($.quat),q=Q.gravity,[H,G]=$.comXY;$.throttle+=(J.throttle-$.throttle)*(1-Math.exp(-Z/Q.throttle_lag));let U=u0(Q.gimbal_rate)*Z;$.gimbal=$.gimbal.map((i,X0)=>i+P0(J.gimbal[X0]-i,-U,U)),$.fins=$.fins.map((i,X0)=>i+(J.fins[X0]-i)*(1-Math.exp(-Z*Q.fin_rate))),$.finCommand=J.finCommand;let F=[0,0,-K*q],D=[0,0,0],N=1+Q.thrust_noise*this.rng.gaussian(),z=($.propellant>0?1:0)*N*wQ($.throttle,gq($.pos[2],Q),Q.max_thrust),M=0,V=0;s1.forEach((i,X0)=>{if(!$.lit[X0])return;let V0=i.gimballed?Math.tan($.gimbal[2]):0,d=i.gimballed?[Math.tan($.gimbal[0])+V0*i.tangent[0]+$.misalign[0],Math.tan($.gimbal[1])+V0*i.tangent[1]+$.misalign[1],1]:[$.misalign[0],$.misalign[1],1],$0=_5(d,z/t1(d));F=U1(F,Y6(W,$0)),D=U1(D,n1([i.position[0]-H,i.position[1]-G,-X],$0)),M+=z,V+=1});let O=Math.min(V*_Q($.throttle,Q.max_thrust,Q.isp)*Z,$.propellant),R=V7(W,F7($.vel,this.windAt($,Q))),L=R7($.pos[2],Q),I=b$($.pos[2]),k=hq.loads({vAir:R,omega:$.omega,air:L,sound:I,fins:[0,0],legs:0,thrust:M,h:X,comXY:$.comXY},Q);F=U1(F,Y6(W,k.drag)),D=U1(D,k.dragTorque);let A=X6.loads({vAir:R,omega:$.omega,air:L,sound:I,deflections:$.fins,h:X,comXY:$.comXY},Q);F=U1(F,Y6(W,A.force)),D=U1(D,A.torque);let f=Math.max($.specificForce[2],0.5),w=Q.slosh_damping,E=0,T=[...$.slosh];W7($.propellant).forEach((i,X0)=>{let V0=OQ(i,f),d=V0.omega,$0=V0.share*i.mass,D0=4*X0,L0=[-(d*d)*T[D0]-2*w*d*T[D0+2]-$.specificForce[0],-(d*d)*T[D0+1]-2*w*d*T[D0+3]-$.specificForce[1]],W0=[T[D0+2]+L0[0]*Z,T[D0+3]+L0[1]*Z],k0=[P0(T[D0]+W0[0]*Z,-0.9*c0,0.9*c0),P0(T[D0+1]+W0[1]*Z,-0.9*c0,0.9*c0)],t0=[$0*(d*d*k0[0]+2*w*d*W0[0]),$0*(d*d*k0[1]+2*w*d*W0[1]),0];F=U1(F,Y6(W,t0)),D=U1(D,n1([-H,-G,V0.height-X],t0)),[T[D0],T[D0+1],T[D0+2],T[D0+3]]=[k0[0],k0[1],W0[0],W0[1]],E+=$0}),$.slosh=T;let h=V7(W,U1(F,[0,0,K*q])),g=[h[0]/(K-E),h[1]/(K-E),h[2]/K],b=U1([0,0,-q],Y6(W,g));$.vel=U1($.vel,_5(b,Z)),$.pos=U1($.pos,_5($.vel,Z));let u=[$.omega[0]+D[0]/Y[0]*Z,$.omega[1]+D[1]/Y[1]*Z,$.omega[2]+D[2]/Y[2]*Z],c=(Y[2]-Y[0])/Y[0]*$.omega[2]*Z;$.omega=[Math.cos(c)*u[0]-Math.sin(c)*u[1],Math.sin(c)*u[0]+Math.cos(c)*u[1],u[2]];let s=D7($.quat,[0,$.omega[0],$.omega[1],$.omega[2]]),v=[$.quat[0]+0.5*s[0]*Z,$.quat[1]+0.5*s[1]*Z,$.quat[2]+0.5*s[2]*Z,$.quat[3]+0.5*s[3]*Z],K0=Math.hypot(v[0],v[1],v[2],v[3]);$.quat=[v[0]/K0,v[1]/K0,v[2]/K0,v[3]/K0],$.t=Math.round(($.t+Z)/Z)*Z,$.propellant-=O,$.specificForce=g}relative($){return F7(mq($),this.tower.catchPoint($.carriage))}sense($,J){let Q=this.rng,Z=J.rain,K=q6($.quat),Y=($.gpsOut>0?$.gpsHold:this.relative($)).map((F)=>F+J.gps_noise*(1+2*Z)*Q.gaussian()),W=$.vel.map((F)=>F+J.velocity_noise*(1+Z)*Q.gaussian()),q=()=>u0(J.attitude_noise)*Q.gaussian(),H=J.dry_mass+$.propellant,G=u0(J.gimbal_range);return[P0(Y[0]/1000,-5,5),P0(Y[1]/1000,-5,5),P0(Y[2]/3000,-5,5),P0(Y[0]/20,-3,3),P0(Y[1]/20,-3,3),P0(Y[2]/20,-3,3),W[0]/50,W[1]/50,W[2]/200,P0(W[0]/5,-3,3),P0(W[1]/5,-3,3),P0(W[2]/5,-3,3),K[0][2]+q(),K[1][2]+q(),K[2][2]+q(),K[0][0]+q(),K[1][0]+q(),K[2][0]+q(),($.omega[0]+$.bias[0])*2,($.omega[1]+$.bias[1])*2,($.omega[2]+$.bias[2])*2,($.specificForce[0]+$.bias[3])/20,($.specificForce[1]+$.bias[4])/20,($.specificForce[2]+$.bias[5])/20,$.propellant/1e5,$.throttle,p1($,0)/u1[0].count,p1($,1)/u1[1].count,p1($,2)/u1[2].count,$.igniteTimer[0]>0?1:0,$.igniteTimer[1]>0?1:0,$.igniteTimer[2]>0?1:0,Math.min($.ignitionsLeft[0],3)/3,Math.min($.ignitionsLeft[1],3)/3,Math.min($.ignitionsLeft[2],3)/3,$.gimbal[0]/G,$.gimbal[1]/G,$.gimbal[2]/(w$*G),$.finCommand[0],$.finCommand[1],$.finCommand[2],$.t/B$,J.min_throttle,13*J.max_thrust/(H*J.gravity)/10,J.gravity/10,...this.towerState($)]}towerSense($,J){let Q=this.rng,Z=q6($.quat),K=this.relative($).map((Y)=>Y+J.tower_sensor_noise*Q.gaussian()),X=$.vel.map((Y)=>Y+J.tower_sensor_noise*Q.gaussian());return[P0(K[0]/50,-5,5),P0(K[1]/50,-5,5),P0(K[2]/100,-5,5),P0(K[0]/5,-3,3),P0(K[1]/5,-3,3),P0(K[2]/5,-3,3),X[0]/50,X[1]/50,X[2]/200,P0(X[0]/5,-3,3),P0(X[1]/5,-3,3),P0(X[2]/5,-3,3),Z[0][2],Z[1][2],Z[2][2],Z[0][0],Z[1][0],Z[2][0],$.omega[0]*2,$.omega[1]*2,$.omega[2]*2,p1($,0)/u1[0].count,p1($,1)/u1[1].count,p1($,2)/u1[2].count,$.throttle,$.t/B$,...this.towerState($)]}towerState($){return[$.go,$.armOpen[0],$.armOpen[1],$.armRate[0],$.armRate[1],$.carriage/10,$.carriageRate,$.railLoad[0],$.railLoad[1]]}judge($,J){let Q=q6($.quat),Z=Math.acos(P0(J4(Q,2)[2],-1,1)),K=this.relative($),X=this.arms($),Y=uq($),W=k1.FLYING;if($.t>=B$-0.001)W=k1.TIMEOUT;if(Math.hypot(K[0],K[1])>12000||K[2]>12000||Z>1.2||t1($.omega)>jq)W=k1.LOST;if(![...$.pos,...$.vel,...$.quat,...$.omega,...$.slosh].every(Number.isFinite))return k1.LOST;for(let U of Y){let F=this.tower.terrainAt(U);if(F==="air")continue;let D=t1($.vel)<=J.set_down_speed&&Z<=u0(10)&&this.tower.atAbortSite(U.p);W=F==="mount"?k1.MOUNT:D?k1.SET_DOWN:k1.GROUND;break}let q=lq($);if(Y.some((U)=>this.tower.touchesTower(U)||X.poses.some((F)=>this.tower.touchesArm({p:U.p,r:Math.max(U.r-this.tower.g.bumperTravel,0)},F,X.railTop)))||q.some((U)=>this.tower.touchesTower({p:U,r:0})||X.poses.some((F)=>this.tower.touchesArm({p:U,r:0},F,X.railTop-IQ))))W=k1.STRUCK;let G=q.map((U)=>U[2]<=X.railTop&&U[2]>X.railTop-IQ&&X.poses.some((F)=>this.tower.overRail(U,F)));if(G.some(Boolean)){$.contact=1,$.lit=$.lit.map(()=>0);let U=-$.vel[2],F=Math.hypot($.vel[0],$.vel[1]),D=J4(Q,2),N=[0,1].every((M)=>$.armOpen[M]<=this.tower.bodyStall($.pos,D,M,$.carriage,1)+0.02),z=U<=J.catch_sink_speed&&F<=J.catch_drift_speed&&Z<=u0(J.catch_tilt)&&t1($.omega)<=u0(J.catch_rate);if(U>J.pin_crush_speed)W=k1.CRUSHED;else W=G.every(Boolean)&&z&&N?k1.CAUGHT:k1.SLID}return W}}var bQ=[{name:"gravity",group:"planet",unit:"m/s²",nominal:9.81,easy:9.81,lo:9.81,hi:9.81,help:"Surface gravity: Earth's, fixed (§7)",train:[9.81,9.81]},{name:"air_density",group:"planet",unit:"kg/m³",nominal:1.18,easy:1.18,lo:1.13,hi:1.27,help:"Air density at the ground: Starbase from a humid 35 °C day to a 5 °C morning (§7)",train:[1.13,1.27]},{name:"scale_height",group:"planet",unit:"m",nominal:8650,easy:8650,lo:8100,hi:9000,help:"How fast the air thins with altitude: R T / g from 5 to 35 °C (§7)",train:[8100,9000]},{name:"wind_speed",group:"wind",unit:"m/s",nominal:5,easy:2,lo:0,hi:15,help:"Mean wind 10 m above the ground: the onshore sea breeze (§7)",train:[0,12]},{name:"wind_direction",group:"wind",unit:"deg",nominal:135,easy:135,lo:0,hi:360,help:"Where the wind blows towards, from east anticlockwise: 135 is from the south-east (§7)",train:[0,360]},{name:"wind_shear",group:"wind",unit:"-",nominal:0.14,easy:0.14,lo:0.08,hi:0.3,help:"Power-law exponent: how much stronger wind gets aloft",train:[0.08,0.3]},{name:"wind_veer",group:"wind",unit:"deg/km",nominal:0,easy:0,lo:-40,hi:40,help:"How much the wind direction turns per km of altitude",train:[-40,40]},{name:"gust_strength",group:"wind",unit:"m/s",nominal:1,easy:0.5,lo:0,hi:6,help:"Spread of slow horizontal gusts",train:[0,3]},{name:"gust_timescale",group:"wind",unit:"s",nominal:3,easy:3,lo:1,hi:8,help:"How long a gust lasts",train:[1,8]},{name:"turbulence",group:"wind",unit:"m/s",nominal:0.3,easy:0,lo:0,hi:2,help:"Fast, small 3D buffeting, more in the tower's wake",train:[0,1]},{name:"updraft",group:"wind",unit:"m/s",nominal:0,easy:0,lo:0,hi:2,help:"Spread of slow vertical air currents",train:[0,1]},{name:"microburst_chance",group:"wind",unit:"-",nominal:0,easy:0,lo:0,hi:0.1,help:"Chance of a violent downdraft: catches are not attempted in storms (§7)",train:[0,0]},{name:"microburst_strength",group:"wind",unit:"m/s",nominal:12,easy:12,lo:6,hi:20,help:"Downdraft speed at the core of a microburst",train:[6,20]},{name:"rain",group:"weather",unit:"0-1",nominal:0,easy:0,lo:0,hi:1,help:"Noisier sensors",train:[0,1]},{name:"dry_mass",group:"booster",unit:"kg",nominal:266000,easy:266000,lo:245000,hi:285000,help:"Empty booster after the hot-stage ring is jettisoned (§2)",train:[245000,285000]},{name:"propellant",group:"booster",unit:"kg",nominal:75000,easy:110000,lo:55000,hi:110000,help:"Landing propellant at the start, estimated from the landing burn's Δv (§2)",train:[55000,110000]},{name:"com_offset",group:"booster",unit:"m",nominal:0.05,easy:0,lo:0,hi:0.15,help:"Sideways offset of the centre of mass",train:[0,0.15]},{name:"slosh_damping",group:"booster",unit:"-",nominal:0.05,easy:0.1,lo:0.02,hi:0.12,help:"Damping ratio of slosh: tank baffles, unpublished (§2)",train:[0.02,0.12]},{name:"drag_coefficient",group:"booster",unit:"-",nominal:1,easy:1,lo:0.8,hi:1.25,help:"Body drag coefficient falling engines first, fitted to the landing-burn speed (§4)",train:[0.8,1.25]},{name:"max_thrust",group:"engine",unit:"N",nominal:2256000,easy:2256000,lo:2150000,hi:2300000,help:"Sea-level thrust of one Raptor 2, 230 tf (§3)",train:[2150000,2300000]},{name:"isp",group:"engine",unit:"s",nominal:327,easy:327,lo:320,hi:335,help:"Sea-level specific impulse of Raptor 2 (§3)",train:[320,335]},{name:"min_throttle",group:"engine",unit:"-",nominal:0.4,easy:0.4,lo:0.4,hi:0.5,help:"Lowest throttle: three engines at 40% about hold the empty booster (§3)",train:[0.4,0.5]},{name:"throttle_lag",group:"engine",unit:"s",nominal:0.3,easy:0.2,lo:0.2,hi:0.6,help:"Time constant of throttle response (§3, estimated)",train:[0.2,0.45]},{name:"gimbal_range",group:"engine",unit:"deg",nominal:15,easy:15,lo:12,hi:15,help:"Largest deflection of a gimballed engine (§3)",train:[12,15]},{name:"gimbal_rate",group:"engine",unit:"deg/s",nominal:20,easy:25,lo:10,hi:25,help:"How fast the gimballed engines swivel (§3, estimated)",train:[15,25]},{name:"thrust_misalignment",group:"engine",unit:"deg",nominal:0.1,easy:0,lo:0,hi:0.4,help:"Fixed error in where the engines point",train:[0,0.25]},{name:"ignition_delay",group:"engine",unit:"s",nominal:2,easy:1.5,lo:1.5,hi:3,help:"Time from a ring's start command to thrust (§3, estimated)",train:[1.5,2.5]},{name:"max_ignitions",group:"engine",unit:"count",nominal:2,easy:3,lo:1,hi:3,help:"Starts each ring has left for this attempt (§3)",train:[1,3]},{name:"relight_failure",group:"engine",unit:"-",nominal:0.03,easy:0,lo:0,hi:0.2,help:"Chance each engine fails to light: 1 of 13 on Flight 8 (§6)",train:[0,0.1]},{name:"engine_out_chance",group:"engine",unit:"-",nominal:0.05,easy:0,lo:0,hi:0.5,help:"Chance a lit engine shuts down during the burn (§6)",train:[0,0.1]},{name:"thrust_noise",group:"engine",unit:"-",nominal:0.01,easy:0,lo:0,hi:0.03,help:"Random thrust fluctuation",train:[0,0.03]},{name:"ullage_min",group:"engine",unit:"m/s²",nominal:0.3,easy:0,lo:0,hi:1,help:"Settling push along the stage needed to start engines: the vented-gas settling thrusters are unpublished (§3, estimated)",train:[0,1]},{name:"grid_fin_authority",group:"controls",unit:"x",nominal:1,easy:1.1,lo:0.7,hi:1.3,help:"Grid fin effectiveness (§5)",train:[0.7,1.3]},{name:"fin_rate",group:"controls",unit:"1/s",nominal:2,easy:3,lo:1,hi:3,help:"How fast the fins reach their commanded angle (§5, estimated)",train:[1,3]},{name:"fin_stall_angle",group:"controls",unit:"deg",nominal:22,easy:24,lo:18,hi:26,help:"Grid fin angle to the airflow where lift breaks down",train:[18,26]},{name:"arm_close_time",group:"tower",unit:"s",nominal:6,easy:4,lo:4,hi:10,help:"Time for an arm to swing from fully open to closed (§8, estimated)",train:[4,8]},{name:"carriage_speed",group:"tower",unit:"m/s",nominal:0.25,easy:0.4,lo:0.2,hi:0.5,help:"Fastest the carriage climbs or descends: 120 m in 7 to 9 min (§8)",train:[0.2,0.5]},{name:"tower_sensor_noise",group:"tower",unit:"m",nominal:0.05,easy:0,lo:0,hi:0.3,help:"Noise of the tower's measurement of the booster (§8, estimated)",train:[0,0.1]},{name:"tower_latency",group:"tower",unit:"s",nominal:0.1,easy:0,lo:0,hi:0.2,help:"Delay before the tower's measurements reach its computer",train:[0,0.1]},{name:"tower_actuator_noise",group:"tower",unit:"-",nominal:0.01,easy:0,lo:0,hi:0.05,help:"Noise added to every arm and carriage command",train:[0,0.02]},{name:"tower_wake",group:"tower",unit:"-",nominal:0.3,easy:0,lo:0,hi:0.6,help:"Share of the wind the tower's lattice takes away just behind it (§8, estimated)",train:[0,0.6]},{name:"rail_stiffness",group:"tower",unit:"N/m",nominal:7000000,easy:7000000,lo:3000000,hi:15000000,help:"Spring of each rail's shock absorber under a pin (Phase 2; §9, estimated)",train:[3000000,15000000]},{name:"rail_damping",group:"tower",unit:"N·s/m",nominal:1e6,easy:1e6,lo:500000,hi:2000000,help:"Damping of each rail's shock absorber (Phase 2; §9, estimated)",train:[500000,2000000]},{name:"rail_stroke",group:"tower",unit:"m",nominal:0.85,easy:0.85,lo:0.6,hi:1,help:"Travel of each rail's shock absorber (Phase 2; §9)",train:[0.6,1]},{name:"rail_friction",group:"tower",unit:"-",nominal:0.3,easy:0.3,lo:0.15,hi:0.5,help:"Friction of a pin sliding along its rail (Phase 2; §9, estimated)",train:[0.15,0.5]},{name:"bumper_stiffness",group:"tower",unit:"N/m",nominal:2000000,easy:2000000,lo:1e6,hi:4000000,help:"Spring of the bumpers where an arm meets the skin (Phase 2; §9, estimated)",train:[1e6,4000000]},{name:"catch_hold_time",group:"tower",unit:"s",nominal:3,easy:2,lo:2,hi:5,help:"Time the booster must rest on the rails to count as caught (Phase 2)",train:[2,5]},{name:"catch_abort_chance",group:"tower",unit:"-",nominal:0,easy:0,lo:0,hi:0.3,help:"Chance the catch is called off and the booster must set down at the abort site on land, as Flight 6's was (§6)",train:[0,0.3]},{name:"set_down_speed",group:"tower",unit:"m/s",nominal:5,easy:8,lo:3,hi:8,help:"Fastest touchdown at the abort site that counts as setting down under control (§6, estimated)",train:[3,8]},{name:"catch_sink_speed",group:"tower",unit:"m/s",nominal:1.5,easy:2.5,lo:1,hi:2.5,help:"Fastest sink of the catch pins onto the rails that the arms' dampers absorb (§9, estimated)",train:[1.5,2.5]},{name:"catch_drift_speed",group:"tower",unit:"m/s",nominal:1.5,easy:2,lo:1,hi:2,help:"Fastest sideways speed at contact for the pins to stay on the rails (§9, estimated)",train:[1.5,2]},{name:"catch_tilt",group:"tower",unit:"deg",nominal:3,easy:5,lo:2,hi:5,help:"Largest lean at contact (§9, estimated)",train:[3,5]},{name:"catch_rate",group:"tower",unit:"deg/s",nominal:3,easy:5,lo:2,hi:5,help:"Largest turning rate at contact (§9, estimated)",train:[3,5]},{name:"pin_crush_speed",group:"tower",unit:"m/s",nominal:4,easy:6,lo:3,hi:6,help:"Sink speed onto the rails that breaks a catch pin (§9, estimated)",train:[4,6]},{name:"start_altitude",group:"start",unit:"m",nominal:7000,easy:200,lo:3000,hi:8000,help:"Height of the booster's base at the start, about 20 s before the landing burn (§4)",train:[200,8000]},{name:"start_speed",group:"start",unit:"m/s",nominal:340,easy:20,lo:220,hi:400,help:"Descent speed at the start: about Mach 1 (§4)",train:[20,400]},{name:"start_offset",group:"start",unit:"m",nominal:1500,easy:10,lo:200,hi:3000,help:"Horizontal distance out east from the catch point (§4, §10, estimated)",train:[10,3000]},{name:"start_bearing",group:"start",unit:"deg",nominal:0,easy:0,lo:-40,hi:40,help:"Bearing of the start from the tower, from east anticlockwise: the return comes in from the east (§10)",train:[-40,40]},{name:"start_lateral_speed",group:"start",unit:"m/s",nominal:20,easy:1,lo:0,hi:60,help:"Horizontal speed at the start",train:[0,60]},{name:"start_tilt",group:"start",unit:"deg",nominal:3,easy:1,lo:0,hi:10,help:"Tilt from vertical at the start",train:[0,10]},{name:"start_spin",group:"start",unit:"deg/s",nominal:0.5,easy:0.2,lo:0,hi:3,help:"Tumble rate at the start",train:[0,3]},{name:"start_roll",group:"start",unit:"deg",nominal:10,easy:3,lo:0,hi:90,help:"Roll error at the start: how far the catch pins are turned from facing the arms",train:[0,90]},{name:"gps_noise",group:"sensors",unit:"m",nominal:0.3,easy:0.1,lo:0,hi:3,help:"Position measurement noise",train:[0,1]},{name:"velocity_noise",group:"sensors",unit:"m/s",nominal:0.1,easy:0.05,lo:0,hi:0.8,help:"Velocity measurement noise",train:[0,0.3]},{name:"attitude_noise",group:"sensors",unit:"deg",nominal:0.1,easy:0.05,lo:0,hi:1,help:"Attitude measurement noise",train:[0,0.3]},{name:"sensor_latency",group:"sensors",unit:"s",nominal:0.05,easy:0,lo:0,hi:0.2,help:"Delay before measurements reach the computer",train:[0,0.1]},{name:"gps_dropout",group:"sensors",unit:"1/s",nominal:0,easy:0,lo:0,hi:0.05,help:"Rate of losing position fixes for a few seconds",train:[0,0]},{name:"gyro_bias",group:"sensors",unit:"deg/s",nominal:0.05,easy:0,lo:0,hi:0.3,help:"Constant error of the rate gyros, different every flight",train:[0,0.1]},{name:"accel_bias",group:"sensors",unit:"m/s²",nominal:0.02,easy:0,lo:0,hi:0.2,help:"Constant error of the accelerometers, different every flight",train:[0,0.05]},{name:"actuator_noise",group:"sensors",unit:"-",nominal:0.01,easy:0,lo:0,hi:0.08,help:"Noise added to every actuator command",train:[0,0.03]}];var cq=bQ,L$=["gravity","air_density","scale_height","wind_speed","wind_direction","wind_shear","wind_veer","gust_strength","gust_timescale","turbulence","updraft","microburst_chance","microburst_strength","rain","dry_mass","propellant","com_offset","slosh_damping","drag_coefficient","max_thrust","isp","min_throttle","throttle_lag","gimbal_range","gimbal_rate","thrust_misalignment","ignition_delay","max_ignitions","relight_failure","engine_out_chance","thrust_noise","ullage_min","grid_fin_authority","fin_rate","fin_stall_angle","arm_close_time","carriage_speed","tower_sensor_noise","tower_latency","tower_actuator_noise","tower_wake","rail_stiffness","rail_damping","rail_stroke","rail_friction","bumper_stiffness","catch_hold_time","catch_abort_chance","set_down_speed","catch_sink_speed","catch_drift_speed","catch_tilt","catch_rate","pin_crush_speed","start_altitude","start_speed","start_offset","start_bearing","start_lateral_speed","start_tilt","start_spin","start_roll","gps_noise","velocity_noise","attitude_noise","sensor_latency","gps_dropout","gyro_bias","accel_bias","actuator_noise"],vQ=new B7(cq,L$);var nq=[[0.5,"Calm"],[1.6,"Light air"],[3.4,"Light breeze"],[5.5,"Gentle breeze"],[8,"Moderate breeze"],[10.8,"Fresh breeze"],[13.9,"Strong breeze"],[17.2,"Near gale"],[1/0,"Gale"]],iq=["east","north-east","north","north-west","west","south-west","south","south-east"],pQ={groups:["wind","weather","booster","engine","controls","tower","sensors","start"],openGroups:["wind","weather","tower"],titles:{rain:"Rain",air_density:"Air density",scale_height:"Atmosphere height",wind_shear:"Wind shear",wind_veer:"Wind turning with height",gust_strength:"Gusts",gust_timescale:"Gust length",turbulence:"Turbulence",updraft:"Updrafts",microburst_chance:"Microburst chance",microburst_strength:"Microburst strength",dry_mass:"Empty mass",propellant:"Propellant at start",com_offset:"Centre of mass offset",slosh_damping:"Slosh baffles",drag_coefficient:"Drag",max_thrust:"Raptor thrust",isp:"Raptor efficiency (Isp)",min_throttle:"Lowest throttle",throttle_lag:"Throttle lag",gimbal_range:"Engine gimbal",gimbal_rate:"Gimbal speed",thrust_misalignment:"Engine misalignment",ignition_delay:"Engine start time",max_ignitions:"Starts per ring",relight_failure:"Engines failing to light",engine_out_chance:"Engine out in flight",thrust_noise:"Thrust jitter",ullage_min:"Settling needed to start",grid_fin_authority:"Grid fin power",fin_rate:"Grid fin speed",fin_stall_angle:"Grid fin stall angle",arm_close_time:"Arm closing time",carriage_speed:"Carriage speed",tower_sensor_noise:"Tower tracking noise",tower_latency:"Tower delay",tower_actuator_noise:"Tower actuator noise",tower_wake:"Tower wake",rail_stiffness:"Rail springs",rail_damping:"Rail shock absorbers",rail_stroke:"Rail travel",rail_friction:"Rail friction",bumper_stiffness:"Bumper springs",catch_hold_time:"Hold to count as caught",catch_abort_chance:"Catch called off",set_down_speed:"Set down softly below",catch_sink_speed:"Sink onto the rails up to",catch_drift_speed:"Drift at contact up to",catch_tilt:"Lean at contact up to",catch_rate:"Turning at contact up to",pin_crush_speed:"Pins break above",start_altitude:"Start height",start_speed:"Start descent speed",start_offset:"Start distance out",start_bearing:"Start bearing",start_lateral_speed:"Start sideways speed",start_tilt:"Start tilt",start_spin:"Start tumble",start_roll:"Start roll error",gps_noise:"GPS noise",velocity_noise:"Velocity noise",attitude_noise:"Attitude noise",sensor_latency:"Sensor delay",gps_dropout:"GPS dropouts",gyro_bias:"Gyro bias",accel_bias:"Accelerometer bias",actuator_noise:"Actuator noise"},compasses:{wind_direction:{title:"Wind",magnitude:"wind_speed",from:!0},start_bearing:{title:"Comes from",magnitude:"start_offset",from:!1}},words:{wind_speed:nq,rain:[[0.05,"Dry"],[0.3,"Drizzle"],[0.65,"Rain"],[1/0,"Downpour"]],turbulence:[[0.05,"Smooth"],[1,"Light"],[1/0,"Moderate"]],gust_strength:[[0.05,"None"],[3,"Light"],[1/0,"Strong"]]},percent:new Set(["min_throttle","thrust_noise","actuator_noise","relight_failure","engine_out_chance","catch_abort_chance","tower_wake","tower_actuator_noise","microburst_chance"]),formats:{max_ignitions:($)=>$===1?"One start":`${$} starts`,wind_veer:($)=>Math.abs($)<0.5?"Steady":`${$>0?"↺ left":"↻ right"} ${Math.abs($).toFixed(0)}°/km`,gps_dropout:($)=>$<0.0001?"Never":`Every ~${Math.round(1/$)} s`},notes:{max_ignitions:"Starts left for each of the two rings that can relight: the 3 centre and 10 inner Raptors. Block 1's outer 20 are started from the ground and cannot relight.",catch_abort_chance:"With the catch called off (as on Flight 6) the arms stay open and the booster must set down softly at the abort site on land, 1 km east of the tower. The real aborts ditch in the Gulf, which is not simulated here."},sideOf:($)=>iq[Math.round(($%360+360)%360/45)%8]??""};var q8=($,J,Q)=>$[J]??Q,k$=new _6(u8).catchPoint(),gQ={brand:"LABQOAT / SUPER HEAVY CATCH",simulator:new C$,paramNames:L$,outcomes:[{name:"flying",banner:"",tone:"",effect:"none",tally:""},{name:"caught",banner:"BOOSTER CAUGHT",tone:"good",effect:"none",tally:"caught"},{name:"slid",banner:"SLID OFF THE ARMS",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"crushed",banner:"CATCH PIN CRUSHED",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"struck",banner:"STRUCK THE TOWER",tone:"bad",effect:"explode",tally:"exploded"},{name:"mount",banner:"HIT THE LAUNCH MOUNT",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"ground",banner:"CRASHED ON THE GROUND",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"set_down",banner:"SET DOWN AT THE ABORT SITE",tone:"warn",effect:"none",tally:"set_down"},{name:"lost",banner:"LOSS OF CONTROL",tone:"bad",effect:"explode",tally:"lost"},{name:"timeout",banner:"OUT OF TIME",tone:"bad",effect:"none",tally:""}],success:{outcome:"caught",stat:"catch_rate",attemptsDo:"are caught",itDoes:"is caught",scenarioDoes:"caught",title:"Caught",nouns:"catches"},tallies:[{key:"exploded",label:"Exploded",tone:"bad",color:"#e58f7c"},{key:"set_down",label:"Set down",tone:"warn",color:"#c9b98a"},{key:"lost",label:"Lost control",tone:"warn",color:"#e9d29a"},{key:"caught",label:"Caught",tone:"good",color:"#b5d7b4"}],attemptStart:{callout:"BOOSTER RETURN",sound:($,J)=>$.sonicBoom(J)},events:[{key:"startup",callout:"LANDING BURN STARTUP",happens:($,J)=>J.starting>0.5&&$.starting<0.5,sound:($,J)=>$.ignition(J)},{key:"thirteen",once:!0,callout:"13 ENGINES",happens:($,J)=>J.centre_lit+J.inner_lit>=12&&$.centre_lit+$.inner_lit<12},{key:"three",once:!0,callout:"CENTRE THREE",happens:($,J)=>J.inner_lit===0&&$.inner_lit>0&&J.centre_lit>0},{key:"arms",once:!0,callout:"ARMS CLOSING",happens:($,J)=>J.arm_a<0.99&&$.arm_a>=0.99},{key:"abort",once:!0,callout:"CATCH CALLED OFF",tone:"warn",happens:($,J)=>J.go<0.5&&$.index===0},{key:"cutoff",callout:"ENGINE CUTOFF",tone:"warn",happens:($,J)=>J.engine_on<0.5&&$.engine_on>0.5&&J.contacts<0.5},{key:"gps",callout:"GPS SIGNAL LOST",tone:"warn",happens:($,J)=>J.gps_out>0.5&&$.gps_out<0.5},{key:"contact",once:!0,callout:"CONTACT",happens:($,J)=>J.contacts>0.5&&$.contacts<0.5,sound:($,J,Q,Z)=>$.touchdown(Math.abs(Z.vz-Q.vz)+Math.abs(Z.vz),J)}],milestones:{kinds:VQ,book:DQ},learning:{outcomes:[{key:"caught",title:"Caught",color:"#b5d7b4"},{key:"slid",title:"Slid off",color:"#d9a066"},{key:"crushed",title:"Crushed a pin",color:"#e0b070"},{key:"struck",title:"Struck the tower",color:"#e58f7c"},{key:"mount",title:"Hit the mount",color:"#c97a6a"},{key:"ground",title:"Crashed on the ground",color:"#b86b5c"},{key:"set_down",title:"Set down at the abort site",color:"#c9b98a"},{key:"lost",title:"Lost control",color:"#c3a6dd"},{key:"timeout",title:"Out of time",color:"#a3aca4"}],metrics:[{key:"burn_height",title:"Landing burn starts",format:($)=>`${Math.round($)} m`,color:"#e9d29a",better:"about 1 km on the real catches"},{key:"contact_sink",title:"Onto the rails at",format:($)=>`${$.toFixed(2)} m/s`,color:"#e58f7c",better:"lower is gentler"},{key:"miss_across",title:"Off the middle",format:($)=>`${(100*$).toFixed(0)} cm`,color:"#8fb8d8",better:"lower is better"},{key:"propellant_left",title:"Propellant left",format:($)=>`${Math.round(100*$)}%`,color:"#7fc8c0",better:"higher is better"},{key:"flight_time",title:"Flight time",format:($)=>`${$.toFixed(1)} s`,color:"#f1f2e9",better:""},{key:"starts",title:"Engine starts",format:($)=>$.toFixed(2),color:"#c3a6dd",better:"1 is a single landing burn"}]},controls:pQ,startOnly:new Set(["propellant","max_ignitions","thrust_misalignment","com_offset","microburst_chance","relight_failure","engine_out_chance","catch_abort_chance"]),worldGroups:new Set(["weather","planet"]),hiddenScenarios:new Set,supercutScenario:"calm",supercutLandings:!1,supercutLeavesOut:new Set([k1.SLID,k1.CRUSHED]),supercutFew:{outcomes:new Set([k1.STRUCK,k1.MOUNT]),most:3},siteCameras:{site:{label:"Pad",offset:[100,-18,67],frame:150},far:{label:"Far",offset:[599,-17,42],frame:200}},createVehicle:($,J)=>new O$($,J),createSite:($)=>new N$($),look($){return{storm:e2(q8($,"wind_speed",0),q8($,"gust_strength",0),0),rain:q8($,"rain",0),wind:q8($,"wind_speed",0),waveHeight:0,sea:!1,mars:!1,timeOfDay:0.32,waves:{trains:[[0,6,0]],direction:Math.PI,crest:0}}},readout($){return{altitude:Math.max($.z+l5-k$[2]-($.carriage??0),0),distanceToTarget:Math.hypot($.x-k$[0],$.y-k$[1]),gimbalRange:15}},airDensity:($,J)=>q8(J,"air_density",1.18)*Math.exp(-Math.max($.z,0)/q8(J,"scale_height",8500)),comHeight:()=>0};async function oq(){let $=new J$(r("stage")),J=new y9($.renderer,$.scene),Q=new i9(gQ,vQ,{stage:$,environment:J,effects:new P9($.scene),exhaust:new j9($.scene),sound:new U5("sounds/"),recorder:new s9($),runs:new w7("runs"),keyboard:new h9,help:new Z$,announcer:new Q$,hud:new K$});Object.assign(window,{hoverslam:{stage:$,environment:J,...Q.debug()}}),await Q.start()}oq().catch(($)=>{let J=document.getElementById("loading");if(J)J.textContent=`Failed to load: ${$ instanceof Error?$.message:String($)}`;console.error($)});
