function x5($){if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1e4)return`${Math.round($/1000)}k`;return`${Math.round($)}`}function E5($){if($>=1e9)return`${($/1e9).toFixed(2)}B`;if($>=1e6)return`${($/1e6).toFixed(1)}M`;if($>=1000)return`${($/1000).toFixed(0)}k`;return`${$}`}function _5($){if($<60)return`${$.toFixed(0)}s`;if($<3600)return`${Math.floor($/60)}m ${String(Math.floor($%60)).padStart(2,"0")}s`;return`${Math.floor($/3600)}h ${String(Math.floor($%3600/60)).padStart(2,"0")}m`}var y5={outcome:"landed",stat:"landing_rate",attemptsDo:"land",itDoes:"lands",scenarioDoes:"lands",title:"Lands",nouns:"landings"};class VJ{scenarios;stat;trained;constructor($,J=y5.stat){this.scenarios=$;this.stat=J;this.trained=$.filter((Q)=>Q.in_training).map((Q)=>Q.key)}has($){return this.scenarios.some((J)=>J.key===$)}title($){return this.scenarios.find((J)=>J.key===$)?.title??$}stats($,J){return $.stats[J]??{}}lands($,J,Q=0){return this.rate($,J)>Q}rate($,J){return this.stats($,J)[this.stat]??0}landedIn($){return this.trained.filter((J)=>this.lands($,J)).length}trainedLandingRate($){return this.trained.reduce((J,Q)=>J+this.rate($,Q),0)/Math.max(this.trained.length,1)}}function DJ($,J,Q,Z=y5.stat){let K=[];for(let X of J(new VJ($.scenarios,Z))){let W=$.exams.findIndex((Y)=>{try{return X.reached(Y)}catch{return!1}});if(W>=0)K.push({key:X.key,kind:X.kind,title:X.title,detail:X.detail,exam:W})}return K.sort((X,W)=>X.exam-W.exam||Q.indexOf(X.kind)-Q.indexOf(W.kind))}var D1=($,J)=>[$[0]+J[0],$[1]+J[1],$[2]+J[2]],S7=($,J)=>[$[0]-J[0],$[1]-J[1],$[2]-J[2]],C5=($,J)=>[$[0]*J,$[1]*J,$[2]*J],I7=($,J)=>$[0]*J[0]+$[1]*J[1]+$[2]*J[2],s1=($,J)=>[$[1]*J[2]-$[2]*J[1],$[2]*J[0]-$[0]*J[2],$[0]*J[1]-$[1]*J[0]],$5=($)=>Math.hypot($[0],$[1],$[2]),F6=($,J)=>[I7($[0],J),I7($[1],J),I7($[2],J)],x7=($,J)=>[$[0][0]*J[0]+$[1][0]*J[1]+$[2][0]*J[2],$[0][1]*J[0]+$[1][1]*J[1]+$[2][1]*J[2],$[0][2]*J[0]+$[1][2]*J[1]+$[2][2]*J[2]],M4=($,J)=>[$[0][J],$[1][J],$[2][J]],j0=($,J,Q)=>Math.min(Math.max($,J),Q),t0=($)=>$*Math.PI/180;function V6([$,J,Q,Z]){return[[1-2*(Q*Q+Z*Z),2*(J*Q-$*Z),2*(J*Z+$*Q)],[2*(J*Q+$*Z),1-2*(J*J+Z*Z),2*(Q*Z-$*J)],[2*(J*Z-$*Q),2*(Q*Z+$*J),1-2*(J*J+Q*Q)]]}function y7($,J){let[Q,Z,K,X]=$,[W,Y,q,G]=J;return[Q*W-Z*Y-K*q-X*G,Q*Y+Z*W+K*G-X*q,Q*q-Z*G+K*W+X*Y,Q*G+Z*q-K*Y+X*W]}function N4($){let J=j0($,0,1);return J*J*(3-2*J)}var O8=($)=>1+0.6*N4(($-0.75)/0.35),h7=($)=>1-0.5*N4(($-0.75)/0.15)*(1-N4(($-1.1)/0.2));function j7($,J,Q,Z){let K=1/Q,X=Math.abs($)-J;if(X<=0)return K*$;return Math.sign($)*K*J*(0.6+0.4*Math.exp(-X/Z))*Math.max(Math.cos(X),0)}var MJ=8,fZ=($)=>1+0.5*N4(($-0.4)/0.6);class f7{body;constructor($){this.body=$}finLift($,J){return j7($,J,this.body.finMaxDeflection,this.body.finStallFalloff)}loads($,J){let Q=this.body,{vAir:Z,omega:K,air:X,sound:W,fins:Y,legs:q,thrust:G,h:H}=$,[U,F]=$.comXY,V=$5(Z)+0.000001,N=V/W,z=0.5*X*V**2,D=j0(4*-Z[2]/V,0,1),M=(Z[0]**2+Z[1]**2)/(V*V),R=J.drag_coefficient*O8(N),O=G/(z*Q.axialArea+1),w=Q.plumeShield*(1-Math.exp(-O/Q.plumeThrustScale))*D,S=R*Q.axialArea*(1-w)+Q.legDragArea*q*O8(N),k=-0.5*X*S*V*Z[2],A,f;if(Q.sideLoad!=="linear")[A,f]=this.slenderBody($,k);else{let M0=R+(Q.crossflowDrag-R)*M,c=[-0.5*X*M0*Q.lateralArea*V*Z[0],-0.5*X*M0*Q.lateralArea*V*Z[1]],Q0=Q.cpFraction??0.6,N0=(Q0+((Q.cpBroadside??0.5)-Q0)*M)*Q.length;A=[c[0],c[1],k];let _0=((Q.length-H)**3+H**3)/3,Y0=-0.5*X*M0*(Q.lateralArea/Q.length)*V*_0;f=D1(s1([-U,-F,N0-H],A),[Y0*K[0],Y0*K[1],0])}let _=[-U,-F,Q.length-H-Q.finDrop],B=D1(Z,s1(K,_)),T=$5(B)+0.000001,x=T/W,b=0.5*X*T**2,v=[-B[0],-B[1],-B[2]],m=t0(J.fin_stall_angle),d=(M0)=>M0-Math.PI*Math.floor((M0+Math.PI/2)/Math.PI),o=[this.finLift(d(Y[0]*Q.finMaxDeflection+Math.atan2(v[0],v[2])),m)*Math.sign(v[2]),this.finLift(d(Y[1]*Q.finMaxDeflection+Math.atan2(v[1],v[2])),m)*Math.sign(v[2])],g=j0(4*Math.abs(v[2])/T,0,1),K0=J.grid_fin_authority*b*Q.finArea*g*h7(x),n=b*Q.finDragArea*O8(x)*(1+Q.finInducedDrag*((o[0]*g)**2+(o[1]*g)**2)),X0=D1([o[0]*K0,o[1]*K0,0],C5(B,-n/T));return{drag:A,dragTorque:f,fins:X0,finsTorque:s1(_,X0)}}slenderBody($,J){let Q=this.body,{vAir:Z,omega:K,air:X,sound:W,h:Y}=$,[q,G]=$.comXY,H=$5(Z)+0.000001,U=Q.lateralArea/Q.length,{crossflowFactor:F,baseArea:V}=Q,N=[0,0,J],z=s1([-q,-G,0],N),D=(k,A)=>{N[0]+=A[0],N[1]+=A[1],z=D1(z,s1(k,A))},M=[-q,-G,(Z[2]<0?0:Q.length)-Y],R=D1(Z,s1(K,M)),O=Math.abs(Z[2])/H,w=-X*V*Math.abs(Z[2])*Math.sqrt((1+O)/2);D(M,[w*R[0],w*R[1],0]);let S=Q.length/MJ;for(let k=0;k<MJ;k++){let A=[-q,-G,(k+0.5)*S-Y],f=D1(Z,s1(K,A)),_=Math.hypot(f[0],f[1]),B=-0.5*X*F*Q.crossflowDrag*fZ(_/W)*U*S*_;D(A,[B*f[0],B*f[1],0])}return[N,z]}}function b7($,J){return J.air_density*Math.exp(-Math.max($,0)/J.scale_height)}function NJ($){return Math.sqrt(401.87*(288.15-0.0065*j0($,0,11000)))}function zJ($,J,Q,Z){let K=Z.wind_speed*Math.min(Math.pow(Math.max($,1)/10,Z.wind_shear),3),X=t0(Z.wind_direction+Z.wind_veer*$/1000),[W,Y,q]=Q.micro,G=j0((J-Y)/8,0,1),H=Z.microburst_strength*W*Math.sin(Math.PI*G)**2;return[K*Math.cos(X)+Q.gust[0]+Q.turb[0]+0.4*H*Math.cos(q),K*Math.sin(X)+Q.gust[1]+Q.turb[1]+0.4*H*Math.sin(q),Q.updraft+Q.turb[2]-H]}function OJ($,J,Q,Z){let K=(X,W,Y)=>{let q=Math.exp(-Q/W);return X*q+Y*Math.sqrt(1-q*q)*Z.gaussian()};$.gust=[K($.gust[0],J.gust_timescale,J.gust_strength),K($.gust[1],J.gust_timescale,J.gust_strength)],$.turb=[K($.turb[0],0.4,J.turbulence),K($.turb[1],0.4,J.turbulence),K($.turb[2],0.4,J.turbulence)],$.updraft=K($.updraft,6,J.updraft)}function RJ($,J){let Q=[J.gaussian()*$.gust_strength,J.gaussian()*$.gust_strength],Z=[J.gaussian()*$.turbulence,J.gaussian()*$.turbulence,J.gaussian()*$.turbulence],K=J.gaussian()*$.updraft;return{gust:Q,turb:Z,updraft:K}}function BJ($,J){return[J.uniform()<$.microburst_chance?1:0,3+J.uniform()*22,J.uniform()*6.283]}class v7{geometry;mixer;constructor($){this.geometry=$;if($.azimuths.length<3)throw Error("Grid fins need at least three fins to steer in pitch, yaw and roll");this.mixer=bZ($.azimuths)}get count(){return this.geometry.azimuths.length}tangent($){let J=this.geometry.azimuths[$]??0;return[-Math.sin(J),Math.cos(J),0]}mix($){return this.mixer.map((J)=>j0(J[0]*$[0]+J[1]*$[1]+J[2]*$[2],-1,1))}loads($,J){let Q=this.geometry,[Z,K]=$.comXY,X=t0(J.fin_stall_angle),W=(G)=>G-Math.PI*Math.floor((G+Math.PI/2)/Math.PI),Y=[0,0,0],q=[0,0,0];return Q.azimuths.forEach((G,H)=>{let U=[Q.radius*Math.cos(G)-Z,Q.radius*Math.sin(G)-K,Q.height-$.h],F=this.tangent(H),V=D1($.vAir,s1($.omega,U)),N=$5(V)+0.000001,z=N/$.sound,D=0.5*$.air*N**2,M=[-V[0],-V[1],-V[2]],R=M[0]*F[0]+M[1]*F[1],O=j7(W(($.deflections[H]??0)*Q.maxDeflection+Math.atan2(R,M[2])),X,Q.maxDeflection,Q.stallFalloff)*Math.sign(M[2]),w=j0(4*Math.abs(M[2])/N,0,1),S=J.grid_fin_authority*D*Q.area*w*h7(z)*O,k=D*Q.dragArea*O8(z)*(1+Q.inducedDrag*(O*w)**2),A=D1(C5(F,S),C5(V,-k/N));Y=D1(Y,A),q=D1(q,s1(U,A))}),{force:Y,torque:q}}}function bZ($){let J=$.map((W)=>[-Math.sin(W),Math.cos(W),1]),Q=[0,1,2].map((W)=>[0,1,2].map((Y)=>J.reduce((q,G)=>q+G[W]*G[Y],0))),Z=vZ(Q),K=J.map((W)=>[0,1,2].map((Y)=>W[0]*Z[0][Y]+W[1]*Z[1][Y]+W[2]*Z[2][Y])),X=[0,1,2].map((W)=>Math.max(...K.map((Y)=>Math.abs(Y[W]))));return K.map((W)=>[W[0]/X[0],W[1]/X[1],W[2]/X[2]])}function vZ($){let[J,Q,Z]=$,K=J[0]*(Q[1]*Z[2]-Q[2]*Z[1])-J[1]*(Q[0]*Z[2]-Q[2]*Z[0])+J[2]*(Q[0]*Z[1]-Q[1]*Z[0]);if(Math.abs(K)<0.000000001)throw Error("Grid fins at these azimuths cannot steer in every axis");return[[(Q[1]*Z[2]-Q[2]*Z[1])/K,(J[2]*Z[1]-J[1]*Z[2])/K,(J[1]*Q[2]-J[2]*Q[1])/K],[(Q[2]*Z[0]-Q[0]*Z[2])/K,(J[0]*Z[2]-J[2]*Z[0])/K,(J[2]*Q[0]-J[0]*Q[2])/K],[(Q[0]*Z[1]-Q[1]*Z[0])/K,(J[1]*Z[0]-J[0]*Z[1])/K,(J[0]*Q[1]-J[1]*Q[0])/K]]}class p7{specs;byName;constructor($,J){this.specs=$,this.byName=new Map($.map((Z)=>[Z.name,Z]));let Q=J.filter((Z)=>!this.byName.has(Z));if(Q.length)throw Error(`Parameter table lacks ${Q.join(", ")}`)}spec($){return this.byName.get($)}values($={}){return Object.fromEntries(this.specs.map((J)=>[J.name,$[J.name]??J.nominal]))}}class a5{blob;layout;tensors=new Map;constructor($,J){this.blob=$;this.layout=J;for(let Q of J){let Z=Q.shape.reduce((K,X)=>K*X,1);this.tensors.set(Q.name,{data:$.subarray(Q.offset,Q.offset+Z),shape:Q.shape})}}static fromBuffer($,J){return new a5(new Float32Array($),J)}static pilotParameters($){return $.filter((J)=>J.name.startsWith("actor.")).reduce((J,Q)=>J+Q.shape.reduce((Z,K)=>Z*K,1),0)}steady($=0.0001){let J=this.blob.slice(),Q=this.layout.find((Z)=>Z.name==="norm_var");if(Q){let Z=Q.shape.reduce((K,X)=>K*X,1);for(let K=Q.offset;K<Q.offset+Z;K++)if((J[K]??0)<$)J[K]=1}return new a5(J,this.layout)}act($){let J=this.tensor("norm_mean").data,Q=this.tensor("norm_var").data,Z=new Float32Array($.length);for(let q=0;q<$.length;q++)Z[q]=j0((($[q]??0)-(J[q]??0))/Math.sqrt((Q[q]??1)+0.00000001),-10,10);let K=Array.from(this.mlp("actor",Z)),X=this.mlp("critic",Z),W=X[0]??0,Y=X[1]??0;return{action:K,value:W,confidence:1/(1+Math.exp(-Y))}}tensor($){let J=this.tensors.get($);if(!J)throw Error(`Policy file lacks ${$}`);return J}mlp($,J){let Q=J;for(let Z=0;Z<3;Z++){let K=this.tensor(`${$}.${Z}.w`),X=this.tensor(`${$}.${Z}.b`),W=K.shape[0]??0,Y=K.shape[1]??0,q=new Float32Array(Y);for(let G=0;G<Y;G++)q[G]=X.data[G]??0;for(let G=0;G<W;G++){let H=Q[G]??0;if(H===0)continue;let U=G*Y;for(let F=0;F<Y;F++)q[F]=(q[F]??0)+H*(K.data[U+F]??0)}if(Z<2)for(let G=0;G<Y;G++){let H=q[G]??0;q[G]=H/(1+Math.exp(-H))}Q=q}return Q}}class g7{source;spare=null;constructor($=Math.random){this.source=$}reseed($){this.source=$}uniform(){return this.source()}gaussian(){if(this.spare!==null){let Z=this.spare;return this.spare=null,Z}let $=0;while($===0)$=this.source();let J=this.source(),Q=Math.sqrt(-2*Math.log($));return this.spare=Q*Math.sin(2*Math.PI*J),Q*Math.cos(2*Math.PI*J)}}var R8=0,wJ=["x","y","z","qw","qx","qy","qz","vx","vy","vz","thrust","engine_on","starting","gimbal_x","gimbal_y","fin_x","fin_y","rcs_x","rcs_y","rcs_z","fuel","wind_x","wind_y","wind_z","contacts","value","confidence","t","outcome","gps_out"];var EJ=["qw","qx","qy","qz"],pZ=[["x","vx"],["y","vy"],["z","vz"]],gZ=["deck_x","deck_y","deck_z","deck_roll","deck_pitch","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll"],mZ=["outcome","contacts","engine_on","starting","gps_out"];async function z4($,J){let Q=await fetch($,J);if(!Q.ok)throw Error(`Cannot load ${$}: ${Q.status}`);return Q}class m7{base;constructor($="runs"){this.base=$}async list(){try{return await(await z4(`${this.base}/runs.json`,{cache:"no-store"})).json()}catch{return[]}}async open($){let J=await(await z4(`${this.base}/${$}/index.json`,{cache:"no-store"})).json();return new _J(`${this.base}/${$}`,$,J)}}class _J{url;name;index;packed;nf;fields;flights=new Map;pending=new Map;scenarioData=new Map;starts=[];constructor($,J,Q){this.url=$;this.name=J;this.index=Q;this.packed=Q.packed??null,this.nf=this.packed?this.packed.lo.length:Q.exams[0]?.shape[3]??Q.frame_fields.length,this.fields=new Map(Q.frame_fields.slice(0,this.nf).map((K,X)=>[K,X]));let Z=wJ.filter((K)=>!this.fields.has(K));if(Z.length)throw Error(`Run ${J} does not record ${Z.join(", ")}`);if(this.packed){let K=this.packed,[X,W]=Q.exams[0]?.shape??[0,0];for(let Y=0;Y<X;Y++){let q=new Int32Array(Q.exams.length*W),G=0;for(let H=0;H<Q.exams.length;H++)for(let U=0;U<W;U++)q[H*W+U]=G,G+=(K.ends[H]?.[Y*W+U]??0)+1;this.starts.push(q)}}}get exams(){return this.index.exams}get scenarios(){return this.index.scenarios}get hz(){return this.index.frame_hz}get bestExam(){return this.index.best_exam??this.exams.length-1}exam($){let J=this.exams[$];if(!J)throw Error(`Run ${this.name} has no exam ${$}`);return J}scenario($){let J=this.scenarios[$];if(!J)throw Error(`Run ${this.name} has no scenario ${$}`);return J}hasField($){return this.fields.has($)}fileUrl($){return`${this.url}/${$}`}policyUrl($){return this.packed?`${this.url}/model.bin`:`${this.url}/${this.exam($).name}.policy.bin`}async loadScenario($){if(!this.packed)return;let J=this.scenarioData.get($);if(J){await J;return}let{lo:Q,hi:Z}=this.packed,K=this.nf,X=this.scenario($).key,W=z4(`${this.url}/training/${X}.bin`).then((Y)=>Y.arrayBuffer()).then((Y)=>{let q=new Uint16Array(Y),G=new Float32Array(q.length);for(let H=0;H<q.length;H++){let U=H%K,F=Q[U]??0;G[H]=F+((Z[U]??0)-F)*(q[H]??0)/65535}return this.scenarioData.set($,G),G});this.scenarioData.set($,W),await W}async flightsOf($){let J=this.flights.get($);if(J)return J;let Q=this.exam($),[Z,K,X,W]=Q.shape;if(this.packed){let H={exam:$,S:Z,R:K,F:X,NF:this.nf,ends:Int32Array.from(this.packed.ends[$]??[]),outcomes:Int32Array.from(this.packed.outcomes[$]??[])};return this.flights.set($,H),H}let Y=this.pending.get($);if(Y)return Y;let q=this.field("outcome"),G=z4(`${this.url}/${Q.name}.flights.bin`).then((H)=>H.arrayBuffer()).then((H)=>{let U=new Float32Array(H),F=new Int32Array(Z*K).fill(X-1),V=new Int32Array(Z*K);for(let z=0;z<Z;z++)for(let D=0;D<K;D++)for(let M=0;M<X;M++){let R=U[((z*K+D)*X+M)*W+q]??0;if(R>0){F[z*K+D]=M,V[z*K+D]=R;break}}let N={exam:$,data:U,S:Z,R:K,F:X,NF:W,ends:F,outcomes:V};return this.flights.set($,N),this.pending.delete($),N});return this.pending.set($,G),G}warmUp(){if(this.packed)return;for(let $=0;$<this.exams.length;$++)this.flightsOf($).catch(()=>{return})}endOf($,J,Q){return $.ends[J*$.R+Q]??0}outcomeOf($,J,Q){return $.outcomes[J*$.R+Q]??0}frame($,J,Q,Z,K={}){let X=this.locate($,J,Q);if(!X)return null;let[W,Y]=X,{NF:q}=$,G=this.endOf($,J,Q),H=Math.min(Math.max(Z*this.hz,0),G),U=Math.floor(H),F=Math.min(U+1,G),V=H-U,N=Y+Math.max(U-1,0)*q,z=Y+U*q,D=Y+F*q,M=Y+Math.min(U+2,G)*q,R=(n,X0)=>W[n+X0]??0,O=K;for(let[n,X0]of this.fields)O[n]=R(z,X0)+(R(D,X0)-R(z,X0))*V;let{moving:w,splined:S,quat:k}=this.smoothKeys(),A=V*V,f=A*V,_=(F-U)/this.hz,B=2*f-3*A+1,T=(f-2*A+V)*_,x=3*A-2*f,b=(f-A)*_;for(let[n,X0,M0]of w)O[n]=B*R(z,X0)+T*R(z,M0)+x*R(D,X0)+b*R(D,M0);let v=(n,X0,M0,c)=>X0+0.5*V*(M0-n+V*(2*n-5*X0+4*M0-c+V*(3*(X0-M0)+c-n)));for(let[n,X0]of S)O[n]=v(R(N,X0),R(z,X0),R(D,X0),R(M,X0));let m=(n)=>{let X0=0;for(let M0 of k)X0+=R(n,M0)*R(z,M0);return X0<0?-1:1},d=m(N),o=m(D),g=m(M),K0=0;for(let n of k){let X0=v(d*R(N,n),R(z,n),o*R(D,n),g*R(M,n));K0+=X0*X0}K0=Math.sqrt(K0)||1,EJ.forEach((n,X0)=>{let M0=k[X0]??0;O[n]=v(d*R(N,M0),R(z,M0),o*R(D,M0),g*R(M,M0))/K0});for(let n of mZ)O[n]=R(z,this.field(n));return O.index=U,O.ended=H>=G&&this.outcomeOf($,J,Q)>0,K}smooth=null;smoothKeys(){if(!this.smooth){let $=[];for(let[Q,Z]of pZ){let K=this.fields.get(Q),X=this.fields.get(Z);if(K!==void 0&&X!==void 0)$.push([Q,K,X])}let J=[];for(let Q of gZ){let Z=this.fields.get(Q);if(Z!==void 0)J.push([Q,Z])}this.smooth={moving:$,splined:J,quat:EJ.map((Q)=>this.field(Q))}}return this.smooth}series($,J,Q,Z){let K=this.endOf($,J,Q),X=new Float32Array(K+1),W=this.locate($,J,Q),Y=this.fields.get(Z);if(!W||Y===void 0)return X;let[q,G]=W;for(let H=0;H<=K;H++)X[H]=q[G+H*$.NF+Y]??0;return X}field($){let J=this.fields.get($);if(J===void 0)throw Error(`Run ${this.name} does not record ${$}`);return J}locate($,J,Q){if(!this.packed)return $.data?[$.data,(J*$.R+Q)*$.F*$.NF]:null;let Z=this.scenarioData.get(J);if(!(Z instanceof Float32Array))return null;return[Z,(this.starts[J]?.[$.exam*$.R+Q]??0)*this.nf]}}function l7($,J,Q){let Z=$.exams[J]?.totals?.flights;if(Z)return Z;let K=$.scenarios.filter((Y)=>Y.in_training).map((Y)=>Y.key),X=0,W=0;for(let Y of $.exams.slice(0,J+1)){let q=K.reduce((G,H)=>G+(Y.stats[H]?.flight_time??0),0)/Math.max(K.length,1);X+=(Y.steps-W)/Math.max(q/Q,1),W=Y.steps}return X}var r5=($)=>Math.max($-300,0)/343,f1=($)=>Math.pow(10,$/20),q1={engine:-4,crackle:-18,throb:-16,ignition:-6,windCalm:-32,windStorm:-12,rush:-14,sea:-26,seaRough:-16,rain:-20,legs:-18,touchdown:-2,rcs:-24,explosion:0,splash:-4,thunder:-8};var u7={engine_near:{file:"engine_near.mp3",trim:8},engine_far:{file:"engine_far.mp3",trim:8},engine_rumble:{file:"engine_rumble.mp3",trim:4},ignition:{file:"ignition.mp3",trim:2},sonic_boom:{file:"sonic_boom.mp3",trim:0},explosion:{file:"explosion.mp3",trim:0}};function d7($,J,Q){let Z=Math.floor($.sampleRate*J),K=$.createBuffer(1,Z,$.sampleRate),X=K.getChannelData(0),W=0,Y=0,q=0,G=0;for(let V=0;V<Z;V++){let N=Math.random()*2-1;if(Q==="brown")W=(W+0.02*N)/1.02,X[V]=W;else if(Q==="pink")Y=0.997*Y+0.029591*N,q=0.985*q+0.032534*N,G=0.95*G+0.048056*N,X[V]=Y+q+G+N*0.1848;else X[V]=N}let H=0;for(let V=0;V<Z;V++)H+=(X[V]??0)**2;let U=0.25/Math.sqrt(H/Z);for(let V=0;V<Z;V++)X[V]=(X[V]??0)*U;let F=Math.min(2048,Z>>4);for(let V=0;V<F;V++){let N=V/F;X[V]=(X[V]??0)*N,X[Z-1-V]=(X[Z-1-V]??0)*N}return K}class U5{clipBase;enabled=!1;g=null;history=[];volumes={master:1,engine:1,ambience:1,effects:1};constructor($="sounds/"){this.clipBase=$}start(){if(this.g){this.g.ctx.resume(),this.enabled=!0;return}this.enabled=!0;let $=new AudioContext,J=d7($,4,"white"),Q=d7($,4,"pink"),Z=d7($,6,"brown"),K=$.createGain();K.gain.value=this.volumes.master;let X=$.createDynamicsCompressor();X.threshold.value=-3,X.knee.value=0,X.ratio.value=20,X.attack.value=0.002,X.release.value=0.15,K.connect(X).connect($.destination);let W=(D)=>{let M=$.createGain();return M.gain.value=this.volumes[D],M.connect(K),M},Y={engine:W("engine"),ambience:W("ambience"),effects:W("effects")},q=$.createBuffer(2,$.sampleRate*2,$.sampleRate);for(let D=0;D<2;D++){let M=q.getChannelData(D);for(let R=0;R<M.length;R++)M[R]=(Math.random()*2-1)*Math.pow(1-R/M.length,4)*0.25}let G=$.createConvolver();G.buffer=q;let H=$.createGain();H.gain.value=f1(-14),G.connect(H).connect(Y.effects);let U=$.createBiquadFilter();U.type="lowpass",U.frequency.value=4000,U.connect(Y.engine);let F=$.createOscillator();F.type="sawtooth",F.frequency.value=38;let V=$.createBiquadFilter();V.type="lowpass",V.frequency.value=110;let N=$.createGain();N.gain.value=0,F.connect(V).connect(N).connect(U),F.start();let z=(D,M,R)=>{let O=$.createBufferSource();O.buffer=D,O.loop=!0,O.playbackRate.value=0.95+Math.random()*0.1;let w=O,S=[];for(let[A,f,_]of M){let B=$.createBiquadFilter();B.type=A,B.frequency.value=f,B.Q.value=_,w.connect(B),w=B,S.push(B)}let k=$.createGain();return k.gain.value=0,w.connect(k).connect(R),O.start(0,Math.random()*D.duration),{src:O,filters:S,gain:k}};this.g={ctx:$,white:J,pink:Q,brown:Z,master:K,limiter:X,buses:Y,reverb:G,engineAir:U,throb:F,throbGain:N,engine:z(Z,[["lowpass",900,0.5]],U),crackle:z(J,[["bandpass",1400,0.8]],U),wind:z(Q,[["bandpass",500,0.6]],Y.ambience),rush:z(Q,[["bandpass",900,0.9]],Y.ambience),sea:z(Z,[["lowpass",600,0.5]],Y.ambience),rain:z(J,[["highpass",3000,0.6]],Y.ambience),clips:{},real:{},streamOut:null},this.loadClips(this.g)}stop(){this.enabled=!1,this.g?.ctx.suspend()}setVolume($,J){this.volumes[$]=J;let Q=this.g;if(!Q)return;($==="master"?Q.master:Q.buses[$]).gain.setTargetAtTime(J,Q.ctx.currentTime,0.05)}recordingStream(){let $=this.g;if(!$)return null;if(!$.streamOut)$.streamOut=$.ctx.createMediaStreamDestination(),$.limiter.connect($.streamOut);return $.streamOut.stream}async loadClips($){await Promise.all(Object.entries(u7).map(async([J,Q])=>{try{let Z=await(await fetch(this.clipBase+Q.file)).arrayBuffer();$.clips[J]=await $.ctx.decodeAudioData(Z)}catch(Z){console.warn(`sound ${J} unavailable, using synthesis`,Z)}}));for(let J of["engine_near","engine_far","engine_rumble"]){let Q=$.clips[J];if(!Q)continue;let Z=$.ctx.createBufferSource();Z.buffer=Q,Z.loop=!0;let K=$.ctx.createGain();K.gain.value=0,Z.connect(K).connect($.engineAir),Z.start(0,Math.random()*Q.duration),$.real[J]={src:Z,gain:K}}}play($,J,Q=1,Z=0,K=1){let X=this.g,W=X?.clips[$];if(!X||!this.enabled||!W)return!1;let Y=X.ctx.currentTime+Z,q=X.ctx.createBufferSource();q.buffer=W,q.playbackRate.value=K;let G=X.ctx.createGain();G.gain.value=f1(J+u7[$].trim)*Q,q.connect(G).connect(X.buses.effects);let H=X.ctx.createGain();return H.gain.value=0.5,G.connect(H).connect(X.reverb),q.start(Y),!0}set($,J,Q=0.08){if(this.g)$.setTargetAtTime(J,this.g.ctx.currentTime,Q)}static distanceGain($,J){return J/Math.max($,J)}update({time:$,thrust:J,distance:Q,airspeed:Z,windSpeed:K,rain:X,waveHeight:W,sea:Y=!0,timeScale:q}){let G=this.g;if(!this.enabled||!G)return;this.history.push([$,J]);let H=$-r5(Q);while(this.history.length>2&&(this.history[1]?.[0]??1/0)<=H)this.history.shift();let U=this.history[0],F=U&&U[0]<=H?U[1]:0,V=q>0?1:0,N=U5.distanceGain(Q,60),z=20*Math.log10(0.35+0.65*F),D=F>0.01?V:0;if(G.real.engine_near||G.real.engine_far){let A=Math.min(Math.max(1-(Q-80)/500,0),1),f=f1(q1.engine+z)*N*D,_=0.92+0.1*F,B=[["engine_near",Math.sqrt(A)],["engine_far",Math.sqrt(1-A)],["engine_rumble",0.6]];for(let[T,x]of B){let b=G.real[T];if(!b)continue;this.set(b.gain.gain,f*x*f1(u7[T].trim),0.03),b.src.playbackRate.setTargetAtTime(_,G.ctx.currentTime,0.2)}this.set(G.engine.gain.gain,0),this.set(G.crackle.gain.gain,0),this.set(G.throbGain.gain,f1(q1.throb-6)*N*D)}else this.set(G.engine.gain.gain,f1(q1.engine+z)*N*D),this.set(G.crackle.gain.gain,f1(q1.crackle+z)*N*D),this.set(G.throbGain.gain,f1(q1.throb)*N*D);G.throb.frequency.setTargetAtTime(32+12*F,G.ctx.currentTime,0.2),this.set(G.engineAir.frequency,600+6000*Math.pow(N,0.7),0.2);let M=Math.min(K/25,1);this.set(G.wind.gain.gain,f1(q1.windCalm+(q1.windStorm-q1.windCalm)*M)*V,0.4);let R=G.wind.filters[0];if(R)this.set(R.frequency,350+500*M,0.4);let O=Math.min(Z/250,1);this.set(G.rush.gain.gain,O>0.05?f1(q1.rush)*O*N*V:0,0.2);let w=G.rush.filters[0];if(w)this.set(w.frequency,500+1200*O,0.2);let S=0.75+0.25*Math.sin($*0.6)*Math.sin($*0.23),k=q1.sea+(q1.seaRough-q1.sea)*Math.min(W/5,1);this.set(G.sea.gain.gain,Y?f1(k)*S*V:0,0.5),this.set(G.rain.gain.gain,X>0.02?f1(q1.rain)*Math.sqrt(X)*V:0,0.5)}burst({buffer:$,filter:J="lowpass",from:Q=2000,to:Z=200,q:K=0.7,level:X=-12,attack:W=0.005,decay:Y=1.5,wet:q=!0,gain:G=1}){let H=this.g;if(!this.enabled||!H)return;let U=H.ctx,F=U.currentTime,V=$??H.white,N=U.createBufferSource();N.buffer=V;let z=U.createBiquadFilter();z.type=J,z.Q.value=K,z.frequency.setValueAtTime(Q,F),z.frequency.exponentialRampToValueAtTime(Math.max(Z,20),F+Y);let D=U.createGain(),M=Math.max(f1(X)*G,0.0001);if(D.gain.setValueAtTime(0.0001,F),D.gain.exponentialRampToValueAtTime(M,F+W),D.gain.exponentialRampToValueAtTime(0.0001,F+Y),N.connect(z).connect(D).connect(H.buses.effects),q)D.connect(H.reverb);N.start(F,Math.random()*(V.duration-Y-0.2)),N.stop(F+Y+0.1)}tone({from:$=80,to:J=40,type:Q="sine",level:Z=-12,decay:K=0.4,delay:X=0,gain:W=1}){let Y=this.g;if(!this.enabled||!Y)return;let q=Y.ctx,G=q.currentTime+X,H=q.createOscillator();H.type=Q,H.frequency.setValueAtTime($,G),H.frequency.exponentialRampToValueAtTime(J,G+K);let U=q.createGain();U.gain.setValueAtTime(0.0001,G),U.gain.exponentialRampToValueAtTime(Math.max(f1(Z)*W,0.0001),G+0.005),U.gain.exponentialRampToValueAtTime(0.0001,G+K),H.connect(U).connect(Y.buses.effects),H.start(G),H.stop(G+K+0.05)}impact({level:$,gain:J=1,delay:Q=0,lowpass:Z=null,bandpass:K=null,q:X=0.8,decay:W=0.35}){let Y=this.g;if(!Y)return;let q=Y.ctx,G=q.currentTime+Q,H=q.createBufferSource();H.buffer=Y.white;let U=q.createBiquadFilter();U.type=K?"bandpass":"lowpass",U.frequency.value=K??Z??1000,U.Q.value=X;let F=q.createGain();F.gain.setValueAtTime(Math.max(f1($)*J,0.0001),G),F.gain.exponentialRampToValueAtTime(0.0001,G+W),H.connect(U).connect(F).connect(Y.buses.effects),F.connect(Y.reverb),H.start(G,Math.random()*2),H.stop(G+W+0.05)}ring($,J,Q=1){let Z=this.g;if(!Z)return;let K=Z.ctx,X=K.currentTime,W=K.createGain();W.gain.value=Math.max(f1(J)*Q,0.0001)/Math.sqrt($.length),W.connect(Z.buses.effects);let Y=K.createGain();Y.gain.value=0.8,W.connect(Y).connect(Z.reverb);for(let[q,G]of $){let H=K.createOscillator();H.frequency.value=q*(0.98+Math.random()*0.04);let U=K.createGain(),F=0.4+Math.random()*0.6;U.gain.setValueAtTime(0.0001,X),U.gain.exponentialRampToValueAtTime(F,X+0.004),U.gain.exponentialRampToValueAtTime(0.0001,X+G),H.connect(U).connect(W),H.start(X),H.stop(X+G+0.05)}}ignition($=200){let J=U5.distanceGain($,60);if(this.play("ignition",q1.ignition,J,r5($)))return;this.burst({buffer:this.g?.brown,from:1800,to:150,level:q1.ignition,gain:J,decay:1,attack:0.03})}legs($=100){if(r5($)>0){setTimeout(()=>this.legs(300),r5($)*1000);return}let J=U5.distanceGain($,30);this.burst({filter:"highpass",from:3000,to:1800,level:q1.legs-6,gain:J,decay:0.5,wet:!1});for(let Q=0;Q<4;Q++)this.tone({from:230+Math.random()*40,to:100,type:"triangle",level:q1.legs,gain:J,decay:0.18,delay:0.45+Q*0.07})}touchdown($=2,J=60){if(r5(J)>0){setTimeout(()=>this.touchdown($,300),r5(J)*1000);return}if(!this.enabled||!this.g)return;let Q=Math.min($/6,1),Z=U5.distanceGain(J,30),K=q1.touchdown+6*Q;[0,0.028+Math.random()*0.02,0.055+Math.random()*0.03,0.09+Math.random()*0.04].forEach((W,Y)=>{let q=Z*(Y===0?1:0.6+Math.random()*0.3);this.tone({from:70-Y*4,to:26,level:K-2,gain:q,decay:0.9,delay:W}),this.impact({level:K-4,gain:q,delay:W,lowpass:900}),this.impact({level:K-12,gain:q,delay:W,bandpass:2600,q:4,decay:0.12})}),this.ring([[61,2.4],[97,1.9],[142,1.6],[211,1.2],[287,1],[431,0.7],[613,0.55],[877,0.4],[1243,0.3]],K-8,Z),this.burst({filter:"bandpass",from:3200,to:1400,q:1.2,level:q1.legs-4,gain:Z,decay:0.7,attack:0.04})}rcs($=60){this.burst({filter:"highpass",from:4500,to:3500,level:q1.rcs,gain:U5.distanceGain($,30),decay:0.25,attack:0.01,wet:!1})}sonicBoom($=2000){this.play("sonic_boom",q1.explosion-4,Math.max(U5.distanceGain($,1500),0.4),0.3)}explosion($=150,J=1){let Q=Math.max(U5.distanceGain($,150),0.2)*J;if(this.play("explosion",q1.explosion,Q,r5($)))return;setTimeout(()=>{this.burst({buffer:this.g?.brown,from:3000,to:40,level:q1.explosion,gain:Q,decay:4,attack:0.004}),this.burst({filter:"bandpass",from:2500,to:300,q:1,level:q1.explosion-10,gain:Q,decay:1.4}),this.tone({from:60,to:25,level:q1.explosion-4,gain:Q,decay:2.2});for(let Z=0;Z<10;Z++)setTimeout(()=>this.burst({filter:"bandpass",from:1800+Math.random()*1500,to:800,q:3,level:q1.explosion-16,gain:Q,decay:0.15,wet:!1}),200+Math.random()*2500)},r5($)*1000)}splash($=150,J=1){let Q=Math.max(U5.distanceGain($,100),0.2)*J;this.burst({buffer:this.g?.pink,from:5000,to:300,level:q1.splash,gain:Q,decay:2.5,attack:0.01}),this.tone({from:70,to:30,level:q1.splash-6,gain:Q,decay:1})}thunder($=3000){setTimeout(()=>{this.burst({buffer:this.g?.brown,from:900,to:50,level:q1.thunder,decay:4.5,attack:0.25})},Math.min($/343,8)*1000)}}var _6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},C6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var x2=2;var y2=0,e6=1,K6=2,h2=0,a4=1,r4=2;var j2=5;var f2=201;var b2=205;var v2=1,p2=2,g2=3,t4=4;var m2=6,l2=7;var $8=1000;var u2=1006;var d2=1008;var J8=1016;var c2=3201;var e4="srgb";var n2="srgb";class X6{addEventListener($,J){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[$]===void 0)Q[$]=[];if(Q[$].indexOf(J)===-1)Q[$].push(J)}hasEventListener($,J){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[$]!==void 0&&Q[$].indexOf(J)!==-1}removeEventListener($,J){if(this._listeners===void 0)return;let Z=this._listeners[$];if(Z!==void 0){let K=Z.indexOf(J);if(K!==-1)Z.splice(K,1)}}dispatchEvent($){if(this._listeners===void 0)return;let Q=this._listeners[$.type];if(Q!==void 0){$.target=this;let Z=Q.slice(0);for(let K=0,X=Z.length;K<X;K++)Z[K].call(this,$);$.target=null}}}var b1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],CJ=1234567,I8=Math.PI/180,f8=180/Math.PI;function L6(){let $=Math.random()*4294967295|0,J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(b1[$&255]+b1[$>>8&255]+b1[$>>16&255]+b1[$>>24&255]+"-"+b1[J&255]+b1[J>>8&255]+"-"+b1[J>>16&15|64]+b1[J>>24&255]+"-"+b1[Q&63|128]+b1[Q>>8&255]+"-"+b1[Q>>16&255]+b1[Q>>24&255]+b1[Z&255]+b1[Z>>8&255]+b1[Z>>16&255]+b1[Z>>24&255]).toLowerCase()}function L1($,J,Q){return Math.max(J,Math.min(Q,$))}function T9($,J){return($%J+J)%J}function lZ($,J,Q,Z,K){return Z+($-J)*(K-Z)/(Q-J)}function uZ($,J,Q){if($!==J)return(Q-$)/(J-$);else return 0}function S8($,J,Q){return(1-Q)*$+Q*J}function dZ($,J,Q,Z){return S8($,J,1-Math.exp(-Q*Z))}function cZ($,J=1){return J-Math.abs(T9($,J*2)-J)}function nZ($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*(3-2*$)}function iZ($,J,Q){if($<=J)return 0;if($>=Q)return 1;return $=($-J)/(Q-J),$*$*$*($*($*6-15)+10)}function oZ($,J){return $+Math.floor(Math.random()*(J-$+1))}function sZ($,J){return $+Math.random()*(J-$)}function aZ($){return $*(0.5-Math.random())}function rZ($){if($!==void 0)CJ=$;let J=CJ+=1831565813;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}function tZ($){return $*I8}function eZ($){return $*f8}function $3($){return($&$-1)===0&&$!==0}function J3($){return Math.pow(2,Math.ceil(Math.log($)/Math.LN2))}function Q3($){return Math.pow(2,Math.floor(Math.log($)/Math.LN2))}function Z3($,J,Q,Z,K){let{cos:X,sin:W}=Math,Y=X(Q/2),q=W(Q/2),G=X((J+Z)/2),H=W((J+Z)/2),U=X((J-Z)/2),F=W((J-Z)/2),V=X((Z-J)/2),N=W((Z-J)/2);switch(K){case"XYX":$.set(Y*H,q*U,q*F,Y*G);break;case"YZY":$.set(q*F,Y*H,q*U,Y*G);break;case"ZXZ":$.set(q*U,q*F,Y*H,Y*G);break;case"XZX":$.set(Y*H,q*N,q*V,Y*G);break;case"YXY":$.set(q*V,Y*H,q*N,Y*G);break;case"ZYZ":$.set(q*N,q*V,Y*H,Y*G);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function i6($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return $/4294967295;case Uint16Array:return $/65535;case Uint8Array:return $/255;case Int32Array:return Math.max($/2147483647,-1);case Int16Array:return Math.max($/32767,-1);case Int8Array:return Math.max($/127,-1);default:throw Error("Invalid component type.")}}function u1($,J){switch(J.constructor){case Float32Array:return $;case Uint32Array:return Math.round($*4294967295);case Uint16Array:return Math.round($*65535);case Uint8Array:return Math.round($*255);case Int32Array:return Math.round($*2147483647);case Int16Array:return Math.round($*32767);case Int8Array:return Math.round($*127);default:throw Error("Invalid component type.")}}var a0={DEG2RAD:I8,RAD2DEG:f8,generateUUID:L6,clamp:L1,euclideanModulo:T9,mapLinear:lZ,inverseLerp:uZ,lerp:S8,damp:dZ,pingpong:cZ,smoothstep:nZ,smootherstep:iZ,randInt:oZ,randFloat:sZ,randFloatSpread:aZ,seededRandom:rZ,degToRad:tZ,radToDeg:eZ,isPowerOfTwo:$3,ceilPowerOfTwo:J3,floorPowerOfTwo:Q3,setQuaternionFromProperEuler:Z3,normalize:u1,denormalize:i6};class s{constructor($=0,J=0){s.prototype.isVector2=!0,this.x=$,this.y=J}get width(){return this.x}set width($){this.x=$}get height(){return this.y}set height($){this.y=$}set($,J){return this.x=$,this.y=J,this}setScalar($){return this.x=$,this.y=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y)}copy($){return this.x=$.x,this.y=$.y,this}add($){return this.x+=$.x,this.y+=$.y,this}addScalar($){return this.x+=$,this.y+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this}sub($){return this.x-=$.x,this.y-=$.y,this}subScalar($){return this.x-=$,this.y-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this}multiply($){return this.x*=$.x,this.y*=$.y,this}multiplyScalar($){return this.x*=$,this.y*=$,this}divide($){return this.x/=$.x,this.y/=$.y,this}divideScalar($){return this.multiplyScalar(1/$)}applyMatrix3($){let J=this.x,Q=this.y,Z=$.elements;return this.x=Z[0]*J+Z[3]*Q+Z[6],this.y=Z[1]*J+Z[4]*Q+Z[7],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot($){return this.x*$.x+this.y*$.y}cross($){return this.x*$.y-this.y*$.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(L1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y;return J*J+Q*Q}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this}equals($){return $.x===this.x&&$.y===this.y}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this}rotateAround($,J){let Q=Math.cos(J),Z=Math.sin(J),K=this.x-$.x,X=this.y-$.y;return this.x=K*Q-X*Z+$.x,this.y=K*Z+X*Q+$.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class d0{constructor($,J,Q,Z,K,X,W,Y,q){if(d0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],$!==void 0)this.set($,J,Q,Z,K,X,W,Y,q)}set($,J,Q,Z,K,X,W,Y,q){let G=this.elements;return G[0]=$,G[1]=Z,G[2]=W,G[3]=J,G[4]=K,G[5]=Y,G[6]=Q,G[7]=X,G[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],this}extractBasis($,J,Q){return $.setFromMatrix3Column(this,0),J.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4($){let J=$.elements;return this.set(J[0],J[4],J[8],J[1],J[5],J[9],J[2],J[6],J[10]),this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,K=this.elements,X=Q[0],W=Q[3],Y=Q[6],q=Q[1],G=Q[4],H=Q[7],U=Q[2],F=Q[5],V=Q[8],N=Z[0],z=Z[3],D=Z[6],M=Z[1],R=Z[4],O=Z[7],w=Z[2],S=Z[5],k=Z[8];return K[0]=X*N+W*M+Y*w,K[3]=X*z+W*R+Y*S,K[6]=X*D+W*O+Y*k,K[1]=q*N+G*M+H*w,K[4]=q*z+G*R+H*S,K[7]=q*D+G*O+H*k,K[2]=U*N+F*M+V*w,K[5]=U*z+F*R+V*S,K[8]=U*D+F*O+V*k,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[3]*=$,J[6]*=$,J[1]*=$,J[4]*=$,J[7]*=$,J[2]*=$,J[5]*=$,J[8]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],K=$[3],X=$[4],W=$[5],Y=$[6],q=$[7],G=$[8];return J*X*G-J*W*q-Q*K*G+Q*W*Y+Z*K*q-Z*X*Y}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],K=$[3],X=$[4],W=$[5],Y=$[6],q=$[7],G=$[8],H=G*X-W*q,U=W*Y-G*K,F=q*K-X*Y,V=J*H+Q*U+Z*F;if(V===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/V;return $[0]=H*N,$[1]=(Z*q-G*Q)*N,$[2]=(W*Q-Z*X)*N,$[3]=U*N,$[4]=(G*J-Z*Y)*N,$[5]=(Z*K-W*J)*N,$[6]=F*N,$[7]=(Q*Y-q*J)*N,$[8]=(X*J-Q*K)*N,this}transpose(){let $,J=this.elements;return $=J[1],J[1]=J[3],J[3]=$,$=J[2],J[2]=J[6],J[6]=$,$=J[5],J[5]=J[7],J[7]=$,this}getNormalMatrix($){return this.setFromMatrix4($).invert().transpose()}transposeIntoArray($){let J=this.elements;return $[0]=J[0],$[1]=J[3],$[2]=J[6],$[3]=J[1],$[4]=J[4],$[5]=J[7],$[6]=J[2],$[7]=J[5],$[8]=J[8],this}setUvTransform($,J,Q,Z,K,X,W){let Y=Math.cos(K),q=Math.sin(K);return this.set(Q*Y,Q*q,-Q*(Y*X+q*W)+X+$,-Z*q,Z*Y,-Z*(-q*X+Y*W)+W+J,0,0,1),this}scale($,J){return this.premultiply(c7.makeScale($,J)),this}rotate($){return this.premultiply(c7.makeRotation(-$)),this}translate($,J){return this.premultiply(c7.makeTranslation($,J)),this}makeTranslation($,J){if($.isVector2)this.set(1,0,$.x,0,1,$.y,0,0,1);else this.set(1,0,$,0,1,J,0,0,1);return this}makeRotation($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,Q,J,0,0,0,1),this}makeScale($,J){return this.set($,0,0,0,J,0,0,0,1),this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<9;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<9;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$}clone(){return new this.constructor().fromArray(this.elements)}}var c7=new d0;function i2($){for(let J=$.length-1;J>=0;--J)if($[J]>=65535)return!0;return!1}function b8($){return document.createElementNS("http://www.w3.org/1999/xhtml",$)}function K3(){let $=b8("canvas");return $.style.display="block",$}var LJ={};function T8($){if($ in LJ)return;LJ[$]=!0,console.warn($)}function X3($,J,Q){return new Promise(function(Z,K){function X(){switch($.clientWaitSync(J,$.SYNC_FLUSH_COMMANDS_BIT,0)){case $.WAIT_FAILED:K();break;case $.TIMEOUT_EXPIRED:setTimeout(X,Q);break;default:Z()}}setTimeout(X,Q)})}function W3($){let J=$.elements;J[2]=0.5*J[2]+0.5*J[3],J[6]=0.5*J[6]+0.5*J[7],J[10]=0.5*J[10]+0.5*J[11],J[14]=0.5*J[14]+0.5*J[15]}function Y3($){let J=$.elements;if(J[11]===-1)J[10]=-J[10]-1,J[14]=-J[14];else J[10]=-J[10],J[14]=-J[14]+1}var $1={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,J,Q){if(this.enabled===!1||J===Q||!J||!Q)return $;if(this.spaces[J].transfer==="srgb")$.r=p5($.r),$.g=p5($.g),$.b=p5($.b);if(this.spaces[J].primaries!==this.spaces[Q].primaries)$.applyMatrix3(this.spaces[J].toXYZ),$.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")$.r=a6($.r),$.g=a6($.g),$.b=a6($.b);return $},fromWorkingColorSpace:function($,J){return this.convert($,this.workingColorSpace,J)},toWorkingColorSpace:function($,J){return this.convert($,J,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,J=this.workingColorSpace){return $.fromArray(this.spaces[J].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,J,Q){return $.copy(this.spaces[J].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}};function p5($){return $<0.04045?$*0.0773993808:Math.pow($*0.9478672986+0.0521327014,2.4)}function a6($){return $<0.0031308?$*12.92:1.055*Math.pow($,0.41666)-0.055}var kJ=[0.64,0.33,0.3,0.6,0.15,0.06],AJ=[0.2126,0.7152,0.0722],TJ=[0.3127,0.329],PJ=new d0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),IJ=new d0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);$1.define({["srgb-linear"]:{primaries:kJ,whitePoint:TJ,transfer:"linear",toXYZ:PJ,fromXYZ:IJ,luminanceCoefficients:AJ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:kJ,whitePoint:TJ,transfer:"srgb",toXYZ:PJ,fromXYZ:IJ,luminanceCoefficients:AJ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var y6;class o2{static getDataURL($){if(/^data:/i.test($.src))return $.src;if(typeof HTMLCanvasElement>"u")return $.src;let J;if($ instanceof HTMLCanvasElement)J=$;else{if(y6===void 0)y6=b8("canvas");y6.width=$.width,y6.height=$.height;let Q=y6.getContext("2d");if($ instanceof ImageData)Q.putImageData($,0,0);else Q.drawImage($,0,0,$.width,$.height);J=y6}if(J.width>2048||J.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",$),J.toDataURL("image/jpeg",0.6);else return J.toDataURL("image/png")}static sRGBToLinear($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap){let J=b8("canvas");J.width=$.width,J.height=$.height;let Q=J.getContext("2d");Q.drawImage($,0,0,$.width,$.height);let Z=Q.getImageData(0,0,$.width,$.height),K=Z.data;for(let X=0;X<K.length;X++)K[X]=p5(K[X]/255)*255;return Q.putImageData(Z,0,0),J}else if($.data){let J=$.data.slice(0);for(let Q=0;Q<J.length;Q++)if(J instanceof Uint8Array||J instanceof Uint8ClampedArray)J[Q]=Math.floor(p5(J[Q]/255)*255);else J[Q]=p5(J[Q]);return{data:J,width:$.width,height:$.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),$}}var q3=0;class P9{constructor($=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q3++}),this.uuid=L6(),this.data=$,this.dataReady=!0,this.version=0}set needsUpdate($){if($===!0)this.version++}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.images[this.uuid]!==void 0)return $.images[this.uuid];let Q={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let X=0,W=Z.length;X<W;X++)if(Z[X].isDataTexture)K.push(n7(Z[X].image));else K.push(n7(Z[X]))}else K=n7(Z);Q.url=K}if(!J)$.images[this.uuid]=Q;return Q}}function n7($){if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap)return o2.getDataURL($);else if($.data)return{data:Array.from($.data),width:$.width,height:$.height,type:$.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var G3=0;class j1 extends X6{constructor($=j1.DEFAULT_IMAGE,J=j1.DEFAULT_MAPPING,Q=1001,Z=1001,K=1006,X=1008,W=1023,Y=1009,q=j1.DEFAULT_ANISOTROPY,G=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:G3++}),this.uuid=L6(),this.name="",this.source=new P9($),this.mipmaps=[],this.mapping=J,this.channel=0,this.wrapS=Q,this.wrapT=Z,this.magFilter=K,this.minFilter=X,this.anisotropy=q,this.format=W,this.internalFormat=null,this.type=Y,this.offset=new s(0,0),this.repeat=new s(1,1),this.center=new s(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new d0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=G,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image($=null){this.source.data=$}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy($){return this.name=$.name,this.source=$.source,this.mipmaps=$.mipmaps.slice(0),this.mapping=$.mapping,this.channel=$.channel,this.wrapS=$.wrapS,this.wrapT=$.wrapT,this.magFilter=$.magFilter,this.minFilter=$.minFilter,this.anisotropy=$.anisotropy,this.format=$.format,this.internalFormat=$.internalFormat,this.type=$.type,this.offset.copy($.offset),this.repeat.copy($.repeat),this.center.copy($.center),this.rotation=$.rotation,this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrix.copy($.matrix),this.generateMipmaps=$.generateMipmaps,this.premultiplyAlpha=$.premultiplyAlpha,this.flipY=$.flipY,this.unpackAlignment=$.unpackAlignment,this.colorSpace=$.colorSpace,this.userData=JSON.parse(JSON.stringify($.userData)),this.needsUpdate=!0,this}toJSON($){let J=$===void 0||typeof $==="string";if(!J&&$.textures[this.uuid]!==void 0)return $.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON($).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!J)$.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv($){if(this.mapping!==300)return $;if($.applyMatrix3(this.matrix),$.x<0||$.x>1)switch(this.wrapS){case 1000:$.x=$.x-Math.floor($.x);break;case 1001:$.x=$.x<0?0:1;break;case 1002:if(Math.abs(Math.floor($.x)%2)===1)$.x=Math.ceil($.x)-$.x;else $.x=$.x-Math.floor($.x);break}if($.y<0||$.y>1)switch(this.wrapT){case 1000:$.y=$.y-Math.floor($.y);break;case 1001:$.y=$.y<0?0:1;break;case 1002:if(Math.abs(Math.floor($.y)%2)===1)$.y=Math.ceil($.y)-$.y;else $.y=$.y-Math.floor($.y);break}if(this.flipY)$.y=1-$.y;return $}set needsUpdate($){if($===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate($){if($===!0)this.pmremVersion++}}j1.DEFAULT_IMAGE=null;j1.DEFAULT_MAPPING=300;j1.DEFAULT_ANISOTROPY=1;class J1{constructor($=0,J=0,Q=0,Z=1){J1.prototype.isVector4=!0,this.x=$,this.y=J,this.z=Q,this.w=Z}get width(){return this.z}set width($){this.z=$}get height(){return this.w}set height($){this.w=$}set($,J,Q,Z){return this.x=$,this.y=J,this.z=Q,this.w=Z,this}setScalar($){return this.x=$,this.y=$,this.z=$,this.w=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setW($){return this.w=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;case 3:this.w=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this.w=$.w!==void 0?$.w:1,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this.w+=$.w,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this.w+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this.w=$.w+J.w,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this.w+=$.w*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this.w-=$.w,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this.w-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this.w=$.w-J.w,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this.w*=$.w,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this.w*=$,this}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,K=this.w,X=$.elements;return this.x=X[0]*J+X[4]*Q+X[8]*Z+X[12]*K,this.y=X[1]*J+X[5]*Q+X[9]*Z+X[13]*K,this.z=X[2]*J+X[6]*Q+X[10]*Z+X[14]*K,this.w=X[3]*J+X[7]*Q+X[11]*Z+X[15]*K,this}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this.w/=$.w,this}divideScalar($){return this.multiplyScalar(1/$)}setAxisAngleFromQuaternion($){this.w=2*Math.acos($.w);let J=Math.sqrt(1-$.w*$.w);if(J<0.0001)this.x=1,this.y=0,this.z=0;else this.x=$.x/J,this.y=$.y/J,this.z=$.z/J;return this}setAxisAngleFromRotationMatrix($){let J,Q,Z,K,X=0.01,W=0.1,Y=$.elements,q=Y[0],G=Y[4],H=Y[8],U=Y[1],F=Y[5],V=Y[9],N=Y[2],z=Y[6],D=Y[10];if(Math.abs(G-U)<0.01&&Math.abs(H-N)<0.01&&Math.abs(V-z)<0.01){if(Math.abs(G+U)<0.1&&Math.abs(H+N)<0.1&&Math.abs(V+z)<0.1&&Math.abs(q+F+D-3)<0.1)return this.set(1,0,0,0),this;J=Math.PI;let R=(q+1)/2,O=(F+1)/2,w=(D+1)/2,S=(G+U)/4,k=(H+N)/4,A=(V+z)/4;if(R>O&&R>w)if(R<0.01)Q=0,Z=0.707106781,K=0.707106781;else Q=Math.sqrt(R),Z=S/Q,K=k/Q;else if(O>w)if(O<0.01)Q=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(O),Q=S/Z,K=A/Z;else if(w<0.01)Q=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(w),Q=k/K,Z=A/K;return this.set(Q,Z,K,J),this}let M=Math.sqrt((z-V)*(z-V)+(H-N)*(H-N)+(U-G)*(U-G));if(Math.abs(M)<0.001)M=1;return this.x=(z-V)/M,this.y=(H-N)/M,this.z=(U-G)/M,this.w=Math.acos((q+F+D-1)/2),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this.w=J[15],this}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this.w=Math.min(this.w,$.w),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this.w=Math.max(this.w,$.w),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this.w=Math.max($.w,Math.min(J.w,this.w)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this.w=Math.max($,Math.min(J,this.w)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z+this.w*$.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this.w+=($.w-this.w)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this.w=$.w+(J.w-$.w)*Q,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z&&$.w===this.w}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this.w=$[J+3],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$[J+3]=this.w,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this.w=$.getW(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s2 extends X6{constructor($=1,J=1,Q={}){super();this.isRenderTarget=!0,this.width=$,this.height=J,this.depth=1,this.scissor=new J1(0,0,$,J),this.scissorTest=!1,this.viewport=new J1(0,0,$,J);let Z={width:$,height:J,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let K=new j1(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);K.flipY=!1,K.generateMipmaps=Q.generateMipmaps,K.internalFormat=Q.internalFormat,this.textures=[];let X=Q.count;for(let W=0;W<X;W++)this.textures[W]=K.clone(),this.textures[W].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture($){this.textures[0]=$}setSize($,J,Q=1){if(this.width!==$||this.height!==J||this.depth!==Q){this.width=$,this.height=J,this.depth=Q;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=$,this.textures[Z].image.height=J,this.textures[Z].image.depth=Q;this.dispose()}this.viewport.set(0,0,$,J),this.scissor.set(0,0,$,J)}clone(){return new this.constructor().copy(this)}copy($){this.width=$.width,this.height=$.height,this.depth=$.depth,this.scissor.copy($.scissor),this.scissorTest=$.scissorTest,this.viewport.copy($.viewport),this.textures.length=0;for(let Q=0,Z=$.textures.length;Q<Z;Q++)this.textures[Q]=$.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let J=Object.assign({},$.texture.image);if(this.texture.source=new P9(J),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,$.depthTexture!==null)this.depthTexture=$.depthTexture.clone();return this.samples=$.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class p1 extends s2{constructor($=1,J=1,Q={}){super($,J,Q);this.isWebGLRenderTarget=!0}}class I9 extends j1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate($){this.layerUpdates.add($)}clearLayerUpdates(){this.layerUpdates.clear()}}class a2 extends j1{constructor($=null,J=1,Q=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:$,width:J,height:Q,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class k5{constructor($=0,J=0,Q=0,Z=1){this.isQuaternion=!0,this._x=$,this._y=J,this._z=Q,this._w=Z}static slerpFlat($,J,Q,Z,K,X,W){let Y=Q[Z+0],q=Q[Z+1],G=Q[Z+2],H=Q[Z+3],U=K[X+0],F=K[X+1],V=K[X+2],N=K[X+3];if(W===0){$[J+0]=Y,$[J+1]=q,$[J+2]=G,$[J+3]=H;return}if(W===1){$[J+0]=U,$[J+1]=F,$[J+2]=V,$[J+3]=N;return}if(H!==N||Y!==U||q!==F||G!==V){let z=1-W,D=Y*U+q*F+G*V+H*N,M=D>=0?1:-1,R=1-D*D;if(R>Number.EPSILON){let w=Math.sqrt(R),S=Math.atan2(w,D*M);z=Math.sin(z*S)/w,W=Math.sin(W*S)/w}let O=W*M;if(Y=Y*z+U*O,q=q*z+F*O,G=G*z+V*O,H=H*z+N*O,z===1-W){let w=1/Math.sqrt(Y*Y+q*q+G*G+H*H);Y*=w,q*=w,G*=w,H*=w}}$[J]=Y,$[J+1]=q,$[J+2]=G,$[J+3]=H}static multiplyQuaternionsFlat($,J,Q,Z,K,X){let W=Q[Z],Y=Q[Z+1],q=Q[Z+2],G=Q[Z+3],H=K[X],U=K[X+1],F=K[X+2],V=K[X+3];return $[J]=W*V+G*H+Y*F-q*U,$[J+1]=Y*V+G*U+q*H-W*F,$[J+2]=q*V+G*F+W*U-Y*H,$[J+3]=G*V-W*H-Y*U-q*F,$}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get w(){return this._w}set w($){this._w=$,this._onChangeCallback()}set($,J,Q,Z){return this._x=$,this._y=J,this._z=Q,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy($){return this._x=$.x,this._y=$.y,this._z=$.z,this._w=$.w,this._onChangeCallback(),this}setFromEuler($,J=!0){let{_x:Q,_y:Z,_z:K,_order:X}=$,W=Math.cos,Y=Math.sin,q=W(Q/2),G=W(Z/2),H=W(K/2),U=Y(Q/2),F=Y(Z/2),V=Y(K/2);switch(X){case"XYZ":this._x=U*G*H+q*F*V,this._y=q*F*H-U*G*V,this._z=q*G*V+U*F*H,this._w=q*G*H-U*F*V;break;case"YXZ":this._x=U*G*H+q*F*V,this._y=q*F*H-U*G*V,this._z=q*G*V-U*F*H,this._w=q*G*H+U*F*V;break;case"ZXY":this._x=U*G*H-q*F*V,this._y=q*F*H+U*G*V,this._z=q*G*V+U*F*H,this._w=q*G*H-U*F*V;break;case"ZYX":this._x=U*G*H-q*F*V,this._y=q*F*H+U*G*V,this._z=q*G*V-U*F*H,this._w=q*G*H+U*F*V;break;case"YZX":this._x=U*G*H+q*F*V,this._y=q*F*H+U*G*V,this._z=q*G*V-U*F*H,this._w=q*G*H-U*F*V;break;case"XZY":this._x=U*G*H-q*F*V,this._y=q*F*H-U*G*V,this._z=q*G*V+U*F*H,this._w=q*G*H+U*F*V;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+X)}if(J===!0)this._onChangeCallback();return this}setFromAxisAngle($,J){let Q=J/2,Z=Math.sin(Q);return this._x=$.x*Z,this._y=$.y*Z,this._z=$.z*Z,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix($){let J=$.elements,Q=J[0],Z=J[4],K=J[8],X=J[1],W=J[5],Y=J[9],q=J[2],G=J[6],H=J[10],U=Q+W+H;if(U>0){let F=0.5/Math.sqrt(U+1);this._w=0.25/F,this._x=(G-Y)*F,this._y=(K-q)*F,this._z=(X-Z)*F}else if(Q>W&&Q>H){let F=2*Math.sqrt(1+Q-W-H);this._w=(G-Y)/F,this._x=0.25*F,this._y=(Z+X)/F,this._z=(K+q)/F}else if(W>H){let F=2*Math.sqrt(1+W-Q-H);this._w=(K-q)/F,this._x=(Z+X)/F,this._y=0.25*F,this._z=(Y+G)/F}else{let F=2*Math.sqrt(1+H-Q-W);this._w=(X-Z)/F,this._x=(K+q)/F,this._y=(Y+G)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors($,J){let Q=$.dot(J)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs($.x)>Math.abs($.z))this._x=-$.y,this._y=$.x,this._z=0,this._w=Q;else this._x=0,this._y=-$.z,this._z=$.y,this._w=Q;else this._x=$.y*J.z-$.z*J.y,this._y=$.z*J.x-$.x*J.z,this._z=$.x*J.y-$.y*J.x,this._w=Q;return this.normalize()}angleTo($){return 2*Math.acos(Math.abs(L1(this.dot($),-1,1)))}rotateTowards($,J){let Q=this.angleTo($);if(Q===0)return this;let Z=Math.min(1,J/Q);return this.slerp($,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot($){return this._x*$._x+this._y*$._y+this._z*$._z+this._w*$._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let $=this.length();if($===0)this._x=0,this._y=0,this._z=0,this._w=1;else $=1/$,this._x=this._x*$,this._y=this._y*$,this._z=this._z*$,this._w=this._w*$;return this._onChangeCallback(),this}multiply($){return this.multiplyQuaternions(this,$)}premultiply($){return this.multiplyQuaternions($,this)}multiplyQuaternions($,J){let{_x:Q,_y:Z,_z:K,_w:X}=$,W=J._x,Y=J._y,q=J._z,G=J._w;return this._x=Q*G+X*W+Z*q-K*Y,this._y=Z*G+X*Y+K*W-Q*q,this._z=K*G+X*q+Q*Y-Z*W,this._w=X*G-Q*W-Z*Y-K*q,this._onChangeCallback(),this}slerp($,J){if(J===0)return this;if(J===1)return this.copy($);let Q=this._x,Z=this._y,K=this._z,X=this._w,W=X*$._w+Q*$._x+Z*$._y+K*$._z;if(W<0)this._w=-$._w,this._x=-$._x,this._y=-$._y,this._z=-$._z,W=-W;else this.copy($);if(W>=1)return this._w=X,this._x=Q,this._y=Z,this._z=K,this;let Y=1-W*W;if(Y<=Number.EPSILON){let F=1-J;return this._w=F*X+J*this._w,this._x=F*Q+J*this._x,this._y=F*Z+J*this._y,this._z=F*K+J*this._z,this.normalize(),this}let q=Math.sqrt(Y),G=Math.atan2(q,W),H=Math.sin((1-J)*G)/q,U=Math.sin(J*G)/q;return this._w=X*H+this._w*U,this._x=Q*H+this._x*U,this._y=Z*H+this._y*U,this._z=K*H+this._z*U,this._onChangeCallback(),this}slerpQuaternions($,J,Q){return this.copy($).slerp(J,Q)}random(){let $=2*Math.PI*Math.random(),J=2*Math.PI*Math.random(),Q=Math.random(),Z=Math.sqrt(1-Q),K=Math.sqrt(Q);return this.set(Z*Math.sin($),Z*Math.cos($),K*Math.sin(J),K*Math.cos(J))}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._w===this._w}fromArray($,J=0){return this._x=$[J],this._y=$[J+1],this._z=$[J+2],this._w=$[J+3],this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._w,$}fromBufferAttribute($,J){return this._x=$.getX(J),this._y=$.getY(J),this._z=$.getZ(J),this._w=$.getW(J),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor($=0,J=0,Q=0){C.prototype.isVector3=!0,this.x=$,this.y=J,this.z=Q}set($,J,Q){if(Q===void 0)Q=this.z;return this.x=$,this.y=J,this.z=Q,this}setScalar($){return this.x=$,this.y=$,this.z=$,this}setX($){return this.x=$,this}setY($){return this.y=$,this}setZ($){return this.z=$,this}setComponent($,J){switch($){case 0:this.x=J;break;case 1:this.y=J;break;case 2:this.z=J;break;default:throw Error("index is out of range: "+$)}return this}getComponent($){switch($){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+$)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy($){return this.x=$.x,this.y=$.y,this.z=$.z,this}add($){return this.x+=$.x,this.y+=$.y,this.z+=$.z,this}addScalar($){return this.x+=$,this.y+=$,this.z+=$,this}addVectors($,J){return this.x=$.x+J.x,this.y=$.y+J.y,this.z=$.z+J.z,this}addScaledVector($,J){return this.x+=$.x*J,this.y+=$.y*J,this.z+=$.z*J,this}sub($){return this.x-=$.x,this.y-=$.y,this.z-=$.z,this}subScalar($){return this.x-=$,this.y-=$,this.z-=$,this}subVectors($,J){return this.x=$.x-J.x,this.y=$.y-J.y,this.z=$.z-J.z,this}multiply($){return this.x*=$.x,this.y*=$.y,this.z*=$.z,this}multiplyScalar($){return this.x*=$,this.y*=$,this.z*=$,this}multiplyVectors($,J){return this.x=$.x*J.x,this.y=$.y*J.y,this.z=$.z*J.z,this}applyEuler($){return this.applyQuaternion(SJ.setFromEuler($))}applyAxisAngle($,J){return this.applyQuaternion(SJ.setFromAxisAngle($,J))}applyMatrix3($){let J=this.x,Q=this.y,Z=this.z,K=$.elements;return this.x=K[0]*J+K[3]*Q+K[6]*Z,this.y=K[1]*J+K[4]*Q+K[7]*Z,this.z=K[2]*J+K[5]*Q+K[8]*Z,this}applyNormalMatrix($){return this.applyMatrix3($).normalize()}applyMatrix4($){let J=this.x,Q=this.y,Z=this.z,K=$.elements,X=1/(K[3]*J+K[7]*Q+K[11]*Z+K[15]);return this.x=(K[0]*J+K[4]*Q+K[8]*Z+K[12])*X,this.y=(K[1]*J+K[5]*Q+K[9]*Z+K[13])*X,this.z=(K[2]*J+K[6]*Q+K[10]*Z+K[14])*X,this}applyQuaternion($){let J=this.x,Q=this.y,Z=this.z,K=$.x,X=$.y,W=$.z,Y=$.w,q=2*(X*Z-W*Q),G=2*(W*J-K*Z),H=2*(K*Q-X*J);return this.x=J+Y*q+X*H-W*G,this.y=Q+Y*G+W*q-K*H,this.z=Z+Y*H+K*G-X*q,this}project($){return this.applyMatrix4($.matrixWorldInverse).applyMatrix4($.projectionMatrix)}unproject($){return this.applyMatrix4($.projectionMatrixInverse).applyMatrix4($.matrixWorld)}transformDirection($){let J=this.x,Q=this.y,Z=this.z,K=$.elements;return this.x=K[0]*J+K[4]*Q+K[8]*Z,this.y=K[1]*J+K[5]*Q+K[9]*Z,this.z=K[2]*J+K[6]*Q+K[10]*Z,this.normalize()}divide($){return this.x/=$.x,this.y/=$.y,this.z/=$.z,this}divideScalar($){return this.multiplyScalar(1/$)}min($){return this.x=Math.min(this.x,$.x),this.y=Math.min(this.y,$.y),this.z=Math.min(this.z,$.z),this}max($){return this.x=Math.max(this.x,$.x),this.y=Math.max(this.y,$.y),this.z=Math.max(this.z,$.z),this}clamp($,J){return this.x=Math.max($.x,Math.min(J.x,this.x)),this.y=Math.max($.y,Math.min(J.y,this.y)),this.z=Math.max($.z,Math.min(J.z,this.z)),this}clampScalar($,J){return this.x=Math.max($,Math.min(J,this.x)),this.y=Math.max($,Math.min(J,this.y)),this.z=Math.max($,Math.min(J,this.z)),this}clampLength($,J){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max($,Math.min(J,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot($){return this.x*$.x+this.y*$.y+this.z*$.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength($){return this.normalize().multiplyScalar($)}lerp($,J){return this.x+=($.x-this.x)*J,this.y+=($.y-this.y)*J,this.z+=($.z-this.z)*J,this}lerpVectors($,J,Q){return this.x=$.x+(J.x-$.x)*Q,this.y=$.y+(J.y-$.y)*Q,this.z=$.z+(J.z-$.z)*Q,this}cross($){return this.crossVectors(this,$)}crossVectors($,J){let{x:Q,y:Z,z:K}=$,X=J.x,W=J.y,Y=J.z;return this.x=Z*Y-K*W,this.y=K*X-Q*Y,this.z=Q*W-Z*X,this}projectOnVector($){let J=$.lengthSq();if(J===0)return this.set(0,0,0);let Q=$.dot(this)/J;return this.copy($).multiplyScalar(Q)}projectOnPlane($){return i7.copy(this).projectOnVector($),this.sub(i7)}reflect($){return this.sub(i7.copy($).multiplyScalar(2*this.dot($)))}angleTo($){let J=Math.sqrt(this.lengthSq()*$.lengthSq());if(J===0)return Math.PI/2;let Q=this.dot($)/J;return Math.acos(L1(Q,-1,1))}distanceTo($){return Math.sqrt(this.distanceToSquared($))}distanceToSquared($){let J=this.x-$.x,Q=this.y-$.y,Z=this.z-$.z;return J*J+Q*Q+Z*Z}manhattanDistanceTo($){return Math.abs(this.x-$.x)+Math.abs(this.y-$.y)+Math.abs(this.z-$.z)}setFromSpherical($){return this.setFromSphericalCoords($.radius,$.phi,$.theta)}setFromSphericalCoords($,J,Q){let Z=Math.sin(J)*$;return this.x=Z*Math.sin(Q),this.y=Math.cos(J)*$,this.z=Z*Math.cos(Q),this}setFromCylindrical($){return this.setFromCylindricalCoords($.radius,$.theta,$.y)}setFromCylindricalCoords($,J,Q){return this.x=$*Math.sin(J),this.y=Q,this.z=$*Math.cos(J),this}setFromMatrixPosition($){let J=$.elements;return this.x=J[12],this.y=J[13],this.z=J[14],this}setFromMatrixScale($){let J=this.setFromMatrixColumn($,0).length(),Q=this.setFromMatrixColumn($,1).length(),Z=this.setFromMatrixColumn($,2).length();return this.x=J,this.y=Q,this.z=Z,this}setFromMatrixColumn($,J){return this.fromArray($.elements,J*4)}setFromMatrix3Column($,J){return this.fromArray($.elements,J*3)}setFromEuler($){return this.x=$._x,this.y=$._y,this.z=$._z,this}setFromColor($){return this.x=$.r,this.y=$.g,this.z=$.b,this}equals($){return $.x===this.x&&$.y===this.y&&$.z===this.z}fromArray($,J=0){return this.x=$[J],this.y=$[J+1],this.z=$[J+2],this}toArray($=[],J=0){return $[J]=this.x,$[J+1]=this.y,$[J+2]=this.z,$}fromBufferAttribute($,J){return this.x=$.getX(J),this.y=$.getY(J),this.z=$.getZ(J),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let $=Math.random()*Math.PI*2,J=Math.random()*2-1,Q=Math.sqrt(1-J*J);return this.x=Q*Math.cos($),this.y=J,this.z=Q*Math.sin($),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var i7=new C,SJ=new k5;class W6{constructor($=new C(1/0,1/0,1/0),J=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=$,this.max=J}set($,J){return this.min.copy($),this.max.copy(J),this}setFromArray($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J+=3)this.expandByPoint(F5.fromArray($,J));return this}setFromBufferAttribute($){this.makeEmpty();for(let J=0,Q=$.count;J<Q;J++)this.expandByPoint(F5.fromBufferAttribute($,J));return this}setFromPoints($){this.makeEmpty();for(let J=0,Q=$.length;J<Q;J++)this.expandByPoint($[J]);return this}setFromCenterAndSize($,J){let Q=F5.copy(J).multiplyScalar(0.5);return this.min.copy($).sub(Q),this.max.copy($).add(Q),this}setFromObject($,J=!1){return this.makeEmpty(),this.expandByObject($,J)}clone(){return new this.constructor().copy(this)}copy($){return this.min.copy($.min),this.max.copy($.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter($){return this.isEmpty()?$.set(0,0,0):$.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize($){return this.isEmpty()?$.set(0,0,0):$.subVectors(this.max,this.min)}expandByPoint($){return this.min.min($),this.max.max($),this}expandByVector($){return this.min.sub($),this.max.add($),this}expandByScalar($){return this.min.addScalar(-$),this.max.addScalar($),this}expandByObject($,J=!1){$.updateWorldMatrix(!1,!1);let Q=$.geometry;if(Q!==void 0){let K=Q.getAttribute("position");if(J===!0&&K!==void 0&&$.isInstancedMesh!==!0)for(let X=0,W=K.count;X<W;X++){if($.isMesh===!0)$.getVertexPosition(X,F5);else F5.fromBufferAttribute(K,X);F5.applyMatrix4($.matrixWorld),this.expandByPoint(F5)}else{if($.boundingBox!==void 0){if($.boundingBox===null)$.computeBoundingBox();O4.copy($.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();O4.copy(Q.boundingBox)}O4.applyMatrix4($.matrixWorld),this.union(O4)}}let Z=$.children;for(let K=0,X=Z.length;K<X;K++)this.expandByObject(Z[K],J);return this}containsPoint($){return $.x>=this.min.x&&$.x<=this.max.x&&$.y>=this.min.y&&$.y<=this.max.y&&$.z>=this.min.z&&$.z<=this.max.z}containsBox($){return this.min.x<=$.min.x&&$.max.x<=this.max.x&&this.min.y<=$.min.y&&$.max.y<=this.max.y&&this.min.z<=$.min.z&&$.max.z<=this.max.z}getParameter($,J){return J.set(($.x-this.min.x)/(this.max.x-this.min.x),($.y-this.min.y)/(this.max.y-this.min.y),($.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox($){return $.max.x>=this.min.x&&$.min.x<=this.max.x&&$.max.y>=this.min.y&&$.min.y<=this.max.y&&$.max.z>=this.min.z&&$.min.z<=this.max.z}intersectsSphere($){return this.clampPoint($.center,F5),F5.distanceToSquared($.center)<=$.radius*$.radius}intersectsPlane($){let J,Q;if($.normal.x>0)J=$.normal.x*this.min.x,Q=$.normal.x*this.max.x;else J=$.normal.x*this.max.x,Q=$.normal.x*this.min.x;if($.normal.y>0)J+=$.normal.y*this.min.y,Q+=$.normal.y*this.max.y;else J+=$.normal.y*this.max.y,Q+=$.normal.y*this.min.y;if($.normal.z>0)J+=$.normal.z*this.min.z,Q+=$.normal.z*this.max.z;else J+=$.normal.z*this.max.z,Q+=$.normal.z*this.min.z;return J<=-$.constant&&Q>=-$.constant}intersectsTriangle($){if(this.isEmpty())return!1;this.getCenter(B8),R4.subVectors(this.max,B8),h6.subVectors($.a,B8),j6.subVectors($.b,B8),f6.subVectors($.c,B8),t5.subVectors(j6,h6),e5.subVectors(f6,j6),D6.subVectors(h6,f6);let J=[0,-t5.z,t5.y,0,-e5.z,e5.y,0,-D6.z,D6.y,t5.z,0,-t5.x,e5.z,0,-e5.x,D6.z,0,-D6.x,-t5.y,t5.x,0,-e5.y,e5.x,0,-D6.y,D6.x,0];if(!o7(J,h6,j6,f6,R4))return!1;if(J=[1,0,0,0,1,0,0,0,1],!o7(J,h6,j6,f6,R4))return!1;return B4.crossVectors(t5,e5),J=[B4.x,B4.y,B4.z],o7(J,h6,j6,f6,R4)}clampPoint($,J){return J.copy($).clamp(this.min,this.max)}distanceToPoint($){return this.clampPoint($,F5).distanceTo($)}getBoundingSphere($){if(this.isEmpty())$.makeEmpty();else this.getCenter($.center),$.radius=this.getSize(F5).length()*0.5;return $}intersect($){if(this.min.max($.min),this.max.min($.max),this.isEmpty())this.makeEmpty();return this}union($){return this.min.min($.min),this.max.max($.max),this}applyMatrix4($){if(this.isEmpty())return this;return h5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4($),h5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4($),h5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4($),h5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4($),h5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4($),h5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4($),h5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4($),h5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4($),this.setFromPoints(h5),this}translate($){return this.min.add($),this.max.add($),this}equals($){return $.min.equals(this.min)&&$.max.equals(this.max)}}var h5=[new C,new C,new C,new C,new C,new C,new C,new C],F5=new C,O4=new W6,h6=new C,j6=new C,f6=new C,t5=new C,e5=new C,D6=new C,B8=new C,R4=new C,B4=new C,M6=new C;function o7($,J,Q,Z,K){for(let X=0,W=$.length-3;X<=W;X+=3){M6.fromArray($,X);let Y=K.x*Math.abs(M6.x)+K.y*Math.abs(M6.y)+K.z*Math.abs(M6.z),q=J.dot(M6),G=Q.dot(M6),H=Z.dot(M6);if(Math.max(-Math.max(q,G,H),Math.min(q,G,H))>Y)return!1}return!0}var H3=new W6,w8=new C,s7=new C;class N5{constructor($=new C,J=-1){this.isSphere=!0,this.center=$,this.radius=J}set($,J){return this.center.copy($),this.radius=J,this}setFromPoints($,J){let Q=this.center;if(J!==void 0)Q.copy(J);else H3.setFromPoints($).getCenter(Q);let Z=0;for(let K=0,X=$.length;K<X;K++)Z=Math.max(Z,Q.distanceToSquared($[K]));return this.radius=Math.sqrt(Z),this}copy($){return this.center.copy($.center),this.radius=$.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint($){return $.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint($){return $.distanceTo(this.center)-this.radius}intersectsSphere($){let J=this.radius+$.radius;return $.center.distanceToSquared(this.center)<=J*J}intersectsBox($){return $.intersectsSphere(this)}intersectsPlane($){return Math.abs($.distanceToPoint(this.center))<=this.radius}clampPoint($,J){let Q=this.center.distanceToSquared($);if(J.copy($),Q>this.radius*this.radius)J.sub(this.center).normalize(),J.multiplyScalar(this.radius).add(this.center);return J}getBoundingBox($){if(this.isEmpty())return $.makeEmpty(),$;return $.set(this.center,this.center),$.expandByScalar(this.radius),$}applyMatrix4($){return this.center.applyMatrix4($),this.radius=this.radius*$.getMaxScaleOnAxis(),this}translate($){return this.center.add($),this}expandByPoint($){if(this.isEmpty())return this.center.copy($),this.radius=0,this;w8.subVectors($,this.center);let J=w8.lengthSq();if(J>this.radius*this.radius){let Q=Math.sqrt(J),Z=(Q-this.radius)*0.5;this.center.addScaledVector(w8,Z/Q),this.radius+=Z}return this}union($){if($.isEmpty())return this;if(this.isEmpty())return this.copy($),this;if(this.center.equals($.center)===!0)this.radius=Math.max(this.radius,$.radius);else s7.subVectors($.center,this.center).setLength($.radius),this.expandByPoint(w8.copy($.center).add(s7)),this.expandByPoint(w8.copy($.center).sub(s7));return this}equals($){return $.center.equals(this.center)&&$.radius===this.radius}clone(){return new this.constructor().copy(this)}}var j5=new C,a7=new C,w4=new C,$6=new C,r7=new C,E4=new C,t7=new C;class Q8{constructor($=new C,J=new C(0,0,-1)){this.origin=$,this.direction=J}set($,J){return this.origin.copy($),this.direction.copy(J),this}copy($){return this.origin.copy($.origin),this.direction.copy($.direction),this}at($,J){return J.copy(this.origin).addScaledVector(this.direction,$)}lookAt($){return this.direction.copy($).sub(this.origin).normalize(),this}recast($){return this.origin.copy(this.at($,j5)),this}closestPointToPoint($,J){J.subVectors($,this.origin);let Q=J.dot(this.direction);if(Q<0)return J.copy(this.origin);return J.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint($){return Math.sqrt(this.distanceSqToPoint($))}distanceSqToPoint($){let J=j5.subVectors($,this.origin).dot(this.direction);if(J<0)return this.origin.distanceToSquared($);return j5.copy(this.origin).addScaledVector(this.direction,J),j5.distanceToSquared($)}distanceSqToSegment($,J,Q,Z){a7.copy($).add(J).multiplyScalar(0.5),w4.copy(J).sub($).normalize(),$6.copy(this.origin).sub(a7);let K=$.distanceTo(J)*0.5,X=-this.direction.dot(w4),W=$6.dot(this.direction),Y=-$6.dot(w4),q=$6.lengthSq(),G=Math.abs(1-X*X),H,U,F,V;if(G>0)if(H=X*Y-W,U=X*W-Y,V=K*G,H>=0)if(U>=-V)if(U<=V){let N=1/G;H*=N,U*=N,F=H*(H+X*U+2*W)+U*(X*H+U+2*Y)+q}else U=K,H=Math.max(0,-(X*U+W)),F=-H*H+U*(U+2*Y)+q;else U=-K,H=Math.max(0,-(X*U+W)),F=-H*H+U*(U+2*Y)+q;else if(U<=-V)H=Math.max(0,-(-X*K+W)),U=H>0?-K:Math.min(Math.max(-K,-Y),K),F=-H*H+U*(U+2*Y)+q;else if(U<=V)H=0,U=Math.min(Math.max(-K,-Y),K),F=U*(U+2*Y)+q;else H=Math.max(0,-(X*K+W)),U=H>0?K:Math.min(Math.max(-K,-Y),K),F=-H*H+U*(U+2*Y)+q;else U=X>0?-K:K,H=Math.max(0,-(X*U+W)),F=-H*H+U*(U+2*Y)+q;if(Q)Q.copy(this.origin).addScaledVector(this.direction,H);if(Z)Z.copy(a7).addScaledVector(w4,U);return F}intersectSphere($,J){j5.subVectors($.center,this.origin);let Q=j5.dot(this.direction),Z=j5.dot(j5)-Q*Q,K=$.radius*$.radius;if(Z>K)return null;let X=Math.sqrt(K-Z),W=Q-X,Y=Q+X;if(Y<0)return null;if(W<0)return this.at(Y,J);return this.at(W,J)}intersectsSphere($){return this.distanceSqToPoint($.center)<=$.radius*$.radius}distanceToPlane($){let J=$.normal.dot(this.direction);if(J===0){if($.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot($.normal)+$.constant)/J;return Q>=0?Q:null}intersectPlane($,J){let Q=this.distanceToPlane($);if(Q===null)return null;return this.at(Q,J)}intersectsPlane($){let J=$.distanceToPoint(this.origin);if(J===0)return!0;if($.normal.dot(this.direction)*J<0)return!0;return!1}intersectBox($,J){let Q,Z,K,X,W,Y,q=1/this.direction.x,G=1/this.direction.y,H=1/this.direction.z,U=this.origin;if(q>=0)Q=($.min.x-U.x)*q,Z=($.max.x-U.x)*q;else Q=($.max.x-U.x)*q,Z=($.min.x-U.x)*q;if(G>=0)K=($.min.y-U.y)*G,X=($.max.y-U.y)*G;else K=($.max.y-U.y)*G,X=($.min.y-U.y)*G;if(Q>X||K>Z)return null;if(K>Q||isNaN(Q))Q=K;if(X<Z||isNaN(Z))Z=X;if(H>=0)W=($.min.z-U.z)*H,Y=($.max.z-U.z)*H;else W=($.max.z-U.z)*H,Y=($.min.z-U.z)*H;if(Q>Y||W>Z)return null;if(W>Q||Q!==Q)Q=W;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at(Q>=0?Q:Z,J)}intersectsBox($){return this.intersectBox($,j5)!==null}intersectTriangle($,J,Q,Z,K){r7.subVectors(J,$),E4.subVectors(Q,$),t7.crossVectors(r7,E4);let X=this.direction.dot(t7),W;if(X>0){if(Z)return null;W=1}else if(X<0)W=-1,X=-X;else return null;$6.subVectors(this.origin,$);let Y=W*this.direction.dot(E4.crossVectors($6,E4));if(Y<0)return null;let q=W*this.direction.dot(r7.cross($6));if(q<0)return null;if(Y+q>X)return null;let G=-W*$6.dot(t7);if(G<0)return null;return this.at(G/X,K)}applyMatrix4($){return this.origin.applyMatrix4($),this.direction.transformDirection($),this}equals($){return $.origin.equals(this.origin)&&$.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class i0{constructor($,J,Q,Z,K,X,W,Y,q,G,H,U,F,V,N,z){if(i0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],$!==void 0)this.set($,J,Q,Z,K,X,W,Y,q,G,H,U,F,V,N,z)}set($,J,Q,Z,K,X,W,Y,q,G,H,U,F,V,N,z){let D=this.elements;return D[0]=$,D[4]=J,D[8]=Q,D[12]=Z,D[1]=K,D[5]=X,D[9]=W,D[13]=Y,D[2]=q,D[6]=G,D[10]=H,D[14]=U,D[3]=F,D[7]=V,D[11]=N,D[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i0().fromArray(this.elements)}copy($){let J=this.elements,Q=$.elements;return J[0]=Q[0],J[1]=Q[1],J[2]=Q[2],J[3]=Q[3],J[4]=Q[4],J[5]=Q[5],J[6]=Q[6],J[7]=Q[7],J[8]=Q[8],J[9]=Q[9],J[10]=Q[10],J[11]=Q[11],J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],J[15]=Q[15],this}copyPosition($){let J=this.elements,Q=$.elements;return J[12]=Q[12],J[13]=Q[13],J[14]=Q[14],this}setFromMatrix3($){let J=$.elements;return this.set(J[0],J[3],J[6],0,J[1],J[4],J[7],0,J[2],J[5],J[8],0,0,0,0,1),this}extractBasis($,J,Q){return $.setFromMatrixColumn(this,0),J.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis($,J,Q){return this.set($.x,J.x,Q.x,0,$.y,J.y,Q.y,0,$.z,J.z,Q.z,0,0,0,0,1),this}extractRotation($){let J=this.elements,Q=$.elements,Z=1/b6.setFromMatrixColumn($,0).length(),K=1/b6.setFromMatrixColumn($,1).length(),X=1/b6.setFromMatrixColumn($,2).length();return J[0]=Q[0]*Z,J[1]=Q[1]*Z,J[2]=Q[2]*Z,J[3]=0,J[4]=Q[4]*K,J[5]=Q[5]*K,J[6]=Q[6]*K,J[7]=0,J[8]=Q[8]*X,J[9]=Q[9]*X,J[10]=Q[10]*X,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromEuler($){let J=this.elements,Q=$.x,Z=$.y,K=$.z,X=Math.cos(Q),W=Math.sin(Q),Y=Math.cos(Z),q=Math.sin(Z),G=Math.cos(K),H=Math.sin(K);if($.order==="XYZ"){let U=X*G,F=X*H,V=W*G,N=W*H;J[0]=Y*G,J[4]=-Y*H,J[8]=q,J[1]=F+V*q,J[5]=U-N*q,J[9]=-W*Y,J[2]=N-U*q,J[6]=V+F*q,J[10]=X*Y}else if($.order==="YXZ"){let U=Y*G,F=Y*H,V=q*G,N=q*H;J[0]=U+N*W,J[4]=V*W-F,J[8]=X*q,J[1]=X*H,J[5]=X*G,J[9]=-W,J[2]=F*W-V,J[6]=N+U*W,J[10]=X*Y}else if($.order==="ZXY"){let U=Y*G,F=Y*H,V=q*G,N=q*H;J[0]=U-N*W,J[4]=-X*H,J[8]=V+F*W,J[1]=F+V*W,J[5]=X*G,J[9]=N-U*W,J[2]=-X*q,J[6]=W,J[10]=X*Y}else if($.order==="ZYX"){let U=X*G,F=X*H,V=W*G,N=W*H;J[0]=Y*G,J[4]=V*q-F,J[8]=U*q+N,J[1]=Y*H,J[5]=N*q+U,J[9]=F*q-V,J[2]=-q,J[6]=W*Y,J[10]=X*Y}else if($.order==="YZX"){let U=X*Y,F=X*q,V=W*Y,N=W*q;J[0]=Y*G,J[4]=N-U*H,J[8]=V*H+F,J[1]=H,J[5]=X*G,J[9]=-W*G,J[2]=-q*G,J[6]=F*H+V,J[10]=U-N*H}else if($.order==="XZY"){let U=X*Y,F=X*q,V=W*Y,N=W*q;J[0]=Y*G,J[4]=-H,J[8]=q*G,J[1]=U*H+N,J[5]=X*G,J[9]=F*H-V,J[2]=V*H-F,J[6]=W*G,J[10]=N*H+U}return J[3]=0,J[7]=0,J[11]=0,J[12]=0,J[13]=0,J[14]=0,J[15]=1,this}makeRotationFromQuaternion($){return this.compose(U3,$,F3)}lookAt($,J,Q){let Z=this.elements;if(J5.subVectors($,J),J5.lengthSq()===0)J5.z=1;if(J5.normalize(),J6.crossVectors(Q,J5),J6.lengthSq()===0){if(Math.abs(Q.z)===1)J5.x+=0.0001;else J5.z+=0.0001;J5.normalize(),J6.crossVectors(Q,J5)}return J6.normalize(),_4.crossVectors(J5,J6),Z[0]=J6.x,Z[4]=_4.x,Z[8]=J5.x,Z[1]=J6.y,Z[5]=_4.y,Z[9]=J5.y,Z[2]=J6.z,Z[6]=_4.z,Z[10]=J5.z,this}multiply($){return this.multiplyMatrices(this,$)}premultiply($){return this.multiplyMatrices($,this)}multiplyMatrices($,J){let Q=$.elements,Z=J.elements,K=this.elements,X=Q[0],W=Q[4],Y=Q[8],q=Q[12],G=Q[1],H=Q[5],U=Q[9],F=Q[13],V=Q[2],N=Q[6],z=Q[10],D=Q[14],M=Q[3],R=Q[7],O=Q[11],w=Q[15],S=Z[0],k=Z[4],A=Z[8],f=Z[12],_=Z[1],B=Z[5],T=Z[9],x=Z[13],b=Z[2],v=Z[6],m=Z[10],d=Z[14],o=Z[3],g=Z[7],K0=Z[11],n=Z[15];return K[0]=X*S+W*_+Y*b+q*o,K[4]=X*k+W*B+Y*v+q*g,K[8]=X*A+W*T+Y*m+q*K0,K[12]=X*f+W*x+Y*d+q*n,K[1]=G*S+H*_+U*b+F*o,K[5]=G*k+H*B+U*v+F*g,K[9]=G*A+H*T+U*m+F*K0,K[13]=G*f+H*x+U*d+F*n,K[2]=V*S+N*_+z*b+D*o,K[6]=V*k+N*B+z*v+D*g,K[10]=V*A+N*T+z*m+D*K0,K[14]=V*f+N*x+z*d+D*n,K[3]=M*S+R*_+O*b+w*o,K[7]=M*k+R*B+O*v+w*g,K[11]=M*A+R*T+O*m+w*K0,K[15]=M*f+R*x+O*d+w*n,this}multiplyScalar($){let J=this.elements;return J[0]*=$,J[4]*=$,J[8]*=$,J[12]*=$,J[1]*=$,J[5]*=$,J[9]*=$,J[13]*=$,J[2]*=$,J[6]*=$,J[10]*=$,J[14]*=$,J[3]*=$,J[7]*=$,J[11]*=$,J[15]*=$,this}determinant(){let $=this.elements,J=$[0],Q=$[4],Z=$[8],K=$[12],X=$[1],W=$[5],Y=$[9],q=$[13],G=$[2],H=$[6],U=$[10],F=$[14],V=$[3],N=$[7],z=$[11],D=$[15];return V*(+K*Y*H-Z*q*H-K*W*U+Q*q*U+Z*W*F-Q*Y*F)+N*(+J*Y*F-J*q*U+K*X*U-Z*X*F+Z*q*G-K*Y*G)+z*(+J*q*H-J*W*F-K*X*H+Q*X*F+K*W*G-Q*q*G)+D*(-Z*W*G-J*Y*H+J*W*U+Z*X*H-Q*X*U+Q*Y*G)}transpose(){let $=this.elements,J;return J=$[1],$[1]=$[4],$[4]=J,J=$[2],$[2]=$[8],$[8]=J,J=$[6],$[6]=$[9],$[9]=J,J=$[3],$[3]=$[12],$[12]=J,J=$[7],$[7]=$[13],$[13]=J,J=$[11],$[11]=$[14],$[14]=J,this}setPosition($,J,Q){let Z=this.elements;if($.isVector3)Z[12]=$.x,Z[13]=$.y,Z[14]=$.z;else Z[12]=$,Z[13]=J,Z[14]=Q;return this}invert(){let $=this.elements,J=$[0],Q=$[1],Z=$[2],K=$[3],X=$[4],W=$[5],Y=$[6],q=$[7],G=$[8],H=$[9],U=$[10],F=$[11],V=$[12],N=$[13],z=$[14],D=$[15],M=H*z*q-N*U*q+N*Y*F-W*z*F-H*Y*D+W*U*D,R=V*U*q-G*z*q-V*Y*F+X*z*F+G*Y*D-X*U*D,O=G*N*q-V*H*q+V*W*F-X*N*F-G*W*D+X*H*D,w=V*H*Y-G*N*Y-V*W*U+X*N*U+G*W*z-X*H*z,S=J*M+Q*R+Z*O+K*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/S;return $[0]=M*k,$[1]=(N*U*K-H*z*K-N*Z*F+Q*z*F+H*Z*D-Q*U*D)*k,$[2]=(W*z*K-N*Y*K+N*Z*q-Q*z*q-W*Z*D+Q*Y*D)*k,$[3]=(H*Y*K-W*U*K-H*Z*q+Q*U*q+W*Z*F-Q*Y*F)*k,$[4]=R*k,$[5]=(G*z*K-V*U*K+V*Z*F-J*z*F-G*Z*D+J*U*D)*k,$[6]=(V*Y*K-X*z*K-V*Z*q+J*z*q+X*Z*D-J*Y*D)*k,$[7]=(X*U*K-G*Y*K+G*Z*q-J*U*q-X*Z*F+J*Y*F)*k,$[8]=O*k,$[9]=(V*H*K-G*N*K-V*Q*F+J*N*F+G*Q*D-J*H*D)*k,$[10]=(X*N*K-V*W*K+V*Q*q-J*N*q-X*Q*D+J*W*D)*k,$[11]=(G*W*K-X*H*K-G*Q*q+J*H*q+X*Q*F-J*W*F)*k,$[12]=w*k,$[13]=(G*N*Z-V*H*Z+V*Q*U-J*N*U-G*Q*z+J*H*z)*k,$[14]=(V*W*Z-X*N*Z-V*Q*Y+J*N*Y+X*Q*z-J*W*z)*k,$[15]=(X*H*Z-G*W*Z+G*Q*Y-J*H*Y-X*Q*U+J*W*U)*k,this}scale($){let J=this.elements,Q=$.x,Z=$.y,K=$.z;return J[0]*=Q,J[4]*=Z,J[8]*=K,J[1]*=Q,J[5]*=Z,J[9]*=K,J[2]*=Q,J[6]*=Z,J[10]*=K,J[3]*=Q,J[7]*=Z,J[11]*=K,this}getMaxScaleOnAxis(){let $=this.elements,J=$[0]*$[0]+$[1]*$[1]+$[2]*$[2],Q=$[4]*$[4]+$[5]*$[5]+$[6]*$[6],Z=$[8]*$[8]+$[9]*$[9]+$[10]*$[10];return Math.sqrt(Math.max(J,Q,Z))}makeTranslation($,J,Q){if($.isVector3)this.set(1,0,0,$.x,0,1,0,$.y,0,0,1,$.z,0,0,0,1);else this.set(1,0,0,$,0,1,0,J,0,0,1,Q,0,0,0,1);return this}makeRotationX($){let J=Math.cos($),Q=Math.sin($);return this.set(1,0,0,0,0,J,-Q,0,0,Q,J,0,0,0,0,1),this}makeRotationY($){let J=Math.cos($),Q=Math.sin($);return this.set(J,0,Q,0,0,1,0,0,-Q,0,J,0,0,0,0,1),this}makeRotationZ($){let J=Math.cos($),Q=Math.sin($);return this.set(J,-Q,0,0,Q,J,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis($,J){let Q=Math.cos(J),Z=Math.sin(J),K=1-Q,X=$.x,W=$.y,Y=$.z,q=K*X,G=K*W;return this.set(q*X+Q,q*W-Z*Y,q*Y+Z*W,0,q*W+Z*Y,G*W+Q,G*Y-Z*X,0,q*Y-Z*W,G*Y+Z*X,K*Y*Y+Q,0,0,0,0,1),this}makeScale($,J,Q){return this.set($,0,0,0,0,J,0,0,0,0,Q,0,0,0,0,1),this}makeShear($,J,Q,Z,K,X){return this.set(1,Q,K,0,$,1,X,0,J,Z,1,0,0,0,0,1),this}compose($,J,Q){let Z=this.elements,K=J._x,X=J._y,W=J._z,Y=J._w,q=K+K,G=X+X,H=W+W,U=K*q,F=K*G,V=K*H,N=X*G,z=X*H,D=W*H,M=Y*q,R=Y*G,O=Y*H,w=Q.x,S=Q.y,k=Q.z;return Z[0]=(1-(N+D))*w,Z[1]=(F+O)*w,Z[2]=(V-R)*w,Z[3]=0,Z[4]=(F-O)*S,Z[5]=(1-(U+D))*S,Z[6]=(z+M)*S,Z[7]=0,Z[8]=(V+R)*k,Z[9]=(z-M)*k,Z[10]=(1-(U+N))*k,Z[11]=0,Z[12]=$.x,Z[13]=$.y,Z[14]=$.z,Z[15]=1,this}decompose($,J,Q){let Z=this.elements,K=b6.set(Z[0],Z[1],Z[2]).length(),X=b6.set(Z[4],Z[5],Z[6]).length(),W=b6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;$.x=Z[12],$.y=Z[13],$.z=Z[14],V5.copy(this);let q=1/K,G=1/X,H=1/W;return V5.elements[0]*=q,V5.elements[1]*=q,V5.elements[2]*=q,V5.elements[4]*=G,V5.elements[5]*=G,V5.elements[6]*=G,V5.elements[8]*=H,V5.elements[9]*=H,V5.elements[10]*=H,J.setFromRotationMatrix(V5),Q.x=K,Q.y=X,Q.z=W,this}makePerspective($,J,Q,Z,K,X,W=2000){let Y=this.elements,q=2*K/(J-$),G=2*K/(Q-Z),H=(J+$)/(J-$),U=(Q+Z)/(Q-Z),F,V;if(W===2000)F=-(X+K)/(X-K),V=-2*X*K/(X-K);else if(W===2001)F=-X/(X-K),V=-X*K/(X-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return Y[0]=q,Y[4]=0,Y[8]=H,Y[12]=0,Y[1]=0,Y[5]=G,Y[9]=U,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=V,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic($,J,Q,Z,K,X,W=2000){let Y=this.elements,q=1/(J-$),G=1/(Q-Z),H=1/(X-K),U=(J+$)*q,F=(Q+Z)*G,V,N;if(W===2000)V=(X+K)*H,N=-2*H;else if(W===2001)V=K*H,N=-1*H;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return Y[0]=2*q,Y[4]=0,Y[8]=0,Y[12]=-U,Y[1]=0,Y[5]=2*G,Y[9]=0,Y[13]=-F,Y[2]=0,Y[6]=0,Y[10]=N,Y[14]=-V,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals($){let J=this.elements,Q=$.elements;for(let Z=0;Z<16;Z++)if(J[Z]!==Q[Z])return!1;return!0}fromArray($,J=0){for(let Q=0;Q<16;Q++)this.elements[Q]=$[Q+J];return this}toArray($=[],J=0){let Q=this.elements;return $[J]=Q[0],$[J+1]=Q[1],$[J+2]=Q[2],$[J+3]=Q[3],$[J+4]=Q[4],$[J+5]=Q[5],$[J+6]=Q[6],$[J+7]=Q[7],$[J+8]=Q[8],$[J+9]=Q[9],$[J+10]=Q[10],$[J+11]=Q[11],$[J+12]=Q[12],$[J+13]=Q[13],$[J+14]=Q[14],$[J+15]=Q[15],$}}var b6=new C,V5=new i0,U3=new C(0,0,0),F3=new C(1,1,1),J6=new C,_4=new C,J5=new C,xJ=new i0,yJ=new k5;class Z5{constructor($=0,J=0,Q=0,Z=Z5.DEFAULT_ORDER){this.isEuler=!0,this._x=$,this._y=J,this._z=Q,this._order=Z}get x(){return this._x}set x($){this._x=$,this._onChangeCallback()}get y(){return this._y}set y($){this._y=$,this._onChangeCallback()}get z(){return this._z}set z($){this._z=$,this._onChangeCallback()}get order(){return this._order}set order($){this._order=$,this._onChangeCallback()}set($,J,Q,Z=this._order){return this._x=$,this._y=J,this._z=Q,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy($){return this._x=$._x,this._y=$._y,this._z=$._z,this._order=$._order,this._onChangeCallback(),this}setFromRotationMatrix($,J=this._order,Q=!0){let Z=$.elements,K=Z[0],X=Z[4],W=Z[8],Y=Z[1],q=Z[5],G=Z[9],H=Z[2],U=Z[6],F=Z[10];switch(J){case"XYZ":if(this._y=Math.asin(L1(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-G,F),this._z=Math.atan2(-X,K);else this._x=Math.atan2(U,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-L1(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(W,F),this._z=Math.atan2(Y,q);else this._y=Math.atan2(-H,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(L1(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(-H,F),this._z=Math.atan2(-X,q);else this._y=0,this._z=Math.atan2(Y,K);break;case"ZYX":if(this._y=Math.asin(-L1(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(U,F),this._z=Math.atan2(Y,K);else this._x=0,this._z=Math.atan2(-X,q);break;case"YZX":if(this._z=Math.asin(L1(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-G,q),this._y=Math.atan2(-H,K);else this._x=0,this._y=Math.atan2(W,F);break;case"XZY":if(this._z=Math.asin(-L1(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(U,q),this._y=Math.atan2(W,K);else this._x=Math.atan2(-G,F),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+J)}if(this._order=J,Q===!0)this._onChangeCallback();return this}setFromQuaternion($,J,Q){return xJ.makeRotationFromQuaternion($),this.setFromRotationMatrix(xJ,J,Q)}setFromVector3($,J=this._order){return this.set($.x,$.y,$.z,J)}reorder($){return yJ.setFromEuler(this),this.setFromQuaternion(yJ,$)}equals($){return $._x===this._x&&$._y===this._y&&$._z===this._z&&$._order===this._order}fromArray($){if(this._x=$[0],this._y=$[1],this._z=$[2],$[3]!==void 0)this._order=$[3];return this._onChangeCallback(),this}toArray($=[],J=0){return $[J]=this._x,$[J+1]=this._y,$[J+2]=this._z,$[J+3]=this._order,$}_onChange($){return this._onChangeCallback=$,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Z5.DEFAULT_ORDER="XYZ";class S9{constructor(){this.mask=1}set($){this.mask=(1<<$|0)>>>0}enable($){this.mask|=1<<$|0}enableAll(){this.mask=-1}toggle($){this.mask^=1<<$|0}disable($){this.mask&=~(1<<$|0)}disableAll(){this.mask=0}test($){return(this.mask&$.mask)!==0}isEnabled($){return(this.mask&(1<<$|0))!==0}}var V3=0,hJ=new C,v6=new k5,f5=new i0,C4=new C,E8=new C,D3=new C,M3=new k5,jJ=new C(1,0,0),fJ=new C(0,1,0),bJ=new C(0,0,1),vJ={type:"added"},N3={type:"removed"},p6={type:"childadded",child:null},e7={type:"childremoved",child:null};class E1 extends X6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:V3++}),this.uuid=L6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=E1.DEFAULT_UP.clone();let $=new C,J=new Z5,Q=new k5,Z=new C(1,1,1);function K(){Q.setFromEuler(J,!1)}function X(){J.setFromQuaternion(Q,void 0,!1)}J._onChange(K),Q._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:$},rotation:{configurable:!0,enumerable:!0,value:J},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new i0},normalMatrix:{value:new d0}}),this.matrix=new i0,this.matrixWorld=new i0,this.matrixAutoUpdate=E1.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=E1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new S9,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4($){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply($),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion($){return this.quaternion.premultiply($),this}setRotationFromAxisAngle($,J){this.quaternion.setFromAxisAngle($,J)}setRotationFromEuler($){this.quaternion.setFromEuler($,!0)}setRotationFromMatrix($){this.quaternion.setFromRotationMatrix($)}setRotationFromQuaternion($){this.quaternion.copy($)}rotateOnAxis($,J){return v6.setFromAxisAngle($,J),this.quaternion.multiply(v6),this}rotateOnWorldAxis($,J){return v6.setFromAxisAngle($,J),this.quaternion.premultiply(v6),this}rotateX($){return this.rotateOnAxis(jJ,$)}rotateY($){return this.rotateOnAxis(fJ,$)}rotateZ($){return this.rotateOnAxis(bJ,$)}translateOnAxis($,J){return hJ.copy($).applyQuaternion(this.quaternion),this.position.add(hJ.multiplyScalar(J)),this}translateX($){return this.translateOnAxis(jJ,$)}translateY($){return this.translateOnAxis(fJ,$)}translateZ($){return this.translateOnAxis(bJ,$)}localToWorld($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(this.matrixWorld)}worldToLocal($){return this.updateWorldMatrix(!0,!1),$.applyMatrix4(f5.copy(this.matrixWorld).invert())}lookAt($,J,Q){if($.isVector3)C4.copy($);else C4.set($,J,Q);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),E8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)f5.lookAt(E8,C4,this.up);else f5.lookAt(C4,E8,this.up);if(this.quaternion.setFromRotationMatrix(f5),Z)f5.extractRotation(Z.matrixWorld),v6.setFromRotationMatrix(f5),this.quaternion.premultiply(v6.invert())}add($){if(arguments.length>1){for(let J=0;J<arguments.length;J++)this.add(arguments[J]);return this}if($===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",$),this;if($&&$.isObject3D)$.removeFromParent(),$.parent=this,this.children.push($),$.dispatchEvent(vJ),p6.child=$,this.dispatchEvent(p6),p6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",$);return this}remove($){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let J=this.children.indexOf($);if(J!==-1)$.parent=null,this.children.splice(J,1),$.dispatchEvent(N3),e7.child=$,this.dispatchEvent(e7),e7.child=null;return this}removeFromParent(){let $=this.parent;if($!==null)$.remove(this);return this}clear(){return this.remove(...this.children)}attach($){if(this.updateWorldMatrix(!0,!1),f5.copy(this.matrixWorld).invert(),$.parent!==null)$.parent.updateWorldMatrix(!0,!1),f5.multiply($.parent.matrixWorld);return $.applyMatrix4(f5),$.removeFromParent(),$.parent=this,this.children.push($),$.updateWorldMatrix(!1,!0),$.dispatchEvent(vJ),p6.child=$,this.dispatchEvent(p6),p6.child=null,this}getObjectById($){return this.getObjectByProperty("id",$)}getObjectByName($){return this.getObjectByProperty("name",$)}getObjectByProperty($,J){if(this[$]===J)return this;for(let Q=0,Z=this.children.length;Q<Z;Q++){let X=this.children[Q].getObjectByProperty($,J);if(X!==void 0)return X}return}getObjectsByProperty($,J,Q=[]){if(this[$]===J)Q.push(this);let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].getObjectsByProperty($,J,Q);return Q}getWorldPosition($){return this.updateWorldMatrix(!0,!1),$.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E8,$,D3),$}getWorldScale($){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E8,M3,$),$}getWorldDirection($){this.updateWorldMatrix(!0,!1);let J=this.matrixWorld.elements;return $.set(J[8],J[9],J[10]).normalize()}raycast(){}traverse($){$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverse($)}traverseVisible($){if(this.visible===!1)return;$(this);let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].traverseVisible($)}traverseAncestors($){let J=this.parent;if(J!==null)$(J),J.traverseAncestors($)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld($){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}let J=this.children;for(let Q=0,Z=J.length;Q<Z;Q++)J[Q].updateMatrixWorld($)}updateWorldMatrix($,J){let Q=this.parent;if($===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(J===!0){let Z=this.children;for(let K=0,X=Z.length;K<X;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON($){let J=$===void 0||typeof $==="string",Q={};if(J)$={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((W)=>({boxInitialized:W.boxInitialized,boxMin:W.box.min.toArray(),boxMax:W.box.max.toArray(),sphereInitialized:W.sphereInitialized,sphereRadius:W.sphere.radius,sphereCenter:W.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON($),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON($);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(W,Y){if(W[Y.uuid]===void 0)W[Y.uuid]=Y.toJSON($);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON($).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON($).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K($.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let Y=W.shapes;if(Array.isArray(Y))for(let q=0,G=Y.length;q<G;q++){let H=Y[q];K($.shapes,H)}else K($.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K($.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let Y=0,q=this.material.length;Y<q;Y++)W.push(K($.materials,this.material[Y]));Z.material=W}else Z.material=K($.materials,this.material);if(this.children.length>0){Z.children=[];for(let W=0;W<this.children.length;W++)Z.children.push(this.children[W].toJSON($).object)}if(this.animations.length>0){Z.animations=[];for(let W=0;W<this.animations.length;W++){let Y=this.animations[W];Z.animations.push(K($.animations,Y))}}if(J){let W=X($.geometries),Y=X($.materials),q=X($.textures),G=X($.images),H=X($.shapes),U=X($.skeletons),F=X($.animations),V=X($.nodes);if(W.length>0)Q.geometries=W;if(Y.length>0)Q.materials=Y;if(q.length>0)Q.textures=q;if(G.length>0)Q.images=G;if(H.length>0)Q.shapes=H;if(U.length>0)Q.skeletons=U;if(F.length>0)Q.animations=F;if(V.length>0)Q.nodes=V}return Q.object=Z,Q;function X(W){let Y=[];for(let q in W){let G=W[q];delete G.metadata,Y.push(G)}return Y}}clone($){return new this.constructor().copy(this,$)}copy($,J=!0){if(this.name=$.name,this.up.copy($.up),this.position.copy($.position),this.rotation.order=$.rotation.order,this.quaternion.copy($.quaternion),this.scale.copy($.scale),this.matrix.copy($.matrix),this.matrixWorld.copy($.matrixWorld),this.matrixAutoUpdate=$.matrixAutoUpdate,this.matrixWorldAutoUpdate=$.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=$.matrixWorldNeedsUpdate,this.layers.mask=$.layers.mask,this.visible=$.visible,this.castShadow=$.castShadow,this.receiveShadow=$.receiveShadow,this.frustumCulled=$.frustumCulled,this.renderOrder=$.renderOrder,this.animations=$.animations.slice(),this.userData=JSON.parse(JSON.stringify($.userData)),J===!0)for(let Q=0;Q<$.children.length;Q++){let Z=$.children[Q];this.add(Z.clone())}return this}}E1.DEFAULT_UP=new C(0,1,0);E1.DEFAULT_MATRIX_AUTO_UPDATE=!0;E1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var D5=new C,b5=new C,$9=new C,v5=new C,g6=new C,m6=new C,pJ=new C,J9=new C,Q9=new C,Z9=new C,K9=new J1,X9=new J1,W9=new J1;class M5{constructor($=new C,J=new C,Q=new C){this.a=$,this.b=J,this.c=Q}static getNormal($,J,Q,Z){Z.subVectors(Q,J),D5.subVectors($,J),Z.cross(D5);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord($,J,Q,Z,K){D5.subVectors(Z,J),b5.subVectors(Q,J),$9.subVectors($,J);let X=D5.dot(D5),W=D5.dot(b5),Y=D5.dot($9),q=b5.dot(b5),G=b5.dot($9),H=X*q-W*W;if(H===0)return K.set(0,0,0),null;let U=1/H,F=(q*Y-W*G)*U,V=(X*G-W*Y)*U;return K.set(1-F-V,V,F)}static containsPoint($,J,Q,Z){if(this.getBarycoord($,J,Q,Z,v5)===null)return!1;return v5.x>=0&&v5.y>=0&&v5.x+v5.y<=1}static getInterpolation($,J,Q,Z,K,X,W,Y){if(this.getBarycoord($,J,Q,Z,v5)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(K,v5.x),Y.addScaledVector(X,v5.y),Y.addScaledVector(W,v5.z),Y}static getInterpolatedAttribute($,J,Q,Z,K,X){return K9.setScalar(0),X9.setScalar(0),W9.setScalar(0),K9.fromBufferAttribute($,J),X9.fromBufferAttribute($,Q),W9.fromBufferAttribute($,Z),X.setScalar(0),X.addScaledVector(K9,K.x),X.addScaledVector(X9,K.y),X.addScaledVector(W9,K.z),X}static isFrontFacing($,J,Q,Z){return D5.subVectors(Q,J),b5.subVectors($,J),D5.cross(b5).dot(Z)<0?!0:!1}set($,J,Q){return this.a.copy($),this.b.copy(J),this.c.copy(Q),this}setFromPointsAndIndices($,J,Q,Z){return this.a.copy($[J]),this.b.copy($[Q]),this.c.copy($[Z]),this}setFromAttributeAndIndices($,J,Q,Z){return this.a.fromBufferAttribute($,J),this.b.fromBufferAttribute($,Q),this.c.fromBufferAttribute($,Z),this}clone(){return new this.constructor().copy(this)}copy($){return this.a.copy($.a),this.b.copy($.b),this.c.copy($.c),this}getArea(){return D5.subVectors(this.c,this.b),b5.subVectors(this.a,this.b),D5.cross(b5).length()*0.5}getMidpoint($){return $.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal($){return M5.getNormal(this.a,this.b,this.c,$)}getPlane($){return $.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord($,J){return M5.getBarycoord($,this.a,this.b,this.c,J)}getInterpolation($,J,Q,Z,K){return M5.getInterpolation($,this.a,this.b,this.c,J,Q,Z,K)}containsPoint($){return M5.containsPoint($,this.a,this.b,this.c)}isFrontFacing($){return M5.isFrontFacing(this.a,this.b,this.c,$)}intersectsBox($){return $.intersectsTriangle(this)}closestPointToPoint($,J){let Q=this.a,Z=this.b,K=this.c,X,W;g6.subVectors(Z,Q),m6.subVectors(K,Q),J9.subVectors($,Q);let Y=g6.dot(J9),q=m6.dot(J9);if(Y<=0&&q<=0)return J.copy(Q);Q9.subVectors($,Z);let G=g6.dot(Q9),H=m6.dot(Q9);if(G>=0&&H<=G)return J.copy(Z);let U=Y*H-G*q;if(U<=0&&Y>=0&&G<=0)return X=Y/(Y-G),J.copy(Q).addScaledVector(g6,X);Z9.subVectors($,K);let F=g6.dot(Z9),V=m6.dot(Z9);if(V>=0&&F<=V)return J.copy(K);let N=F*q-Y*V;if(N<=0&&q>=0&&V<=0)return W=q/(q-V),J.copy(Q).addScaledVector(m6,W);let z=G*V-F*H;if(z<=0&&H-G>=0&&F-V>=0)return pJ.subVectors(K,Z),W=(H-G)/(H-G+(F-V)),J.copy(Z).addScaledVector(pJ,W);let D=1/(z+N+U);return X=N*D,W=U*D,J.copy(Q).addScaledVector(g6,X).addScaledVector(m6,W)}equals($){return $.a.equals(this.a)&&$.b.equals(this.b)&&$.c.equals(this.c)}}var r2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Q6={h:0,s:0,l:0},L4={h:0,s:0,l:0};function Y9($,J,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return $+(J-$)*6*Q;if(Q<0.5)return J;if(Q<0.6666666666666666)return $+(J-$)*6*(0.6666666666666666-Q);return $}class V0{constructor($,J,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set($,J,Q)}set($,J,Q){if(J===void 0&&Q===void 0){let Z=$;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB($,J,Q);return this}setScalar($){return this.r=$,this.g=$,this.b=$,this}setHex($,J="srgb"){return $=Math.floor($),this.r=($>>16&255)/255,this.g=($>>8&255)/255,this.b=($&255)/255,$1.toWorkingColorSpace(this,J),this}setRGB($,J,Q,Z=$1.workingColorSpace){return this.r=$,this.g=J,this.b=Q,$1.toWorkingColorSpace(this,Z),this}setHSL($,J,Q,Z=$1.workingColorSpace){if($=T9($,1),J=L1(J,0,1),Q=L1(Q,0,1),J===0)this.r=this.g=this.b=Q;else{let K=Q<=0.5?Q*(1+J):Q+J-Q*J,X=2*Q-K;this.r=Y9(X,K,$+0.3333333333333333),this.g=Y9(X,K,$),this.b=Y9(X,K,$-0.3333333333333333)}return $1.toWorkingColorSpace(this,Z),this}setStyle($,J="srgb"){function Q(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+$+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec($)){let K,X=Z[1],W=Z[2];switch(X){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return Q(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,J);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return Q(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,J);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return Q(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,J);break;default:console.warn("THREE.Color: Unknown color model "+$)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec($)){let K=Z[1],X=K.length;if(X===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,J);else if(X===6)return this.setHex(parseInt(K,16),J);else console.warn("THREE.Color: Invalid hex color "+$)}else if($&&$.length>0)return this.setColorName($,J);return this}setColorName($,J="srgb"){let Q=r2[$.toLowerCase()];if(Q!==void 0)this.setHex(Q,J);else console.warn("THREE.Color: Unknown color "+$);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy($){return this.r=$.r,this.g=$.g,this.b=$.b,this}copySRGBToLinear($){return this.r=p5($.r),this.g=p5($.g),this.b=p5($.b),this}copyLinearToSRGB($){return this.r=a6($.r),this.g=a6($.g),this.b=a6($.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex($="srgb"){return $1.fromWorkingColorSpace(v1.copy(this),$),Math.round(L1(v1.r*255,0,255))*65536+Math.round(L1(v1.g*255,0,255))*256+Math.round(L1(v1.b*255,0,255))}getHexString($="srgb"){return("000000"+this.getHex($).toString(16)).slice(-6)}getHSL($,J=$1.workingColorSpace){$1.fromWorkingColorSpace(v1.copy(this),J);let{r:Q,g:Z,b:K}=v1,X=Math.max(Q,Z,K),W=Math.min(Q,Z,K),Y,q,G=(W+X)/2;if(W===X)Y=0,q=0;else{let H=X-W;switch(q=G<=0.5?H/(X+W):H/(2-X-W),X){case Q:Y=(Z-K)/H+(Z<K?6:0);break;case Z:Y=(K-Q)/H+2;break;case K:Y=(Q-Z)/H+4;break}Y/=6}return $.h=Y,$.s=q,$.l=G,$}getRGB($,J=$1.workingColorSpace){return $1.fromWorkingColorSpace(v1.copy(this),J),$.r=v1.r,$.g=v1.g,$.b=v1.b,$}getStyle($="srgb"){$1.fromWorkingColorSpace(v1.copy(this),$);let{r:J,g:Q,b:Z}=v1;if($!=="srgb")return`color(${$} ${J.toFixed(3)} ${Q.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(J*255)},${Math.round(Q*255)},${Math.round(Z*255)})`}offsetHSL($,J,Q){return this.getHSL(Q6),this.setHSL(Q6.h+$,Q6.s+J,Q6.l+Q)}add($){return this.r+=$.r,this.g+=$.g,this.b+=$.b,this}addColors($,J){return this.r=$.r+J.r,this.g=$.g+J.g,this.b=$.b+J.b,this}addScalar($){return this.r+=$,this.g+=$,this.b+=$,this}sub($){return this.r=Math.max(0,this.r-$.r),this.g=Math.max(0,this.g-$.g),this.b=Math.max(0,this.b-$.b),this}multiply($){return this.r*=$.r,this.g*=$.g,this.b*=$.b,this}multiplyScalar($){return this.r*=$,this.g*=$,this.b*=$,this}lerp($,J){return this.r+=($.r-this.r)*J,this.g+=($.g-this.g)*J,this.b+=($.b-this.b)*J,this}lerpColors($,J,Q){return this.r=$.r+(J.r-$.r)*Q,this.g=$.g+(J.g-$.g)*Q,this.b=$.b+(J.b-$.b)*Q,this}lerpHSL($,J){this.getHSL(Q6),$.getHSL(L4);let Q=S8(Q6.h,L4.h,J),Z=S8(Q6.s,L4.s,J),K=S8(Q6.l,L4.l,J);return this.setHSL(Q,Z,K),this}setFromVector3($){return this.r=$.x,this.g=$.y,this.b=$.z,this}applyMatrix3($){let J=this.r,Q=this.g,Z=this.b,K=$.elements;return this.r=K[0]*J+K[3]*Q+K[6]*Z,this.g=K[1]*J+K[4]*Q+K[7]*Z,this.b=K[2]*J+K[5]*Q+K[8]*Z,this}equals($){return $.r===this.r&&$.g===this.g&&$.b===this.b}fromArray($,J=0){return this.r=$[J],this.g=$[J+1],this.b=$[J+2],this}toArray($=[],J=0){return $[J]=this.r,$[J+1]=this.g,$[J+2]=this.b,$}fromBufferAttribute($,J){return this.r=$.getX(J),this.g=$.getY(J),this.b=$.getZ(J),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var v1=new V0;V0.NAMES=r2;var z3=0;class A5 extends X6{static get type(){return"Material"}get type(){return this.constructor.type}set type($){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:z3++}),this.uuid=L6(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest($){if(this._alphaTest>0!==$>0)this.version++;this._alphaTest=$}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues($){if($===void 0)return;for(let J in $){let Q=$[J];if(Q===void 0){console.warn(`THREE.Material: parameter '${J}' has value of undefined.`);continue}let Z=this[J];if(Z===void 0){console.warn(`THREE.Material: '${J}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(Q);else if(Z&&Z.isVector3&&(Q&&Q.isVector3))Z.copy(Q);else this[J]=Q}}toJSON($){let J=$===void 0||typeof $==="string";if(J)$={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON($).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON($).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON($).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON($).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON($).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON($).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON($).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON($).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON($).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON($).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON($).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON($).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON($).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON($).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON($).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON($).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON($).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON($).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON($).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON($).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON($).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON($).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON($).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON($).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function Z(K){let X=[];for(let W in K){let Y=K[W];delete Y.metadata,X.push(Y)}return X}if(J){let K=Z($.textures),X=Z($.images);if(K.length>0)Q.textures=K;if(X.length>0)Q.images=X}return Q}clone(){return new this.constructor().copy(this)}copy($){this.name=$.name,this.blending=$.blending,this.side=$.side,this.vertexColors=$.vertexColors,this.opacity=$.opacity,this.transparent=$.transparent,this.blendSrc=$.blendSrc,this.blendDst=$.blendDst,this.blendEquation=$.blendEquation,this.blendSrcAlpha=$.blendSrcAlpha,this.blendDstAlpha=$.blendDstAlpha,this.blendEquationAlpha=$.blendEquationAlpha,this.blendColor.copy($.blendColor),this.blendAlpha=$.blendAlpha,this.depthFunc=$.depthFunc,this.depthTest=$.depthTest,this.depthWrite=$.depthWrite,this.stencilWriteMask=$.stencilWriteMask,this.stencilFunc=$.stencilFunc,this.stencilRef=$.stencilRef,this.stencilFuncMask=$.stencilFuncMask,this.stencilFail=$.stencilFail,this.stencilZFail=$.stencilZFail,this.stencilZPass=$.stencilZPass,this.stencilWrite=$.stencilWrite;let J=$.clippingPlanes,Q=null;if(J!==null){let Z=J.length;Q=Array(Z);for(let K=0;K!==Z;++K)Q[K]=J[K].clone()}return this.clippingPlanes=Q,this.clipIntersection=$.clipIntersection,this.clipShadows=$.clipShadows,this.shadowSide=$.shadowSide,this.colorWrite=$.colorWrite,this.precision=$.precision,this.polygonOffset=$.polygonOffset,this.polygonOffsetFactor=$.polygonOffsetFactor,this.polygonOffsetUnits=$.polygonOffsetUnits,this.dithering=$.dithering,this.alphaTest=$.alphaTest,this.alphaHash=$.alphaHash,this.alphaToCoverage=$.alphaToCoverage,this.premultipliedAlpha=$.premultipliedAlpha,this.forceSinglePass=$.forceSinglePass,this.visible=$.visible,this.toneMapped=$.toneMapped,this.userData=JSON.parse(JSON.stringify($.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate($){if($===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class g5 extends A5{static get type(){return"MeshBasicMaterial"}constructor($){super();this.isMeshBasicMaterial=!0,this.color=new V0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Z5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.specularMap=$.specularMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.combine=$.combine,this.reflectivity=$.reflectivity,this.refractionRatio=$.refractionRatio,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.fog=$.fog,this}}var _1=new C,k4=new s;class O1{constructor($,J,Q=!1){if(Array.isArray($))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=$,this.itemSize=J,this.count=$!==void 0?$.length/J:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate($){if($===!0)this.version++}setUsage($){return this.usage=$,this}addUpdateRange($,J){this.updateRanges.push({start:$,count:J})}clearUpdateRanges(){this.updateRanges.length=0}copy($){return this.name=$.name,this.array=new $.array.constructor($.array),this.itemSize=$.itemSize,this.count=$.count,this.normalized=$.normalized,this.usage=$.usage,this.gpuType=$.gpuType,this}copyAt($,J,Q){$*=this.itemSize,Q*=J.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[$+Z]=J.array[Q+Z];return this}copyArray($){return this.array.set($),this}applyMatrix3($){if(this.itemSize===2)for(let J=0,Q=this.count;J<Q;J++)k4.fromBufferAttribute(this,J),k4.applyMatrix3($),this.setXY(J,k4.x,k4.y);else if(this.itemSize===3)for(let J=0,Q=this.count;J<Q;J++)_1.fromBufferAttribute(this,J),_1.applyMatrix3($),this.setXYZ(J,_1.x,_1.y,_1.z);return this}applyMatrix4($){for(let J=0,Q=this.count;J<Q;J++)_1.fromBufferAttribute(this,J),_1.applyMatrix4($),this.setXYZ(J,_1.x,_1.y,_1.z);return this}applyNormalMatrix($){for(let J=0,Q=this.count;J<Q;J++)_1.fromBufferAttribute(this,J),_1.applyNormalMatrix($),this.setXYZ(J,_1.x,_1.y,_1.z);return this}transformDirection($){for(let J=0,Q=this.count;J<Q;J++)_1.fromBufferAttribute(this,J),_1.transformDirection($),this.setXYZ(J,_1.x,_1.y,_1.z);return this}set($,J=0){return this.array.set($,J),this}getComponent($,J){let Q=this.array[$*this.itemSize+J];if(this.normalized)Q=i6(Q,this.array);return Q}setComponent($,J,Q){if(this.normalized)Q=u1(Q,this.array);return this.array[$*this.itemSize+J]=Q,this}getX($){let J=this.array[$*this.itemSize];if(this.normalized)J=i6(J,this.array);return J}setX($,J){if(this.normalized)J=u1(J,this.array);return this.array[$*this.itemSize]=J,this}getY($){let J=this.array[$*this.itemSize+1];if(this.normalized)J=i6(J,this.array);return J}setY($,J){if(this.normalized)J=u1(J,this.array);return this.array[$*this.itemSize+1]=J,this}getZ($){let J=this.array[$*this.itemSize+2];if(this.normalized)J=i6(J,this.array);return J}setZ($,J){if(this.normalized)J=u1(J,this.array);return this.array[$*this.itemSize+2]=J,this}getW($){let J=this.array[$*this.itemSize+3];if(this.normalized)J=i6(J,this.array);return J}setW($,J){if(this.normalized)J=u1(J,this.array);return this.array[$*this.itemSize+3]=J,this}setXY($,J,Q){if($*=this.itemSize,this.normalized)J=u1(J,this.array),Q=u1(Q,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this}setXYZ($,J,Q,Z){if($*=this.itemSize,this.normalized)J=u1(J,this.array),Q=u1(Q,this.array),Z=u1(Z,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this}setXYZW($,J,Q,Z,K){if($*=this.itemSize,this.normalized)J=u1(J,this.array),Q=u1(Q,this.array),Z=u1(Z,this.array),K=u1(K,this.array);return this.array[$+0]=J,this.array[$+1]=Q,this.array[$+2]=Z,this.array[$+3]=K,this}onUpload($){return this.onUploadCallback=$,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let $={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")$.name=this.name;if(this.usage!==35044)$.usage=this.usage;return $}}class x9 extends O1{constructor($,J,Q){super(new Uint16Array($),J,Q)}}class y9 extends O1{constructor($,J,Q){super(new Uint32Array($),J,Q)}}class o0 extends O1{constructor($,J,Q){super(new Float32Array($),J,Q)}}var O3=0,Y5=new i0,q9=new E1,l6=new C,Q5=new W6,_8=new W6,I1=new C;class G1 extends X6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O3++}),this.uuid=L6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex($){if(Array.isArray($))this.index=new((i2($))?y9:x9)($,1);else this.index=$;return this}setIndirect($){return this.indirect=$,this}getIndirect(){return this.indirect}getAttribute($){return this.attributes[$]}setAttribute($,J){return this.attributes[$]=J,this}deleteAttribute($){return delete this.attributes[$],this}hasAttribute($){return this.attributes[$]!==void 0}addGroup($,J,Q=0){this.groups.push({start:$,count:J,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange($,J){this.drawRange.start=$,this.drawRange.count=J}applyMatrix4($){let J=this.attributes.position;if(J!==void 0)J.applyMatrix4($),J.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let K=new d0().getNormalMatrix($);Q.applyNormalMatrix(K),Q.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection($),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion($){return Y5.makeRotationFromQuaternion($),this.applyMatrix4(Y5),this}rotateX($){return Y5.makeRotationX($),this.applyMatrix4(Y5),this}rotateY($){return Y5.makeRotationY($),this.applyMatrix4(Y5),this}rotateZ($){return Y5.makeRotationZ($),this.applyMatrix4(Y5),this}translate($,J,Q){return Y5.makeTranslation($,J,Q),this.applyMatrix4(Y5),this}scale($,J,Q){return Y5.makeScale($,J,Q),this.applyMatrix4(Y5),this}lookAt($){return q9.lookAt($),q9.updateMatrix(),this.applyMatrix4(q9.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(l6).negate(),this.translate(l6.x,l6.y,l6.z),this}setFromPoints($){let J=this.getAttribute("position");if(J===void 0){let Q=[];for(let Z=0,K=$.length;Z<K;Z++){let X=$[Z];Q.push(X.x,X.y,X.z||0)}this.setAttribute("position",new o0(Q,3))}else{for(let Q=0,Z=J.count;Q<Z;Q++){let K=$[Q];J.setXYZ(Q,K.x,K.y,K.z||0)}if($.length>J.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");J.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new W6;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if($!==void 0){if(this.boundingBox.setFromBufferAttribute($),J)for(let Q=0,Z=J.length;Q<Z;Q++){let K=J[Q];if(Q5.setFromBufferAttribute(K),this.morphTargetsRelative)I1.addVectors(this.boundingBox.min,Q5.min),this.boundingBox.expandByPoint(I1),I1.addVectors(this.boundingBox.max,Q5.max),this.boundingBox.expandByPoint(I1);else this.boundingBox.expandByPoint(Q5.min),this.boundingBox.expandByPoint(Q5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new N5;let $=this.attributes.position,J=this.morphAttributes.position;if($&&$.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if($){let Q=this.boundingSphere.center;if(Q5.setFromBufferAttribute($),J)for(let K=0,X=J.length;K<X;K++){let W=J[K];if(_8.setFromBufferAttribute(W),this.morphTargetsRelative)I1.addVectors(Q5.min,_8.min),Q5.expandByPoint(I1),I1.addVectors(Q5.max,_8.max),Q5.expandByPoint(I1);else Q5.expandByPoint(_8.min),Q5.expandByPoint(_8.max)}Q5.getCenter(Q);let Z=0;for(let K=0,X=$.count;K<X;K++)I1.fromBufferAttribute($,K),Z=Math.max(Z,Q.distanceToSquared(I1));if(J)for(let K=0,X=J.length;K<X;K++){let W=J[K],Y=this.morphTargetsRelative;for(let q=0,G=W.count;q<G;q++){if(I1.fromBufferAttribute(W,q),Y)l6.fromBufferAttribute($,q),I1.add(l6);Z=Math.max(Z,Q.distanceToSquared(I1))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let $=this.index,J=this.attributes;if($===null||J.position===void 0||J.normal===void 0||J.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:Z,uv:K}=J;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new O1(new Float32Array(4*Q.count),4));let X=this.getAttribute("tangent"),W=[],Y=[];for(let A=0;A<Q.count;A++)W[A]=new C,Y[A]=new C;let q=new C,G=new C,H=new C,U=new s,F=new s,V=new s,N=new C,z=new C;function D(A,f,_){q.fromBufferAttribute(Q,A),G.fromBufferAttribute(Q,f),H.fromBufferAttribute(Q,_),U.fromBufferAttribute(K,A),F.fromBufferAttribute(K,f),V.fromBufferAttribute(K,_),G.sub(q),H.sub(q),F.sub(U),V.sub(U);let B=1/(F.x*V.y-V.x*F.y);if(!isFinite(B))return;N.copy(G).multiplyScalar(V.y).addScaledVector(H,-F.y).multiplyScalar(B),z.copy(H).multiplyScalar(F.x).addScaledVector(G,-V.x).multiplyScalar(B),W[A].add(N),W[f].add(N),W[_].add(N),Y[A].add(z),Y[f].add(z),Y[_].add(z)}let M=this.groups;if(M.length===0)M=[{start:0,count:$.count}];for(let A=0,f=M.length;A<f;++A){let _=M[A],B=_.start,T=_.count;for(let x=B,b=B+T;x<b;x+=3)D($.getX(x+0),$.getX(x+1),$.getX(x+2))}let R=new C,O=new C,w=new C,S=new C;function k(A){w.fromBufferAttribute(Z,A),S.copy(w);let f=W[A];R.copy(f),R.sub(w.multiplyScalar(w.dot(f))).normalize(),O.crossVectors(S,f);let B=O.dot(Y[A])<0?-1:1;X.setXYZW(A,R.x,R.y,R.z,B)}for(let A=0,f=M.length;A<f;++A){let _=M[A],B=_.start,T=_.count;for(let x=B,b=B+T;x<b;x+=3)k($.getX(x+0)),k($.getX(x+1)),k($.getX(x+2))}}computeVertexNormals(){let $=this.index,J=this.getAttribute("position");if(J!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new O1(new Float32Array(J.count*3),3),this.setAttribute("normal",Q);else for(let U=0,F=Q.count;U<F;U++)Q.setXYZ(U,0,0,0);let Z=new C,K=new C,X=new C,W=new C,Y=new C,q=new C,G=new C,H=new C;if($)for(let U=0,F=$.count;U<F;U+=3){let V=$.getX(U+0),N=$.getX(U+1),z=$.getX(U+2);Z.fromBufferAttribute(J,V),K.fromBufferAttribute(J,N),X.fromBufferAttribute(J,z),G.subVectors(X,K),H.subVectors(Z,K),G.cross(H),W.fromBufferAttribute(Q,V),Y.fromBufferAttribute(Q,N),q.fromBufferAttribute(Q,z),W.add(G),Y.add(G),q.add(G),Q.setXYZ(V,W.x,W.y,W.z),Q.setXYZ(N,Y.x,Y.y,Y.z),Q.setXYZ(z,q.x,q.y,q.z)}else for(let U=0,F=J.count;U<F;U+=3)Z.fromBufferAttribute(J,U+0),K.fromBufferAttribute(J,U+1),X.fromBufferAttribute(J,U+2),G.subVectors(X,K),H.subVectors(Z,K),G.cross(H),Q.setXYZ(U+0,G.x,G.y,G.z),Q.setXYZ(U+1,G.x,G.y,G.z),Q.setXYZ(U+2,G.x,G.y,G.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let $=this.attributes.normal;for(let J=0,Q=$.count;J<Q;J++)I1.fromBufferAttribute($,J),I1.normalize(),$.setXYZ(J,I1.x,I1.y,I1.z)}toNonIndexed(){function $(W,Y){let{array:q,itemSize:G,normalized:H}=W,U=new q.constructor(Y.length*G),F=0,V=0;for(let N=0,z=Y.length;N<z;N++){if(W.isInterleavedBufferAttribute)F=Y[N]*W.data.stride+W.offset;else F=Y[N]*G;for(let D=0;D<G;D++)U[V++]=q[F++]}return new O1(U,G,H)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let J=new G1,Q=this.index.array,Z=this.attributes;for(let W in Z){let Y=Z[W],q=$(Y,Q);J.setAttribute(W,q)}let K=this.morphAttributes;for(let W in K){let Y=[],q=K[W];for(let G=0,H=q.length;G<H;G++){let U=q[G],F=$(U,Q);Y.push(F)}J.morphAttributes[W]=Y}J.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let W=0,Y=X.length;W<Y;W++){let q=X[W];J.addGroup(q.start,q.count,q.materialIndex)}return J}toJSON(){let $={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(Object.keys(this.userData).length>0)$.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let q in Y)if(Y[q]!==void 0)$[q]=Y[q];return $}$.data={attributes:{}};let J=this.index;if(J!==null)$.data.index={type:J.array.constructor.name,array:Array.prototype.slice.call(J.array)};let Q=this.attributes;for(let Y in Q){let q=Q[Y];$.data.attributes[Y]=q.toJSON($.data)}let Z={},K=!1;for(let Y in this.morphAttributes){let q=this.morphAttributes[Y],G=[];for(let H=0,U=q.length;H<U;H++){let F=q[H];G.push(F.toJSON($.data))}if(G.length>0)Z[Y]=G,K=!0}if(K)$.data.morphAttributes=Z,$.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)$.data.groups=JSON.parse(JSON.stringify(X));let W=this.boundingSphere;if(W!==null)$.data.boundingSphere={center:W.center.toArray(),radius:W.radius};return $}clone(){return new this.constructor().copy(this)}copy($){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let J={};this.name=$.name;let Q=$.index;if(Q!==null)this.setIndex(Q.clone(J));let Z=$.attributes;for(let q in Z){let G=Z[q];this.setAttribute(q,G.clone(J))}let K=$.morphAttributes;for(let q in K){let G=[],H=K[q];for(let U=0,F=H.length;U<F;U++)G.push(H[U].clone(J));this.morphAttributes[q]=G}this.morphTargetsRelative=$.morphTargetsRelative;let X=$.groups;for(let q=0,G=X.length;q<G;q++){let H=X[q];this.addGroup(H.start,H.count,H.materialIndex)}let W=$.boundingBox;if(W!==null)this.boundingBox=W.clone();let Y=$.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=$.drawRange.start,this.drawRange.count=$.drawRange.count,this.userData=$.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var gJ=new i0,N6=new Q8,A4=new N5,mJ=new C,T4=new C,P4=new C,I4=new C,G9=new C,S4=new C,lJ=new C,x4=new C;class R0 extends E1{constructor($=new G1,J=new g5){super();this.isMesh=!0,this.type="Mesh",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){if(super.copy($,J),$.morphTargetInfluences!==void 0)this.morphTargetInfluences=$.morphTargetInfluences.slice();if($.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},$.morphTargetDictionary);return this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}getVertexPosition($,J){let Q=this.geometry,Z=Q.attributes.position,K=Q.morphAttributes.position,X=Q.morphTargetsRelative;J.fromBufferAttribute(Z,$);let W=this.morphTargetInfluences;if(K&&W){S4.set(0,0,0);for(let Y=0,q=K.length;Y<q;Y++){let G=W[Y],H=K[Y];if(G===0)continue;if(G9.fromBufferAttribute(H,$),X)S4.addScaledVector(G9,G);else S4.addScaledVector(G9.sub(J),G)}J.add(S4)}return J}raycast($,J){let Q=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(A4.copy(Q.boundingSphere),A4.applyMatrix4(K),N6.copy($.ray).recast($.near),A4.containsPoint(N6.origin)===!1){if(N6.intersectSphere(A4,mJ)===null)return;if(N6.origin.distanceToSquared(mJ)>($.far-$.near)**2)return}if(gJ.copy(K).invert(),N6.copy($.ray).applyMatrix4(gJ),Q.boundingBox!==null){if(N6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections($,J,N6)}_computeIntersections($,J,Q){let Z,K=this.geometry,X=this.material,W=K.index,Y=K.attributes.position,q=K.attributes.uv,G=K.attributes.uv1,H=K.attributes.normal,U=K.groups,F=K.drawRange;if(W!==null)if(Array.isArray(X))for(let V=0,N=U.length;V<N;V++){let z=U[V],D=X[z.materialIndex],M=Math.max(z.start,F.start),R=Math.min(W.count,Math.min(z.start+z.count,F.start+F.count));for(let O=M,w=R;O<w;O+=3){let S=W.getX(O),k=W.getX(O+1),A=W.getX(O+2);if(Z=y4(this,D,$,Q,q,G,H,S,k,A),Z)Z.faceIndex=Math.floor(O/3),Z.face.materialIndex=z.materialIndex,J.push(Z)}}else{let V=Math.max(0,F.start),N=Math.min(W.count,F.start+F.count);for(let z=V,D=N;z<D;z+=3){let M=W.getX(z),R=W.getX(z+1),O=W.getX(z+2);if(Z=y4(this,X,$,Q,q,G,H,M,R,O),Z)Z.faceIndex=Math.floor(z/3),J.push(Z)}}else if(Y!==void 0)if(Array.isArray(X))for(let V=0,N=U.length;V<N;V++){let z=U[V],D=X[z.materialIndex],M=Math.max(z.start,F.start),R=Math.min(Y.count,Math.min(z.start+z.count,F.start+F.count));for(let O=M,w=R;O<w;O+=3){let S=O,k=O+1,A=O+2;if(Z=y4(this,D,$,Q,q,G,H,S,k,A),Z)Z.faceIndex=Math.floor(O/3),Z.face.materialIndex=z.materialIndex,J.push(Z)}}else{let V=Math.max(0,F.start),N=Math.min(Y.count,F.start+F.count);for(let z=V,D=N;z<D;z+=3){let M=z,R=z+1,O=z+2;if(Z=y4(this,X,$,Q,q,G,H,M,R,O),Z)Z.faceIndex=Math.floor(z/3),J.push(Z)}}}}function R3($,J,Q,Z,K,X,W,Y){let q;if(J.side===1)q=Z.intersectTriangle(W,X,K,!0,Y);else q=Z.intersectTriangle(K,X,W,J.side===0,Y);if(q===null)return null;x4.copy(Y),x4.applyMatrix4($.matrixWorld);let G=Q.ray.origin.distanceTo(x4);if(G<Q.near||G>Q.far)return null;return{distance:G,point:x4.clone(),object:$}}function y4($,J,Q,Z,K,X,W,Y,q,G){$.getVertexPosition(Y,T4),$.getVertexPosition(q,P4),$.getVertexPosition(G,I4);let H=R3($,J,Q,Z,T4,P4,I4,lJ);if(H){let U=new C;if(M5.getBarycoord(lJ,T4,P4,I4,U),K)H.uv=M5.getInterpolatedAttribute(K,Y,q,G,U,new s);if(X)H.uv1=M5.getInterpolatedAttribute(X,Y,q,G,U,new s);if(W){if(H.normal=M5.getInterpolatedAttribute(W,Y,q,G,U,new C),H.normal.dot(Z.direction)>0)H.normal.multiplyScalar(-1)}let F={a:Y,b:q,c:G,normal:new C,materialIndex:0};M5.getNormal(T4,P4,I4,F.normal),H.face=F,H.barycoord=U}return H}class M1 extends G1{constructor($=1,J=1,Q=1,Z=1,K=1,X=1){super();this.type="BoxGeometry",this.parameters={width:$,height:J,depth:Q,widthSegments:Z,heightSegments:K,depthSegments:X};let W=this;Z=Math.floor(Z),K=Math.floor(K),X=Math.floor(X);let Y=[],q=[],G=[],H=[],U=0,F=0;V("z","y","x",-1,-1,Q,J,$,X,K,0),V("z","y","x",1,-1,Q,J,-$,X,K,1),V("x","z","y",1,1,$,Q,J,Z,X,2),V("x","z","y",1,-1,$,Q,-J,Z,X,3),V("x","y","z",1,-1,$,J,Q,Z,K,4),V("x","y","z",-1,-1,$,J,-Q,Z,K,5),this.setIndex(Y),this.setAttribute("position",new o0(q,3)),this.setAttribute("normal",new o0(G,3)),this.setAttribute("uv",new o0(H,2));function V(N,z,D,M,R,O,w,S,k,A,f){let _=O/k,B=w/A,T=O/2,x=w/2,b=S/2,v=k+1,m=A+1,d=0,o=0,g=new C;for(let K0=0;K0<m;K0++){let n=K0*B-x;for(let X0=0;X0<v;X0++){let M0=X0*_-T;g[N]=M0*M,g[z]=n*R,g[D]=b,q.push(g.x,g.y,g.z),g[N]=0,g[z]=0,g[D]=S>0?1:-1,G.push(g.x,g.y,g.z),H.push(X0/k),H.push(1-K0/A),d+=1}}for(let K0=0;K0<A;K0++)for(let n=0;n<k;n++){let X0=U+n+v*K0,M0=U+n+v*(K0+1),c=U+(n+1)+v*(K0+1),Q0=U+(n+1)+v*K0;Y.push(X0,M0,Q0),Y.push(M0,c,Q0),o+=6}W.addGroup(F,o,f),F+=o,U+=d}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new M1($.width,$.height,$.depth,$.widthSegments,$.heightSegments,$.depthSegments)}}function r6($){let J={};for(let Q in $){J[Q]={};for(let Z in $[Q]){let K=$[Q][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),J[Q][Z]=null;else J[Q][Z]=K.clone();else if(Array.isArray(K))J[Q][Z]=K.slice();else J[Q][Z]=K}}return J}function d1($){let J={};for(let Q=0;Q<$.length;Q++){let Z=r6($[Q]);for(let K in Z)J[K]=Z[K]}return J}function B3($){let J=[];for(let Q=0;Q<$.length;Q++)J.push($[Q].clone());return J}function t2($){let J=$.getRenderTarget();if(J===null)return $.outputColorSpace;if(J.isXRRenderTarget===!0)return J.texture.colorSpace;return $1.workingColorSpace}var c1={clone:r6,merge:d1},w3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class U1 extends A5{static get type(){return"ShaderMaterial"}constructor($){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w3,this.fragmentShader=E3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,$!==void 0)this.setValues($)}copy($){return super.copy($),this.fragmentShader=$.fragmentShader,this.vertexShader=$.vertexShader,this.uniforms=r6($.uniforms),this.uniformsGroups=B3($.uniformsGroups),this.defines=Object.assign({},$.defines),this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.fog=$.fog,this.lights=$.lights,this.clipping=$.clipping,this.extensions=Object.assign({},$.extensions),this.glslVersion=$.glslVersion,this}toJSON($){let J=super.toJSON($);J.glslVersion=this.glslVersion,J.uniforms={};for(let Z in this.uniforms){let X=this.uniforms[Z].value;if(X&&X.isTexture)J.uniforms[Z]={type:"t",value:X.toJSON($).uuid};else if(X&&X.isColor)J.uniforms[Z]={type:"c",value:X.getHex()};else if(X&&X.isVector2)J.uniforms[Z]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)J.uniforms[Z]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)J.uniforms[Z]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)J.uniforms[Z]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)J.uniforms[Z]={type:"m4",value:X.toArray()};else J.uniforms[Z]={value:X}}if(Object.keys(this.defines).length>0)J.defines=this.defines;J.vertexShader=this.vertexShader,J.fragmentShader=this.fragmentShader,J.lights=this.lights,J.clipping=this.clipping;let Q={};for(let Z in this.extensions)if(this.extensions[Z]===!0)Q[Z]=!0;if(Object.keys(Q).length>0)J.extensions=Q;return J}}class h9 extends E1{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new i0,this.projectionMatrix=new i0,this.projectionMatrixInverse=new i0,this.coordinateSystem=2000}copy($,J){return super.copy($,J),this.matrixWorldInverse.copy($.matrixWorldInverse),this.projectionMatrix.copy($.projectionMatrix),this.projectionMatrixInverse.copy($.projectionMatrixInverse),this.coordinateSystem=$.coordinateSystem,this}getWorldDirection($){return super.getWorldDirection($).negate()}updateMatrixWorld($){super.updateMatrixWorld($),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix($,J){super.updateWorldMatrix($,J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Z6=new C,uJ=new s,dJ=new s;class h1 extends h9{constructor($=50,J=1,Q=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=$,this.zoom=1,this.near=Q,this.far=Z,this.focus=10,this.aspect=J,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.fov=$.fov,this.zoom=$.zoom,this.near=$.near,this.far=$.far,this.focus=$.focus,this.aspect=$.aspect,this.view=$.view===null?null:Object.assign({},$.view),this.filmGauge=$.filmGauge,this.filmOffset=$.filmOffset,this}setFocalLength($){let J=0.5*this.getFilmHeight()/$;this.fov=f8*2*Math.atan(J),this.updateProjectionMatrix()}getFocalLength(){let $=Math.tan(I8*0.5*this.fov);return 0.5*this.getFilmHeight()/$}getEffectiveFOV(){return f8*2*Math.atan(Math.tan(I8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds($,J,Q){Z6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),J.set(Z6.x,Z6.y).multiplyScalar(-$/Z6.z),Z6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(Z6.x,Z6.y).multiplyScalar(-$/Z6.z)}getViewSize($,J){return this.getViewBounds($,uJ,dJ),J.subVectors(dJ,uJ)}setViewOffset($,J,Q,Z,K,X){if(this.aspect=$/J,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=this.near,J=$*Math.tan(I8*0.5*this.fov)/this.zoom,Q=2*J,Z=this.aspect*Q,K=-0.5*Z,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:q}=X;K+=X.offsetX*Z/Y,J-=X.offsetY*Q/q,Z*=X.width/Y,Q*=X.height/q}let W=this.filmOffset;if(W!==0)K+=$*W/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,J,J-Q,$,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.fov=this.fov,J.object.zoom=this.zoom,J.object.near=this.near,J.object.far=this.far,J.object.focus=this.focus,J.object.aspect=this.aspect,this.view!==null)J.object.view=Object.assign({},this.view);return J.object.filmGauge=this.filmGauge,J.object.filmOffset=this.filmOffset,J}}var u6=-90,d6=1;class e2 extends E1{constructor($,J,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new h1(u6,d6,$,J);Z.layers=this.layers,this.add(Z);let K=new h1(u6,d6,$,J);K.layers=this.layers,this.add(K);let X=new h1(u6,d6,$,J);X.layers=this.layers,this.add(X);let W=new h1(u6,d6,$,J);W.layers=this.layers,this.add(W);let Y=new h1(u6,d6,$,J);Y.layers=this.layers,this.add(Y);let q=new h1(u6,d6,$,J);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let $=this.coordinateSystem,J=this.children.concat(),[Q,Z,K,X,W,Y]=J;for(let q of J)this.remove(q);if($===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if($===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+$);for(let q of J)this.add(q),q.updateMatrixWorld()}update($,J){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==$.coordinateSystem)this.coordinateSystem=$.coordinateSystem,this.updateCoordinateSystem();let[K,X,W,Y,q,G]=this.children,H=$.getRenderTarget(),U=$.getActiveCubeFace(),F=$.getActiveMipmapLevel(),V=$.xr.enabled;$.xr.enabled=!1;let N=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,$.setRenderTarget(Q,0,Z),$.render(J,K),$.setRenderTarget(Q,1,Z),$.render(J,X),$.setRenderTarget(Q,2,Z),$.render(J,W),$.setRenderTarget(Q,3,Z),$.render(J,Y),$.setRenderTarget(Q,4,Z),$.render(J,q),Q.texture.generateMipmaps=N,$.setRenderTarget(Q,5,Z),$.render(J,G),$.setRenderTarget(H,U,F),$.xr.enabled=V,Q.texture.needsPMREMUpdate=!0}}class j9 extends j1{constructor($,J,Q,Z,K,X,W,Y,q,G){$=$!==void 0?$:[],J=J!==void 0?J:301;super($,J,Q,Z,K,X,W,Y,q,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images($){this.image=$}}class $Q extends p1{constructor($=1,J={}){super($,$,J);this.isWebGLCubeRenderTarget=!0;let Q={width:$,height:$,depth:1},Z=[Q,Q,Q,Q,Q,Q];this.texture=new j9(Z,J.mapping,J.wrapS,J.wrapT,J.magFilter,J.minFilter,J.format,J.type,J.anisotropy,J.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=J.generateMipmaps!==void 0?J.generateMipmaps:!1,this.texture.minFilter=J.minFilter!==void 0?J.minFilter:1006}fromEquirectangularTexture($,J){this.texture.type=J.type,this.texture.colorSpace=J.colorSpace,this.texture.generateMipmaps=J.generateMipmaps,this.texture.minFilter=J.minFilter,this.texture.magFilter=J.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new M1(5,5,5),K=new U1({name:"CubemapFromEquirect",uniforms:r6(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=J;let X=new R0(Z,K),W=J.minFilter;if(J.minFilter===1008)J.minFilter=1006;return new e2(1,10,this).update($,X),J.minFilter=W,X.geometry.dispose(),X.material.dispose(),this}clear($,J,Q,Z){let K=$.getRenderTarget();for(let X=0;X<6;X++)$.setRenderTarget(this,X),$.clear(J,Q,Z);$.setRenderTarget(K)}}var H9=new C,_3=new C,C3=new d0;class q5{constructor($=new C(1,0,0),J=0){this.isPlane=!0,this.normal=$,this.constant=J}set($,J){return this.normal.copy($),this.constant=J,this}setComponents($,J,Q,Z){return this.normal.set($,J,Q),this.constant=Z,this}setFromNormalAndCoplanarPoint($,J){return this.normal.copy($),this.constant=-J.dot(this.normal),this}setFromCoplanarPoints($,J,Q){let Z=H9.subVectors(Q,J).cross(_3.subVectors($,J)).normalize();return this.setFromNormalAndCoplanarPoint(Z,$),this}copy($){return this.normal.copy($.normal),this.constant=$.constant,this}normalize(){let $=1/this.normal.length();return this.normal.multiplyScalar($),this.constant*=$,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint($){return this.normal.dot($)+this.constant}distanceToSphere($){return this.distanceToPoint($.center)-$.radius}projectPoint($,J){return J.copy($).addScaledVector(this.normal,-this.distanceToPoint($))}intersectLine($,J){let Q=$.delta(H9),Z=this.normal.dot(Q);if(Z===0){if(this.distanceToPoint($.start)===0)return J.copy($.start);return null}let K=-($.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return J.copy($.start).addScaledVector(Q,K)}intersectsLine($){let J=this.distanceToPoint($.start),Q=this.distanceToPoint($.end);return J<0&&Q>0||Q<0&&J>0}intersectsBox($){return $.intersectsPlane(this)}intersectsSphere($){return $.intersectsPlane(this)}coplanarPoint($){return $.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4($,J){let Q=J||C3.getNormalMatrix($),Z=this.coplanarPoint(H9).applyMatrix4($),K=this.normal.applyMatrix3(Q).normalize();return this.constant=-Z.dot(K),this}translate($){return this.constant-=$.dot(this.normal),this}equals($){return $.normal.equals(this.normal)&&$.constant===this.constant}clone(){return new this.constructor().copy(this)}}var z6=new N5,h4=new C;class $7{constructor($=new q5,J=new q5,Q=new q5,Z=new q5,K=new q5,X=new q5){this.planes=[$,J,Q,Z,K,X]}set($,J,Q,Z,K,X){let W=this.planes;return W[0].copy($),W[1].copy(J),W[2].copy(Q),W[3].copy(Z),W[4].copy(K),W[5].copy(X),this}copy($){let J=this.planes;for(let Q=0;Q<6;Q++)J[Q].copy($.planes[Q]);return this}setFromProjectionMatrix($,J=2000){let Q=this.planes,Z=$.elements,K=Z[0],X=Z[1],W=Z[2],Y=Z[3],q=Z[4],G=Z[5],H=Z[6],U=Z[7],F=Z[8],V=Z[9],N=Z[10],z=Z[11],D=Z[12],M=Z[13],R=Z[14],O=Z[15];if(Q[0].setComponents(Y-K,U-q,z-F,O-D).normalize(),Q[1].setComponents(Y+K,U+q,z+F,O+D).normalize(),Q[2].setComponents(Y+X,U+G,z+V,O+M).normalize(),Q[3].setComponents(Y-X,U-G,z-V,O-M).normalize(),Q[4].setComponents(Y-W,U-H,z-N,O-R).normalize(),J===2000)Q[5].setComponents(Y+W,U+H,z+N,O+R).normalize();else if(J===2001)Q[5].setComponents(W,H,N,R).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+J);return this}intersectsObject($){if($.boundingSphere!==void 0){if($.boundingSphere===null)$.computeBoundingSphere();z6.copy($.boundingSphere).applyMatrix4($.matrixWorld)}else{let J=$.geometry;if(J.boundingSphere===null)J.computeBoundingSphere();z6.copy(J.boundingSphere).applyMatrix4($.matrixWorld)}return this.intersectsSphere(z6)}intersectsSprite($){return z6.center.set(0,0,0),z6.radius=0.7071067811865476,z6.applyMatrix4($.matrixWorld),this.intersectsSphere(z6)}intersectsSphere($){let J=this.planes,Q=$.center,Z=-$.radius;for(let K=0;K<6;K++)if(J[K].distanceToPoint(Q)<Z)return!1;return!0}intersectsBox($){let J=this.planes;for(let Q=0;Q<6;Q++){let Z=J[Q];if(h4.x=Z.normal.x>0?$.max.x:$.min.x,h4.y=Z.normal.y>0?$.max.y:$.min.y,h4.z=Z.normal.z>0?$.max.z:$.min.z,Z.distanceToPoint(h4)<0)return!1}return!0}containsPoint($){let J=this.planes;for(let Q=0;Q<6;Q++)if(J[Q].distanceToPoint($)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function JQ(){let $=null,J=!1,Q=null,Z=null;function K(X,W){Q(X,W),Z=$.requestAnimationFrame(K)}return{start:function(){if(J===!0)return;if(Q===null)return;Z=$.requestAnimationFrame(K),J=!0},stop:function(){$.cancelAnimationFrame(Z),J=!1},setAnimationLoop:function(X){Q=X},setContext:function(X){$=X}}}function L3($){let J=new WeakMap;function Q(Y,q){let{array:G,usage:H}=Y,U=G.byteLength,F=$.createBuffer();$.bindBuffer(q,F),$.bufferData(q,G,H),Y.onUploadCallback();let V;if(G instanceof Float32Array)V=$.FLOAT;else if(G instanceof Uint16Array)if(Y.isFloat16BufferAttribute)V=$.HALF_FLOAT;else V=$.UNSIGNED_SHORT;else if(G instanceof Int16Array)V=$.SHORT;else if(G instanceof Uint32Array)V=$.UNSIGNED_INT;else if(G instanceof Int32Array)V=$.INT;else if(G instanceof Int8Array)V=$.BYTE;else if(G instanceof Uint8Array)V=$.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)V=$.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:F,type:V,bytesPerElement:G.BYTES_PER_ELEMENT,version:Y.version,size:U}}function Z(Y,q,G){let{array:H,updateRanges:U}=q;if($.bindBuffer(G,Y),U.length===0)$.bufferSubData(G,0,H);else{U.sort((V,N)=>V.start-N.start);let F=0;for(let V=1;V<U.length;V++){let N=U[F],z=U[V];if(z.start<=N.start+N.count+1)N.count=Math.max(N.count,z.start+z.count-N.start);else++F,U[F]=z}U.length=F+1;for(let V=0,N=U.length;V<N;V++){let z=U[V];$.bufferSubData(G,z.start*H.BYTES_PER_ELEMENT,H,z.start,z.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return J.get(Y)}function X(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let q=J.get(Y);if(q)$.deleteBuffer(q.buffer),J.delete(Y)}function W(Y,q){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let H=J.get(Y);if(!H||H.version<Y.version)J.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let G=J.get(Y);if(G===void 0)J.set(Y,Q(Y,q));else if(G.version<Y.version){if(G.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(G.buffer,Y,q),G.version=Y.version}}return{get:K,remove:X,update:W}}class m5 extends G1{constructor($=1,J=1,Q=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:$,height:J,widthSegments:Q,heightSegments:Z};let K=$/2,X=J/2,W=Math.floor(Q),Y=Math.floor(Z),q=W+1,G=Y+1,H=$/W,U=J/Y,F=[],V=[],N=[],z=[];for(let D=0;D<G;D++){let M=D*U-X;for(let R=0;R<q;R++){let O=R*H-K;V.push(O,-M,0),N.push(0,0,1),z.push(R/W),z.push(1-D/Y)}}for(let D=0;D<Y;D++)for(let M=0;M<W;M++){let R=M+q*D,O=M+q*(D+1),w=M+1+q*(D+1),S=M+1+q*D;F.push(R,O,S),F.push(O,w,S)}this.setIndex(F),this.setAttribute("position",new o0(V,3)),this.setAttribute("normal",new o0(N,3)),this.setAttribute("uv",new o0(z,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new m5($.width,$.height,$.widthSegments,$.heightSegments)}}var k3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A3=`#ifdef USE_ALPHAHASH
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
#endif`,T3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x3=`#ifdef USE_AOMAP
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
#endif`,y3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h3=`#ifdef USE_BATCHING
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
#endif`,j3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p3=`#ifdef USE_IRIDESCENCE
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
#endif`,g3=`#ifdef USE_BUMPMAP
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
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s3=`#define PI 3.141592653589793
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
} // validated`,a3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r3=`vec3 transformedNormal = objectNormal;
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
#endif`,t3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$K=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JK=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QK="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZK=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KK=`#ifdef USE_ENVMAP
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
#endif`,XK=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,WK=`#ifdef USE_ENVMAP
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
#endif`,YK=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qK=`#ifdef USE_ENVMAP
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
#endif`,GK=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,HK=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,UK=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FK=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VK=`#ifdef USE_GRADIENTMAP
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
}`,DK=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MK=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zK=`uniform bool receiveShadow;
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
#endif`,OK=`#ifdef USE_ENVMAP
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
#endif`,RK=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wK=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_K=`PhysicalMaterial material;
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
#endif`,CK=`struct PhysicalMaterial {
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
}`,LK=`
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
#endif`,kK=`#if defined( RE_IndirectDiffuse )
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
#endif`,AK=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TK=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PK=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IK=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SK=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jK=`#if defined( USE_POINTS_UV )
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
#endif`,fK=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vK=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pK=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gK=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mK=`#ifdef USE_MORPHTARGETS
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
#endif`,lK=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uK=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dK=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iK=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,oK=`#ifdef USE_NORMALMAP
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
#endif`,sK=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aK=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rK=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tK=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eK=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$X=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HX=`float getShadowMask() {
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
}`,UX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FX=`#ifdef USE_SKINNING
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
#endif`,VX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DX=`#ifdef USE_SKINNING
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
#endif`,MX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RX=`#ifdef USE_TRANSMISSION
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
#endif`,BX=`#ifdef USE_TRANSMISSION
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
#endif`,wX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_X=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kX=`uniform sampler2D t2D;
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
}`,AX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TX=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SX=`#include <common>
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
}`,xX=`#if DEPTH_PACKING == 3200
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
}`,yX=`#define DISTANCE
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
}`,hX=`#define DISTANCE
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
}`,jX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bX=`uniform float scale;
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
}`,vX=`uniform vec3 diffuse;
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
}`,pX=`#include <common>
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
}`,gX=`uniform vec3 diffuse;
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
}`,mX=`#define LAMBERT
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
}`,lX=`#define LAMBERT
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
}`,uX=`#define MATCAP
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
}`,dX=`#define MATCAP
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
}`,cX=`#define NORMAL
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
}`,nX=`#define NORMAL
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
}`,iX=`#define PHONG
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
}`,oX=`#define PHONG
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
}`,sX=`#define STANDARD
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
}`,aX=`#define STANDARD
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
}`,rX=`#define TOON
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
}`,tX=`#define TOON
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
}`,eX=`uniform float size;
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
}`,$W=`uniform vec3 diffuse;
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
}`,JW=`#include <common>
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
}`,QW=`uniform vec3 color;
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
}`,ZW=`uniform float rotation;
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
}`,KW=`uniform vec3 diffuse;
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
}`,n0={alphahash_fragment:k3,alphahash_pars_fragment:A3,alphamap_fragment:T3,alphamap_pars_fragment:P3,alphatest_fragment:I3,alphatest_pars_fragment:S3,aomap_fragment:x3,aomap_pars_fragment:y3,batching_pars_vertex:h3,batching_vertex:j3,begin_vertex:f3,beginnormal_vertex:b3,bsdfs:v3,iridescence_fragment:p3,bumpmap_pars_fragment:g3,clipping_planes_fragment:m3,clipping_planes_pars_fragment:l3,clipping_planes_pars_vertex:u3,clipping_planes_vertex:d3,color_fragment:c3,color_pars_fragment:n3,color_pars_vertex:i3,color_vertex:o3,common:s3,cube_uv_reflection_fragment:a3,defaultnormal_vertex:r3,displacementmap_pars_vertex:t3,displacementmap_vertex:e3,emissivemap_fragment:$K,emissivemap_pars_fragment:JK,colorspace_fragment:QK,colorspace_pars_fragment:ZK,envmap_fragment:KK,envmap_common_pars_fragment:XK,envmap_pars_fragment:WK,envmap_pars_vertex:YK,envmap_physical_pars_fragment:OK,envmap_vertex:qK,fog_vertex:GK,fog_pars_vertex:HK,fog_fragment:UK,fog_pars_fragment:FK,gradientmap_pars_fragment:VK,lightmap_pars_fragment:DK,lights_lambert_fragment:MK,lights_lambert_pars_fragment:NK,lights_pars_begin:zK,lights_toon_fragment:RK,lights_toon_pars_fragment:BK,lights_phong_fragment:wK,lights_phong_pars_fragment:EK,lights_physical_fragment:_K,lights_physical_pars_fragment:CK,lights_fragment_begin:LK,lights_fragment_maps:kK,lights_fragment_end:AK,logdepthbuf_fragment:TK,logdepthbuf_pars_fragment:PK,logdepthbuf_pars_vertex:IK,logdepthbuf_vertex:SK,map_fragment:xK,map_pars_fragment:yK,map_particle_fragment:hK,map_particle_pars_fragment:jK,metalnessmap_fragment:fK,metalnessmap_pars_fragment:bK,morphinstance_vertex:vK,morphcolor_vertex:pK,morphnormal_vertex:gK,morphtarget_pars_vertex:mK,morphtarget_vertex:lK,normal_fragment_begin:uK,normal_fragment_maps:dK,normal_pars_fragment:cK,normal_pars_vertex:nK,normal_vertex:iK,normalmap_pars_fragment:oK,clearcoat_normal_fragment_begin:sK,clearcoat_normal_fragment_maps:aK,clearcoat_pars_fragment:rK,iridescence_pars_fragment:tK,opaque_fragment:eK,packing:$X,premultiplied_alpha_fragment:JX,project_vertex:QX,dithering_fragment:ZX,dithering_pars_fragment:KX,roughnessmap_fragment:XX,roughnessmap_pars_fragment:WX,shadowmap_pars_fragment:YX,shadowmap_pars_vertex:qX,shadowmap_vertex:GX,shadowmask_pars_fragment:HX,skinbase_vertex:UX,skinning_pars_vertex:FX,skinning_vertex:VX,skinnormal_vertex:DX,specularmap_fragment:MX,specularmap_pars_fragment:NX,tonemapping_fragment:zX,tonemapping_pars_fragment:OX,transmission_fragment:RX,transmission_pars_fragment:BX,uv_pars_fragment:wX,uv_pars_vertex:EX,uv_vertex:_X,worldpos_vertex:CX,background_vert:LX,background_frag:kX,backgroundCube_vert:AX,backgroundCube_frag:TX,cube_vert:PX,cube_frag:IX,depth_vert:SX,depth_frag:xX,distanceRGBA_vert:yX,distanceRGBA_frag:hX,equirect_vert:jX,equirect_frag:fX,linedashed_vert:bX,linedashed_frag:vX,meshbasic_vert:pX,meshbasic_frag:gX,meshlambert_vert:mX,meshlambert_frag:lX,meshmatcap_vert:uX,meshmatcap_frag:dX,meshnormal_vert:cX,meshnormal_frag:nX,meshphong_vert:iX,meshphong_frag:oX,meshphysical_vert:sX,meshphysical_frag:aX,meshtoon_vert:rX,meshtoon_frag:tX,points_vert:eX,points_frag:$W,shadow_vert:JW,shadow_frag:QW,sprite_vert:ZW,sprite_frag:KW},F0={common:{diffuse:{value:new V0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new d0},alphaMap:{value:null},alphaMapTransform:{value:new d0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new d0}},envmap:{envMap:{value:null},envMapRotation:{value:new d0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new d0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new d0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new d0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new d0},normalScale:{value:new s(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new d0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new d0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new d0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new d0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new V0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new V0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new d0},alphaTest:{value:0},uvTransform:{value:new d0}},sprite:{diffuse:{value:new V0(16777215)},opacity:{value:1},center:{value:new s(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new d0},alphaMap:{value:null},alphaMapTransform:{value:new d0},alphaTest:{value:0}}},L5={basic:{uniforms:d1([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.fog]),vertexShader:n0.meshbasic_vert,fragmentShader:n0.meshbasic_frag},lambert:{uniforms:d1([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,F0.lights,{emissive:{value:new V0(0)}}]),vertexShader:n0.meshlambert_vert,fragmentShader:n0.meshlambert_frag},phong:{uniforms:d1([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,F0.lights,{emissive:{value:new V0(0)},specular:{value:new V0(1118481)},shininess:{value:30}}]),vertexShader:n0.meshphong_vert,fragmentShader:n0.meshphong_frag},standard:{uniforms:d1([F0.common,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.roughnessmap,F0.metalnessmap,F0.fog,F0.lights,{emissive:{value:new V0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag},toon:{uniforms:d1([F0.common,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.gradientmap,F0.fog,F0.lights,{emissive:{value:new V0(0)}}]),vertexShader:n0.meshtoon_vert,fragmentShader:n0.meshtoon_frag},matcap:{uniforms:d1([F0.common,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,{matcap:{value:null}}]),vertexShader:n0.meshmatcap_vert,fragmentShader:n0.meshmatcap_frag},points:{uniforms:d1([F0.points,F0.fog]),vertexShader:n0.points_vert,fragmentShader:n0.points_frag},dashed:{uniforms:d1([F0.common,F0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:n0.linedashed_vert,fragmentShader:n0.linedashed_frag},depth:{uniforms:d1([F0.common,F0.displacementmap]),vertexShader:n0.depth_vert,fragmentShader:n0.depth_frag},normal:{uniforms:d1([F0.common,F0.bumpmap,F0.normalmap,F0.displacementmap,{opacity:{value:1}}]),vertexShader:n0.meshnormal_vert,fragmentShader:n0.meshnormal_frag},sprite:{uniforms:d1([F0.sprite,F0.fog]),vertexShader:n0.sprite_vert,fragmentShader:n0.sprite_frag},background:{uniforms:{uvTransform:{value:new d0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:n0.background_vert,fragmentShader:n0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new d0}},vertexShader:n0.backgroundCube_vert,fragmentShader:n0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:n0.cube_vert,fragmentShader:n0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:n0.equirect_vert,fragmentShader:n0.equirect_frag},distanceRGBA:{uniforms:d1([F0.common,F0.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:n0.distanceRGBA_vert,fragmentShader:n0.distanceRGBA_frag},shadow:{uniforms:d1([F0.lights,F0.fog,{color:{value:new V0(0)},opacity:{value:1}}]),vertexShader:n0.shadow_vert,fragmentShader:n0.shadow_frag}};L5.physical={uniforms:d1([L5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new d0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new d0},clearcoatNormalScale:{value:new s(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new d0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new d0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new d0},sheen:{value:0},sheenColor:{value:new V0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new d0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new d0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new d0},transmissionSamplerSize:{value:new s},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new d0},attenuationDistance:{value:0},attenuationColor:{value:new V0(0)},specularColor:{value:new V0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new d0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new d0},anisotropyVector:{value:new s},anisotropyMap:{value:null},anisotropyMapTransform:{value:new d0}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag};var j4={r:0,b:0,g:0},O6=new Z5,XW=new i0;function WW($,J,Q,Z,K,X,W){let Y=new V0(0),q=X===!0?0:1,G,H,U=null,F=0,V=null;function N(R){let O=R.isScene===!0?R.background:null;if(O&&O.isTexture)O=(R.backgroundBlurriness>0?Q:J).get(O);return O}function z(R){let O=!1,w=N(R);if(w===null)M(Y,q);else if(w&&w.isColor)M(w,1),O=!0;let S=$.xr.getEnvironmentBlendMode();if(S==="additive")Z.buffers.color.setClear(0,0,0,1,W);else if(S==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,W);if($.autoClear||O)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil)}function D(R,O){let w=N(O);if(w&&(w.isCubeTexture||w.mapping===306)){if(H===void 0)H=new R0(new M1(1,1,1),new U1({name:"BackgroundCubeMaterial",uniforms:r6(L5.backgroundCube.uniforms),vertexShader:L5.backgroundCube.vertexShader,fragmentShader:L5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),H.geometry.deleteAttribute("uv"),H.onBeforeRender=function(S,k,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(H.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(H);if(O6.copy(O.backgroundRotation),O6.x*=-1,O6.y*=-1,O6.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)O6.y*=-1,O6.z*=-1;if(H.material.uniforms.envMap.value=w,H.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,H.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,H.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,H.material.uniforms.backgroundRotation.value.setFromMatrix4(XW.makeRotationFromEuler(O6)),H.material.toneMapped=$1.getTransfer(w.colorSpace)!=="srgb",U!==w||F!==w.version||V!==$.toneMapping)H.material.needsUpdate=!0,U=w,F=w.version,V=$.toneMapping;H.layers.enableAll(),R.unshift(H,H.geometry,H.material,0,0,null)}else if(w&&w.isTexture){if(G===void 0)G=new R0(new m5(2,2),new U1({name:"BackgroundMaterial",uniforms:r6(L5.background.uniforms),vertexShader:L5.background.vertexShader,fragmentShader:L5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),G.geometry.deleteAttribute("normal"),Object.defineProperty(G.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(G);if(G.material.uniforms.t2D.value=w,G.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,G.material.toneMapped=$1.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(G.material.uniforms.uvTransform.value.copy(w.matrix),U!==w||F!==w.version||V!==$.toneMapping)G.material.needsUpdate=!0,U=w,F=w.version,V=$.toneMapping;G.layers.enableAll(),R.unshift(G,G.geometry,G.material,0,0,null)}}function M(R,O){R.getRGB(j4,t2($)),Z.buffers.color.setClear(j4.r,j4.g,j4.b,O,W)}return{getClearColor:function(){return Y},setClearColor:function(R,O=1){Y.set(R),q=O,M(Y,q)},getClearAlpha:function(){return q},setClearAlpha:function(R){q=R,M(Y,q)},render:z,addToRenderList:D}}function YW($,J){let Q=$.getParameter($.MAX_VERTEX_ATTRIBS),Z={},K=F(null),X=K,W=!1;function Y(B,T,x,b,v){let m=!1,d=U(b,x,T);if(X!==d)X=d,G(X.object);if(m=V(B,b,x,v),m)N(B,b,x,v);if(v!==null)J.update(v,$.ELEMENT_ARRAY_BUFFER);if(m||W){if(W=!1,w(B,T,x,b),v!==null)$.bindBuffer($.ELEMENT_ARRAY_BUFFER,J.get(v).buffer)}}function q(){return $.createVertexArray()}function G(B){return $.bindVertexArray(B)}function H(B){return $.deleteVertexArray(B)}function U(B,T,x){let b=x.wireframe===!0,v=Z[B.id];if(v===void 0)v={},Z[B.id]=v;let m=v[T.id];if(m===void 0)m={},v[T.id]=m;let d=m[b];if(d===void 0)d=F(q()),m[b]=d;return d}function F(B){let T=[],x=[],b=[];for(let v=0;v<Q;v++)T[v]=0,x[v]=0,b[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:x,attributeDivisors:b,object:B,attributes:{},index:null}}function V(B,T,x,b){let v=X.attributes,m=T.attributes,d=0,o=x.getAttributes();for(let g in o)if(o[g].location>=0){let n=v[g],X0=m[g];if(X0===void 0){if(g==="instanceMatrix"&&B.instanceMatrix)X0=B.instanceMatrix;if(g==="instanceColor"&&B.instanceColor)X0=B.instanceColor}if(n===void 0)return!0;if(n.attribute!==X0)return!0;if(X0&&n.data!==X0.data)return!0;d++}if(X.attributesNum!==d)return!0;if(X.index!==b)return!0;return!1}function N(B,T,x,b){let v={},m=T.attributes,d=0,o=x.getAttributes();for(let g in o)if(o[g].location>=0){let n=m[g];if(n===void 0){if(g==="instanceMatrix"&&B.instanceMatrix)n=B.instanceMatrix;if(g==="instanceColor"&&B.instanceColor)n=B.instanceColor}let X0={};if(X0.attribute=n,n&&n.data)X0.data=n.data;v[g]=X0,d++}X.attributes=v,X.attributesNum=d,X.index=b}function z(){let B=X.newAttributes;for(let T=0,x=B.length;T<x;T++)B[T]=0}function D(B){M(B,0)}function M(B,T){let{newAttributes:x,enabledAttributes:b,attributeDivisors:v}=X;if(x[B]=1,b[B]===0)$.enableVertexAttribArray(B),b[B]=1;if(v[B]!==T)$.vertexAttribDivisor(B,T),v[B]=T}function R(){let{newAttributes:B,enabledAttributes:T}=X;for(let x=0,b=T.length;x<b;x++)if(T[x]!==B[x])$.disableVertexAttribArray(x),T[x]=0}function O(B,T,x,b,v,m,d){if(d===!0)$.vertexAttribIPointer(B,T,x,v,m);else $.vertexAttribPointer(B,T,x,b,v,m)}function w(B,T,x,b){z();let v=b.attributes,m=x.getAttributes(),d=T.defaultAttributeValues;for(let o in m){let g=m[o];if(g.location>=0){let K0=v[o];if(K0===void 0){if(o==="instanceMatrix"&&B.instanceMatrix)K0=B.instanceMatrix;if(o==="instanceColor"&&B.instanceColor)K0=B.instanceColor}if(K0!==void 0){let{normalized:n,itemSize:X0}=K0,M0=J.get(K0);if(M0===void 0)continue;let{buffer:c,type:Q0,bytesPerElement:N0}=M0,_0=Q0===$.INT||Q0===$.UNSIGNED_INT||K0.gpuType===1013;if(K0.isInterleavedBufferAttribute){let Y0=K0.data,y0=Y0.stride,m0=K0.offset;if(Y0.isInstancedInterleavedBuffer){for(let f0=0;f0<g.locationSize;f0++)M(g.location+f0,Y0.meshPerAttribute);if(B.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=Y0.meshPerAttribute*Y0.count}else for(let f0=0;f0<g.locationSize;f0++)D(g.location+f0);$.bindBuffer($.ARRAY_BUFFER,c);for(let f0=0;f0<g.locationSize;f0++)O(g.location+f0,X0/g.locationSize,Q0,n,y0*N0,(m0+X0/g.locationSize*f0)*N0,_0)}else{if(K0.isInstancedBufferAttribute){for(let Y0=0;Y0<g.locationSize;Y0++)M(g.location+Y0,K0.meshPerAttribute);if(B.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=K0.meshPerAttribute*K0.count}else for(let Y0=0;Y0<g.locationSize;Y0++)D(g.location+Y0);$.bindBuffer($.ARRAY_BUFFER,c);for(let Y0=0;Y0<g.locationSize;Y0++)O(g.location+Y0,X0/g.locationSize,Q0,n,X0*N0,X0/g.locationSize*Y0*N0,_0)}}else if(d!==void 0){let n=d[o];if(n!==void 0)switch(n.length){case 2:$.vertexAttrib2fv(g.location,n);break;case 3:$.vertexAttrib3fv(g.location,n);break;case 4:$.vertexAttrib4fv(g.location,n);break;default:$.vertexAttrib1fv(g.location,n)}}}}R()}function S(){f();for(let B in Z){let T=Z[B];for(let x in T){let b=T[x];for(let v in b)H(b[v].object),delete b[v];delete T[x]}delete Z[B]}}function k(B){if(Z[B.id]===void 0)return;let T=Z[B.id];for(let x in T){let b=T[x];for(let v in b)H(b[v].object),delete b[v];delete T[x]}delete Z[B.id]}function A(B){for(let T in Z){let x=Z[T];if(x[B.id]===void 0)continue;let b=x[B.id];for(let v in b)H(b[v].object),delete b[v];delete x[B.id]}}function f(){if(_(),W=!0,X===K)return;X=K,G(X.object)}function _(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:Y,reset:f,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:k,releaseStatesOfProgram:A,initAttributes:z,enableAttribute:D,disableUnusedAttributes:R}}function qW($,J,Q){let Z;function K(G){Z=G}function X(G,H){$.drawArrays(Z,G,H),Q.update(H,Z,1)}function W(G,H,U){if(U===0)return;$.drawArraysInstanced(Z,G,H,U),Q.update(H,Z,U)}function Y(G,H,U){if(U===0)return;J.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,G,0,H,0,U);let V=0;for(let N=0;N<U;N++)V+=H[N];Q.update(V,Z,1)}function q(G,H,U,F){if(U===0)return;let V=J.get("WEBGL_multi_draw");if(V===null)for(let N=0;N<G.length;N++)W(G[N],H[N],F[N]);else{V.multiDrawArraysInstancedWEBGL(Z,G,0,H,0,F,0,U);let N=0;for(let z=0;z<U;z++)N+=H[z]*F[z];Q.update(N,Z,1)}}this.setMode=K,this.render=X,this.renderInstances=W,this.renderMultiDraw=Y,this.renderMultiDrawInstances=q}function GW($,J,Q,Z){let K;function X(){if(K!==void 0)return K;if(J.has("EXT_texture_filter_anisotropic")===!0){let A=J.get("EXT_texture_filter_anisotropic");K=$.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function W(A){if(A!==1023&&Z.convert(A)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(A){let f=A===1016&&(J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float"));if(A!==1009&&Z.convert(A)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!f)return!1;return!0}function q(A){if(A==="highp"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.HIGH_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.HIGH_FLOAT).precision>0)return"highp";A="mediump"}if(A==="mediump"){if($.getShaderPrecisionFormat($.VERTEX_SHADER,$.MEDIUM_FLOAT).precision>0&&$.getShaderPrecisionFormat($.FRAGMENT_SHADER,$.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let G=Q.precision!==void 0?Q.precision:"highp",H=q(G);if(H!==G)console.warn("THREE.WebGLRenderer:",G,"not supported, using",H,"instead."),G=H;let U=Q.logarithmicDepthBuffer===!0,F=Q.reverseDepthBuffer===!0&&J.has("EXT_clip_control"),V=$.getParameter($.MAX_TEXTURE_IMAGE_UNITS),N=$.getParameter($.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=$.getParameter($.MAX_TEXTURE_SIZE),D=$.getParameter($.MAX_CUBE_MAP_TEXTURE_SIZE),M=$.getParameter($.MAX_VERTEX_ATTRIBS),R=$.getParameter($.MAX_VERTEX_UNIFORM_VECTORS),O=$.getParameter($.MAX_VARYING_VECTORS),w=$.getParameter($.MAX_FRAGMENT_UNIFORM_VECTORS),S=N>0,k=$.getParameter($.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:X,getMaxPrecision:q,textureFormatReadable:W,textureTypeReadable:Y,precision:G,logarithmicDepthBuffer:U,reverseDepthBuffer:F,maxTextures:V,maxVertexTextures:N,maxTextureSize:z,maxCubemapSize:D,maxAttributes:M,maxVertexUniforms:R,maxVaryings:O,maxFragmentUniforms:w,vertexTextures:S,maxSamples:k}}function HW($){let J=this,Q=null,Z=0,K=!1,X=!1,W=new q5,Y=new d0,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(U,F){let V=U.length!==0||F||Z!==0||K;return K=F,Z=U.length,V},this.beginShadows=function(){X=!0,H(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(U,F){Q=H(U,F,0)},this.setState=function(U,F,V){let{clippingPlanes:N,clipIntersection:z,clipShadows:D}=U,M=$.get(U);if(!K||N===null||N.length===0||X&&!D)if(X)H(null);else G();else{let R=X?0:Z,O=R*4,w=M.clippingState||null;q.value=w,w=H(N,F,O,V);for(let S=0;S!==O;++S)w[S]=Q[S];M.clippingState=w,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=R}};function G(){if(q.value!==Q)q.value=Q,q.needsUpdate=Z>0;J.numPlanes=Z,J.numIntersection=0}function H(U,F,V,N){let z=U!==null?U.length:0,D=null;if(z!==0){if(D=q.value,N!==!0||D===null){let M=V+z*4,R=F.matrixWorldInverse;if(Y.getNormalMatrix(R),D===null||D.length<M)D=new Float32Array(M);for(let O=0,w=V;O!==z;++O,w+=4)W.copy(U[O]).applyMatrix4(R,Y),W.normal.toArray(D,w),D[w+3]=W.constant}q.value=D,q.needsUpdate=!0}return J.numPlanes=z,J.numIntersection=0,D}}function UW($){let J=new WeakMap;function Q(W,Y){if(Y===303)W.mapping=301;else if(Y===304)W.mapping=302;return W}function Z(W){if(W&&W.isTexture){let Y=W.mapping;if(Y===303||Y===304)if(J.has(W)){let q=J.get(W).texture;return Q(q,W.mapping)}else{let q=W.image;if(q&&q.height>0){let G=new $Q(q.height);return G.fromEquirectangularTexture($,W),J.set(W,G),W.addEventListener("dispose",K),Q(G.texture,W.mapping)}else return null}}return W}function K(W){let Y=W.target;Y.removeEventListener("dispose",K);let q=J.get(Y);if(q!==void 0)J.delete(Y),q.dispose()}function X(){J=new WeakMap}return{get:Z,dispose:X}}class u8 extends h9{constructor($=-1,J=1,Q=1,Z=-1,K=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=$,this.right=J,this.top=Q,this.bottom=Z,this.near=K,this.far=X,this.updateProjectionMatrix()}copy($,J){return super.copy($,J),this.left=$.left,this.right=$.right,this.top=$.top,this.bottom=$.bottom,this.near=$.near,this.far=$.far,this.zoom=$.zoom,this.view=$.view===null?null:Object.assign({},$.view),this}setViewOffset($,J,Q,Z,K,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=$,this.view.fullHeight=J,this.view.offsetX=Q,this.view.offsetY=Z,this.view.width=K,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let $=(this.right-this.left)/(2*this.zoom),J=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=Q-$,X=Q+$,W=Z+J,Y=Z-J;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=q*this.view.offsetX,X=K+q*this.view.width,W-=G*this.view.offsetY,Y=W-G*this.view.height}this.projectionMatrix.makeOrthographic(K,X,W,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON($){let J=super.toJSON($);if(J.object.zoom=this.zoom,J.object.left=this.left,J.object.right=this.right,J.object.top=this.top,J.object.bottom=this.bottom,J.object.near=this.near,J.object.far=this.far,this.view!==null)J.object.view=Object.assign({},this.view);return J}}var o6=4,cJ=[0.125,0.215,0.35,0.446,0.526,0.582],w6=20,U9=new u8,nJ=new V0,F9=null,V9=0,D9=0,M9=!1,B6=(1+Math.sqrt(5))/2,c6=1/B6,iJ=[new C(-B6,c6,0),new C(B6,c6,0),new C(-c6,0,B6),new C(c6,0,B6),new C(0,B6,-c6),new C(0,B6,c6),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class v8{constructor($){this._renderer=$,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene($,J=0,Q=0.1,Z=100){F9=this._renderer.getRenderTarget(),V9=this._renderer.getActiveCubeFace(),D9=this._renderer.getActiveMipmapLevel(),M9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV($,Q,Z,K),J>0)this._blur(K,0,0,J);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular($,J=null){return this._fromTexture($,J)}fromCubemap($,J=null){return this._fromTexture($,J)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=aJ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=sJ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize($){this._lodMax=Math.floor(Math.log2($)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let $=0;$<this._lodPlanes.length;$++)this._lodPlanes[$].dispose()}_cleanup($){this._renderer.setRenderTarget(F9,V9,D9),this._renderer.xr.enabled=M9,$.scissorTest=!1,f4($,0,0,$.width,$.height)}_fromTexture($,J){if($.mapping===301||$.mapping===302)this._setSize($.image.length===0?16:$.image[0].width||$.image[0].image.width);else this._setSize($.image.width/4);F9=this._renderer.getRenderTarget(),V9=this._renderer.getActiveCubeFace(),D9=this._renderer.getActiveMipmapLevel(),M9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=J||this._allocateTargets();return this._textureToCubeUV($,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let $=3*Math.max(this._cubeSize,112),J=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},Z=oJ($,J,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==$||this._pingPongRenderTarget.height!==J){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=oJ($,J,Q);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FW(K)),this._blurMaterial=VW(K,$,J)}return Z}_compileMaterial($){let J=new R0(this._lodPlanes[0],$);this._renderer.compile(J,U9)}_sceneToCubeUV($,J,Q,Z){let W=new h1(90,1,J,Q),Y=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],G=this._renderer,H=G.autoClear,U=G.toneMapping;G.getClearColor(nJ),G.toneMapping=0,G.autoClear=!1;let F=new g5({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),V=new R0(new M1,F),N=!1,z=$.background;if(z){if(z.isColor)F.color.copy(z),$.background=null,N=!0}else F.color.copy(nJ),N=!0;for(let D=0;D<6;D++){let M=D%3;if(M===0)W.up.set(0,Y[D],0),W.lookAt(q[D],0,0);else if(M===1)W.up.set(0,0,Y[D]),W.lookAt(0,q[D],0);else W.up.set(0,Y[D],0),W.lookAt(0,0,q[D]);let R=this._cubeSize;if(f4(Z,M*R,D>2?R:0,R,R),G.setRenderTarget(Z),N)G.render(V,W);G.render($,W)}V.geometry.dispose(),V.material.dispose(),G.toneMapping=U,G.autoClear=H,$.background=z}_textureToCubeUV($,J){let Q=this._renderer,Z=$.mapping===301||$.mapping===302;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=aJ();this._cubemapMaterial.uniforms.flipEnvMap.value=$.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=sJ();let K=Z?this._cubemapMaterial:this._equirectMaterial,X=new R0(this._lodPlanes[0],K),W=K.uniforms;W.envMap.value=$;let Y=this._cubeSize;f4(J,0,0,3*Y,2*Y),Q.setRenderTarget(J),Q.render(X,U9)}_applyPMREM($){let J=this._renderer,Q=J.autoClear;J.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let X=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),W=iJ[(Z-K-1)%iJ.length];this._blur($,K-1,K,X,W)}J.autoClear=Q}_blur($,J,Q,Z,K){let X=this._pingPongRenderTarget;this._halfBlur($,X,J,Q,Z,"latitudinal",K),this._halfBlur(X,$,Q,Q,Z,"longitudinal",K)}_halfBlur($,J,Q,Z,K,X,W){let Y=this._renderer,q=this._blurMaterial;if(X!=="latitudinal"&&X!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let G=3,H=new R0(this._lodPlanes[Z],q),U=q.uniforms,F=this._sizeLods[Q]-1,V=isFinite(K)?Math.PI/(2*F):2*Math.PI/(2*w6-1),N=K/V,z=isFinite(K)?1+Math.floor(G*N):w6;if(z>w6)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${z} samples when the maximum is set to ${w6}`);let D=[],M=0;for(let k=0;k<w6;++k){let A=k/N,f=Math.exp(-A*A/2);if(D.push(f),k===0)M+=f;else if(k<z)M+=2*f}for(let k=0;k<D.length;k++)D[k]=D[k]/M;if(U.envMap.value=$.texture,U.samples.value=z,U.weights.value=D,U.latitudinal.value=X==="latitudinal",W)U.poleAxis.value=W;let{_lodMax:R}=this;U.dTheta.value=V,U.mipInt.value=R-Q;let O=this._sizeLods[Z],w=3*O*(Z>R-o6?Z-R+o6:0),S=4*(this._cubeSize-O);f4(J,w,S,3*O,2*O),Y.setRenderTarget(J),Y.render(H,U9)}}function FW($){let J=[],Q=[],Z=[],K=$,X=$-o6+1+cJ.length;for(let W=0;W<X;W++){let Y=Math.pow(2,K);Q.push(Y);let q=1/Y;if(W>$-o6)q=cJ[W-$+o6-1];else if(W===0)q=0;Z.push(q);let G=1/(Y-2),H=-G,U=1+G,F=[H,H,U,H,U,U,H,H,U,U,H,U],V=6,N=6,z=3,D=2,M=1,R=new Float32Array(z*N*V),O=new Float32Array(D*N*V),w=new Float32Array(M*N*V);for(let k=0;k<V;k++){let A=k%3*2/3-1,f=k>2?0:-1,_=[A,f,0,A+0.6666666666666666,f,0,A+0.6666666666666666,f+1,0,A,f,0,A+0.6666666666666666,f+1,0,A,f+1,0];R.set(_,z*N*k),O.set(F,D*N*k);let B=[k,k,k,k,k,k];w.set(B,M*N*k)}let S=new G1;if(S.setAttribute("position",new O1(R,z)),S.setAttribute("uv",new O1(O,D)),S.setAttribute("faceIndex",new O1(w,M)),J.push(S),K>o6)K--}return{lodPlanes:J,sizeLods:Q,sigmas:Z}}function oJ($,J,Q){let Z=new p1($,J,Q);return Z.texture.mapping=306,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function f4($,J,Q,Z,K){$.viewport.set(J,Q,Z,K),$.scissor.set(J,Q,Z,K)}function VW($,J,Q){let Z=new Float32Array(w6),K=new C(0,1,0);return new U1({name:"SphericalGaussianBlur",defines:{n:w6,CUBEUV_TEXEL_WIDTH:1/J,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${$}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:f9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sJ(){return new U1({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:f9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function aJ(){return new U1({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:f9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function f9(){return`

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
	`}function DW($){let J=new WeakMap,Q=null;function Z(Y){if(Y&&Y.isTexture){let q=Y.mapping,G=q===303||q===304,H=q===301||q===302;if(G||H){let U=J.get(Y),F=U!==void 0?U.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==F){if(Q===null)Q=new v8($);return U=G?Q.fromEquirectangular(Y,U):Q.fromCubemap(Y,U),U.texture.pmremVersion=Y.pmremVersion,J.set(Y,U),U.texture}else if(U!==void 0)return U.texture;else{let V=Y.image;if(G&&V&&V.height>0||H&&V&&K(V)){if(Q===null)Q=new v8($);return U=G?Q.fromEquirectangular(Y):Q.fromCubemap(Y),U.texture.pmremVersion=Y.pmremVersion,J.set(Y,U),Y.addEventListener("dispose",X),U.texture}else return null}}}return Y}function K(Y){let q=0,G=6;for(let H=0;H<G;H++)if(Y[H]!==void 0)q++;return q===G}function X(Y){let q=Y.target;q.removeEventListener("dispose",X);let G=J.get(q);if(G!==void 0)J.delete(q),G.dispose()}function W(){if(J=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:Z,dispose:W}}function MW($){let J={};function Q(Z){if(J[Z]!==void 0)return J[Z];let K;switch(Z){case"WEBGL_depth_texture":K=$.getExtension("WEBGL_depth_texture")||$.getExtension("MOZ_WEBGL_depth_texture")||$.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=$.getExtension("EXT_texture_filter_anisotropic")||$.getExtension("MOZ_EXT_texture_filter_anisotropic")||$.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=$.getExtension("WEBGL_compressed_texture_s3tc")||$.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=$.getExtension("WEBGL_compressed_texture_pvrtc")||$.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=$.getExtension(Z)}return J[Z]=K,K}return{has:function(Z){return Q(Z)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function(Z){let K=Q(Z);if(K===null)T8("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function NW($,J,Q,Z){let K={},X=new WeakMap;function W(U){let F=U.target;if(F.index!==null)J.remove(F.index);for(let N in F.attributes)J.remove(F.attributes[N]);for(let N in F.morphAttributes){let z=F.morphAttributes[N];for(let D=0,M=z.length;D<M;D++)J.remove(z[D])}F.removeEventListener("dispose",W),delete K[F.id];let V=X.get(F);if(V)J.remove(V),X.delete(F);if(Z.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;Q.memory.geometries--}function Y(U,F){if(K[F.id]===!0)return F;return F.addEventListener("dispose",W),K[F.id]=!0,Q.memory.geometries++,F}function q(U){let F=U.attributes;for(let N in F)J.update(F[N],$.ARRAY_BUFFER);let V=U.morphAttributes;for(let N in V){let z=V[N];for(let D=0,M=z.length;D<M;D++)J.update(z[D],$.ARRAY_BUFFER)}}function G(U){let F=[],V=U.index,N=U.attributes.position,z=0;if(V!==null){let R=V.array;z=V.version;for(let O=0,w=R.length;O<w;O+=3){let S=R[O+0],k=R[O+1],A=R[O+2];F.push(S,k,k,A,A,S)}}else if(N!==void 0){let R=N.array;z=N.version;for(let O=0,w=R.length/3-1;O<w;O+=3){let S=O+0,k=O+1,A=O+2;F.push(S,k,k,A,A,S)}}else return;let D=new((i2(F))?y9:x9)(F,1);D.version=z;let M=X.get(U);if(M)J.remove(M);X.set(U,D)}function H(U){let F=X.get(U);if(F){let V=U.index;if(V!==null){if(F.version<V.version)G(U)}}else G(U);return X.get(U)}return{get:Y,update:q,getWireframeAttribute:H}}function zW($,J,Q){let Z;function K(F){Z=F}let X,W;function Y(F){X=F.type,W=F.bytesPerElement}function q(F,V){$.drawElements(Z,V,X,F*W),Q.update(V,Z,1)}function G(F,V,N){if(N===0)return;$.drawElementsInstanced(Z,V,X,F*W,N),Q.update(V,Z,N)}function H(F,V,N){if(N===0)return;J.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,V,0,X,F,0,N);let D=0;for(let M=0;M<N;M++)D+=V[M];Q.update(D,Z,1)}function U(F,V,N,z){if(N===0)return;let D=J.get("WEBGL_multi_draw");if(D===null)for(let M=0;M<F.length;M++)G(F[M]/W,V[M],z[M]);else{D.multiDrawElementsInstancedWEBGL(Z,V,0,X,F,0,z,0,N);let M=0;for(let R=0;R<N;R++)M+=V[R]*z[R];Q.update(M,Z,1)}}this.setMode=K,this.setIndex=Y,this.render=q,this.renderInstances=G,this.renderMultiDraw=H,this.renderMultiDrawInstances=U}function OW($){let J={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(X,W,Y){switch(Q.calls++,W){case $.TRIANGLES:Q.triangles+=Y*(X/3);break;case $.LINES:Q.lines+=Y*(X/2);break;case $.LINE_STRIP:Q.lines+=Y*(X-1);break;case $.LINE_LOOP:Q.lines+=Y*X;break;case $.POINTS:Q.points+=Y*X;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",W);break}}function K(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:J,render:Q,programs:null,autoReset:!0,reset:K,update:Z}}function RW($,J,Q){let Z=new WeakMap,K=new J1;function X(W,Y,q){let G=W.morphTargetInfluences,H=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,U=H!==void 0?H.length:0,F=Z.get(Y);if(F===void 0||F.count!==U){let _=function(){A.dispose(),Z.delete(Y),Y.removeEventListener("dispose",_)};if(F!==void 0)F.texture.dispose();let V=Y.morphAttributes.position!==void 0,N=Y.morphAttributes.normal!==void 0,z=Y.morphAttributes.color!==void 0,D=Y.morphAttributes.position||[],M=Y.morphAttributes.normal||[],R=Y.morphAttributes.color||[],O=0;if(V===!0)O=1;if(N===!0)O=2;if(z===!0)O=3;let w=Y.attributes.position.count*O,S=1;if(w>J.maxTextureSize)S=Math.ceil(w/J.maxTextureSize),w=J.maxTextureSize;let k=new Float32Array(w*S*4*U),A=new I9(k,w,S,U);A.type=1015,A.needsUpdate=!0;let f=O*4;for(let B=0;B<U;B++){let T=D[B],x=M[B],b=R[B],v=w*S*4*B;for(let m=0;m<T.count;m++){let d=m*f;if(V===!0)K.fromBufferAttribute(T,m),k[v+d+0]=K.x,k[v+d+1]=K.y,k[v+d+2]=K.z,k[v+d+3]=0;if(N===!0)K.fromBufferAttribute(x,m),k[v+d+4]=K.x,k[v+d+5]=K.y,k[v+d+6]=K.z,k[v+d+7]=0;if(z===!0)K.fromBufferAttribute(b,m),k[v+d+8]=K.x,k[v+d+9]=K.y,k[v+d+10]=K.z,k[v+d+11]=b.itemSize===4?K.w:1}}F={count:U,texture:A,size:new s(w,S)},Z.set(Y,F),Y.addEventListener("dispose",_)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)q.getUniforms().setValue($,"morphTexture",W.morphTexture,Q);else{let V=0;for(let z=0;z<G.length;z++)V+=G[z];let N=Y.morphTargetsRelative?1:1-V;q.getUniforms().setValue($,"morphTargetBaseInfluence",N),q.getUniforms().setValue($,"morphTargetInfluences",G)}q.getUniforms().setValue($,"morphTargetsTexture",F.texture,Q),q.getUniforms().setValue($,"morphTargetsTextureSize",F.size)}return{update:X}}function BW($,J,Q,Z){let K=new WeakMap;function X(q){let G=Z.render.frame,H=q.geometry,U=J.get(q,H);if(K.get(U)!==G)J.update(U),K.set(U,G);if(q.isInstancedMesh){if(q.hasEventListener("dispose",Y)===!1)q.addEventListener("dispose",Y);if(K.get(q)!==G){if(Q.update(q.instanceMatrix,$.ARRAY_BUFFER),q.instanceColor!==null)Q.update(q.instanceColor,$.ARRAY_BUFFER);K.set(q,G)}}if(q.isSkinnedMesh){let F=q.skeleton;if(K.get(F)!==G)F.update(),K.set(F,G)}return U}function W(){K=new WeakMap}function Y(q){let G=q.target;if(G.removeEventListener("dispose",Y),Q.remove(G.instanceMatrix),G.instanceColor!==null)Q.remove(G.instanceColor)}return{update:X,dispose:W}}class b9 extends j1{constructor($,J,Q,Z,K,X,W,Y,q,G=1026){if(G!==1026&&G!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&G===1026)Q=1014;if(Q===void 0&&G===1027)Q=1020;super(null,Z,K,X,W,Y,G,Q,q);this.isDepthTexture=!0,this.image={width:$,height:J},this.magFilter=W!==void 0?W:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy($){return super.copy($),this.compareFunction=$.compareFunction,this}toJSON($){let J=super.toJSON($);if(this.compareFunction!==null)J.compareFunction=this.compareFunction;return J}}var QQ=new j1,rJ=new b9(1,1),ZQ=new I9,KQ=new a2,XQ=new j9,tJ=[],eJ=[],$2=new Float32Array(16),J2=new Float32Array(9),Q2=new Float32Array(4);function Z8($,J,Q){let Z=$[0];if(Z<=0||Z>0)return $;let K=J*Q,X=tJ[K];if(X===void 0)X=new Float32Array(K),tJ[K]=X;if(J!==0){Z.toArray(X,0);for(let W=1,Y=0;W!==J;++W)Y+=Q,$[W].toArray(X,Y)}return X}function k1($,J){if($.length!==J.length)return!1;for(let Q=0,Z=$.length;Q<Z;Q++)if($[Q]!==J[Q])return!1;return!0}function A1($,J){for(let Q=0,Z=J.length;Q<Z;Q++)$[Q]=J[Q]}function J7($,J){let Q=eJ[J];if(Q===void 0)Q=new Int32Array(J),eJ[J]=Q;for(let Z=0;Z!==J;++Z)Q[Z]=$.allocateTextureUnit();return Q}function wW($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1f(this.addr,J),Q[0]=J}function EW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2f(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(k1(Q,J))return;$.uniform2fv(this.addr,J),A1(Q,J)}}function _W($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3f(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else if(J.r!==void 0){if(Q[0]!==J.r||Q[1]!==J.g||Q[2]!==J.b)$.uniform3f(this.addr,J.r,J.g,J.b),Q[0]=J.r,Q[1]=J.g,Q[2]=J.b}else{if(k1(Q,J))return;$.uniform3fv(this.addr,J),A1(Q,J)}}function CW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4f(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(k1(Q,J))return;$.uniform4fv(this.addr,J),A1(Q,J)}}function LW($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(k1(Q,J))return;$.uniformMatrix2fv(this.addr,!1,J),A1(Q,J)}else{if(k1(Q,Z))return;Q2.set(Z),$.uniformMatrix2fv(this.addr,!1,Q2),A1(Q,Z)}}function kW($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(k1(Q,J))return;$.uniformMatrix3fv(this.addr,!1,J),A1(Q,J)}else{if(k1(Q,Z))return;J2.set(Z),$.uniformMatrix3fv(this.addr,!1,J2),A1(Q,Z)}}function AW($,J){let Q=this.cache,Z=J.elements;if(Z===void 0){if(k1(Q,J))return;$.uniformMatrix4fv(this.addr,!1,J),A1(Q,J)}else{if(k1(Q,Z))return;$2.set(Z),$.uniformMatrix4fv(this.addr,!1,$2),A1(Q,Z)}}function TW($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1i(this.addr,J),Q[0]=J}function PW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2i(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(k1(Q,J))return;$.uniform2iv(this.addr,J),A1(Q,J)}}function IW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3i(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(k1(Q,J))return;$.uniform3iv(this.addr,J),A1(Q,J)}}function SW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4i(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(k1(Q,J))return;$.uniform4iv(this.addr,J),A1(Q,J)}}function xW($,J){let Q=this.cache;if(Q[0]===J)return;$.uniform1ui(this.addr,J),Q[0]=J}function yW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y)$.uniform2ui(this.addr,J.x,J.y),Q[0]=J.x,Q[1]=J.y}else{if(k1(Q,J))return;$.uniform2uiv(this.addr,J),A1(Q,J)}}function hW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z)$.uniform3ui(this.addr,J.x,J.y,J.z),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z}else{if(k1(Q,J))return;$.uniform3uiv(this.addr,J),A1(Q,J)}}function jW($,J){let Q=this.cache;if(J.x!==void 0){if(Q[0]!==J.x||Q[1]!==J.y||Q[2]!==J.z||Q[3]!==J.w)$.uniform4ui(this.addr,J.x,J.y,J.z,J.w),Q[0]=J.x,Q[1]=J.y,Q[2]=J.z,Q[3]=J.w}else{if(k1(Q,J))return;$.uniform4uiv(this.addr,J),A1(Q,J)}}function fW($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;let X;if(this.type===$.SAMPLER_2D_SHADOW)rJ.compareFunction=515,X=rJ;else X=QQ;Q.setTexture2D(J||X,K)}function bW($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;Q.setTexture3D(J||KQ,K)}function vW($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;Q.setTextureCube(J||XQ,K)}function pW($,J,Q){let Z=this.cache,K=Q.allocateTextureUnit();if(Z[0]!==K)$.uniform1i(this.addr,K),Z[0]=K;Q.setTexture2DArray(J||ZQ,K)}function gW($){switch($){case 5126:return wW;case 35664:return EW;case 35665:return _W;case 35666:return CW;case 35674:return LW;case 35675:return kW;case 35676:return AW;case 5124:case 35670:return TW;case 35667:case 35671:return PW;case 35668:case 35672:return IW;case 35669:case 35673:return SW;case 5125:return xW;case 36294:return yW;case 36295:return hW;case 36296:return jW;case 35678:case 36198:case 36298:case 36306:case 35682:return fW;case 35679:case 36299:case 36307:return bW;case 35680:case 36300:case 36308:case 36293:return vW;case 36289:case 36303:case 36311:case 36292:return pW}}function mW($,J){$.uniform1fv(this.addr,J)}function lW($,J){let Q=Z8(J,this.size,2);$.uniform2fv(this.addr,Q)}function uW($,J){let Q=Z8(J,this.size,3);$.uniform3fv(this.addr,Q)}function dW($,J){let Q=Z8(J,this.size,4);$.uniform4fv(this.addr,Q)}function cW($,J){let Q=Z8(J,this.size,4);$.uniformMatrix2fv(this.addr,!1,Q)}function nW($,J){let Q=Z8(J,this.size,9);$.uniformMatrix3fv(this.addr,!1,Q)}function iW($,J){let Q=Z8(J,this.size,16);$.uniformMatrix4fv(this.addr,!1,Q)}function oW($,J){$.uniform1iv(this.addr,J)}function sW($,J){$.uniform2iv(this.addr,J)}function aW($,J){$.uniform3iv(this.addr,J)}function rW($,J){$.uniform4iv(this.addr,J)}function tW($,J){$.uniform1uiv(this.addr,J)}function eW($,J){$.uniform2uiv(this.addr,J)}function $Y($,J){$.uniform3uiv(this.addr,J)}function JY($,J){$.uniform4uiv(this.addr,J)}function QY($,J,Q){let Z=this.cache,K=J.length,X=J7(Q,K);if(!k1(Z,X))$.uniform1iv(this.addr,X),A1(Z,X);for(let W=0;W!==K;++W)Q.setTexture2D(J[W]||QQ,X[W])}function ZY($,J,Q){let Z=this.cache,K=J.length,X=J7(Q,K);if(!k1(Z,X))$.uniform1iv(this.addr,X),A1(Z,X);for(let W=0;W!==K;++W)Q.setTexture3D(J[W]||KQ,X[W])}function KY($,J,Q){let Z=this.cache,K=J.length,X=J7(Q,K);if(!k1(Z,X))$.uniform1iv(this.addr,X),A1(Z,X);for(let W=0;W!==K;++W)Q.setTextureCube(J[W]||XQ,X[W])}function XY($,J,Q){let Z=this.cache,K=J.length,X=J7(Q,K);if(!k1(Z,X))$.uniform1iv(this.addr,X),A1(Z,X);for(let W=0;W!==K;++W)Q.setTexture2DArray(J[W]||ZQ,X[W])}function WY($){switch($){case 5126:return mW;case 35664:return lW;case 35665:return uW;case 35666:return dW;case 35674:return cW;case 35675:return nW;case 35676:return iW;case 5124:case 35670:return oW;case 35667:case 35671:return sW;case 35668:case 35672:return aW;case 35669:case 35673:return rW;case 5125:return tW;case 36294:return eW;case 36295:return $Y;case 36296:return JY;case 35678:case 36198:case 36298:case 36306:case 35682:return QY;case 35679:case 36299:case 36307:return ZY;case 35680:case 36300:case 36308:case 36293:return KY;case 36289:case 36303:case 36311:case 36292:return XY}}class WQ{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.setValue=gW(J.type)}}class YQ{constructor($,J,Q){this.id=$,this.addr=Q,this.cache=[],this.type=J.type,this.size=J.size,this.setValue=WY(J.type)}}class qQ{constructor($){this.id=$,this.seq=[],this.map={}}setValue($,J,Q){let Z=this.seq;for(let K=0,X=Z.length;K!==X;++K){let W=Z[K];W.setValue($,J[W.id],Q)}}}var N9=/(\w+)(\])?(\[|\.)?/g;function Z2($,J){$.seq.push(J),$.map[J.id]=J}function YY($,J,Q){let Z=$.name,K=Z.length;N9.lastIndex=0;while(!0){let X=N9.exec(Z),W=N9.lastIndex,Y=X[1],q=X[2]==="]",G=X[3];if(q)Y=Y|0;if(G===void 0||G==="["&&W+2===K){Z2(Q,G===void 0?new WQ(Y,$,J):new YQ(Y,$,J));break}else{let U=Q.map[Y];if(U===void 0)U=new qQ(Y),Z2(Q,U);Q=U}}}class x8{constructor($,J){this.seq=[],this.map={};let Q=$.getProgramParameter(J,$.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;++Z){let K=$.getActiveUniform(J,Z),X=$.getUniformLocation(J,K.name);YY(K,X,this)}}setValue($,J,Q,Z){let K=this.map[J];if(K!==void 0)K.setValue($,Q,Z)}setOptional($,J,Q){let Z=J[Q];if(Z!==void 0)this.setValue($,Q,Z)}static upload($,J,Q,Z){for(let K=0,X=J.length;K!==X;++K){let W=J[K],Y=Q[W.id];if(Y.needsUpdate!==!1)W.setValue($,Y.value,Z)}}static seqWithValue($,J){let Q=[];for(let Z=0,K=$.length;Z!==K;++Z){let X=$[Z];if(X.id in J)Q.push(X)}return Q}}function K2($,J,Q){let Z=$.createShader(J);return $.shaderSource(Z,Q),$.compileShader(Z),Z}var qY=37297,GY=0;function HY($,J){let Q=$.split(`
`),Z=[],K=Math.max(J-6,0),X=Math.min(J+6,Q.length);for(let W=K;W<X;W++){let Y=W+1;Z.push(`${Y===J?">":" "} ${Y}: ${Q[W]}`)}return Z.join(`
`)}var X2=new d0;function UY($){$1._getMatrix(X2,$1.workingColorSpace,$);let J=`mat3( ${X2.elements.map((Q)=>Q.toFixed(4))} )`;switch($1.getTransfer($)){case"linear":return[J,"LinearTransferOETF"];case"srgb":return[J,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",$),[J,"LinearTransferOETF"]}}function W2($,J,Q){let Z=$.getShaderParameter(J,$.COMPILE_STATUS),K=$.getShaderInfoLog(J).trim();if(Z&&K==="")return"";let X=/ERROR: 0:(\d+)/.exec(K);if(X){let W=parseInt(X[1]);return Q.toUpperCase()+`

`+K+`

`+HY($.getShaderSource(J),W)}else return K}function FY($,J){let Q=UY(J);return[`vec4 ${$}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function VY($,J){let Q;switch(J){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",J),Q="Linear"}return"vec3 "+$+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var b4=new C;function DY(){$1.getLuminanceCoefficients(b4);let $=b4.x.toFixed(4),J=b4.y.toFixed(4),Q=b4.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$}, ${J}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function MY($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(P8).join(`
`)}function NY($){let J=[];for(let Q in $){let Z=$[Q];if(Z===!1)continue;J.push("#define "+Q+" "+Z)}return J.join(`
`)}function zY($,J){let Q={},Z=$.getProgramParameter(J,$.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let X=$.getActiveAttrib(J,K),W=X.name,Y=1;if(X.type===$.FLOAT_MAT2)Y=2;if(X.type===$.FLOAT_MAT3)Y=3;if(X.type===$.FLOAT_MAT4)Y=4;Q[W]={type:X.type,location:$.getAttribLocation(J,W),locationSize:Y}}return Q}function P8($){return $!==""}function Y2($,J){let Q=J.numSpotLightShadows+J.numSpotLightMaps-J.numSpotLightShadowsWithMaps;return $.replace(/NUM_DIR_LIGHTS/g,J.numDirLights).replace(/NUM_SPOT_LIGHTS/g,J.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,J.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,J.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,J.numPointLights).replace(/NUM_HEMI_LIGHTS/g,J.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,J.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,J.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,J.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,J.numPointLightShadows)}function q2($,J){return $.replace(/NUM_CLIPPING_PLANES/g,J.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,J.numClippingPlanes-J.numClipIntersection)}var OY=/^[ \t]*#include +<([\w\d./]+)>/gm;function _9($){return $.replace(OY,BY)}var RY=new Map;function BY($,J){let Q=n0[J];if(Q===void 0){let Z=RY.get(J);if(Z!==void 0)Q=n0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',J,Z);else throw Error("Can not resolve #include <"+J+">")}return _9(Q)}var wY=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G2($){return $.replace(wY,EY)}function EY($,J,Q,Z){let K="";for(let X=parseInt(J);X<parseInt(Q);X++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return K}function H2($){let J=`precision ${$.precision} float;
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
#define LOW_PRECISION`;return J}function _Y($){let J="SHADOWMAP_TYPE_BASIC";if($.shadowMapType===1)J="SHADOWMAP_TYPE_PCF";else if($.shadowMapType===2)J="SHADOWMAP_TYPE_PCF_SOFT";else if($.shadowMapType===3)J="SHADOWMAP_TYPE_VSM";return J}function CY($){let J="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case 301:case 302:J="ENVMAP_TYPE_CUBE";break;case 306:J="ENVMAP_TYPE_CUBE_UV";break}return J}function LY($){let J="ENVMAP_MODE_REFLECTION";if($.envMap)switch($.envMapMode){case 302:J="ENVMAP_MODE_REFRACTION";break}return J}function kY($){let J="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case 0:J="ENVMAP_BLENDING_MULTIPLY";break;case 1:J="ENVMAP_BLENDING_MIX";break;case 2:J="ENVMAP_BLENDING_ADD";break}return J}function AY($){let J=$.envMapCubeUVHeight;if(J===null)return null;let Q=Math.log2(J)-2,Z=1/J;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:Z,maxMip:Q}}function TY($,J,Q,Z){let K=$.getContext(),X=Q.defines,W=Q.vertexShader,Y=Q.fragmentShader,q=_Y(Q),G=CY(Q),H=LY(Q),U=kY(Q),F=AY(Q),V=MY(Q),N=NY(X),z=K.createProgram(),D,M,R=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(P8).join(`
`),D.length>0)D+=`
`;if(M=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(P8).join(`
`),M.length>0)M+=`
`}else D=[H2(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+H:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(P8).join(`
`),M=[H2(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+G:"",Q.envMap?"#define "+H:"",Q.envMap?"#define "+U:"",F?"#define CUBEUV_TEXEL_WIDTH "+F.texelWidth:"",F?"#define CUBEUV_TEXEL_HEIGHT "+F.texelHeight:"",F?"#define CUBEUV_MAX_MIP "+F.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+q:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?n0.tonemapping_pars_fragment:"",Q.toneMapping!==0?VY("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",n0.colorspace_pars_fragment,FY("linearToOutputTexel",Q.outputColorSpace),DY(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(P8).join(`
`);if(W=_9(W),W=Y2(W,Q),W=q2(W,Q),Y=_9(Y),Y=Y2(Y,Q),Y=q2(Y,Q),W=G2(W),Y=G2(Y),Q.isRawShaderMaterial!==!0)R=`#version 300 es
`,D=[V,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,M=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M;let O=R+D+W,w=R+M+Y,S=K2(K,K.VERTEX_SHADER,O),k=K2(K,K.FRAGMENT_SHADER,w);if(K.attachShader(z,S),K.attachShader(z,k),Q.index0AttributeName!==void 0)K.bindAttribLocation(z,0,Q.index0AttributeName);else if(Q.morphTargets===!0)K.bindAttribLocation(z,0,"position");K.linkProgram(z);function A(T){if($.debug.checkShaderErrors){let x=K.getProgramInfoLog(z).trim(),b=K.getShaderInfoLog(S).trim(),v=K.getShaderInfoLog(k).trim(),m=!0,d=!0;if(K.getProgramParameter(z,K.LINK_STATUS)===!1)if(m=!1,typeof $.debug.onShaderError==="function")$.debug.onShaderError(K,z,S,k);else{let o=W2(K,S,"vertex"),g=W2(K,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(z,K.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+x+`
`+o+`
`+g)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(b===""||v==="")d=!1;if(d)T.diagnostics={runnable:m,programLog:x,vertexShader:{log:b,prefix:D},fragmentShader:{log:v,prefix:M}}}K.deleteShader(S),K.deleteShader(k),f=new x8(K,z),_=zY(K,z)}let f;this.getUniforms=function(){if(f===void 0)A(this);return f};let _;this.getAttributes=function(){if(_===void 0)A(this);return _};let B=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(B===!1)B=K.getProgramParameter(z,qY);return B},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(z),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=GY++,this.cacheKey=J,this.usedTimes=1,this.program=z,this.vertexShader=S,this.fragmentShader=k,this}var PY=0;class GQ{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update($){let{vertexShader:J,fragmentShader:Q}=$,Z=this._getShaderStage(J),K=this._getShaderStage(Q),X=this._getShaderCacheForMaterial($);if(X.has(Z)===!1)X.add(Z),Z.usedTimes++;if(X.has(K)===!1)X.add(K),K.usedTimes++;return this}remove($){let J=this.materialCache.get($);for(let Q of J)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete($),this}getVertexShaderID($){return this._getShaderStage($.vertexShader).id}getFragmentShaderID($){return this._getShaderStage($.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial($){let J=this.materialCache,Q=J.get($);if(Q===void 0)Q=new Set,J.set($,Q);return Q}_getShaderStage($){let J=this.shaderCache,Q=J.get($);if(Q===void 0)Q=new HQ($),J.set($,Q);return Q}}class HQ{constructor($){this.id=PY++,this.code=$,this.usedTimes=0}}function IY($,J,Q,Z,K,X,W){let Y=new S9,q=new GQ,G=new Set,H=[],U=K.logarithmicDepthBuffer,F=K.vertexTextures,V=K.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function z(_){if(G.add(_),_===0)return"uv";return`uv${_}`}function D(_,B,T,x,b){let v=x.fog,m=b.geometry,d=_.isMeshStandardMaterial?x.environment:null,o=(_.isMeshStandardMaterial?Q:J).get(_.envMap||d),g=!!o&&o.mapping===306?o.image.height:null,K0=N[_.type];if(_.precision!==null){if(V=K.getMaxPrecision(_.precision),V!==_.precision)console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead.")}let n=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,X0=n!==void 0?n.length:0,M0=0;if(m.morphAttributes.position!==void 0)M0=1;if(m.morphAttributes.normal!==void 0)M0=2;if(m.morphAttributes.color!==void 0)M0=3;let c,Q0,N0,_0;if(K0){let X1=L5[K0];c=X1.vertexShader,Q0=X1.fragmentShader}else c=_.vertexShader,Q0=_.fragmentShader,q.update(_),N0=q.getVertexShaderID(_),_0=q.getFragmentShaderID(_);let Y0=$.getRenderTarget(),y0=$.state.buffers.depth.getReversed(),m0=b.isInstancedMesh===!0,f0=b.isBatchedMesh===!0,$0=!!_.map,U0=!!_.matcap,I=!!o,k0=!!_.aoMap,q0=!!_.lightMap,T0=!!_.bumpMap,Z0=!!_.normalMap,b0=!!_.displacementMap,E0=!!_.emissiveMap,A0=!!_.metalnessMap,P=!!_.roughnessMap,E=_.anisotropy>0,p=_.clearcoat>0,t=_.dispersion>0,J0=_.iridescence>0,i=_.sheen>0,h0=_.transmission>0,D0=E&&!!_.anisotropyMap,w0=p&&!!_.clearcoatMap,p0=p&&!!_.clearcoatNormalMap,G0=p&&!!_.clearcoatRoughnessMap,C0=J0&&!!_.iridescenceMap,r0=J0&&!!_.iridescenceThicknessMap,v0=i&&!!_.sheenColorMap,L0=i&&!!_.sheenRoughnessMap,l0=!!_.specularMap,s0=!!_.specularColorMap,R1=!!_.specularIntensityMap,y=h0&&!!_.transmissionMap,W0=h0&&!!_.thicknessMap,a=!!_.gradientMap,e=!!_.alphaMap,B0=_.alphaTest>0,z0=!!_.alphaHash,c0=!!_.extensions,w1=0;if(_.toneMapped){if(Y0===null||Y0.isXRRenderTarget===!0)w1=$.toneMapping}let y1={shaderID:K0,shaderType:_.type,shaderName:_.name,vertexShader:c,fragmentShader:Q0,defines:_.defines,customVertexShaderID:N0,customFragmentShaderID:_0,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:f0,batchingColor:f0&&b._colorsTexture!==null,instancing:m0,instancingColor:m0&&b.instanceColor!==null,instancingMorph:m0&&b.morphTexture!==null,supportsVertexTextures:F,outputColorSpace:Y0===null?$.outputColorSpace:Y0.isXRRenderTarget===!0?Y0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!_.alphaToCoverage,map:$0,matcap:U0,envMap:I,envMapMode:I&&o.mapping,envMapCubeUVHeight:g,aoMap:k0,lightMap:q0,bumpMap:T0,normalMap:Z0,displacementMap:F&&b0,emissiveMap:E0,normalMapObjectSpace:Z0&&_.normalMapType===1,normalMapTangentSpace:Z0&&_.normalMapType===0,metalnessMap:A0,roughnessMap:P,anisotropy:E,anisotropyMap:D0,clearcoat:p,clearcoatMap:w0,clearcoatNormalMap:p0,clearcoatRoughnessMap:G0,dispersion:t,iridescence:J0,iridescenceMap:C0,iridescenceThicknessMap:r0,sheen:i,sheenColorMap:v0,sheenRoughnessMap:L0,specularMap:l0,specularColorMap:s0,specularIntensityMap:R1,transmission:h0,transmissionMap:y,thicknessMap:W0,gradientMap:a,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:e,alphaTest:B0,alphaHash:z0,combine:_.combine,mapUv:$0&&z(_.map.channel),aoMapUv:k0&&z(_.aoMap.channel),lightMapUv:q0&&z(_.lightMap.channel),bumpMapUv:T0&&z(_.bumpMap.channel),normalMapUv:Z0&&z(_.normalMap.channel),displacementMapUv:b0&&z(_.displacementMap.channel),emissiveMapUv:E0&&z(_.emissiveMap.channel),metalnessMapUv:A0&&z(_.metalnessMap.channel),roughnessMapUv:P&&z(_.roughnessMap.channel),anisotropyMapUv:D0&&z(_.anisotropyMap.channel),clearcoatMapUv:w0&&z(_.clearcoatMap.channel),clearcoatNormalMapUv:p0&&z(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G0&&z(_.clearcoatRoughnessMap.channel),iridescenceMapUv:C0&&z(_.iridescenceMap.channel),iridescenceThicknessMapUv:r0&&z(_.iridescenceThicknessMap.channel),sheenColorMapUv:v0&&z(_.sheenColorMap.channel),sheenRoughnessMapUv:L0&&z(_.sheenRoughnessMap.channel),specularMapUv:l0&&z(_.specularMap.channel),specularColorMapUv:s0&&z(_.specularColorMap.channel),specularIntensityMapUv:R1&&z(_.specularIntensityMap.channel),transmissionMapUv:y&&z(_.transmissionMap.channel),thicknessMapUv:W0&&z(_.thicknessMap.channel),alphaMapUv:e&&z(_.alphaMap.channel),vertexTangents:!!m.attributes.tangent&&(Z0||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!m.attributes.uv&&($0||e),fog:!!v,useFog:_.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:U,reverseDepthBuffer:y0,skinning:b.isSkinnedMesh===!0,morphTargets:m.morphAttributes.position!==void 0,morphNormals:m.morphAttributes.normal!==void 0,morphColors:m.morphAttributes.color!==void 0,morphTargetsCount:X0,morphTextureStride:M0,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:_.dithering,shadowMapEnabled:$.shadowMap.enabled&&T.length>0,shadowMapType:$.shadowMap.type,toneMapping:w1,decodeVideoTexture:$0&&_.map.isVideoTexture===!0&&$1.getTransfer(_.map.colorSpace)==="srgb",decodeVideoTextureEmissive:E0&&_.emissiveMap.isVideoTexture===!0&&$1.getTransfer(_.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:c0&&_.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(c0&&_.extensions.multiDraw===!0||f0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return y1.vertexUv1s=G.has(1),y1.vertexUv2s=G.has(2),y1.vertexUv3s=G.has(3),G.clear(),y1}function M(_){let B=[];if(_.shaderID)B.push(_.shaderID);else B.push(_.customVertexShaderID),B.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let T in _.defines)B.push(T),B.push(_.defines[T]);if(_.isRawShaderMaterial===!1)R(B,_),O(B,_),B.push($.outputColorSpace);return B.push(_.customProgramCacheKey),B.join()}function R(_,B){_.push(B.precision),_.push(B.outputColorSpace),_.push(B.envMapMode),_.push(B.envMapCubeUVHeight),_.push(B.mapUv),_.push(B.alphaMapUv),_.push(B.lightMapUv),_.push(B.aoMapUv),_.push(B.bumpMapUv),_.push(B.normalMapUv),_.push(B.displacementMapUv),_.push(B.emissiveMapUv),_.push(B.metalnessMapUv),_.push(B.roughnessMapUv),_.push(B.anisotropyMapUv),_.push(B.clearcoatMapUv),_.push(B.clearcoatNormalMapUv),_.push(B.clearcoatRoughnessMapUv),_.push(B.iridescenceMapUv),_.push(B.iridescenceThicknessMapUv),_.push(B.sheenColorMapUv),_.push(B.sheenRoughnessMapUv),_.push(B.specularMapUv),_.push(B.specularColorMapUv),_.push(B.specularIntensityMapUv),_.push(B.transmissionMapUv),_.push(B.thicknessMapUv),_.push(B.combine),_.push(B.fogExp2),_.push(B.sizeAttenuation),_.push(B.morphTargetsCount),_.push(B.morphAttributeCount),_.push(B.numDirLights),_.push(B.numPointLights),_.push(B.numSpotLights),_.push(B.numSpotLightMaps),_.push(B.numHemiLights),_.push(B.numRectAreaLights),_.push(B.numDirLightShadows),_.push(B.numPointLightShadows),_.push(B.numSpotLightShadows),_.push(B.numSpotLightShadowsWithMaps),_.push(B.numLightProbes),_.push(B.shadowMapType),_.push(B.toneMapping),_.push(B.numClippingPlanes),_.push(B.numClipIntersection),_.push(B.depthPacking)}function O(_,B){if(Y.disableAll(),B.supportsVertexTextures)Y.enable(0);if(B.instancing)Y.enable(1);if(B.instancingColor)Y.enable(2);if(B.instancingMorph)Y.enable(3);if(B.matcap)Y.enable(4);if(B.envMap)Y.enable(5);if(B.normalMapObjectSpace)Y.enable(6);if(B.normalMapTangentSpace)Y.enable(7);if(B.clearcoat)Y.enable(8);if(B.iridescence)Y.enable(9);if(B.alphaTest)Y.enable(10);if(B.vertexColors)Y.enable(11);if(B.vertexAlphas)Y.enable(12);if(B.vertexUv1s)Y.enable(13);if(B.vertexUv2s)Y.enable(14);if(B.vertexUv3s)Y.enable(15);if(B.vertexTangents)Y.enable(16);if(B.anisotropy)Y.enable(17);if(B.alphaHash)Y.enable(18);if(B.batching)Y.enable(19);if(B.dispersion)Y.enable(20);if(B.batchingColor)Y.enable(21);if(_.push(Y.mask),Y.disableAll(),B.fog)Y.enable(0);if(B.useFog)Y.enable(1);if(B.flatShading)Y.enable(2);if(B.logarithmicDepthBuffer)Y.enable(3);if(B.reverseDepthBuffer)Y.enable(4);if(B.skinning)Y.enable(5);if(B.morphTargets)Y.enable(6);if(B.morphNormals)Y.enable(7);if(B.morphColors)Y.enable(8);if(B.premultipliedAlpha)Y.enable(9);if(B.shadowMapEnabled)Y.enable(10);if(B.doubleSided)Y.enable(11);if(B.flipSided)Y.enable(12);if(B.useDepthPacking)Y.enable(13);if(B.dithering)Y.enable(14);if(B.transmission)Y.enable(15);if(B.sheen)Y.enable(16);if(B.opaque)Y.enable(17);if(B.pointsUvs)Y.enable(18);if(B.decodeVideoTexture)Y.enable(19);if(B.decodeVideoTextureEmissive)Y.enable(20);if(B.alphaToCoverage)Y.enable(21);_.push(Y.mask)}function w(_){let B=N[_.type],T;if(B){let x=L5[B];T=c1.clone(x.uniforms)}else T=_.uniforms;return T}function S(_,B){let T;for(let x=0,b=H.length;x<b;x++){let v=H[x];if(v.cacheKey===B){T=v,++T.usedTimes;break}}if(T===void 0)T=new TY($,B,_,X),H.push(T);return T}function k(_){if(--_.usedTimes===0){let B=H.indexOf(_);H[B]=H[H.length-1],H.pop(),_.destroy()}}function A(_){q.remove(_)}function f(){q.dispose()}return{getParameters:D,getProgramCacheKey:M,getUniforms:w,acquireProgram:S,releaseProgram:k,releaseShaderCache:A,programs:H,dispose:f}}function SY(){let $=new WeakMap;function J(W){return $.has(W)}function Q(W){let Y=$.get(W);if(Y===void 0)Y={},$.set(W,Y);return Y}function Z(W){$.delete(W)}function K(W,Y,q){$.get(W)[Y]=q}function X(){$=new WeakMap}return{has:J,get:Q,remove:Z,update:K,dispose:X}}function xY($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.material.id!==J.material.id)return $.material.id-J.material.id;else if($.z!==J.z)return $.z-J.z;else return $.id-J.id}function U2($,J){if($.groupOrder!==J.groupOrder)return $.groupOrder-J.groupOrder;else if($.renderOrder!==J.renderOrder)return $.renderOrder-J.renderOrder;else if($.z!==J.z)return J.z-$.z;else return $.id-J.id}function F2(){let $=[],J=0,Q=[],Z=[],K=[];function X(){J=0,Q.length=0,Z.length=0,K.length=0}function W(U,F,V,N,z,D){let M=$[J];if(M===void 0)M={id:U.id,object:U,geometry:F,material:V,groupOrder:N,renderOrder:U.renderOrder,z,group:D},$[J]=M;else M.id=U.id,M.object=U,M.geometry=F,M.material=V,M.groupOrder=N,M.renderOrder=U.renderOrder,M.z=z,M.group=D;return J++,M}function Y(U,F,V,N,z,D){let M=W(U,F,V,N,z,D);if(V.transmission>0)Z.push(M);else if(V.transparent===!0)K.push(M);else Q.push(M)}function q(U,F,V,N,z,D){let M=W(U,F,V,N,z,D);if(V.transmission>0)Z.unshift(M);else if(V.transparent===!0)K.unshift(M);else Q.unshift(M)}function G(U,F){if(Q.length>1)Q.sort(U||xY);if(Z.length>1)Z.sort(F||U2);if(K.length>1)K.sort(F||U2)}function H(){for(let U=J,F=$.length;U<F;U++){let V=$[U];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:Q,transmissive:Z,transparent:K,init:X,push:Y,unshift:q,finish:H,sort:G}}function yY(){let $=new WeakMap;function J(Z,K){let X=$.get(Z),W;if(X===void 0)W=new F2,$.set(Z,[W]);else if(K>=X.length)W=new F2,X.push(W);else W=X[K];return W}function Q(){$=new WeakMap}return{get:J,dispose:Q}}function hY(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={direction:new C,color:new V0};break;case"SpotLight":Q={position:new C,direction:new C,color:new V0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new C,color:new V0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new C,skyColor:new V0,groundColor:new V0};break;case"RectAreaLight":Q={color:new V0,position:new C,halfWidth:new C,halfHeight:new C};break}return $[J.id]=Q,Q}}}function jY(){let $={};return{get:function(J){if($[J.id]!==void 0)return $[J.id];let Q;switch(J.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s,shadowCameraNear:1,shadowCameraFar:1000};break}return $[J.id]=Q,Q}}}var fY=0;function bY($,J){return(J.castShadow?2:0)-($.castShadow?2:0)+(J.map?1:0)-($.map?1:0)}function vY($){let J=new hY,Q=jY(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let G=0;G<9;G++)Z.probe.push(new C);let K=new C,X=new i0,W=new i0;function Y(G){let H=0,U=0,F=0;for(let _=0;_<9;_++)Z.probe[_].set(0,0,0);let V=0,N=0,z=0,D=0,M=0,R=0,O=0,w=0,S=0,k=0,A=0;G.sort(bY);for(let _=0,B=G.length;_<B;_++){let T=G[_],x=T.color,b=T.intensity,v=T.distance,m=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)H+=x.r*b,U+=x.g*b,F+=x.b*b;else if(T.isLightProbe){for(let d=0;d<9;d++)Z.probe[d].addScaledVector(T.sh.coefficients[d],b);A++}else if(T.isDirectionalLight){let d=J.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let o=T.shadow,g=Q.get(T);g.shadowIntensity=o.intensity,g.shadowBias=o.bias,g.shadowNormalBias=o.normalBias,g.shadowRadius=o.radius,g.shadowMapSize=o.mapSize,Z.directionalShadow[V]=g,Z.directionalShadowMap[V]=m,Z.directionalShadowMatrix[V]=T.shadow.matrix,R++}Z.directional[V]=d,V++}else if(T.isSpotLight){let d=J.get(T);d.position.setFromMatrixPosition(T.matrixWorld),d.color.copy(x).multiplyScalar(b),d.distance=v,d.coneCos=Math.cos(T.angle),d.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),d.decay=T.decay,Z.spot[z]=d;let o=T.shadow;if(T.map){if(Z.spotLightMap[S]=T.map,S++,o.updateMatrices(T),T.castShadow)k++}if(Z.spotLightMatrix[z]=o.matrix,T.castShadow){let g=Q.get(T);g.shadowIntensity=o.intensity,g.shadowBias=o.bias,g.shadowNormalBias=o.normalBias,g.shadowRadius=o.radius,g.shadowMapSize=o.mapSize,Z.spotShadow[z]=g,Z.spotShadowMap[z]=m,w++}z++}else if(T.isRectAreaLight){let d=J.get(T);d.color.copy(x).multiplyScalar(b),d.halfWidth.set(T.width*0.5,0,0),d.halfHeight.set(0,T.height*0.5,0),Z.rectArea[D]=d,D++}else if(T.isPointLight){let d=J.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),d.distance=T.distance,d.decay=T.decay,T.castShadow){let o=T.shadow,g=Q.get(T);g.shadowIntensity=o.intensity,g.shadowBias=o.bias,g.shadowNormalBias=o.normalBias,g.shadowRadius=o.radius,g.shadowMapSize=o.mapSize,g.shadowCameraNear=o.camera.near,g.shadowCameraFar=o.camera.far,Z.pointShadow[N]=g,Z.pointShadowMap[N]=m,Z.pointShadowMatrix[N]=T.shadow.matrix,O++}Z.point[N]=d,N++}else if(T.isHemisphereLight){let d=J.get(T);d.skyColor.copy(T.color).multiplyScalar(b),d.groundColor.copy(T.groundColor).multiplyScalar(b),Z.hemi[M]=d,M++}}if(D>0)if($.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=F0.LTC_FLOAT_1,Z.rectAreaLTC2=F0.LTC_FLOAT_2;else Z.rectAreaLTC1=F0.LTC_HALF_1,Z.rectAreaLTC2=F0.LTC_HALF_2;Z.ambient[0]=H,Z.ambient[1]=U,Z.ambient[2]=F;let f=Z.hash;if(f.directionalLength!==V||f.pointLength!==N||f.spotLength!==z||f.rectAreaLength!==D||f.hemiLength!==M||f.numDirectionalShadows!==R||f.numPointShadows!==O||f.numSpotShadows!==w||f.numSpotMaps!==S||f.numLightProbes!==A)Z.directional.length=V,Z.spot.length=z,Z.rectArea.length=D,Z.point.length=N,Z.hemi.length=M,Z.directionalShadow.length=R,Z.directionalShadowMap.length=R,Z.pointShadow.length=O,Z.pointShadowMap.length=O,Z.spotShadow.length=w,Z.spotShadowMap.length=w,Z.directionalShadowMatrix.length=R,Z.pointShadowMatrix.length=O,Z.spotLightMatrix.length=w+S-k,Z.spotLightMap.length=S,Z.numSpotLightShadowsWithMaps=k,Z.numLightProbes=A,f.directionalLength=V,f.pointLength=N,f.spotLength=z,f.rectAreaLength=D,f.hemiLength=M,f.numDirectionalShadows=R,f.numPointShadows=O,f.numSpotShadows=w,f.numSpotMaps=S,f.numLightProbes=A,Z.version=fY++}function q(G,H){let U=0,F=0,V=0,N=0,z=0,D=H.matrixWorldInverse;for(let M=0,R=G.length;M<R;M++){let O=G[M];if(O.isDirectionalLight){let w=Z.directional[U];w.direction.setFromMatrixPosition(O.matrixWorld),K.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(K),w.direction.transformDirection(D),U++}else if(O.isSpotLight){let w=Z.spot[V];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(D),w.direction.setFromMatrixPosition(O.matrixWorld),K.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(K),w.direction.transformDirection(D),V++}else if(O.isRectAreaLight){let w=Z.rectArea[N];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(D),W.identity(),X.copy(O.matrixWorld),X.premultiply(D),W.extractRotation(X),w.halfWidth.set(O.width*0.5,0,0),w.halfHeight.set(0,O.height*0.5,0),w.halfWidth.applyMatrix4(W),w.halfHeight.applyMatrix4(W),N++}else if(O.isPointLight){let w=Z.point[F];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(D),F++}else if(O.isHemisphereLight){let w=Z.hemi[z];w.direction.setFromMatrixPosition(O.matrixWorld),w.direction.transformDirection(D),z++}}}return{setup:Y,setupView:q,state:Z}}function V2($){let J=new vY($),Q=[],Z=[];function K(H){G.camera=H,Q.length=0,Z.length=0}function X(H){Q.push(H)}function W(H){Z.push(H)}function Y(){J.setup(Q)}function q(H){J.setupView(Q,H)}let G={lightsArray:Q,shadowsArray:Z,camera:null,lights:J,transmissionRenderTarget:{}};return{init:K,state:G,setupLights:Y,setupLightsView:q,pushLight:X,pushShadow:W}}function pY($){let J=new WeakMap;function Q(K,X=0){let W=J.get(K),Y;if(W===void 0)Y=new V2($),J.set(K,[Y]);else if(X>=W.length)Y=new V2($),W.push(Y);else Y=W[X];return Y}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}class Q7 extends A5{static get type(){return"MeshDepthMaterial"}constructor($){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues($)}copy($){return super.copy($),this.depthPacking=$.depthPacking,this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this}}class Z7 extends A5{static get type(){return"MeshDistanceMaterial"}constructor($){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues($)}copy($){return super.copy($),this.map=$.map,this.alphaMap=$.alphaMap,this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this}}var gY=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mY=`uniform sampler2D shadow_pass;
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
}`;function lY($,J,Q){let Z=new $7,K=new s,X=new s,W=new J1,Y=new Q7({depthPacking:3201}),q=new Z7,G={},H=Q.maxTextureSize,U={[0]:1,[1]:0,[2]:2},F=new U1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new s},radius:{value:4}},vertexShader:gY,fragmentShader:mY}),V=F.clone();V.defines.HORIZONTAL_PASS=1;let N=new G1;N.setAttribute("position",new O1(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new R0(N,F),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let M=this.type;this.render=function(k,A,f){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(k.length===0)return;let _=$.getRenderTarget(),B=$.getActiveCubeFace(),T=$.getActiveMipmapLevel(),x=$.state;x.setBlending(0),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let b=M!==3&&this.type===3,v=M===3&&this.type!==3;for(let m=0,d=k.length;m<d;m++){let o=k[m],g=o.shadow;if(g===void 0){console.warn("THREE.WebGLShadowMap:",o,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;K.copy(g.mapSize);let K0=g.getFrameExtents();if(K.multiply(K0),X.copy(g.mapSize),K.x>H||K.y>H){if(K.x>H)X.x=Math.floor(H/K0.x),K.x=X.x*K0.x,g.mapSize.x=X.x;if(K.y>H)X.y=Math.floor(H/K0.y),K.y=X.y*K0.y,g.mapSize.y=X.y}if(g.map===null||b===!0||v===!0){let X0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(g.map!==null)g.map.dispose();g.map=new p1(K.x,K.y,X0),g.map.texture.name=o.name+".shadowMap",g.camera.updateProjectionMatrix()}$.setRenderTarget(g.map),$.clear();let n=g.getViewportCount();for(let X0=0;X0<n;X0++){let M0=g.getViewport(X0);W.set(X.x*M0.x,X.y*M0.y,X.x*M0.z,X.y*M0.w),x.viewport(W),g.updateMatrices(o,X0),Z=g.getFrustum(),w(A,f,g.camera,o,this.type)}if(g.isPointLightShadow!==!0&&this.type===3)R(g,f);g.needsUpdate=!1}M=this.type,D.needsUpdate=!1,$.setRenderTarget(_,B,T)};function R(k,A){let f=J.update(z);if(F.defines.VSM_SAMPLES!==k.blurSamples)F.defines.VSM_SAMPLES=k.blurSamples,V.defines.VSM_SAMPLES=k.blurSamples,F.needsUpdate=!0,V.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new p1(K.x,K.y);F.uniforms.shadow_pass.value=k.map.texture,F.uniforms.resolution.value=k.mapSize,F.uniforms.radius.value=k.radius,$.setRenderTarget(k.mapPass),$.clear(),$.renderBufferDirect(A,null,f,F,z,null),V.uniforms.shadow_pass.value=k.mapPass.texture,V.uniforms.resolution.value=k.mapSize,V.uniforms.radius.value=k.radius,$.setRenderTarget(k.map),$.clear(),$.renderBufferDirect(A,null,f,V,z,null)}function O(k,A,f,_){let B=null,T=f.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(T!==void 0)B=T;else if(B=f.isPointLight===!0?q:Y,$.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let x=B.uuid,b=A.uuid,v=G[x];if(v===void 0)v={},G[x]=v;let m=v[b];if(m===void 0)m=B.clone(),v[b]=m,A.addEventListener("dispose",S);B=m}if(B.visible=A.visible,B.wireframe=A.wireframe,_===3)B.side=A.shadowSide!==null?A.shadowSide:A.side;else B.side=A.shadowSide!==null?A.shadowSide:U[A.side];if(B.alphaMap=A.alphaMap,B.alphaTest=A.alphaTest,B.map=A.map,B.clipShadows=A.clipShadows,B.clippingPlanes=A.clippingPlanes,B.clipIntersection=A.clipIntersection,B.displacementMap=A.displacementMap,B.displacementScale=A.displacementScale,B.displacementBias=A.displacementBias,B.wireframeLinewidth=A.wireframeLinewidth,B.linewidth=A.linewidth,f.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let x=$.properties.get(B);x.light=f}return B}function w(k,A,f,_,B){if(k.visible===!1)return;if(k.layers.test(A.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&B===3)&&(!k.frustumCulled||Z.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(f.matrixWorldInverse,k.matrixWorld);let b=J.update(k),v=k.material;if(Array.isArray(v)){let m=b.groups;for(let d=0,o=m.length;d<o;d++){let g=m[d],K0=v[g.materialIndex];if(K0&&K0.visible){let n=O(k,K0,_,B);k.onBeforeShadow($,k,A,f,b,n,g),$.renderBufferDirect(f,null,b,n,k,g),k.onAfterShadow($,k,A,f,b,n,g)}}}else if(v.visible){let m=O(k,v,_,B);k.onBeforeShadow($,k,A,f,b,m,null),$.renderBufferDirect(f,null,b,m,k,null),k.onAfterShadow($,k,A,f,b,m,null)}}}let x=k.children;for(let b=0,v=x.length;b<v;b++)w(x[b],A,f,_,B)}function S(k){k.target.removeEventListener("dispose",S);for(let f in G){let _=G[f],B=k.target.uuid;if(B in _)_[B].dispose(),delete _[B]}}}var uY={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function dY($,J){function Q(){let y=!1,W0=new J1,a=null,e=new J1(0,0,0,0);return{setMask:function(B0){if(a!==B0&&!y)$.colorMask(B0,B0,B0,B0),a=B0},setLocked:function(B0){y=B0},setClear:function(B0,z0,c0,w1,y1){if(y1===!0)B0*=w1,z0*=w1,c0*=w1;if(W0.set(B0,z0,c0,w1),e.equals(W0)===!1)$.clearColor(B0,z0,c0,w1),e.copy(W0)},reset:function(){y=!1,a=null,e.set(-1,0,0,0)}}}function Z(){let y=!1,W0=!1,a=null,e=null,B0=null;return{setReversed:function(z0){if(W0!==z0){let c0=J.get("EXT_clip_control");if(W0)c0.clipControlEXT(c0.LOWER_LEFT_EXT,c0.ZERO_TO_ONE_EXT);else c0.clipControlEXT(c0.LOWER_LEFT_EXT,c0.NEGATIVE_ONE_TO_ONE_EXT);let w1=B0;B0=null,this.setClear(w1)}W0=z0},getReversed:function(){return W0},setTest:function(z0){if(z0)Y0($.DEPTH_TEST);else y0($.DEPTH_TEST)},setMask:function(z0){if(a!==z0&&!y)$.depthMask(z0),a=z0},setFunc:function(z0){if(W0)z0=uY[z0];if(e!==z0){switch(z0){case 0:$.depthFunc($.NEVER);break;case 1:$.depthFunc($.ALWAYS);break;case 2:$.depthFunc($.LESS);break;case 3:$.depthFunc($.LEQUAL);break;case 4:$.depthFunc($.EQUAL);break;case 5:$.depthFunc($.GEQUAL);break;case 6:$.depthFunc($.GREATER);break;case 7:$.depthFunc($.NOTEQUAL);break;default:$.depthFunc($.LEQUAL)}e=z0}},setLocked:function(z0){y=z0},setClear:function(z0){if(B0!==z0){if(W0)z0=1-z0;$.clearDepth(z0),B0=z0}},reset:function(){y=!1,a=null,e=null,B0=null,W0=!1}}}function K(){let y=!1,W0=null,a=null,e=null,B0=null,z0=null,c0=null,w1=null,y1=null;return{setTest:function(X1){if(!y)if(X1)Y0($.STENCIL_TEST);else y0($.STENCIL_TEST)},setMask:function(X1){if(W0!==X1&&!y)$.stencilMask(X1),W0=X1},setFunc:function(X1,I5,B5){if(a!==X1||e!==I5||B0!==B5)$.stencilFunc(X1,I5,B5),a=X1,e=I5,B0=B5},setOp:function(X1,I5,B5){if(z0!==X1||c0!==I5||w1!==B5)$.stencilOp(X1,I5,B5),z0=X1,c0=I5,w1=B5},setLocked:function(X1){y=X1},setClear:function(X1){if(y1!==X1)$.clearStencil(X1),y1=X1},reset:function(){y=!1,W0=null,a=null,e=null,B0=null,z0=null,c0=null,w1=null,y1=null}}}let X=new Q,W=new Z,Y=new K,q=new WeakMap,G=new WeakMap,H={},U={},F=new WeakMap,V=[],N=null,z=!1,D=null,M=null,R=null,O=null,w=null,S=null,k=null,A=new V0(0,0,0),f=0,_=!1,B=null,T=null,x=null,b=null,v=null,m=$.getParameter($.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,o=0,g=$.getParameter($.VERSION);if(g.indexOf("WebGL")!==-1)o=parseFloat(/^WebGL (\d)/.exec(g)[1]),d=o>=1;else if(g.indexOf("OpenGL ES")!==-1)o=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),d=o>=2;let K0=null,n={},X0=$.getParameter($.SCISSOR_BOX),M0=$.getParameter($.VIEWPORT),c=new J1().fromArray(X0),Q0=new J1().fromArray(M0);function N0(y,W0,a,e){let B0=new Uint8Array(4),z0=$.createTexture();$.bindTexture(y,z0),$.texParameteri(y,$.TEXTURE_MIN_FILTER,$.NEAREST),$.texParameteri(y,$.TEXTURE_MAG_FILTER,$.NEAREST);for(let c0=0;c0<a;c0++)if(y===$.TEXTURE_3D||y===$.TEXTURE_2D_ARRAY)$.texImage3D(W0,0,$.RGBA,1,1,e,0,$.RGBA,$.UNSIGNED_BYTE,B0);else $.texImage2D(W0+c0,0,$.RGBA,1,1,0,$.RGBA,$.UNSIGNED_BYTE,B0);return z0}let _0={};_0[$.TEXTURE_2D]=N0($.TEXTURE_2D,$.TEXTURE_2D,1),_0[$.TEXTURE_CUBE_MAP]=N0($.TEXTURE_CUBE_MAP,$.TEXTURE_CUBE_MAP_POSITIVE_X,6),_0[$.TEXTURE_2D_ARRAY]=N0($.TEXTURE_2D_ARRAY,$.TEXTURE_2D_ARRAY,1,1),_0[$.TEXTURE_3D]=N0($.TEXTURE_3D,$.TEXTURE_3D,1,1),X.setClear(0,0,0,1),W.setClear(1),Y.setClear(0),Y0($.DEPTH_TEST),W.setFunc(3),T0(!1),Z0(1),Y0($.CULL_FACE),k0(0);function Y0(y){if(H[y]!==!0)$.enable(y),H[y]=!0}function y0(y){if(H[y]!==!1)$.disable(y),H[y]=!1}function m0(y,W0){if(U[y]!==W0){if($.bindFramebuffer(y,W0),U[y]=W0,y===$.DRAW_FRAMEBUFFER)U[$.FRAMEBUFFER]=W0;if(y===$.FRAMEBUFFER)U[$.DRAW_FRAMEBUFFER]=W0;return!0}return!1}function f0(y,W0){let a=V,e=!1;if(y){if(a=F.get(W0),a===void 0)a=[],F.set(W0,a);let B0=y.textures;if(a.length!==B0.length||a[0]!==$.COLOR_ATTACHMENT0){for(let z0=0,c0=B0.length;z0<c0;z0++)a[z0]=$.COLOR_ATTACHMENT0+z0;a.length=B0.length,e=!0}}else if(a[0]!==$.BACK)a[0]=$.BACK,e=!0;if(e)$.drawBuffers(a)}function $0(y){if(N!==y)return $.useProgram(y),N=y,!0;return!1}let U0={[100]:$.FUNC_ADD,[101]:$.FUNC_SUBTRACT,[102]:$.FUNC_REVERSE_SUBTRACT};U0[103]=$.MIN,U0[104]=$.MAX;let I={[200]:$.ZERO,[201]:$.ONE,[202]:$.SRC_COLOR,[204]:$.SRC_ALPHA,[210]:$.SRC_ALPHA_SATURATE,[208]:$.DST_COLOR,[206]:$.DST_ALPHA,[203]:$.ONE_MINUS_SRC_COLOR,[205]:$.ONE_MINUS_SRC_ALPHA,[209]:$.ONE_MINUS_DST_COLOR,[207]:$.ONE_MINUS_DST_ALPHA,[211]:$.CONSTANT_COLOR,[212]:$.ONE_MINUS_CONSTANT_COLOR,[213]:$.CONSTANT_ALPHA,[214]:$.ONE_MINUS_CONSTANT_ALPHA};function k0(y,W0,a,e,B0,z0,c0,w1,y1,X1){if(y===0){if(z===!0)y0($.BLEND),z=!1;return}if(z===!1)Y0($.BLEND),z=!0;if(y!==5){if(y!==D||X1!==_){if(M!==100||w!==100)$.blendEquation($.FUNC_ADD),M=100,w=100;if(X1)switch(y){case 1:$.blendFuncSeparate($.ONE,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.ONE,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFuncSeparate($.ZERO,$.SRC_COLOR,$.ZERO,$.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case 1:$.blendFuncSeparate($.SRC_ALPHA,$.ONE_MINUS_SRC_ALPHA,$.ONE,$.ONE_MINUS_SRC_ALPHA);break;case 2:$.blendFunc($.SRC_ALPHA,$.ONE);break;case 3:$.blendFuncSeparate($.ZERO,$.ONE_MINUS_SRC_COLOR,$.ZERO,$.ONE);break;case 4:$.blendFunc($.ZERO,$.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}R=null,O=null,S=null,k=null,A.set(0,0,0),f=0,D=y,_=X1}return}if(B0=B0||W0,z0=z0||a,c0=c0||e,W0!==M||B0!==w)$.blendEquationSeparate(U0[W0],U0[B0]),M=W0,w=B0;if(a!==R||e!==O||z0!==S||c0!==k)$.blendFuncSeparate(I[a],I[e],I[z0],I[c0]),R=a,O=e,S=z0,k=c0;if(w1.equals(A)===!1||y1!==f)$.blendColor(w1.r,w1.g,w1.b,y1),A.copy(w1),f=y1;D=y,_=!1}function q0(y,W0){y.side===2?y0($.CULL_FACE):Y0($.CULL_FACE);let a=y.side===1;if(W0)a=!a;T0(a),y.blending===1&&y.transparent===!1?k0(0):k0(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),W.setFunc(y.depthFunc),W.setTest(y.depthTest),W.setMask(y.depthWrite),X.setMask(y.colorWrite);let e=y.stencilWrite;if(Y.setTest(e),e)Y.setMask(y.stencilWriteMask),Y.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),Y.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass);E0(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Y0($.SAMPLE_ALPHA_TO_COVERAGE):y0($.SAMPLE_ALPHA_TO_COVERAGE)}function T0(y){if(B!==y){if(y)$.frontFace($.CW);else $.frontFace($.CCW);B=y}}function Z0(y){if(y!==0){if(Y0($.CULL_FACE),y!==T)if(y===1)$.cullFace($.BACK);else if(y===2)$.cullFace($.FRONT);else $.cullFace($.FRONT_AND_BACK)}else y0($.CULL_FACE);T=y}function b0(y){if(y!==x){if(d)$.lineWidth(y);x=y}}function E0(y,W0,a){if(y){if(Y0($.POLYGON_OFFSET_FILL),b!==W0||v!==a)$.polygonOffset(W0,a),b=W0,v=a}else y0($.POLYGON_OFFSET_FILL)}function A0(y){if(y)Y0($.SCISSOR_TEST);else y0($.SCISSOR_TEST)}function P(y){if(y===void 0)y=$.TEXTURE0+m-1;if(K0!==y)$.activeTexture(y),K0=y}function E(y,W0,a){if(a===void 0)if(K0===null)a=$.TEXTURE0+m-1;else a=K0;let e=n[a];if(e===void 0)e={type:void 0,texture:void 0},n[a]=e;if(e.type!==y||e.texture!==W0){if(K0!==a)$.activeTexture(a),K0=a;$.bindTexture(y,W0||_0[y]),e.type=y,e.texture=W0}}function p(){let y=n[K0];if(y!==void 0&&y.type!==void 0)$.bindTexture(y.type,null),y.type=void 0,y.texture=void 0}function t(){try{$.compressedTexImage2D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function J0(){try{$.compressedTexImage3D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function i(){try{$.texSubImage2D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function h0(){try{$.texSubImage3D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function D0(){try{$.compressedTexSubImage2D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function w0(){try{$.compressedTexSubImage3D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function p0(){try{$.texStorage2D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function G0(){try{$.texStorage3D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function C0(){try{$.texImage2D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function r0(){try{$.texImage3D.apply($,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function v0(y){if(c.equals(y)===!1)$.scissor(y.x,y.y,y.z,y.w),c.copy(y)}function L0(y){if(Q0.equals(y)===!1)$.viewport(y.x,y.y,y.z,y.w),Q0.copy(y)}function l0(y,W0){let a=G.get(W0);if(a===void 0)a=new WeakMap,G.set(W0,a);let e=a.get(y);if(e===void 0)e=$.getUniformBlockIndex(W0,y.name),a.set(y,e)}function s0(y,W0){let e=G.get(W0).get(y);if(q.get(W0)!==e)$.uniformBlockBinding(W0,e,y.__bindingPointIndex),q.set(W0,e)}function R1(){$.disable($.BLEND),$.disable($.CULL_FACE),$.disable($.DEPTH_TEST),$.disable($.POLYGON_OFFSET_FILL),$.disable($.SCISSOR_TEST),$.disable($.STENCIL_TEST),$.disable($.SAMPLE_ALPHA_TO_COVERAGE),$.blendEquation($.FUNC_ADD),$.blendFunc($.ONE,$.ZERO),$.blendFuncSeparate($.ONE,$.ZERO,$.ONE,$.ZERO),$.blendColor(0,0,0,0),$.colorMask(!0,!0,!0,!0),$.clearColor(0,0,0,0),$.depthMask(!0),$.depthFunc($.LESS),W.setReversed(!1),$.clearDepth(1),$.stencilMask(4294967295),$.stencilFunc($.ALWAYS,0,4294967295),$.stencilOp($.KEEP,$.KEEP,$.KEEP),$.clearStencil(0),$.cullFace($.BACK),$.frontFace($.CCW),$.polygonOffset(0,0),$.activeTexture($.TEXTURE0),$.bindFramebuffer($.FRAMEBUFFER,null),$.bindFramebuffer($.DRAW_FRAMEBUFFER,null),$.bindFramebuffer($.READ_FRAMEBUFFER,null),$.useProgram(null),$.lineWidth(1),$.scissor(0,0,$.canvas.width,$.canvas.height),$.viewport(0,0,$.canvas.width,$.canvas.height),H={},K0=null,n={},U={},F=new WeakMap,V=[],N=null,z=!1,D=null,M=null,R=null,O=null,w=null,S=null,k=null,A=new V0(0,0,0),f=0,_=!1,B=null,T=null,x=null,b=null,v=null,c.set(0,0,$.canvas.width,$.canvas.height),Q0.set(0,0,$.canvas.width,$.canvas.height),X.reset(),W.reset(),Y.reset()}return{buffers:{color:X,depth:W,stencil:Y},enable:Y0,disable:y0,bindFramebuffer:m0,drawBuffers:f0,useProgram:$0,setBlending:k0,setMaterial:q0,setFlipSided:T0,setCullFace:Z0,setLineWidth:b0,setPolygonOffset:E0,setScissorTest:A0,activeTexture:P,bindTexture:E,unbindTexture:p,compressedTexImage2D:t,compressedTexImage3D:J0,texImage2D:C0,texImage3D:r0,updateUBOMapping:l0,uniformBlockBinding:s0,texStorage2D:p0,texStorage3D:G0,texSubImage2D:i,texSubImage3D:h0,compressedTexSubImage2D:D0,compressedTexSubImage3D:w0,scissor:v0,viewport:L0,reset:R1}}function D2($,J,Q,Z){let K=cY(Z);switch(Q){case 1021:return $*J;case 1024:return $*J;case 1025:return $*J*2;case 1028:return $*J/K.components*K.byteLength;case 1029:return $*J/K.components*K.byteLength;case 1030:return $*J*2/K.components*K.byteLength;case 1031:return $*J*2/K.components*K.byteLength;case 1022:return $*J*3/K.components*K.byteLength;case 1023:return $*J*4/K.components*K.byteLength;case 1033:return $*J*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 33778:case 33779:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 35841:case 35843:return Math.max($,16)*Math.max(J,8)/4;case 35840:case 35842:return Math.max($,8)*Math.max(J,8)/2;case 36196:case 37492:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*8;case 37496:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37808:return Math.floor(($+3)/4)*Math.floor((J+3)/4)*16;case 37809:return Math.floor(($+4)/5)*Math.floor((J+3)/4)*16;case 37810:return Math.floor(($+4)/5)*Math.floor((J+4)/5)*16;case 37811:return Math.floor(($+5)/6)*Math.floor((J+4)/5)*16;case 37812:return Math.floor(($+5)/6)*Math.floor((J+5)/6)*16;case 37813:return Math.floor(($+7)/8)*Math.floor((J+4)/5)*16;case 37814:return Math.floor(($+7)/8)*Math.floor((J+5)/6)*16;case 37815:return Math.floor(($+7)/8)*Math.floor((J+7)/8)*16;case 37816:return Math.floor(($+9)/10)*Math.floor((J+4)/5)*16;case 37817:return Math.floor(($+9)/10)*Math.floor((J+5)/6)*16;case 37818:return Math.floor(($+9)/10)*Math.floor((J+7)/8)*16;case 37819:return Math.floor(($+9)/10)*Math.floor((J+9)/10)*16;case 37820:return Math.floor(($+11)/12)*Math.floor((J+9)/10)*16;case 37821:return Math.floor(($+11)/12)*Math.floor((J+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil($/4)*Math.ceil(J/4)*16;case 36283:case 36284:return Math.ceil($/4)*Math.ceil(J/4)*8;case 36285:case 36286:return Math.ceil($/4)*Math.ceil(J/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function cY($){switch($){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${$}.`)}function nY($,J,Q,Z,K,X,W){let Y=J.has("WEBGL_multisampled_render_to_texture")?J.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),G=new s,H=new WeakMap,U,F=new WeakMap,V=!1;try{V=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function N(P,E){return V?new OffscreenCanvas(P,E):b8("canvas")}function z(P,E,p){let t=1,J0=A0(P);if(J0.width>p||J0.height>p)t=p/Math.max(J0.width,J0.height);if(t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let i=Math.floor(t*J0.width),h0=Math.floor(t*J0.height);if(U===void 0)U=N(i,h0);let D0=E?N(i,h0):U;return D0.width=i,D0.height=h0,D0.getContext("2d").drawImage(P,0,0,i,h0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+i+"x"+h0+")."),D0}else{if("data"in P)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return P}return P}function D(P){return P.generateMipmaps}function M(P){$.generateMipmap(P)}function R(P){if(P.isWebGLCubeRenderTarget)return $.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return $.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return $.TEXTURE_2D_ARRAY;return $.TEXTURE_2D}function O(P,E,p,t,J0=!1){if(P!==null){if($[P]!==void 0)return $[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let i=E;if(E===$.RED){if(p===$.FLOAT)i=$.R32F;if(p===$.HALF_FLOAT)i=$.R16F;if(p===$.UNSIGNED_BYTE)i=$.R8}if(E===$.RED_INTEGER){if(p===$.UNSIGNED_BYTE)i=$.R8UI;if(p===$.UNSIGNED_SHORT)i=$.R16UI;if(p===$.UNSIGNED_INT)i=$.R32UI;if(p===$.BYTE)i=$.R8I;if(p===$.SHORT)i=$.R16I;if(p===$.INT)i=$.R32I}if(E===$.RG){if(p===$.FLOAT)i=$.RG32F;if(p===$.HALF_FLOAT)i=$.RG16F;if(p===$.UNSIGNED_BYTE)i=$.RG8}if(E===$.RG_INTEGER){if(p===$.UNSIGNED_BYTE)i=$.RG8UI;if(p===$.UNSIGNED_SHORT)i=$.RG16UI;if(p===$.UNSIGNED_INT)i=$.RG32UI;if(p===$.BYTE)i=$.RG8I;if(p===$.SHORT)i=$.RG16I;if(p===$.INT)i=$.RG32I}if(E===$.RGB_INTEGER){if(p===$.UNSIGNED_BYTE)i=$.RGB8UI;if(p===$.UNSIGNED_SHORT)i=$.RGB16UI;if(p===$.UNSIGNED_INT)i=$.RGB32UI;if(p===$.BYTE)i=$.RGB8I;if(p===$.SHORT)i=$.RGB16I;if(p===$.INT)i=$.RGB32I}if(E===$.RGBA_INTEGER){if(p===$.UNSIGNED_BYTE)i=$.RGBA8UI;if(p===$.UNSIGNED_SHORT)i=$.RGBA16UI;if(p===$.UNSIGNED_INT)i=$.RGBA32UI;if(p===$.BYTE)i=$.RGBA8I;if(p===$.SHORT)i=$.RGBA16I;if(p===$.INT)i=$.RGBA32I}if(E===$.RGB){if(p===$.UNSIGNED_INT_5_9_9_9_REV)i=$.RGB9_E5}if(E===$.RGBA){let h0=J0?"linear":$1.getTransfer(t);if(p===$.FLOAT)i=$.RGBA32F;if(p===$.HALF_FLOAT)i=$.RGBA16F;if(p===$.UNSIGNED_BYTE)i=h0==="srgb"?$.SRGB8_ALPHA8:$.RGBA8;if(p===$.UNSIGNED_SHORT_4_4_4_4)i=$.RGBA4;if(p===$.UNSIGNED_SHORT_5_5_5_1)i=$.RGB5_A1}if(i===$.R16F||i===$.R32F||i===$.RG16F||i===$.RG32F||i===$.RGBA16F||i===$.RGBA32F)J.get("EXT_color_buffer_float");return i}function w(P,E){let p;if(P){if(E===null||E===1014||E===1020)p=$.DEPTH24_STENCIL8;else if(E===1015)p=$.DEPTH32F_STENCIL8;else if(E===1012)p=$.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===1014||E===1020)p=$.DEPTH_COMPONENT24;else if(E===1015)p=$.DEPTH_COMPONENT32F;else if(E===1012)p=$.DEPTH_COMPONENT16;return p}function S(P,E){if(D(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006)return Math.log2(Math.max(E.width,E.height))+1;else if(P.mipmaps!==void 0&&P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return E.mipmaps.length;else return 1}function k(P){let E=P.target;if(E.removeEventListener("dispose",k),f(E),E.isVideoTexture)H.delete(E)}function A(P){let E=P.target;E.removeEventListener("dispose",A),B(E)}function f(P){let E=Z.get(P);if(E.__webglInit===void 0)return;let p=P.source,t=F.get(p);if(t){let J0=t[E.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)_(P);if(Object.keys(t).length===0)F.delete(p)}Z.remove(P)}function _(P){let E=Z.get(P);$.deleteTexture(E.__webglTexture);let p=P.source,t=F.get(p);delete t[E.__cacheKey],W.memory.textures--}function B(P){let E=Z.get(P);if(P.depthTexture)P.depthTexture.dispose(),Z.remove(P.depthTexture);if(P.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(E.__webglFramebuffer[t]))for(let J0=0;J0<E.__webglFramebuffer[t].length;J0++)$.deleteFramebuffer(E.__webglFramebuffer[t][J0]);else $.deleteFramebuffer(E.__webglFramebuffer[t]);if(E.__webglDepthbuffer)$.deleteRenderbuffer(E.__webglDepthbuffer[t])}else{if(Array.isArray(E.__webglFramebuffer))for(let t=0;t<E.__webglFramebuffer.length;t++)$.deleteFramebuffer(E.__webglFramebuffer[t]);else $.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)$.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)$.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let t=0;t<E.__webglColorRenderbuffer.length;t++)if(E.__webglColorRenderbuffer[t])$.deleteRenderbuffer(E.__webglColorRenderbuffer[t])}if(E.__webglDepthRenderbuffer)$.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let p=P.textures;for(let t=0,J0=p.length;t<J0;t++){let i=Z.get(p[t]);if(i.__webglTexture)$.deleteTexture(i.__webglTexture),W.memory.textures--;Z.remove(p[t])}Z.remove(P)}let T=0;function x(){T=0}function b(){let P=T;if(P>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+K.maxTextures);return T+=1,P}function v(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function m(P,E){let p=Z.get(P);if(P.isVideoTexture)b0(P);if(P.isRenderTargetTexture===!1&&P.version>0&&p.__version!==P.version){let t=P.image;if(t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q0(p,P,E);return}}Q.bindTexture($.TEXTURE_2D,p.__webglTexture,$.TEXTURE0+E)}function d(P,E){let p=Z.get(P);if(P.version>0&&p.__version!==P.version){Q0(p,P,E);return}Q.bindTexture($.TEXTURE_2D_ARRAY,p.__webglTexture,$.TEXTURE0+E)}function o(P,E){let p=Z.get(P);if(P.version>0&&p.__version!==P.version){Q0(p,P,E);return}Q.bindTexture($.TEXTURE_3D,p.__webglTexture,$.TEXTURE0+E)}function g(P,E){let p=Z.get(P);if(P.version>0&&p.__version!==P.version){N0(p,P,E);return}Q.bindTexture($.TEXTURE_CUBE_MAP,p.__webglTexture,$.TEXTURE0+E)}let K0={[1000]:$.REPEAT,[1001]:$.CLAMP_TO_EDGE,[1002]:$.MIRRORED_REPEAT},n={[1003]:$.NEAREST,[1004]:$.NEAREST_MIPMAP_NEAREST,[1005]:$.NEAREST_MIPMAP_LINEAR,[1006]:$.LINEAR,[1007]:$.LINEAR_MIPMAP_NEAREST,[1008]:$.LINEAR_MIPMAP_LINEAR},X0={[512]:$.NEVER,[519]:$.ALWAYS,[513]:$.LESS,[515]:$.LEQUAL,[514]:$.EQUAL,[518]:$.GEQUAL,[516]:$.GREATER,[517]:$.NOTEQUAL};function M0(P,E){if(E.type===1015&&J.has("OES_texture_float_linear")===!1&&(E.magFilter===1006||E.magFilter===1007||E.magFilter===1005||E.magFilter===1008||E.minFilter===1006||E.minFilter===1007||E.minFilter===1005||E.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if($.texParameteri(P,$.TEXTURE_WRAP_S,K0[E.wrapS]),$.texParameteri(P,$.TEXTURE_WRAP_T,K0[E.wrapT]),P===$.TEXTURE_3D||P===$.TEXTURE_2D_ARRAY)$.texParameteri(P,$.TEXTURE_WRAP_R,K0[E.wrapR]);if($.texParameteri(P,$.TEXTURE_MAG_FILTER,n[E.magFilter]),$.texParameteri(P,$.TEXTURE_MIN_FILTER,n[E.minFilter]),E.compareFunction)$.texParameteri(P,$.TEXTURE_COMPARE_MODE,$.COMPARE_REF_TO_TEXTURE),$.texParameteri(P,$.TEXTURE_COMPARE_FUNC,X0[E.compareFunction]);if(J.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===1003)return;if(E.minFilter!==1005&&E.minFilter!==1008)return;if(E.type===1015&&J.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||Z.get(E).__currentAnisotropy){let p=J.get("EXT_texture_filter_anisotropic");$.texParameterf(P,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,K.getMaxAnisotropy())),Z.get(E).__currentAnisotropy=E.anisotropy}}}function c(P,E){let p=!1;if(P.__webglInit===void 0)P.__webglInit=!0,E.addEventListener("dispose",k);let t=E.source,J0=F.get(t);if(J0===void 0)J0={},F.set(t,J0);let i=v(E);if(i!==P.__cacheKey){if(J0[i]===void 0)J0[i]={texture:$.createTexture(),usedTimes:0},W.memory.textures++,p=!0;J0[i].usedTimes++;let h0=J0[P.__cacheKey];if(h0!==void 0){if(J0[P.__cacheKey].usedTimes--,h0.usedTimes===0)_(E)}P.__cacheKey=i,P.__webglTexture=J0[i].texture}return p}function Q0(P,E,p){let t=$.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)t=$.TEXTURE_2D_ARRAY;if(E.isData3DTexture)t=$.TEXTURE_3D;let J0=c(P,E),i=E.source;Q.bindTexture(t,P.__webglTexture,$.TEXTURE0+p);let h0=Z.get(i);if(i.version!==h0.__version||J0===!0){Q.activeTexture($.TEXTURE0+p);let D0=$1.getPrimaries($1.workingColorSpace),w0=E.colorSpace===""?null:$1.getPrimaries(E.colorSpace),p0=E.colorSpace===""||D0===w0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,E.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,E.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,p0);let G0=z(E.image,!1,K.maxTextureSize);G0=E0(E,G0);let C0=X.convert(E.format,E.colorSpace),r0=X.convert(E.type),v0=O(E.internalFormat,C0,r0,E.colorSpace,E.isVideoTexture);M0(t,E);let L0,l0=E.mipmaps,s0=E.isVideoTexture!==!0,R1=h0.__version===void 0||J0===!0,y=i.dataReady,W0=S(E,G0);if(E.isDepthTexture){if(v0=w(E.format===1027,E.type),R1)if(s0)Q.texStorage2D($.TEXTURE_2D,1,v0,G0.width,G0.height);else Q.texImage2D($.TEXTURE_2D,0,v0,G0.width,G0.height,0,C0,r0,null)}else if(E.isDataTexture)if(l0.length>0){if(s0&&R1)Q.texStorage2D($.TEXTURE_2D,W0,v0,l0[0].width,l0[0].height);for(let a=0,e=l0.length;a<e;a++)if(L0=l0[a],s0){if(y)Q.texSubImage2D($.TEXTURE_2D,a,0,0,L0.width,L0.height,C0,r0,L0.data)}else Q.texImage2D($.TEXTURE_2D,a,v0,L0.width,L0.height,0,C0,r0,L0.data);E.generateMipmaps=!1}else if(s0){if(R1)Q.texStorage2D($.TEXTURE_2D,W0,v0,G0.width,G0.height);if(y)Q.texSubImage2D($.TEXTURE_2D,0,0,0,G0.width,G0.height,C0,r0,G0.data)}else Q.texImage2D($.TEXTURE_2D,0,v0,G0.width,G0.height,0,C0,r0,G0.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(s0&&R1)Q.texStorage3D($.TEXTURE_2D_ARRAY,W0,v0,l0[0].width,l0[0].height,G0.depth);for(let a=0,e=l0.length;a<e;a++)if(L0=l0[a],E.format!==1023)if(C0!==null)if(s0){if(y)if(E.layerUpdates.size>0){let B0=D2(L0.width,L0.height,E.format,E.type);for(let z0 of E.layerUpdates){let c0=L0.data.subarray(z0*B0/L0.data.BYTES_PER_ELEMENT,(z0+1)*B0/L0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,a,0,0,z0,L0.width,L0.height,1,C0,c0)}E.clearLayerUpdates()}else Q.compressedTexSubImage3D($.TEXTURE_2D_ARRAY,a,0,0,0,L0.width,L0.height,G0.depth,C0,L0.data)}else Q.compressedTexImage3D($.TEXTURE_2D_ARRAY,a,v0,L0.width,L0.height,G0.depth,0,L0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(y)Q.texSubImage3D($.TEXTURE_2D_ARRAY,a,0,0,0,L0.width,L0.height,G0.depth,C0,r0,L0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,a,v0,L0.width,L0.height,G0.depth,0,C0,r0,L0.data)}else{if(s0&&R1)Q.texStorage2D($.TEXTURE_2D,W0,v0,l0[0].width,l0[0].height);for(let a=0,e=l0.length;a<e;a++)if(L0=l0[a],E.format!==1023)if(C0!==null)if(s0){if(y)Q.compressedTexSubImage2D($.TEXTURE_2D,a,0,0,L0.width,L0.height,C0,L0.data)}else Q.compressedTexImage2D($.TEXTURE_2D,a,v0,L0.width,L0.height,0,L0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(y)Q.texSubImage2D($.TEXTURE_2D,a,0,0,L0.width,L0.height,C0,r0,L0.data)}else Q.texImage2D($.TEXTURE_2D,a,v0,L0.width,L0.height,0,C0,r0,L0.data)}else if(E.isDataArrayTexture)if(s0){if(R1)Q.texStorage3D($.TEXTURE_2D_ARRAY,W0,v0,G0.width,G0.height,G0.depth);if(y)if(E.layerUpdates.size>0){let a=D2(G0.width,G0.height,E.format,E.type);for(let e of E.layerUpdates){let B0=G0.data.subarray(e*a/G0.data.BYTES_PER_ELEMENT,(e+1)*a/G0.data.BYTES_PER_ELEMENT);Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,e,G0.width,G0.height,1,C0,r0,B0)}E.clearLayerUpdates()}else Q.texSubImage3D($.TEXTURE_2D_ARRAY,0,0,0,0,G0.width,G0.height,G0.depth,C0,r0,G0.data)}else Q.texImage3D($.TEXTURE_2D_ARRAY,0,v0,G0.width,G0.height,G0.depth,0,C0,r0,G0.data);else if(E.isData3DTexture)if(s0){if(R1)Q.texStorage3D($.TEXTURE_3D,W0,v0,G0.width,G0.height,G0.depth);if(y)Q.texSubImage3D($.TEXTURE_3D,0,0,0,0,G0.width,G0.height,G0.depth,C0,r0,G0.data)}else Q.texImage3D($.TEXTURE_3D,0,v0,G0.width,G0.height,G0.depth,0,C0,r0,G0.data);else if(E.isFramebufferTexture){if(R1)if(s0)Q.texStorage2D($.TEXTURE_2D,W0,v0,G0.width,G0.height);else{let{width:a,height:e}=G0;for(let B0=0;B0<W0;B0++)Q.texImage2D($.TEXTURE_2D,B0,v0,a,e,0,C0,r0,null),a>>=1,e>>=1}}else if(l0.length>0){if(s0&&R1){let a=A0(l0[0]);Q.texStorage2D($.TEXTURE_2D,W0,v0,a.width,a.height)}for(let a=0,e=l0.length;a<e;a++)if(L0=l0[a],s0){if(y)Q.texSubImage2D($.TEXTURE_2D,a,0,0,C0,r0,L0)}else Q.texImage2D($.TEXTURE_2D,a,v0,C0,r0,L0);E.generateMipmaps=!1}else if(s0){if(R1){let a=A0(G0);Q.texStorage2D($.TEXTURE_2D,W0,v0,a.width,a.height)}if(y)Q.texSubImage2D($.TEXTURE_2D,0,0,0,C0,r0,G0)}else Q.texImage2D($.TEXTURE_2D,0,v0,C0,r0,G0);if(D(E))M(t);if(h0.__version=i.version,E.onUpdate)E.onUpdate(E)}P.__version=E.version}function N0(P,E,p){if(E.image.length!==6)return;let t=c(P,E),J0=E.source;Q.bindTexture($.TEXTURE_CUBE_MAP,P.__webglTexture,$.TEXTURE0+p);let i=Z.get(J0);if(J0.version!==i.__version||t===!0){Q.activeTexture($.TEXTURE0+p);let h0=$1.getPrimaries($1.workingColorSpace),D0=E.colorSpace===""?null:$1.getPrimaries(E.colorSpace),w0=E.colorSpace===""||h0===D0?$.NONE:$.BROWSER_DEFAULT_WEBGL;$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,E.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,E.unpackAlignment),$.pixelStorei($.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0);let p0=E.isCompressedTexture||E.image[0].isCompressedTexture,G0=E.image[0]&&E.image[0].isDataTexture,C0=[];for(let e=0;e<6;e++){if(!p0&&!G0)C0[e]=z(E.image[e],!0,K.maxCubemapSize);else C0[e]=G0?E.image[e].image:E.image[e];C0[e]=E0(E,C0[e])}let r0=C0[0],v0=X.convert(E.format,E.colorSpace),L0=X.convert(E.type),l0=O(E.internalFormat,v0,L0,E.colorSpace),s0=E.isVideoTexture!==!0,R1=i.__version===void 0||t===!0,y=J0.dataReady,W0=S(E,r0);M0($.TEXTURE_CUBE_MAP,E);let a;if(p0){if(s0&&R1)Q.texStorage2D($.TEXTURE_CUBE_MAP,W0,l0,r0.width,r0.height);for(let e=0;e<6;e++){a=C0[e].mipmaps;for(let B0=0;B0<a.length;B0++){let z0=a[B0];if(E.format!==1023)if(v0!==null)if(s0){if(y)Q.compressedTexSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,0,0,z0.width,z0.height,v0,z0.data)}else Q.compressedTexImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,l0,z0.width,z0.height,0,z0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(s0){if(y)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,0,0,z0.width,z0.height,v0,L0,z0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,l0,z0.width,z0.height,0,v0,L0,z0.data)}}}else{if(a=E.mipmaps,s0&&R1){if(a.length>0)W0++;let e=A0(C0[0]);Q.texStorage2D($.TEXTURE_CUBE_MAP,W0,l0,e.width,e.height)}for(let e=0;e<6;e++)if(G0){if(s0){if(y)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,C0[e].width,C0[e].height,v0,L0,C0[e].data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,l0,C0[e].width,C0[e].height,0,v0,L0,C0[e].data);for(let B0=0;B0<a.length;B0++){let c0=a[B0].image[e].image;if(s0){if(y)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,0,0,c0.width,c0.height,v0,L0,c0.data)}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,l0,c0.width,c0.height,0,v0,L0,c0.data)}}else{if(s0){if(y)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,v0,L0,C0[e])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,l0,v0,L0,C0[e]);for(let B0=0;B0<a.length;B0++){let z0=a[B0];if(s0){if(y)Q.texSubImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,0,0,v0,L0,z0.image[e])}else Q.texImage2D($.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,l0,v0,L0,z0.image[e])}}}if(D(E))M($.TEXTURE_CUBE_MAP);if(i.__version=J0.version,E.onUpdate)E.onUpdate(E)}P.__version=E.version}function _0(P,E,p,t,J0,i){let h0=X.convert(p.format,p.colorSpace),D0=X.convert(p.type),w0=O(p.internalFormat,h0,D0,p.colorSpace),p0=Z.get(E),G0=Z.get(p);if(G0.__renderTarget=E,!p0.__hasExternalTextures){let C0=Math.max(1,E.width>>i),r0=Math.max(1,E.height>>i);if(J0===$.TEXTURE_3D||J0===$.TEXTURE_2D_ARRAY)Q.texImage3D(J0,i,w0,C0,r0,E.depth,0,h0,D0,null);else Q.texImage2D(J0,i,w0,C0,r0,0,h0,D0,null)}if(Q.bindFramebuffer($.FRAMEBUFFER,P),Z0(E))Y.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,t,J0,G0.__webglTexture,0,T0(E));else if(J0===$.TEXTURE_2D||J0>=$.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=$.TEXTURE_CUBE_MAP_NEGATIVE_Z)$.framebufferTexture2D($.FRAMEBUFFER,t,J0,G0.__webglTexture,i);Q.bindFramebuffer($.FRAMEBUFFER,null)}function Y0(P,E,p){if($.bindRenderbuffer($.RENDERBUFFER,P),E.depthBuffer){let t=E.depthTexture,J0=t&&t.isDepthTexture?t.type:null,i=w(E.stencilBuffer,J0),h0=E.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,D0=T0(E);if(Z0(E))Y.renderbufferStorageMultisampleEXT($.RENDERBUFFER,D0,i,E.width,E.height);else if(p)$.renderbufferStorageMultisample($.RENDERBUFFER,D0,i,E.width,E.height);else $.renderbufferStorage($.RENDERBUFFER,i,E.width,E.height);$.framebufferRenderbuffer($.FRAMEBUFFER,h0,$.RENDERBUFFER,P)}else{let t=E.textures;for(let J0=0;J0<t.length;J0++){let i=t[J0],h0=X.convert(i.format,i.colorSpace),D0=X.convert(i.type),w0=O(i.internalFormat,h0,D0,i.colorSpace),p0=T0(E);if(p&&Z0(E)===!1)$.renderbufferStorageMultisample($.RENDERBUFFER,p0,w0,E.width,E.height);else if(Z0(E))Y.renderbufferStorageMultisampleEXT($.RENDERBUFFER,p0,w0,E.width,E.height);else $.renderbufferStorage($.RENDERBUFFER,w0,E.width,E.height)}}$.bindRenderbuffer($.RENDERBUFFER,null)}function y0(P,E){if(E&&E.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer($.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let t=Z.get(E.depthTexture);if(t.__renderTarget=E,!t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0;m(E.depthTexture,0);let J0=t.__webglTexture,i=T0(E);if(E.depthTexture.format===1026)if(Z0(E))Y.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,J0,0,i);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_ATTACHMENT,$.TEXTURE_2D,J0,0);else if(E.depthTexture.format===1027)if(Z0(E))Y.framebufferTexture2DMultisampleEXT($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,J0,0,i);else $.framebufferTexture2D($.FRAMEBUFFER,$.DEPTH_STENCIL_ATTACHMENT,$.TEXTURE_2D,J0,0);else throw Error("Unknown depthTexture format")}function m0(P){let E=Z.get(P),p=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let t=P.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(t){let J0=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,t.removeEventListener("dispose",J0)};t.addEventListener("dispose",J0),E.__depthDisposeCallback=J0}E.__boundDepthTexture=t}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(p)throw Error("target.depthTexture not supported in Cube render targets");y0(E.__webglFramebuffer,P)}else if(p){E.__webglDepthbuffer=[];for(let t=0;t<6;t++)if(Q.bindFramebuffer($.FRAMEBUFFER,E.__webglFramebuffer[t]),E.__webglDepthbuffer[t]===void 0)E.__webglDepthbuffer[t]=$.createRenderbuffer(),Y0(E.__webglDepthbuffer[t],P,!1);else{let J0=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,i=E.__webglDepthbuffer[t];$.bindRenderbuffer($.RENDERBUFFER,i),$.framebufferRenderbuffer($.FRAMEBUFFER,J0,$.RENDERBUFFER,i)}}else if(Q.bindFramebuffer($.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=$.createRenderbuffer(),Y0(E.__webglDepthbuffer,P,!1);else{let t=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,J0=E.__webglDepthbuffer;$.bindRenderbuffer($.RENDERBUFFER,J0),$.framebufferRenderbuffer($.FRAMEBUFFER,t,$.RENDERBUFFER,J0)}Q.bindFramebuffer($.FRAMEBUFFER,null)}function f0(P,E,p){let t=Z.get(P);if(E!==void 0)_0(t.__webglFramebuffer,P,P.texture,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,0);if(p!==void 0)m0(P)}function $0(P){let E=P.texture,p=Z.get(P),t=Z.get(E);P.addEventListener("dispose",A);let J0=P.textures,i=P.isWebGLCubeRenderTarget===!0,h0=J0.length>1;if(!h0){if(t.__webglTexture===void 0)t.__webglTexture=$.createTexture();t.__version=E.version,W.memory.textures++}if(i){p.__webglFramebuffer=[];for(let D0=0;D0<6;D0++)if(E.mipmaps&&E.mipmaps.length>0){p.__webglFramebuffer[D0]=[];for(let w0=0;w0<E.mipmaps.length;w0++)p.__webglFramebuffer[D0][w0]=$.createFramebuffer()}else p.__webglFramebuffer[D0]=$.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){p.__webglFramebuffer=[];for(let D0=0;D0<E.mipmaps.length;D0++)p.__webglFramebuffer[D0]=$.createFramebuffer()}else p.__webglFramebuffer=$.createFramebuffer();if(h0)for(let D0=0,w0=J0.length;D0<w0;D0++){let p0=Z.get(J0[D0]);if(p0.__webglTexture===void 0)p0.__webglTexture=$.createTexture(),W.memory.textures++}if(P.samples>0&&Z0(P)===!1){p.__webglMultisampledFramebuffer=$.createFramebuffer(),p.__webglColorRenderbuffer=[],Q.bindFramebuffer($.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let D0=0;D0<J0.length;D0++){let w0=J0[D0];p.__webglColorRenderbuffer[D0]=$.createRenderbuffer(),$.bindRenderbuffer($.RENDERBUFFER,p.__webglColorRenderbuffer[D0]);let p0=X.convert(w0.format,w0.colorSpace),G0=X.convert(w0.type),C0=O(w0.internalFormat,p0,G0,w0.colorSpace,P.isXRRenderTarget===!0),r0=T0(P);$.renderbufferStorageMultisample($.RENDERBUFFER,r0,C0,P.width,P.height),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+D0,$.RENDERBUFFER,p.__webglColorRenderbuffer[D0])}if($.bindRenderbuffer($.RENDERBUFFER,null),P.depthBuffer)p.__webglDepthRenderbuffer=$.createRenderbuffer(),Y0(p.__webglDepthRenderbuffer,P,!0);Q.bindFramebuffer($.FRAMEBUFFER,null)}}if(i){Q.bindTexture($.TEXTURE_CUBE_MAP,t.__webglTexture),M0($.TEXTURE_CUBE_MAP,E);for(let D0=0;D0<6;D0++)if(E.mipmaps&&E.mipmaps.length>0)for(let w0=0;w0<E.mipmaps.length;w0++)_0(p.__webglFramebuffer[D0][w0],P,E,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+D0,w0);else _0(p.__webglFramebuffer[D0],P,E,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0);if(D(E))M($.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(h0){for(let D0=0,w0=J0.length;D0<w0;D0++){let p0=J0[D0],G0=Z.get(p0);if(Q.bindTexture($.TEXTURE_2D,G0.__webglTexture),M0($.TEXTURE_2D,p0),_0(p.__webglFramebuffer,P,p0,$.COLOR_ATTACHMENT0+D0,$.TEXTURE_2D,0),D(p0))M($.TEXTURE_2D)}Q.unbindTexture()}else{let D0=$.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)D0=P.isWebGL3DRenderTarget?$.TEXTURE_3D:$.TEXTURE_2D_ARRAY;if(Q.bindTexture(D0,t.__webglTexture),M0(D0,E),E.mipmaps&&E.mipmaps.length>0)for(let w0=0;w0<E.mipmaps.length;w0++)_0(p.__webglFramebuffer[w0],P,E,$.COLOR_ATTACHMENT0,D0,w0);else _0(p.__webglFramebuffer,P,E,$.COLOR_ATTACHMENT0,D0,0);if(D(E))M(D0);Q.unbindTexture()}if(P.depthBuffer)m0(P)}function U0(P){let E=P.textures;for(let p=0,t=E.length;p<t;p++){let J0=E[p];if(D(J0)){let i=R(P),h0=Z.get(J0).__webglTexture;Q.bindTexture(i,h0),M(i),Q.unbindTexture()}}}let I=[],k0=[];function q0(P){if(P.samples>0){if(Z0(P)===!1){let{textures:E,width:p,height:t}=P,J0=$.COLOR_BUFFER_BIT,i=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT,h0=Z.get(P),D0=E.length>1;if(D0)for(let w0=0;w0<E.length;w0++)Q.bindFramebuffer($.FRAMEBUFFER,h0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+w0,$.RENDERBUFFER,null),Q.bindFramebuffer($.FRAMEBUFFER,h0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+w0,$.TEXTURE_2D,null,0);Q.bindFramebuffer($.READ_FRAMEBUFFER,h0.__webglMultisampledFramebuffer),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,h0.__webglFramebuffer);for(let w0=0;w0<E.length;w0++){if(P.resolveDepthBuffer){if(P.depthBuffer)J0|=$.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)J0|=$.STENCIL_BUFFER_BIT}if(D0){$.framebufferRenderbuffer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.RENDERBUFFER,h0.__webglColorRenderbuffer[w0]);let p0=Z.get(E[w0]).__webglTexture;$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,p0,0)}if($.blitFramebuffer(0,0,p,t,0,0,p,t,J0,$.NEAREST),q===!0){if(I.length=0,k0.length=0,I.push($.COLOR_ATTACHMENT0+w0),P.depthBuffer&&P.resolveDepthBuffer===!1)I.push(i),k0.push(i),$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,k0);$.invalidateFramebuffer($.READ_FRAMEBUFFER,I)}}if(Q.bindFramebuffer($.READ_FRAMEBUFFER,null),Q.bindFramebuffer($.DRAW_FRAMEBUFFER,null),D0)for(let w0=0;w0<E.length;w0++){Q.bindFramebuffer($.FRAMEBUFFER,h0.__webglMultisampledFramebuffer),$.framebufferRenderbuffer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+w0,$.RENDERBUFFER,h0.__webglColorRenderbuffer[w0]);let p0=Z.get(E[w0]).__webglTexture;Q.bindFramebuffer($.FRAMEBUFFER,h0.__webglFramebuffer),$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0+w0,$.TEXTURE_2D,p0,0)}Q.bindFramebuffer($.DRAW_FRAMEBUFFER,h0.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&q){let E=P.stencilBuffer?$.DEPTH_STENCIL_ATTACHMENT:$.DEPTH_ATTACHMENT;$.invalidateFramebuffer($.DRAW_FRAMEBUFFER,[E])}}}function T0(P){return Math.min(K.maxSamples,P.samples)}function Z0(P){let E=Z.get(P);return P.samples>0&&J.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function b0(P){let E=W.render.frame;if(H.get(P)!==E)H.set(P,E),P.update()}function E0(P,E){let{colorSpace:p,format:t,type:J0}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return E;if(p!=="srgb-linear"&&p!=="")if($1.getTransfer(p)==="srgb"){if(t!==1023||J0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",p);return E}function A0(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)G.width=P.naturalWidth||P.width,G.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)G.width=P.displayWidth,G.height=P.displayHeight;else G.width=P.width,G.height=P.height;return G}this.allocateTextureUnit=b,this.resetTextureUnits=x,this.setTexture2D=m,this.setTexture2DArray=d,this.setTexture3D=o,this.setTextureCube=g,this.rebindTextures=f0,this.setupRenderTarget=$0,this.updateRenderTargetMipmap=U0,this.updateMultisampleRenderTarget=q0,this.setupDepthRenderbuffer=m0,this.setupFrameBufferTexture=_0,this.useMultisampledRTT=Z0}function iY($,J){function Q(Z,K=""){let X,W=$1.getTransfer(K);if(Z===1009)return $.UNSIGNED_BYTE;if(Z===1017)return $.UNSIGNED_SHORT_4_4_4_4;if(Z===1018)return $.UNSIGNED_SHORT_5_5_5_1;if(Z===35902)return $.UNSIGNED_INT_5_9_9_9_REV;if(Z===1010)return $.BYTE;if(Z===1011)return $.SHORT;if(Z===1012)return $.UNSIGNED_SHORT;if(Z===1013)return $.INT;if(Z===1014)return $.UNSIGNED_INT;if(Z===1015)return $.FLOAT;if(Z===1016)return $.HALF_FLOAT;if(Z===1021)return $.ALPHA;if(Z===1022)return $.RGB;if(Z===1023)return $.RGBA;if(Z===1024)return $.LUMINANCE;if(Z===1025)return $.LUMINANCE_ALPHA;if(Z===1026)return $.DEPTH_COMPONENT;if(Z===1027)return $.DEPTH_STENCIL;if(Z===1028)return $.RED;if(Z===1029)return $.RED_INTEGER;if(Z===1030)return $.RG;if(Z===1031)return $.RG_INTEGER;if(Z===1033)return $.RGBA_INTEGER;if(Z===33776||Z===33777||Z===33778||Z===33779)if(W==="srgb")if(X=J.get("WEBGL_compressed_texture_s3tc_srgb"),X!==null){if(Z===33776)return X.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===33777)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===33778)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===33779)return X.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(X=J.get("WEBGL_compressed_texture_s3tc"),X!==null){if(Z===33776)return X.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===33777)return X.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===33778)return X.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===33779)return X.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===35840||Z===35841||Z===35842||Z===35843)if(X=J.get("WEBGL_compressed_texture_pvrtc"),X!==null){if(Z===35840)return X.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===35841)return X.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===35842)return X.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===35843)return X.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===36196||Z===37492||Z===37496)if(X=J.get("WEBGL_compressed_texture_etc"),X!==null){if(Z===36196||Z===37492)return W==="srgb"?X.COMPRESSED_SRGB8_ETC2:X.COMPRESSED_RGB8_ETC2;if(Z===37496)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:X.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===37808||Z===37809||Z===37810||Z===37811||Z===37812||Z===37813||Z===37814||Z===37815||Z===37816||Z===37817||Z===37818||Z===37819||Z===37820||Z===37821)if(X=J.get("WEBGL_compressed_texture_astc"),X!==null){if(Z===37808)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:X.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===37809)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:X.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===37810)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:X.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===37811)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:X.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===37812)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:X.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===37813)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:X.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===37814)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:X.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===37815)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:X.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===37816)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:X.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===37817)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:X.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===37818)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:X.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===37819)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:X.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===37820)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:X.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===37821)return W==="srgb"?X.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:X.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===36492||Z===36494||Z===36495)if(X=J.get("EXT_texture_compression_bptc"),X!==null){if(Z===36492)return W==="srgb"?X.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:X.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===36494)return X.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===36495)return X.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===36283||Z===36284||Z===36285||Z===36286)if(X=J.get("EXT_texture_compression_rgtc"),X!==null){if(Z===36492)return X.COMPRESSED_RED_RGTC1_EXT;if(Z===36284)return X.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===36285)return X.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===36286)return X.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===1020)return $.UNSIGNED_INT_24_8;return $[Z]!==void 0?$[Z]:null}return{convert:Q}}class UQ extends h1{constructor($=[]){super();this.isArrayCamera=!0,this.cameras=$}}class Q1 extends E1{constructor(){super();this.isGroup=!0,this.type="Group"}}var oY={type:"move"};class i4{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Q1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Q1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Q1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C;return this._grip}dispatchEvent($){if(this._targetRay!==null)this._targetRay.dispatchEvent($);if(this._grip!==null)this._grip.dispatchEvent($);if(this._hand!==null)this._hand.dispatchEvent($);return this}connect($){if($&&$.hand){let J=this._hand;if(J)for(let Q of $.hand.values())this._getHandJoint(J,Q)}return this.dispatchEvent({type:"connected",data:$}),this}disconnect($){if(this.dispatchEvent({type:"disconnected",data:$}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update($,J,Q){let Z=null,K=null,X=null,W=this._targetRay,Y=this._grip,q=this._hand;if($&&J.session.visibilityState!=="visible-blurred"){if(q&&$.hand){X=!0;for(let N of $.hand.values()){let z=J.getJointPose(N,Q),D=this._getHandJoint(q,N);if(z!==null)D.matrix.fromArray(z.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=z.radius;D.visible=z!==null}let G=q.joints["index-finger-tip"],H=q.joints["thumb-tip"],U=G.position.distanceTo(H.position),F=0.02,V=0.005;if(q.inputState.pinching&&U>F+V)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:$.handedness,target:this});else if(!q.inputState.pinching&&U<=F-V)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:$.handedness,target:this})}else if(Y!==null&&$.gripSpace){if(K=J.getPose($.gripSpace,Q),K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1}}if(W!==null){if(Z=J.getPose($.targetRaySpace,Q),Z===null&&K!==null)Z=K;if(Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(oY)}}}if(W!==null)W.visible=Z!==null;if(Y!==null)Y.visible=K!==null;if(q!==null)q.visible=X!==null;return this}_getHandJoint($,J){if($.joints[J.jointName]===void 0){let Q=new Q1;Q.matrixAutoUpdate=!1,Q.visible=!1,$.joints[J.jointName]=Q,$.add(Q)}return $.joints[J.jointName]}}var sY=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aY=`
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

}`;class FQ{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init($,J,Q){if(this.texture===null){let Z=new j1,K=$.properties.get(Z);if(K.__webglTexture=J.texture,J.depthNear!=Q.depthNear||J.depthFar!=Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh($){if(this.texture!==null){if(this.mesh===null){let J=$.cameras[0].viewport,Q=new U1({vertexShader:sY,fragmentShader:aY,uniforms:{depthColor:{value:this.texture},depthWidth:{value:J.z},depthHeight:{value:J.w}}});this.mesh=new R0(new m5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class VQ extends X6{constructor($,J){super();let Q=this,Z=null,K=1,X=null,W="local-floor",Y=1,q=null,G=null,H=null,U=null,F=null,V=null,N=new FQ,z=J.getContextAttributes(),D=null,M=null,R=[],O=[],w=new s,S=null,k=new h1;k.viewport=new J1;let A=new h1;A.viewport=new J1;let f=[k,A],_=new UQ,B=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(c){let Q0=R[c];if(Q0===void 0)Q0=new i4,R[c]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(c){let Q0=R[c];if(Q0===void 0)Q0=new i4,R[c]=Q0;return Q0.getGripSpace()},this.getHand=function(c){let Q0=R[c];if(Q0===void 0)Q0=new i4,R[c]=Q0;return Q0.getHandSpace()};function x(c){let Q0=O.indexOf(c.inputSource);if(Q0===-1)return;let N0=R[Q0];if(N0!==void 0)N0.update(c.inputSource,c.frame,q||X),N0.dispatchEvent({type:c.type,data:c.inputSource})}function b(){Z.removeEventListener("select",x),Z.removeEventListener("selectstart",x),Z.removeEventListener("selectend",x),Z.removeEventListener("squeeze",x),Z.removeEventListener("squeezestart",x),Z.removeEventListener("squeezeend",x),Z.removeEventListener("end",b),Z.removeEventListener("inputsourceschange",v);for(let c=0;c<R.length;c++){let Q0=O[c];if(Q0===null)continue;O[c]=null,R[c].disconnect(Q0)}B=null,T=null,N.reset(),$.setRenderTarget(D),F=null,U=null,H=null,Z=null,M=null,M0.stop(),Q.isPresenting=!1,$.setPixelRatio(S),$.setSize(w.width,w.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(c){if(K=c,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(c){if(W=c,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||X},this.setReferenceSpace=function(c){q=c},this.getBaseLayer=function(){return U!==null?U:F},this.getBinding=function(){return H},this.getFrame=function(){return V},this.getSession=function(){return Z},this.setSession=async function(c){if(Z=c,Z!==null){if(D=$.getRenderTarget(),Z.addEventListener("select",x),Z.addEventListener("selectstart",x),Z.addEventListener("selectend",x),Z.addEventListener("squeeze",x),Z.addEventListener("squeezestart",x),Z.addEventListener("squeezeend",x),Z.addEventListener("end",b),Z.addEventListener("inputsourceschange",v),z.xrCompatible!==!0)await J.makeXRCompatible();if(S=$.getPixelRatio(),$.getSize(w),Z.renderState.layers===void 0){let Q0={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:K};F=new XRWebGLLayer(Z,J,Q0),Z.updateRenderState({baseLayer:F}),$.setPixelRatio(1),$.setSize(F.framebufferWidth,F.framebufferHeight,!1),M=new p1(F.framebufferWidth,F.framebufferHeight,{format:1023,type:1009,colorSpace:$.outputColorSpace,stencilBuffer:z.stencil})}else{let Q0=null,N0=null,_0=null;if(z.depth)_0=z.stencil?J.DEPTH24_STENCIL8:J.DEPTH_COMPONENT24,Q0=z.stencil?1027:1026,N0=z.stencil?1020:1014;let Y0={colorFormat:J.RGBA8,depthFormat:_0,scaleFactor:K};H=new XRWebGLBinding(Z,J),U=H.createProjectionLayer(Y0),Z.updateRenderState({layers:[U]}),$.setPixelRatio(1),$.setSize(U.textureWidth,U.textureHeight,!1),M=new p1(U.textureWidth,U.textureHeight,{format:1023,type:1009,depthTexture:new b9(U.textureWidth,U.textureHeight,N0,void 0,void 0,void 0,void 0,void 0,void 0,Q0),stencilBuffer:z.stencil,colorSpace:$.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:U.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(Y),q=null,X=await Z.requestReferenceSpace(W),M0.setContext(Z),M0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function v(c){for(let Q0=0;Q0<c.removed.length;Q0++){let N0=c.removed[Q0],_0=O.indexOf(N0);if(_0>=0)O[_0]=null,R[_0].disconnect(N0)}for(let Q0=0;Q0<c.added.length;Q0++){let N0=c.added[Q0],_0=O.indexOf(N0);if(_0===-1){for(let y0=0;y0<R.length;y0++)if(y0>=O.length){O.push(N0),_0=y0;break}else if(O[y0]===null){O[y0]=N0,_0=y0;break}if(_0===-1)break}let Y0=R[_0];if(Y0)Y0.connect(N0)}}let m=new C,d=new C;function o(c,Q0,N0){m.setFromMatrixPosition(Q0.matrixWorld),d.setFromMatrixPosition(N0.matrixWorld);let _0=m.distanceTo(d),Y0=Q0.projectionMatrix.elements,y0=N0.projectionMatrix.elements,m0=Y0[14]/(Y0[10]-1),f0=Y0[14]/(Y0[10]+1),$0=(Y0[9]+1)/Y0[5],U0=(Y0[9]-1)/Y0[5],I=(Y0[8]-1)/Y0[0],k0=(y0[8]+1)/y0[0],q0=m0*I,T0=m0*k0,Z0=_0/(-I+k0),b0=Z0*-I;if(Q0.matrixWorld.decompose(c.position,c.quaternion,c.scale),c.translateX(b0),c.translateZ(Z0),c.matrixWorld.compose(c.position,c.quaternion,c.scale),c.matrixWorldInverse.copy(c.matrixWorld).invert(),Y0[10]===-1)c.projectionMatrix.copy(Q0.projectionMatrix),c.projectionMatrixInverse.copy(Q0.projectionMatrixInverse);else{let E0=m0+Z0,A0=f0+Z0,P=q0-b0,E=T0+(_0-b0),p=$0*f0/A0*E0,t=U0*f0/A0*E0;c.projectionMatrix.makePerspective(P,E,p,t,E0,A0),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}}function g(c,Q0){if(Q0===null)c.matrixWorld.copy(c.matrix);else c.matrixWorld.multiplyMatrices(Q0.matrixWorld,c.matrix);c.matrixWorldInverse.copy(c.matrixWorld).invert()}this.updateCamera=function(c){if(Z===null)return;let{near:Q0,far:N0}=c;if(N.texture!==null){if(N.depthNear>0)Q0=N.depthNear;if(N.depthFar>0)N0=N.depthFar}if(_.near=A.near=k.near=Q0,_.far=A.far=k.far=N0,B!==_.near||T!==_.far)Z.updateRenderState({depthNear:_.near,depthFar:_.far}),B=_.near,T=_.far;k.layers.mask=c.layers.mask|2,A.layers.mask=c.layers.mask|4,_.layers.mask=k.layers.mask|A.layers.mask;let _0=c.parent,Y0=_.cameras;g(_,_0);for(let y0=0;y0<Y0.length;y0++)g(Y0[y0],_0);if(Y0.length===2)o(_,k,A);else _.projectionMatrix.copy(k.projectionMatrix);K0(c,_,_0)};function K0(c,Q0,N0){if(N0===null)c.matrix.copy(Q0.matrixWorld);else c.matrix.copy(N0.matrixWorld),c.matrix.invert(),c.matrix.multiply(Q0.matrixWorld);if(c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),c.projectionMatrix.copy(Q0.projectionMatrix),c.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),c.isPerspectiveCamera)c.fov=f8*2*Math.atan(1/c.projectionMatrix.elements[5]),c.zoom=1}this.getCamera=function(){return _},this.getFoveation=function(){if(U===null&&F===null)return;return Y},this.setFoveation=function(c){if(Y=c,U!==null)U.fixedFoveation=c;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=c},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(_)};let n=null;function X0(c,Q0){if(G=Q0.getViewerPose(q||X),V=Q0,G!==null){let N0=G.views;if(F!==null)$.setRenderTargetFramebuffer(M,F.framebuffer),$.setRenderTarget(M);let _0=!1;if(N0.length!==_.cameras.length)_.cameras.length=0,_0=!0;for(let y0=0;y0<N0.length;y0++){let m0=N0[y0],f0=null;if(F!==null)f0=F.getViewport(m0);else{let U0=H.getViewSubImage(U,m0);if(f0=U0.viewport,y0===0)$.setRenderTargetTextures(M,U0.colorTexture,U.ignoreDepthValues?void 0:U0.depthStencilTexture),$.setRenderTarget(M)}let $0=f[y0];if($0===void 0)$0=new h1,$0.layers.enable(y0),$0.viewport=new J1,f[y0]=$0;if($0.matrix.fromArray(m0.transform.matrix),$0.matrix.decompose($0.position,$0.quaternion,$0.scale),$0.projectionMatrix.fromArray(m0.projectionMatrix),$0.projectionMatrixInverse.copy($0.projectionMatrix).invert(),$0.viewport.set(f0.x,f0.y,f0.width,f0.height),y0===0)_.matrix.copy($0.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale);if(_0===!0)_.cameras.push($0)}let Y0=Z.enabledFeatures;if(Y0&&Y0.includes("depth-sensing")){let y0=H.getDepthInformation(N0[0]);if(y0&&y0.isValid&&y0.texture)N.init($,y0,Z.renderState)}}for(let N0=0;N0<R.length;N0++){let _0=O[N0],Y0=R[N0];if(_0!==null&&Y0!==void 0)Y0.update(_0,Q0,q||X)}if(n)n(c,Q0);if(Q0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:Q0});V=null}let M0=new JQ;M0.setAnimationLoop(X0),this.setAnimationLoop=function(c){n=c},this.dispose=function(){}}}var R6=new Z5,rY=new i0;function tY($,J){function Q(D,M){if(D.matrixAutoUpdate===!0)D.updateMatrix();M.value.copy(D.matrix)}function Z(D,M){if(M.color.getRGB(D.fogColor.value,t2($)),M.isFog)D.fogNear.value=M.near,D.fogFar.value=M.far;else if(M.isFogExp2)D.fogDensity.value=M.density}function K(D,M,R,O,w){if(M.isMeshBasicMaterial)X(D,M);else if(M.isMeshLambertMaterial)X(D,M);else if(M.isMeshToonMaterial)X(D,M),U(D,M);else if(M.isMeshPhongMaterial)X(D,M),H(D,M);else if(M.isMeshStandardMaterial){if(X(D,M),F(D,M),M.isMeshPhysicalMaterial)V(D,M,w)}else if(M.isMeshMatcapMaterial)X(D,M),N(D,M);else if(M.isMeshDepthMaterial)X(D,M);else if(M.isMeshDistanceMaterial)X(D,M),z(D,M);else if(M.isMeshNormalMaterial)X(D,M);else if(M.isLineBasicMaterial){if(W(D,M),M.isLineDashedMaterial)Y(D,M)}else if(M.isPointsMaterial)q(D,M,R,O);else if(M.isSpriteMaterial)G(D,M);else if(M.isShadowMaterial)D.color.value.copy(M.color),D.opacity.value=M.opacity;else if(M.isShaderMaterial)M.uniformsNeedUpdate=!1}function X(D,M){if(D.opacity.value=M.opacity,M.color)D.diffuse.value.copy(M.color);if(M.emissive)D.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity);if(M.map)D.map.value=M.map,Q(M.map,D.mapTransform);if(M.alphaMap)D.alphaMap.value=M.alphaMap,Q(M.alphaMap,D.alphaMapTransform);if(M.bumpMap){if(D.bumpMap.value=M.bumpMap,Q(M.bumpMap,D.bumpMapTransform),D.bumpScale.value=M.bumpScale,M.side===1)D.bumpScale.value*=-1}if(M.normalMap){if(D.normalMap.value=M.normalMap,Q(M.normalMap,D.normalMapTransform),D.normalScale.value.copy(M.normalScale),M.side===1)D.normalScale.value.negate()}if(M.displacementMap)D.displacementMap.value=M.displacementMap,Q(M.displacementMap,D.displacementMapTransform),D.displacementScale.value=M.displacementScale,D.displacementBias.value=M.displacementBias;if(M.emissiveMap)D.emissiveMap.value=M.emissiveMap,Q(M.emissiveMap,D.emissiveMapTransform);if(M.specularMap)D.specularMap.value=M.specularMap,Q(M.specularMap,D.specularMapTransform);if(M.alphaTest>0)D.alphaTest.value=M.alphaTest;let R=J.get(M),O=R.envMap,w=R.envMapRotation;if(O){if(D.envMap.value=O,R6.copy(w),R6.x*=-1,R6.y*=-1,R6.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1)R6.y*=-1,R6.z*=-1;D.envMapRotation.value.setFromMatrix4(rY.makeRotationFromEuler(R6)),D.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=M.reflectivity,D.ior.value=M.ior,D.refractionRatio.value=M.refractionRatio}if(M.lightMap)D.lightMap.value=M.lightMap,D.lightMapIntensity.value=M.lightMapIntensity,Q(M.lightMap,D.lightMapTransform);if(M.aoMap)D.aoMap.value=M.aoMap,D.aoMapIntensity.value=M.aoMapIntensity,Q(M.aoMap,D.aoMapTransform)}function W(D,M){if(D.diffuse.value.copy(M.color),D.opacity.value=M.opacity,M.map)D.map.value=M.map,Q(M.map,D.mapTransform)}function Y(D,M){D.dashSize.value=M.dashSize,D.totalSize.value=M.dashSize+M.gapSize,D.scale.value=M.scale}function q(D,M,R,O){if(D.diffuse.value.copy(M.color),D.opacity.value=M.opacity,D.size.value=M.size*R,D.scale.value=O*0.5,M.map)D.map.value=M.map,Q(M.map,D.uvTransform);if(M.alphaMap)D.alphaMap.value=M.alphaMap,Q(M.alphaMap,D.alphaMapTransform);if(M.alphaTest>0)D.alphaTest.value=M.alphaTest}function G(D,M){if(D.diffuse.value.copy(M.color),D.opacity.value=M.opacity,D.rotation.value=M.rotation,M.map)D.map.value=M.map,Q(M.map,D.mapTransform);if(M.alphaMap)D.alphaMap.value=M.alphaMap,Q(M.alphaMap,D.alphaMapTransform);if(M.alphaTest>0)D.alphaTest.value=M.alphaTest}function H(D,M){D.specular.value.copy(M.specular),D.shininess.value=Math.max(M.shininess,0.0001)}function U(D,M){if(M.gradientMap)D.gradientMap.value=M.gradientMap}function F(D,M){if(D.metalness.value=M.metalness,M.metalnessMap)D.metalnessMap.value=M.metalnessMap,Q(M.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=M.roughness,M.roughnessMap)D.roughnessMap.value=M.roughnessMap,Q(M.roughnessMap,D.roughnessMapTransform);if(M.envMap)D.envMapIntensity.value=M.envMapIntensity}function V(D,M,R){if(D.ior.value=M.ior,M.sheen>0){if(D.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),D.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap)D.sheenColorMap.value=M.sheenColorMap,Q(M.sheenColorMap,D.sheenColorMapTransform);if(M.sheenRoughnessMap)D.sheenRoughnessMap.value=M.sheenRoughnessMap,Q(M.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(M.clearcoat>0){if(D.clearcoat.value=M.clearcoat,D.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap)D.clearcoatMap.value=M.clearcoatMap,Q(M.clearcoatMap,D.clearcoatMapTransform);if(M.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,Q(M.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(M.clearcoatNormalMap){if(D.clearcoatNormalMap.value=M.clearcoatNormalMap,Q(M.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===1)D.clearcoatNormalScale.value.negate()}}if(M.dispersion>0)D.dispersion.value=M.dispersion;if(M.iridescence>0){if(D.iridescence.value=M.iridescence,D.iridescenceIOR.value=M.iridescenceIOR,D.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap)D.iridescenceMap.value=M.iridescenceMap,Q(M.iridescenceMap,D.iridescenceMapTransform);if(M.iridescenceThicknessMap)D.iridescenceThicknessMap.value=M.iridescenceThicknessMap,Q(M.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(M.transmission>0){if(D.transmission.value=M.transmission,D.transmissionSamplerMap.value=R.texture,D.transmissionSamplerSize.value.set(R.width,R.height),M.transmissionMap)D.transmissionMap.value=M.transmissionMap,Q(M.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=M.thickness,M.thicknessMap)D.thicknessMap.value=M.thicknessMap,Q(M.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=M.attenuationDistance,D.attenuationColor.value.copy(M.attenuationColor)}if(M.anisotropy>0){if(D.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap)D.anisotropyMap.value=M.anisotropyMap,Q(M.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=M.specularIntensity,D.specularColor.value.copy(M.specularColor),M.specularColorMap)D.specularColorMap.value=M.specularColorMap,Q(M.specularColorMap,D.specularColorMapTransform);if(M.specularIntensityMap)D.specularIntensityMap.value=M.specularIntensityMap,Q(M.specularIntensityMap,D.specularIntensityMapTransform)}function N(D,M){if(M.matcap)D.matcap.value=M.matcap}function z(D,M){let R=J.get(M).light;D.referencePosition.value.setFromMatrixPosition(R.matrixWorld),D.nearDistance.value=R.shadow.camera.near,D.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function eY($,J,Q,Z){let K={},X={},W=[],Y=$.getParameter($.MAX_UNIFORM_BUFFER_BINDINGS);function q(R,O){let w=O.program;Z.uniformBlockBinding(R,w)}function G(R,O){let w=K[R.id];if(w===void 0)N(R),w=H(R),K[R.id]=w,R.addEventListener("dispose",D);let S=O.program;Z.updateUBOMapping(R,S);let k=J.render.frame;if(X[R.id]!==k)F(R),X[R.id]=k}function H(R){let O=U();R.__bindingPointIndex=O;let w=$.createBuffer(),S=R.__size,k=R.usage;return $.bindBuffer($.UNIFORM_BUFFER,w),$.bufferData($.UNIFORM_BUFFER,S,k),$.bindBuffer($.UNIFORM_BUFFER,null),$.bindBufferBase($.UNIFORM_BUFFER,O,w),w}function U(){for(let R=0;R<Y;R++)if(W.indexOf(R)===-1)return W.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function F(R){let O=K[R.id],w=R.uniforms,S=R.__cache;$.bindBuffer($.UNIFORM_BUFFER,O);for(let k=0,A=w.length;k<A;k++){let f=Array.isArray(w[k])?w[k]:[w[k]];for(let _=0,B=f.length;_<B;_++){let T=f[_];if(V(T,k,_,S)===!0){let x=T.__offset,b=Array.isArray(T.value)?T.value:[T.value],v=0;for(let m=0;m<b.length;m++){let d=b[m],o=z(d);if(typeof d==="number"||typeof d==="boolean")T.__data[0]=d,$.bufferSubData($.UNIFORM_BUFFER,x+v,T.__data);else if(d.isMatrix3)T.__data[0]=d.elements[0],T.__data[1]=d.elements[1],T.__data[2]=d.elements[2],T.__data[3]=0,T.__data[4]=d.elements[3],T.__data[5]=d.elements[4],T.__data[6]=d.elements[5],T.__data[7]=0,T.__data[8]=d.elements[6],T.__data[9]=d.elements[7],T.__data[10]=d.elements[8],T.__data[11]=0;else d.toArray(T.__data,v),v+=o.storage/Float32Array.BYTES_PER_ELEMENT}$.bufferSubData($.UNIFORM_BUFFER,x,T.__data)}}}$.bindBuffer($.UNIFORM_BUFFER,null)}function V(R,O,w,S){let k=R.value,A=O+"_"+w;if(S[A]===void 0){if(typeof k==="number"||typeof k==="boolean")S[A]=k;else S[A]=k.clone();return!0}else{let f=S[A];if(typeof k==="number"||typeof k==="boolean"){if(f!==k)return S[A]=k,!0}else if(f.equals(k)===!1)return f.copy(k),!0}return!1}function N(R){let O=R.uniforms,w=0,S=16;for(let A=0,f=O.length;A<f;A++){let _=Array.isArray(O[A])?O[A]:[O[A]];for(let B=0,T=_.length;B<T;B++){let x=_[B],b=Array.isArray(x.value)?x.value:[x.value];for(let v=0,m=b.length;v<m;v++){let d=b[v],o=z(d),g=w%S,K0=g%o.boundary,n=g+K0;if(w+=K0,n!==0&&S-n<o.storage)w+=S-n;x.__data=new Float32Array(o.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=w,w+=o.storage}}}let k=w%S;if(k>0)w+=S-k;return R.__size=w,R.__cache={},this}function z(R){let O={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")O.boundary=4,O.storage=4;else if(R.isVector2)O.boundary=8,O.storage=8;else if(R.isVector3||R.isColor)O.boundary=16,O.storage=12;else if(R.isVector4)O.boundary=16,O.storage=16;else if(R.isMatrix3)O.boundary=48,O.storage=48;else if(R.isMatrix4)O.boundary=64,O.storage=64;else if(R.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R);return O}function D(R){let O=R.target;O.removeEventListener("dispose",D);let w=W.indexOf(O.__bindingPointIndex);W.splice(w,1),$.deleteBuffer(K[O.id]),delete K[O.id],delete X[O.id]}function M(){for(let R in K)$.deleteBuffer(K[R]);W=[],K={},X={}}return{bind:q,update:G,dispose:M}}class v9{constructor($={}){let{canvas:J=K3(),context:Q=null,depth:Z=!0,stencil:K=!1,alpha:X=!1,antialias:W=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:q=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:H=!1,reverseDepthBuffer:U=!1}=$;this.isWebGLRenderer=!0;let F;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=Q.getContextAttributes().alpha}else F=X;let V=new Uint32Array(4),N=new Int32Array(4),z=null,D=null,M=[],R=[];this.domElement=J,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let O=this,w=!1,S=0,k=0,A=null,f=-1,_=null,B=new J1,T=new J1,x=null,b=new V0(0),v=0,m=J.width,d=J.height,o=1,g=null,K0=null,n=new J1(0,0,m,d),X0=new J1(0,0,m,d),M0=!1,c=new $7,Q0=!1,N0=!1,_0=new i0,Y0=new i0,y0=new C,m0=new J1,f0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$0=!1;function U0(){return A===null?o:1}let I=Q;function k0(L,j){return J.getContext(L,j)}try{let L={alpha:!0,depth:Z,stencil:K,antialias:W,premultipliedAlpha:Y,preserveDrawingBuffer:q,powerPreference:G,failIfMajorPerformanceCaveat:H};if("setAttribute"in J)J.setAttribute("data-engine","three.js r170");if(J.addEventListener("webglcontextlost",a,!1),J.addEventListener("webglcontextrestored",e,!1),J.addEventListener("webglcontextcreationerror",B0,!1),I===null){if(I=k0("webgl2",L),I===null)if(k0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let q0,T0,Z0,b0,E0,A0,P,E,p,t,J0,i,h0,D0,w0,p0,G0,C0,r0,v0,L0,l0,s0,R1;function y(){if(q0=new MW(I),q0.init(),l0=new iY(I,q0),T0=new GW(I,q0,$,l0),Z0=new dY(I,q0),T0.reverseDepthBuffer&&U)Z0.buffers.depth.setReversed(!0);b0=new OW(I),E0=new SY,A0=new nY(I,q0,Z0,E0,T0,l0,b0),P=new UW(O),E=new DW(O),p=new L3(I),s0=new YW(I,p),t=new NW(I,p,b0,s0),J0=new BW(I,t,p,b0),r0=new RW(I,T0,A0),p0=new HW(E0),i=new IY(O,P,E,q0,T0,s0,p0),h0=new tY(O,E0),D0=new yY,w0=new pY(q0),C0=new WW(O,P,E,Z0,J0,F,Y),G0=new lY(O,J0,T0),R1=new eY(I,b0,T0,Z0),v0=new qW(I,q0,b0),L0=new zW(I,q0,b0),b0.programs=i.programs,O.capabilities=T0,O.extensions=q0,O.properties=E0,O.renderLists=D0,O.shadowMap=G0,O.state=Z0,O.info=b0}y();let W0=new VQ(O,I);this.xr=W0,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let L=q0.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=q0.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return o},this.setPixelRatio=function(L){if(L===void 0)return;o=L,this.setSize(m,d,!1)},this.getSize=function(L){return L.set(m,d)},this.setSize=function(L,j,l=!0){if(W0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(m=L,d=j,J.width=Math.floor(L*o),J.height=Math.floor(j*o),l===!0)J.style.width=L+"px",J.style.height=j+"px";this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(m*o,d*o).floor()},this.setDrawingBufferSize=function(L,j,l){m=L,d=j,o=l,J.width=Math.floor(L*l),J.height=Math.floor(j*l),this.setViewport(0,0,L,j)},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(n)},this.setViewport=function(L,j,l,u){if(L.isVector4)n.set(L.x,L.y,L.z,L.w);else n.set(L,j,l,u);Z0.viewport(B.copy(n).multiplyScalar(o).round())},this.getScissor=function(L){return L.copy(X0)},this.setScissor=function(L,j,l,u){if(L.isVector4)X0.set(L.x,L.y,L.z,L.w);else X0.set(L,j,l,u);Z0.scissor(T.copy(X0).multiplyScalar(o).round())},this.getScissorTest=function(){return M0},this.setScissorTest=function(L){Z0.setScissorTest(M0=L)},this.setOpaqueSort=function(L){g=L},this.setTransparentSort=function(L){K0=L},this.getClearColor=function(L){return L.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor.apply(C0,arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha.apply(C0,arguments)},this.clear=function(L=!0,j=!0,l=!0){let u=0;if(L){let h=!1;if(A!==null){let H0=A.texture.format;h=H0===1033||H0===1031||H0===1029}if(h){let H0=A.texture.type,O0=H0===1009||H0===1014||H0===1012||H0===1020||H0===1017||H0===1018,P0=C0.getClearColor(),I0=C0.getClearAlpha(),g0=P0.r,u0=P0.g,S0=P0.b;if(O0)V[0]=g0,V[1]=u0,V[2]=S0,V[3]=I0,I.clearBufferuiv(I.COLOR,0,V);else N[0]=g0,N[1]=u0,N[2]=S0,N[3]=I0,I.clearBufferiv(I.COLOR,0,N)}else u|=I.COLOR_BUFFER_BIT}if(j)u|=I.DEPTH_BUFFER_BIT;if(l)u|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);I.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){J.removeEventListener("webglcontextlost",a,!1),J.removeEventListener("webglcontextrestored",e,!1),J.removeEventListener("webglcontextcreationerror",B0,!1),D0.dispose(),w0.dispose(),E0.dispose(),P.dispose(),E.dispose(),J0.dispose(),s0.dispose(),R1.dispose(),i.dispose(),W0.dispose(),W0.removeEventListener("sessionstart",B5),W0.removeEventListener("sessionend",WJ),U6.stop()};function a(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function e(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=b0.autoReset,j=G0.enabled,l=G0.autoUpdate,u=G0.needsUpdate,h=G0.type;y(),b0.autoReset=L,G0.enabled=j,G0.autoUpdate=l,G0.needsUpdate=u,G0.type=h}function B0(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function z0(L){let j=L.target;j.removeEventListener("dispose",z0),c0(j)}function c0(L){w1(L),E0.remove(L)}function w1(L){let j=E0.get(L).programs;if(j!==void 0){if(j.forEach(function(l){i.releaseProgram(l)}),L.isShaderMaterial)i.releaseShaderCache(L)}}this.renderBufferDirect=function(L,j,l,u,h,H0){if(j===null)j=f0;let O0=h.isMesh&&h.matrixWorld.determinant()<0,P0=yZ(L,j,l,u,h);Z0.setMaterial(u,O0);let I0=l.index,g0=1;if(u.wireframe===!0){if(I0=t.getWireframeAttribute(l),I0===void 0)return;g0=2}let u0=l.drawRange,S0=l.attributes.position,Z1=u0.start*g0,V1=(u0.start+u0.count)*g0;if(H0!==null)Z1=Math.max(Z1,H0.start*g0),V1=Math.min(V1,(H0.start+H0.count)*g0);if(I0!==null)Z1=Math.max(Z1,0),V1=Math.min(V1,I0.count);else if(S0!==void 0&&S0!==null)Z1=Math.max(Z1,0),V1=Math.min(V1,S0.count);let N1=V1-Z1;if(N1<0||N1===1/0)return;s0.setup(h,u,P0,l,I0);let o1,W1=v0;if(I0!==null)o1=p.get(I0),W1=L0,W1.setIndex(o1);if(h.isMesh)if(u.wireframe===!0)Z0.setLineWidth(u.wireframeLinewidth*U0()),W1.setMode(I.LINES);else W1.setMode(I.TRIANGLES);else if(h.isLine){let x0=u.linewidth;if(x0===void 0)x0=1;if(Z0.setLineWidth(x0*U0()),h.isLineSegments)W1.setMode(I.LINES);else if(h.isLineLoop)W1.setMode(I.LINE_LOOP);else W1.setMode(I.LINE_STRIP)}else if(h.isPoints)W1.setMode(I.POINTS);else if(h.isSprite)W1.setMode(I.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)W1.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!q0.get("WEBGL_multi_draw")){let{_multiDrawStarts:x0,_multiDrawCounts:S5,_multiDrawCount:Y1}=h,H5=I0?p.get(I0).bytesPerElement:1,x6=E0.get(u).currentProgram.getUniforms();for(let e1=0;e1<Y1;e1++)x6.setValue(I,"_gl_DrawID",e1),W1.render(x0[e1]/H5,S5[e1])}else W1.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)W1.renderInstances(Z1,N1,h.count);else if(l.isInstancedBufferGeometry){let x0=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,S5=Math.min(l.instanceCount,x0);W1.renderInstances(Z1,N1,S5)}else W1.render(Z1,N1)};function y1(L,j,l){if(L.transparent===!0&&L.side===2&&L.forceSinglePass===!1)L.side=1,L.needsUpdate=!0,D4(L,j,l),L.side=0,L.needsUpdate=!0,D4(L,j,l),L.side=2;else D4(L,j,l)}this.compile=function(L,j,l=null){if(l===null)l=L;if(D=w0.get(l),D.init(j),R.push(D),l.traverseVisible(function(h){if(h.isLight&&h.layers.test(j.layers)){if(D.pushLight(h),h.castShadow)D.pushShadow(h)}}),L!==l)L.traverseVisible(function(h){if(h.isLight&&h.layers.test(j.layers)){if(D.pushLight(h),h.castShadow)D.pushShadow(h)}});D.setupLights();let u=new Set;return L.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let H0=h.material;if(H0)if(Array.isArray(H0))for(let O0=0;O0<H0.length;O0++){let P0=H0[O0];y1(P0,l,h),u.add(P0)}else y1(H0,l,h),u.add(H0)}),R.pop(),D=null,u},this.compileAsync=function(L,j,l=null){let u=this.compile(L,j,l);return new Promise((h)=>{function H0(){if(u.forEach(function(O0){if(E0.get(O0).currentProgram.isReady())u.delete(O0)}),u.size===0){h(L);return}setTimeout(H0,10)}if(q0.get("KHR_parallel_shader_compile")!==null)H0();else setTimeout(H0,10)})};let X1=null;function I5(L){if(X1)X1(L)}function B5(){U6.stop()}function WJ(){U6.start()}let U6=new JQ;if(U6.setAnimationLoop(I5),typeof self<"u")U6.setContext(self);this.setAnimationLoop=function(L){X1=L,W0.setAnimationLoop(L),L===null?U6.stop():U6.start()},W0.addEventListener("sessionstart",B5),W0.addEventListener("sessionend",WJ),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(W0.enabled===!0&&W0.isPresenting===!0){if(W0.cameraAutoUpdate===!0)W0.updateCamera(j);j=W0.getCamera()}if(L.isScene===!0)L.onBeforeRender(O,L,j,A);if(D=w0.get(L,R.length),D.init(j),R.push(D),Y0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),c.setFromProjectionMatrix(Y0),N0=this.localClippingEnabled,Q0=p0.init(this.clippingPlanes,N0),z=D0.get(L,M.length),z.init(),M.push(z),W0.enabled===!0&&W0.isPresenting===!0){let H0=O.xr.getDepthSensingMesh();if(H0!==null)P7(H0,j,-1/0,O.sortObjects)}if(P7(L,j,0,O.sortObjects),z.finish(),O.sortObjects===!0)z.sort(g,K0);if($0=W0.enabled===!1||W0.isPresenting===!1||W0.hasDepthSensing()===!1,$0)C0.addToRenderList(z,L);if(this.info.render.frame++,Q0===!0)p0.beginShadows();let l=D.state.shadowsArray;if(G0.render(l,L,j),Q0===!0)p0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:u,transmissive:h}=z;if(D.setupLights(),j.isArrayCamera){let H0=j.cameras;if(h.length>0)for(let O0=0,P0=H0.length;O0<P0;O0++){let I0=H0[O0];qJ(u,h,L,I0)}if($0)C0.render(L);for(let O0=0,P0=H0.length;O0<P0;O0++){let I0=H0[O0];YJ(z,L,I0,I0.viewport)}}else{if(h.length>0)qJ(u,h,L,j);if($0)C0.render(L);YJ(z,L,j)}if(A!==null)A0.updateMultisampleRenderTarget(A),A0.updateRenderTargetMipmap(A);if(L.isScene===!0)L.onAfterRender(O,L,j);if(s0.resetDefaultState(),f=-1,_=null,R.pop(),R.length>0){if(D=R[R.length-1],Q0===!0)p0.setGlobalState(O.clippingPlanes,D.state.camera)}else D=null;if(M.pop(),M.length>0)z=M[M.length-1];else z=null};function P7(L,j,l,u){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)l=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(j)}else if(L.isLight){if(D.pushLight(L),L.castShadow)D.pushShadow(L)}else if(L.isSprite){if(!L.frustumCulled||c.intersectsSprite(L)){if(u)m0.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Y0);let O0=J0.update(L),P0=L.material;if(P0.visible)z.push(L,O0,P0,l,m0.z,null)}}else if(L.isMesh||L.isLine||L.isPoints){if(!L.frustumCulled||c.intersectsObject(L)){let O0=J0.update(L),P0=L.material;if(u){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();m0.copy(L.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();m0.copy(O0.boundingSphere.center)}m0.applyMatrix4(L.matrixWorld).applyMatrix4(Y0)}if(Array.isArray(P0)){let I0=O0.groups;for(let g0=0,u0=I0.length;g0<u0;g0++){let S0=I0[g0],Z1=P0[S0.materialIndex];if(Z1&&Z1.visible)z.push(L,O0,Z1,l,m0.z,S0)}}else if(P0.visible)z.push(L,O0,P0,l,m0.z,null)}}}let H0=L.children;for(let O0=0,P0=H0.length;O0<P0;O0++)P7(H0[O0],j,l,u)}function YJ(L,j,l,u){let{opaque:h,transmissive:H0,transparent:O0}=L;if(D.setupLightsView(l),Q0===!0)p0.setGlobalState(O.clippingPlanes,l);if(u)Z0.viewport(B.copy(u));if(h.length>0)V4(h,j,l);if(H0.length>0)V4(H0,j,l);if(O0.length>0)V4(O0,j,l);Z0.buffers.depth.setTest(!0),Z0.buffers.depth.setMask(!0),Z0.buffers.color.setMask(!0),Z0.setPolygonOffset(!1)}function qJ(L,j,l,u){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[u.id]===void 0)D.state.transmissionRenderTarget[u.id]=new p1(1,1,{generateMipmaps:!0,type:q0.has("EXT_color_buffer_half_float")||q0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$1.workingColorSpace});let H0=D.state.transmissionRenderTarget[u.id],O0=u.viewport||B;H0.setSize(O0.z,O0.w);let P0=O.getRenderTarget();if(O.setRenderTarget(H0),O.getClearColor(b),v=O.getClearAlpha(),v<1)O.setClearColor(16777215,0.5);if(O.clear(),$0)C0.render(l);let I0=O.toneMapping;O.toneMapping=0;let g0=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(D.setupLightsView(u),Q0===!0)p0.setGlobalState(O.clippingPlanes,u);if(V4(L,l,u),A0.updateMultisampleRenderTarget(H0),A0.updateRenderTargetMipmap(H0),q0.has("WEBGL_multisampled_render_to_texture")===!1){let u0=!1;for(let S0=0,Z1=j.length;S0<Z1;S0++){let V1=j[S0],N1=V1.object,o1=V1.geometry,W1=V1.material,x0=V1.group;if(W1.side===2&&N1.layers.test(u.layers)){let S5=W1.side;W1.side=1,W1.needsUpdate=!0,GJ(N1,l,u,o1,W1,x0),W1.side=S5,W1.needsUpdate=!0,u0=!0}}if(u0===!0)A0.updateMultisampleRenderTarget(H0),A0.updateRenderTargetMipmap(H0)}if(O.setRenderTarget(P0),O.setClearColor(b,v),g0!==void 0)u.viewport=g0;O.toneMapping=I0}function V4(L,j,l){let u=j.isScene===!0?j.overrideMaterial:null;for(let h=0,H0=L.length;h<H0;h++){let O0=L[h],P0=O0.object,I0=O0.geometry,g0=u===null?O0.material:u,u0=O0.group;if(P0.layers.test(l.layers))GJ(P0,j,l,I0,g0,u0)}}function GJ(L,j,l,u,h,H0){if(L.onBeforeRender(O,j,l,u,h,H0),L.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),h.onBeforeRender(O,j,l,u,L,H0),h.transparent===!0&&h.side===2&&h.forceSinglePass===!1)h.side=1,h.needsUpdate=!0,O.renderBufferDirect(l,j,u,h,L,H0),h.side=0,h.needsUpdate=!0,O.renderBufferDirect(l,j,u,h,L,H0),h.side=2;else O.renderBufferDirect(l,j,u,h,L,H0);L.onAfterRender(O,j,l,u,h,H0)}function D4(L,j,l){if(j.isScene!==!0)j=f0;let u=E0.get(L),h=D.state.lights,H0=D.state.shadowsArray,O0=h.state.version,P0=i.getParameters(L,h.state,H0,j,l),I0=i.getProgramCacheKey(P0),g0=u.programs;if(u.environment=L.isMeshStandardMaterial?j.environment:null,u.fog=j.fog,u.envMap=(L.isMeshStandardMaterial?E:P).get(L.envMap||u.environment),u.envMapRotation=u.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,g0===void 0)L.addEventListener("dispose",z0),g0=new Map,u.programs=g0;let u0=g0.get(I0);if(u0!==void 0){if(u.currentProgram===u0&&u.lightsStateVersion===O0)return UJ(L,P0),u0}else P0.uniforms=i.getUniforms(L),L.onBeforeCompile(P0,O),u0=i.acquireProgram(P0,I0),g0.set(I0,u0),u.uniforms=P0.uniforms;let S0=u.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)S0.clippingPlanes=p0.uniform;if(UJ(L,P0),u.needsLights=jZ(L),u.lightsStateVersion=O0,u.needsLights)S0.ambientLightColor.value=h.state.ambient,S0.lightProbe.value=h.state.probe,S0.directionalLights.value=h.state.directional,S0.directionalLightShadows.value=h.state.directionalShadow,S0.spotLights.value=h.state.spot,S0.spotLightShadows.value=h.state.spotShadow,S0.rectAreaLights.value=h.state.rectArea,S0.ltc_1.value=h.state.rectAreaLTC1,S0.ltc_2.value=h.state.rectAreaLTC2,S0.pointLights.value=h.state.point,S0.pointLightShadows.value=h.state.pointShadow,S0.hemisphereLights.value=h.state.hemi,S0.directionalShadowMap.value=h.state.directionalShadowMap,S0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,S0.spotShadowMap.value=h.state.spotShadowMap,S0.spotLightMatrix.value=h.state.spotLightMatrix,S0.spotLightMap.value=h.state.spotLightMap,S0.pointShadowMap.value=h.state.pointShadowMap,S0.pointShadowMatrix.value=h.state.pointShadowMatrix;return u.currentProgram=u0,u.uniformsList=null,u0}function HJ(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=x8.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function UJ(L,j){let l=E0.get(L);l.outputColorSpace=j.outputColorSpace,l.batching=j.batching,l.batchingColor=j.batchingColor,l.instancing=j.instancing,l.instancingColor=j.instancingColor,l.instancingMorph=j.instancingMorph,l.skinning=j.skinning,l.morphTargets=j.morphTargets,l.morphNormals=j.morphNormals,l.morphColors=j.morphColors,l.morphTargetsCount=j.morphTargetsCount,l.numClippingPlanes=j.numClippingPlanes,l.numIntersection=j.numClipIntersection,l.vertexAlphas=j.vertexAlphas,l.vertexTangents=j.vertexTangents,l.toneMapping=j.toneMapping}function yZ(L,j,l,u,h){if(j.isScene!==!0)j=f0;A0.resetTextureUnits();let H0=j.fog,O0=u.isMeshStandardMaterial?j.environment:null,P0=A===null?O.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:"srgb-linear",I0=(u.isMeshStandardMaterial?E:P).get(u.envMap||O0),g0=u.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,u0=!!l.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),S0=!!l.morphAttributes.position,Z1=!!l.morphAttributes.normal,V1=!!l.morphAttributes.color,N1=0;if(u.toneMapped){if(A===null||A.isXRRenderTarget===!0)N1=O.toneMapping}let o1=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,W1=o1!==void 0?o1.length:0,x0=E0.get(u),S5=D.state.lights;if(Q0===!0){if(N0===!0||L!==_){let W5=L===_&&u.id===f;p0.setState(u,L,W5)}}let Y1=!1;if(u.version===x0.__version){if(x0.needsLights&&x0.lightsStateVersion!==S5.state.version)Y1=!0;else if(x0.outputColorSpace!==P0)Y1=!0;else if(h.isBatchedMesh&&x0.batching===!1)Y1=!0;else if(!h.isBatchedMesh&&x0.batching===!0)Y1=!0;else if(h.isBatchedMesh&&x0.batchingColor===!0&&h.colorTexture===null)Y1=!0;else if(h.isBatchedMesh&&x0.batchingColor===!1&&h.colorTexture!==null)Y1=!0;else if(h.isInstancedMesh&&x0.instancing===!1)Y1=!0;else if(!h.isInstancedMesh&&x0.instancing===!0)Y1=!0;else if(h.isSkinnedMesh&&x0.skinning===!1)Y1=!0;else if(!h.isSkinnedMesh&&x0.skinning===!0)Y1=!0;else if(h.isInstancedMesh&&x0.instancingColor===!0&&h.instanceColor===null)Y1=!0;else if(h.isInstancedMesh&&x0.instancingColor===!1&&h.instanceColor!==null)Y1=!0;else if(h.isInstancedMesh&&x0.instancingMorph===!0&&h.morphTexture===null)Y1=!0;else if(h.isInstancedMesh&&x0.instancingMorph===!1&&h.morphTexture!==null)Y1=!0;else if(x0.envMap!==I0)Y1=!0;else if(u.fog===!0&&x0.fog!==H0)Y1=!0;else if(x0.numClippingPlanes!==void 0&&(x0.numClippingPlanes!==p0.numPlanes||x0.numIntersection!==p0.numIntersection))Y1=!0;else if(x0.vertexAlphas!==g0)Y1=!0;else if(x0.vertexTangents!==u0)Y1=!0;else if(x0.morphTargets!==S0)Y1=!0;else if(x0.morphNormals!==Z1)Y1=!0;else if(x0.morphColors!==V1)Y1=!0;else if(x0.toneMapping!==N1)Y1=!0;else if(x0.morphTargetsCount!==W1)Y1=!0}else Y1=!0,x0.__version=u.version;let H5=x0.currentProgram;if(Y1===!0)H5=D4(u,j,h);let x6=!1,e1=!1,N8=!1,z1=H5.getUniforms(),w5=x0.uniforms;if(Z0.useProgram(H5.program))x6=!0,e1=!0,N8=!0;if(u.id!==f)f=u.id,e1=!0;if(x6||_!==L){if(Z0.buffers.depth.getReversed())_0.copy(L.projectionMatrix),W3(_0),Y3(_0),z1.setValue(I,"projectionMatrix",_0);else z1.setValue(I,"projectionMatrix",L.projectionMatrix);z1.setValue(I,"viewMatrix",L.matrixWorldInverse);let o5=z1.map.cameraPosition;if(o5!==void 0)o5.setValue(I,y0.setFromMatrixPosition(L.matrixWorld));if(T0.logarithmicDepthBuffer)z1.setValue(I,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)z1.setValue(I,"isOrthographic",L.isOrthographicCamera===!0);if(_!==L)_=L,e1=!0,N8=!0}if(h.isSkinnedMesh){z1.setOptional(I,h,"bindMatrix"),z1.setOptional(I,h,"bindMatrixInverse");let W5=h.skeleton;if(W5){if(W5.boneTexture===null)W5.computeBoneTexture();z1.setValue(I,"boneTexture",W5.boneTexture,A0)}}if(h.isBatchedMesh){if(z1.setOptional(I,h,"batchingTexture"),z1.setValue(I,"batchingTexture",h._matricesTexture,A0),z1.setOptional(I,h,"batchingIdTexture"),z1.setValue(I,"batchingIdTexture",h._indirectTexture,A0),z1.setOptional(I,h,"batchingColorTexture"),h._colorsTexture!==null)z1.setValue(I,"batchingColorTexture",h._colorsTexture,A0)}let z8=l.morphAttributes;if(z8.position!==void 0||z8.normal!==void 0||z8.color!==void 0)r0.update(h,l,H5);if(e1||x0.receiveShadow!==h.receiveShadow)x0.receiveShadow=h.receiveShadow,z1.setValue(I,"receiveShadow",h.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)w5.envMap.value=I0,w5.flipEnvMap.value=I0.isCubeTexture&&I0.isRenderTargetTexture===!1?-1:1;if(u.isMeshStandardMaterial&&u.envMap===null&&j.environment!==null)w5.envMapIntensity.value=j.environmentIntensity;if(e1){if(z1.setValue(I,"toneMappingExposure",O.toneMappingExposure),x0.needsLights)hZ(w5,N8);if(H0&&u.fog===!0)h0.refreshFogUniforms(w5,H0);h0.refreshMaterialUniforms(w5,u,o,d,D.state.transmissionRenderTarget[L.id]),x8.upload(I,HJ(x0),w5,A0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)x8.upload(I,HJ(x0),w5,A0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)z1.setValue(I,"center",h.center);if(z1.setValue(I,"modelViewMatrix",h.modelViewMatrix),z1.setValue(I,"normalMatrix",h.normalMatrix),z1.setValue(I,"modelMatrix",h.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let W5=u.uniformsGroups;for(let o5=0,s5=W5.length;o5<s5;o5++){let FJ=W5[o5];R1.update(FJ,H5),R1.bind(FJ,H5)}}return H5}function hZ(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function jZ(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}if(this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,j,l){E0.get(L.texture).__webglTexture=j,E0.get(L.depthTexture).__webglTexture=l;let u=E0.get(L);if(u.__hasExternalTextures=!0,u.__autoAllocateDepthBuffer=l===void 0,!u.__autoAllocateDepthBuffer){if(q0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(L,j){let l=E0.get(L);l.__webglFramebuffer=j,l.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,l=0){A=L,S=j,k=l;let u=!0,h=null,H0=!1,O0=!1;if(L){let I0=E0.get(L);if(I0.__useDefaultFramebuffer!==void 0)Z0.bindFramebuffer(I.FRAMEBUFFER,null),u=!1;else if(I0.__webglFramebuffer===void 0)A0.setupRenderTarget(L);else if(I0.__hasExternalTextures)A0.rebindTextures(L,E0.get(L.texture).__webglTexture,E0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let S0=L.depthTexture;if(I0.__boundDepthTexture!==S0){if(S0!==null&&E0.has(S0)&&(L.width!==S0.image.width||L.height!==S0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A0.setupDepthRenderbuffer(L)}}let g0=L.texture;if(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)O0=!0;let u0=E0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(u0[j]))h=u0[j][l];else h=u0[j];H0=!0}else if(L.samples>0&&A0.useMultisampledRTT(L)===!1)h=E0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(u0))h=u0[l];else h=u0;B.copy(L.viewport),T.copy(L.scissor),x=L.scissorTest}else B.copy(n).multiplyScalar(o).floor(),T.copy(X0).multiplyScalar(o).floor(),x=M0;if(Z0.bindFramebuffer(I.FRAMEBUFFER,h)&&u)Z0.drawBuffers(L,h);if(Z0.viewport(B),Z0.scissor(T),Z0.setScissorTest(x),H0){let I0=E0.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+j,I0.__webglTexture,l)}else if(O0){let I0=E0.get(L.texture),g0=j||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I0.__webglTexture,l||0,g0)}f=-1},this.readRenderTargetPixels=function(L,j,l,u,h,H0,O0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let P0=E0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&O0!==void 0)P0=P0[O0];if(P0){Z0.bindFramebuffer(I.FRAMEBUFFER,P0);try{let I0=L.texture,g0=I0.format,u0=I0.type;if(!T0.textureFormatReadable(g0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!T0.textureTypeReadable(u0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=L.width-u&&(l>=0&&l<=L.height-h))I.readPixels(j,l,u,h,l0.convert(g0),l0.convert(u0),H0)}finally{let I0=A!==null?E0.get(A).__webglFramebuffer:null;Z0.bindFramebuffer(I.FRAMEBUFFER,I0)}}},this.readRenderTargetPixelsAsync=async function(L,j,l,u,h,H0,O0){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let P0=E0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&O0!==void 0)P0=P0[O0];if(P0){let I0=L.texture,g0=I0.format,u0=I0.type;if(!T0.textureFormatReadable(g0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!T0.textureTypeReadable(u0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=L.width-u&&(l>=0&&l<=L.height-h)){Z0.bindFramebuffer(I.FRAMEBUFFER,P0);let S0=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,S0),I.bufferData(I.PIXEL_PACK_BUFFER,H0.byteLength,I.STREAM_READ),I.readPixels(j,l,u,h,l0.convert(g0),l0.convert(u0),0);let Z1=A!==null?E0.get(A).__webglFramebuffer:null;Z0.bindFramebuffer(I.FRAMEBUFFER,Z1);let V1=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await X3(I,V1,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,S0),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,H0),I.deleteBuffer(S0),I.deleteSync(V1),H0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,j=null,l=0){if(L.isTexture!==!0)T8("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1];let u=Math.pow(2,-l),h=Math.floor(L.image.width*u),H0=Math.floor(L.image.height*u),O0=j!==null?j.x:0,P0=j!==null?j.y:0;A0.setTexture2D(L,0),I.copyTexSubImage2D(I.TEXTURE_2D,l,0,0,O0,P0,h,H0),Z0.unbindTexture()},this.copyTextureToTexture=function(L,j,l=null,u=null,h=0){if(L.isTexture!==!0)T8("WebGLRenderer: copyTextureToTexture function signature has changed."),u=arguments[0]||null,L=arguments[1],j=arguments[2],h=arguments[3]||0,l=null;let H0,O0,P0,I0,g0,u0,S0,Z1,V1,N1=L.isCompressedTexture?L.mipmaps[h]:L.image;if(l!==null)H0=l.max.x-l.min.x,O0=l.max.y-l.min.y,P0=l.isBox3?l.max.z-l.min.z:1,I0=l.min.x,g0=l.min.y,u0=l.isBox3?l.min.z:0;else H0=N1.width,O0=N1.height,P0=N1.depth||1,I0=0,g0=0,u0=0;if(u!==null)S0=u.x,Z1=u.y,V1=u.z;else S0=0,Z1=0,V1=0;let o1=l0.convert(j.format),W1=l0.convert(j.type),x0;if(j.isData3DTexture)A0.setTexture3D(j,0),x0=I.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)A0.setTexture2DArray(j,0),x0=I.TEXTURE_2D_ARRAY;else A0.setTexture2D(j,0),x0=I.TEXTURE_2D;I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,j.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,j.unpackAlignment);let S5=I.getParameter(I.UNPACK_ROW_LENGTH),Y1=I.getParameter(I.UNPACK_IMAGE_HEIGHT),H5=I.getParameter(I.UNPACK_SKIP_PIXELS),x6=I.getParameter(I.UNPACK_SKIP_ROWS),e1=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,N1.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,N1.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,I0),I.pixelStorei(I.UNPACK_SKIP_ROWS,g0),I.pixelStorei(I.UNPACK_SKIP_IMAGES,u0);let N8=L.isDataArrayTexture||L.isData3DTexture,z1=j.isDataArrayTexture||j.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let w5=E0.get(L),z8=E0.get(j),W5=E0.get(w5.__renderTarget),o5=E0.get(z8.__renderTarget);Z0.bindFramebuffer(I.READ_FRAMEBUFFER,W5.__webglFramebuffer),Z0.bindFramebuffer(I.DRAW_FRAMEBUFFER,o5.__webglFramebuffer);for(let s5=0;s5<P0;s5++){if(N8)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,E0.get(L).__webglTexture,h,u0+s5);if(L.isDepthTexture){if(z1)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,E0.get(j).__webglTexture,h,V1+s5);I.blitFramebuffer(I0,g0,H0,O0,S0,Z1,H0,O0,I.DEPTH_BUFFER_BIT,I.NEAREST)}else if(z1)I.copyTexSubImage3D(x0,h,S0,Z1,V1+s5,I0,g0,H0,O0);else I.copyTexSubImage2D(x0,h,S0,Z1,V1+s5,I0,g0,H0,O0)}Z0.bindFramebuffer(I.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z1)if(L.isDataTexture||L.isData3DTexture)I.texSubImage3D(x0,h,S0,Z1,V1,H0,O0,P0,o1,W1,N1.data);else if(j.isCompressedArrayTexture)I.compressedTexSubImage3D(x0,h,S0,Z1,V1,H0,O0,P0,o1,N1.data);else I.texSubImage3D(x0,h,S0,Z1,V1,H0,O0,P0,o1,W1,N1);else if(L.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,h,S0,Z1,H0,O0,o1,W1,N1.data);else if(L.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,h,S0,Z1,N1.width,N1.height,o1,N1.data);else I.texSubImage2D(I.TEXTURE_2D,h,S0,Z1,H0,O0,o1,W1,N1);if(I.pixelStorei(I.UNPACK_ROW_LENGTH,S5),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Y1),I.pixelStorei(I.UNPACK_SKIP_PIXELS,H5),I.pixelStorei(I.UNPACK_SKIP_ROWS,x6),I.pixelStorei(I.UNPACK_SKIP_IMAGES,e1),h===0&&j.generateMipmaps)I.generateMipmap(x0);Z0.unbindTexture()},this.copyTextureToTexture3D=function(L,j,l=null,u=null,h=0){if(L.isTexture!==!0)T8("WebGLRenderer: copyTextureToTexture3D function signature has changed."),l=arguments[0]||null,u=arguments[1]||null,L=arguments[2],j=arguments[3],h=arguments[4]||0;return T8('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,j,l,u,h)},this.initRenderTarget=function(L){if(E0.get(L).__webglFramebuffer===void 0)A0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)A0.setTextureCube(L,0);else if(L.isData3DTexture)A0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)A0.setTexture2DArray(L,0);else A0.setTexture2D(L,0);Z0.unbindTexture()},this.resetState=function(){S=0,k=0,A=null,Z0.reset(),s0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace($){this._outputColorSpace=$;let J=this.getContext();J.drawingBufferColorspace=$1._getDrawingBufferColorSpace($),J.unpackColorSpace=$1._getUnpackColorSpace()}}class K7{constructor($,J=0.00025){this.isFogExp2=!0,this.name="",this.color=new V0($),this.density=J}clone(){return new K7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class d8 extends E1{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Z5,this.environmentIntensity=1,this.environmentRotation=new Z5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy($,J){if(super.copy($,J),$.background!==null)this.background=$.background.clone();if($.environment!==null)this.environment=$.environment.clone();if($.fog!==null)this.fog=$.fog.clone();if(this.backgroundBlurriness=$.backgroundBlurriness,this.backgroundIntensity=$.backgroundIntensity,this.backgroundRotation.copy($.backgroundRotation),this.environmentIntensity=$.environmentIntensity,this.environmentRotation.copy($.environmentRotation),$.overrideMaterial!==null)this.overrideMaterial=$.overrideMaterial.clone();return this.matrixAutoUpdate=$.matrixAutoUpdate,this}toJSON($){let J=super.toJSON($);if(this.fog!==null)J.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)J.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)J.object.backgroundIntensity=this.backgroundIntensity;if(J.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)J.object.environmentIntensity=this.environmentIntensity;return J.object.environmentRotation=this.environmentRotation.toArray(),J}}class X7 extends j1{constructor($=null,J=1,Q=1,Z,K,X,W,Y,q=1003,G=1003,H,U){super(null,X,W,Y,q,G,Z,K,H,U);this.isDataTexture=!0,this.image={data:$,width:J,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class t6 extends O1{constructor($,J,Q,Z=1){super($,J,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy($){return super.copy($),this.meshPerAttribute=$.meshPerAttribute,this}toJSON(){let $=super.toJSON();return $.meshPerAttribute=this.meshPerAttribute,$.isInstancedBufferAttribute=!0,$}}var n6=new i0,M2=new i0,v4=[],N2=new W6,$q=new i0,C8=new R0,L8=new N5;class p9 extends R0{constructor($,J,Q){super($,J);this.isInstancedMesh=!0,this.instanceMatrix=new t6(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<Q;Z++)this.setMatrixAt(Z,$q)}computeBoundingBox(){let $=this.geometry,J=this.count;if(this.boundingBox===null)this.boundingBox=new W6;if($.boundingBox===null)$.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<J;Q++)this.getMatrixAt(Q,n6),N2.copy($.boundingBox).applyMatrix4(n6),this.boundingBox.union(N2)}computeBoundingSphere(){let $=this.geometry,J=this.count;if(this.boundingSphere===null)this.boundingSphere=new N5;if($.boundingSphere===null)$.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<J;Q++)this.getMatrixAt(Q,n6),L8.copy($.boundingSphere).applyMatrix4(n6),this.boundingSphere.union(L8)}copy($,J){if(super.copy($,J),this.instanceMatrix.copy($.instanceMatrix),$.morphTexture!==null)this.morphTexture=$.morphTexture.clone();if($.instanceColor!==null)this.instanceColor=$.instanceColor.clone();if(this.count=$.count,$.boundingBox!==null)this.boundingBox=$.boundingBox.clone();if($.boundingSphere!==null)this.boundingSphere=$.boundingSphere.clone();return this}getColorAt($,J){J.fromArray(this.instanceColor.array,$*3)}getMatrixAt($,J){J.fromArray(this.instanceMatrix.array,$*16)}getMorphAt($,J){let Q=J.morphTargetInfluences,Z=this.morphTexture.source.data.data,K=Q.length+1,X=$*K+1;for(let W=0;W<Q.length;W++)Q[W]=Z[X+W]}raycast($,J){let Q=this.matrixWorld,Z=this.count;if(C8.geometry=this.geometry,C8.material=this.material,C8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(L8.copy(this.boundingSphere),L8.applyMatrix4(Q),$.ray.intersectsSphere(L8)===!1)return;for(let K=0;K<Z;K++){this.getMatrixAt(K,n6),M2.multiplyMatrices(Q,n6),C8.matrixWorld=M2,C8.raycast($,v4);for(let X=0,W=v4.length;X<W;X++){let Y=v4[X];Y.instanceId=K,Y.object=this,J.push(Y)}v4.length=0}}setColorAt($,J){if(this.instanceColor===null)this.instanceColor=new t6(new Float32Array(this.instanceMatrix.count*3).fill(1),3);J.toArray(this.instanceColor.array,$*3)}setMatrixAt($,J){J.toArray(this.instanceMatrix.array,$*16)}setMorphAt($,J){let Q=J.morphTargetInfluences,Z=Q.length+1;if(this.morphTexture===null)this.morphTexture=new X7(new Float32Array(Z*this.count),Z,this.count,1028,1015);let K=this.morphTexture.source.data.data,X=0;for(let q=0;q<Q.length;q++)X+=Q[q];let W=this.geometry.morphTargetsRelative?1:1-X,Y=Z*$;K[Y]=W,K.set(Q,Y+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class K8 extends A5{static get type(){return"LineBasicMaterial"}constructor($){super();this.isLineBasicMaterial=!0,this.color=new V0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.linewidth=$.linewidth,this.linecap=$.linecap,this.linejoin=$.linejoin,this.fog=$.fog,this}}var o4=new C,s4=new C,z2=new i0,k8=new Q8,p4=new N5,z9=new C,O2=new C;class DQ extends E1{constructor($=new G1,J=new K8){super();this.isLine=!0,this.type="Line",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[0];for(let Z=1,K=J.count;Z<K;Z++)o4.fromBufferAttribute(J,Z-1),s4.fromBufferAttribute(J,Z),Q[Z]=Q[Z-1],Q[Z]+=o4.distanceTo(s4);$.setAttribute("lineDistance",new o0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,K=$.params.Line.threshold,X=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(p4.copy(Q.boundingSphere),p4.applyMatrix4(Z),p4.radius+=K,$.ray.intersectsSphere(p4)===!1)return;z2.copy(Z).invert(),k8.copy($.ray).applyMatrix4(z2);let W=K/((this.scale.x+this.scale.y+this.scale.z)/3),Y=W*W,q=this.isLineSegments?2:1,G=Q.index,U=Q.attributes.position;if(G!==null){let F=Math.max(0,X.start),V=Math.min(G.count,X.start+X.count);for(let N=F,z=V-1;N<z;N+=q){let D=G.getX(N),M=G.getX(N+1),R=g4(this,$,k8,Y,D,M);if(R)J.push(R)}if(this.isLineLoop){let N=G.getX(V-1),z=G.getX(F),D=g4(this,$,k8,Y,N,z);if(D)J.push(D)}}else{let F=Math.max(0,X.start),V=Math.min(U.count,X.start+X.count);for(let N=F,z=V-1;N<z;N+=q){let D=g4(this,$,k8,Y,N,N+1);if(D)J.push(D)}if(this.isLineLoop){let N=g4(this,$,k8,Y,V-1,F);if(N)J.push(N)}}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}}function g4($,J,Q,Z,K,X){let W=$.geometry.attributes.position;if(o4.fromBufferAttribute(W,K),s4.fromBufferAttribute(W,X),Q.distanceSqToSegment(o4,s4,z9,O2)>Z)return;z9.applyMatrix4($.matrixWorld);let q=J.ray.origin.distanceTo(z9);if(q<J.near||q>J.far)return;return{distance:q,point:O2.clone().applyMatrix4($.matrixWorld),index:K,face:null,faceIndex:null,barycoord:null,object:$}}var R2=new C,B2=new C;class c8 extends DQ{constructor($,J){super($,J);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let $=this.geometry;if($.index===null){let J=$.attributes.position,Q=[];for(let Z=0,K=J.count;Z<K;Z+=2)R2.fromBufferAttribute(J,Z),B2.fromBufferAttribute(J,Z+1),Q[Z]=Z===0?0:Q[Z-1],Q[Z+1]=Q[Z]+R2.distanceTo(B2);$.setAttribute("lineDistance",new o0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class MQ extends A5{static get type(){return"PointsMaterial"}constructor($){super();this.isPointsMaterial=!0,this.color=new V0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.color.copy($.color),this.map=$.map,this.alphaMap=$.alphaMap,this.size=$.size,this.sizeAttenuation=$.sizeAttenuation,this.fog=$.fog,this}}var w2=new i0,C9=new Q8,m4=new N5,l4=new C;class g9 extends E1{constructor($=new G1,J=new MQ){super();this.isPoints=!0,this.type="Points",this.geometry=$,this.material=J,this.updateMorphTargets()}copy($,J){return super.copy($,J),this.material=Array.isArray($.material)?$.material.slice():$.material,this.geometry=$.geometry,this}raycast($,J){let Q=this.geometry,Z=this.matrixWorld,K=$.params.Points.threshold,X=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(m4.copy(Q.boundingSphere),m4.applyMatrix4(Z),m4.radius+=K,$.ray.intersectsSphere(m4)===!1)return;w2.copy(Z).invert(),C9.copy($.ray).applyMatrix4(w2);let W=K/((this.scale.x+this.scale.y+this.scale.z)/3),Y=W*W,q=Q.index,H=Q.attributes.position;if(q!==null){let U=Math.max(0,X.start),F=Math.min(q.count,X.start+X.count);for(let V=U,N=F;V<N;V++){let z=q.getX(V);l4.fromBufferAttribute(H,z),E2(l4,z,Y,Z,$,J,this)}}else{let U=Math.max(0,X.start),F=Math.min(H.count,X.start+X.count);for(let V=U,N=F;V<N;V++)l4.fromBufferAttribute(H,V),E2(l4,V,Y,Z,$,J,this)}}updateMorphTargets(){let J=this.geometry.morphAttributes,Q=Object.keys(J);if(Q.length>0){let Z=J[Q[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,X=Z.length;K<X;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}}function E2($,J,Q,Z,K,X,W){let Y=C9.distanceSqToPoint($);if(Y<Q){let q=new C;C9.closestPointToPoint($,q),q.applyMatrix4(Z);let G=K.ray.origin.distanceTo(q);if(G<K.near||G>K.far)return;X.push({distance:G,distanceToRay:Math.sqrt(Y),point:q,index:J,face:null,faceIndex:null,barycoord:null,object:W})}}class n8 extends j1{constructor($,J,Q,Z,K,X,W,Y,q){super($,J,Q,Z,K,X,W,Y,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class z5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt($,J){let Q=this.getUtoTmapping($);return this.getPoint(Q,J)}getPoints($=5){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPoint(Q/$));return J}getSpacedPoints($=5){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPointAt(Q/$));return J}getLength(){let $=this.getLengths();return $[$.length-1]}getLengths($=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===$+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let J=[],Q,Z=this.getPoint(0),K=0;J.push(0);for(let X=1;X<=$;X++)Q=this.getPoint(X/$),K+=Q.distanceTo(Z),J.push(K),Z=Q;return this.cacheArcLengths=J,J}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping($,J){let Q=this.getLengths(),Z=0,K=Q.length,X;if(J)X=J;else X=$*Q[K-1];let W=0,Y=K-1,q;while(W<=Y)if(Z=Math.floor(W+(Y-W)/2),q=Q[Z]-X,q<0)W=Z+1;else if(q>0)Y=Z-1;else{Y=Z;break}if(Z=Y,Q[Z]===X)return Z/(K-1);let G=Q[Z],U=Q[Z+1]-G,F=(X-G)/U;return(Z+F)/(K-1)}getTangent($,J){let Z=$-0.0001,K=$+0.0001;if(Z<0)Z=0;if(K>1)K=1;let X=this.getPoint(Z),W=this.getPoint(K),Y=J||(X.isVector2?new s:new C);return Y.copy(W).sub(X).normalize(),Y}getTangentAt($,J){let Q=this.getUtoTmapping($);return this.getTangent(Q,J)}computeFrenetFrames($,J){let Q=new C,Z=[],K=[],X=[],W=new C,Y=new i0;for(let F=0;F<=$;F++){let V=F/$;Z[F]=this.getTangentAt(V,new C)}K[0]=new C,X[0]=new C;let q=Number.MAX_VALUE,G=Math.abs(Z[0].x),H=Math.abs(Z[0].y),U=Math.abs(Z[0].z);if(G<=q)q=G,Q.set(1,0,0);if(H<=q)q=H,Q.set(0,1,0);if(U<=q)Q.set(0,0,1);W.crossVectors(Z[0],Q).normalize(),K[0].crossVectors(Z[0],W),X[0].crossVectors(Z[0],K[0]);for(let F=1;F<=$;F++){if(K[F]=K[F-1].clone(),X[F]=X[F-1].clone(),W.crossVectors(Z[F-1],Z[F]),W.length()>Number.EPSILON){W.normalize();let V=Math.acos(L1(Z[F-1].dot(Z[F]),-1,1));K[F].applyMatrix4(Y.makeRotationAxis(W,V))}X[F].crossVectors(Z[F],K[F])}if(J===!0){let F=Math.acos(L1(K[0].dot(K[$]),-1,1));if(F/=$,Z[0].dot(W.crossVectors(K[0],K[$]))>0)F=-F;for(let V=1;V<=$;V++)K[V].applyMatrix4(Y.makeRotationAxis(Z[V],F*V)),X[V].crossVectors(Z[V],K[V])}return{tangents:Z,normals:K,binormals:X}}clone(){return new this.constructor().copy(this)}copy($){return this.arcLengthDivisions=$.arcLengthDivisions,this}toJSON(){let $={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return $.arcLengthDivisions=this.arcLengthDivisions,$.type=this.type,$}fromJSON($){return this.arcLengthDivisions=$.arcLengthDivisions,this}}class W7 extends z5{constructor($=0,J=0,Q=1,Z=1,K=0,X=Math.PI*2,W=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=$,this.aY=J,this.xRadius=Q,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=X,this.aClockwise=W,this.aRotation=Y}getPoint($,J=new s){let Q=J,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,X=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(X)K=0;else K=Z;if(this.aClockwise===!0&&!X)if(K===Z)K=-Z;else K=K-Z;let W=this.aStartAngle+$*K,Y=this.aX+this.xRadius*Math.cos(W),q=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let G=Math.cos(this.aRotation),H=Math.sin(this.aRotation),U=Y-this.aX,F=q-this.aY;Y=U*G-F*H+this.aX,q=U*H+F*G+this.aY}return Q.set(Y,q)}copy($){return super.copy($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}toJSON(){let $=super.toJSON();return $.aX=this.aX,$.aY=this.aY,$.xRadius=this.xRadius,$.yRadius=this.yRadius,$.aStartAngle=this.aStartAngle,$.aEndAngle=this.aEndAngle,$.aClockwise=this.aClockwise,$.aRotation=this.aRotation,$}fromJSON($){return super.fromJSON($),this.aX=$.aX,this.aY=$.aY,this.xRadius=$.xRadius,this.yRadius=$.yRadius,this.aStartAngle=$.aStartAngle,this.aEndAngle=$.aEndAngle,this.aClockwise=$.aClockwise,this.aRotation=$.aRotation,this}}class NQ extends W7{constructor($,J,Q,Z,K,X){super($,J,Q,Q,Z,K,X);this.isArcCurve=!0,this.type="ArcCurve"}}function m9(){let $=0,J=0,Q=0,Z=0;function K(X,W,Y,q){$=X,J=Y,Q=-3*X+3*W-2*Y-q,Z=2*X-2*W+Y+q}return{initCatmullRom:function(X,W,Y,q,G){K(W,Y,G*(Y-X),G*(q-W))},initNonuniformCatmullRom:function(X,W,Y,q,G,H,U){let F=(W-X)/G-(Y-X)/(G+H)+(Y-W)/H,V=(Y-W)/H-(q-W)/(H+U)+(q-Y)/U;F*=H,V*=H,K(W,Y,F,V)},calc:function(X){let W=X*X,Y=W*X;return $+J*X+Q*W+Z*Y}}}var u4=new C,O9=new m9,R9=new m9,B9=new m9;class zQ extends z5{constructor($=[],J=!1,Q="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=$,this.closed=J,this.curveType=Q,this.tension=Z}getPoint($,J=new C){let Q=J,Z=this.points,K=Z.length,X=(K-(this.closed?0:1))*$,W=Math.floor(X),Y=X-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/K)+1)*K;else if(Y===0&&W===K-1)W=K-2,Y=1;let q,G;if(this.closed||W>0)q=Z[(W-1)%K];else u4.subVectors(Z[0],Z[1]).add(Z[0]),q=u4;let H=Z[W%K],U=Z[(W+1)%K];if(this.closed||W+2<K)G=Z[(W+2)%K];else u4.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),G=u4;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,V=Math.pow(q.distanceToSquared(H),F),N=Math.pow(H.distanceToSquared(U),F),z=Math.pow(U.distanceToSquared(G),F);if(N<0.0001)N=1;if(V<0.0001)V=N;if(z<0.0001)z=N;O9.initNonuniformCatmullRom(q.x,H.x,U.x,G.x,V,N,z),R9.initNonuniformCatmullRom(q.y,H.y,U.y,G.y,V,N,z),B9.initNonuniformCatmullRom(q.z,H.z,U.z,G.z,V,N,z)}else if(this.curveType==="catmullrom")O9.initCatmullRom(q.x,H.x,U.x,G.x,this.tension),R9.initCatmullRom(q.y,H.y,U.y,G.y,this.tension),B9.initCatmullRom(q.z,H.z,U.z,G.z,this.tension);return Q.set(O9.calc(Y),R9.calc(Y),B9.calc(Y)),Q}copy($){super.copy($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(Z.clone())}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Q=this.points.length;J<Q;J++){let Z=this.points[J];$.points.push(Z.toArray())}return $.closed=this.closed,$.curveType=this.curveType,$.tension=this.tension,$}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(new C().fromArray(Z))}return this.closed=$.closed,this.curveType=$.curveType,this.tension=$.tension,this}}function _2($,J,Q,Z,K){let X=(Z-J)*0.5,W=(K-Q)*0.5,Y=$*$,q=$*Y;return(2*Q-2*Z+X+W)*q+(-3*Q+3*Z-2*X-W)*Y+X*$+Q}function Jq($,J){let Q=1-$;return Q*Q*J}function Qq($,J){return 2*(1-$)*$*J}function Zq($,J){return $*$*J}function y8($,J,Q,Z){return Jq($,J)+Qq($,Q)+Zq($,Z)}function Kq($,J){let Q=1-$;return Q*Q*Q*J}function Xq($,J){let Q=1-$;return 3*Q*Q*$*J}function Wq($,J){return 3*(1-$)*$*$*J}function Yq($,J){return $*$*$*J}function h8($,J,Q,Z,K){return Kq($,J)+Xq($,Q)+Wq($,Z)+Yq($,K)}class l9 extends z5{constructor($=new s,J=new s,Q=new s,Z=new s){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=$,this.v1=J,this.v2=Q,this.v3=Z}getPoint($,J=new s){let Q=J,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return Q.set(h8($,Z.x,K.x,X.x,W.x),h8($,Z.y,K.y,X.y,W.y)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class OQ extends z5{constructor($=new C,J=new C,Q=new C,Z=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=$,this.v1=J,this.v2=Q,this.v3=Z}getPoint($,J=new C){let Q=J,Z=this.v0,K=this.v1,X=this.v2,W=this.v3;return Q.set(h8($,Z.x,K.x,X.x,W.x),h8($,Z.y,K.y,X.y,W.y),h8($,Z.z,K.z,X.z,W.z)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this.v3.copy($.v3),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$.v3=this.v3.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this.v3.fromArray($.v3),this}}class u9 extends z5{constructor($=new s,J=new s){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=$,this.v2=J}getPoint($,J=new s){let Q=J;if($===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar($).add(this.v1);return Q}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new s){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class RQ extends z5{constructor($=new C,J=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=$,this.v2=J}getPoint($,J=new C){let Q=J;if($===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar($).add(this.v1);return Q}getPointAt($,J){return this.getPoint($,J)}getTangent($,J=new C){return J.subVectors(this.v2,this.v1).normalize()}getTangentAt($,J){return this.getTangent($,J)}copy($){return super.copy($),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class d9 extends z5{constructor($=new s,J=new s,Q=new s){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=$,this.v1=J,this.v2=Q}getPoint($,J=new s){let Q=J,Z=this.v0,K=this.v1,X=this.v2;return Q.set(y8($,Z.x,K.x,X.x),y8($,Z.y,K.y,X.y)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class BQ extends z5{constructor($=new C,J=new C,Q=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=$,this.v1=J,this.v2=Q}getPoint($,J=new C){let Q=J,Z=this.v0,K=this.v1,X=this.v2;return Q.set(y8($,Z.x,K.x,X.x),y8($,Z.y,K.y,X.y),y8($,Z.z,K.z,X.z)),Q}copy($){return super.copy($),this.v0.copy($.v0),this.v1.copy($.v1),this.v2.copy($.v2),this}toJSON(){let $=super.toJSON();return $.v0=this.v0.toArray(),$.v1=this.v1.toArray(),$.v2=this.v2.toArray(),$}fromJSON($){return super.fromJSON($),this.v0.fromArray($.v0),this.v1.fromArray($.v1),this.v2.fromArray($.v2),this}}class c9 extends z5{constructor($=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=$}getPoint($,J=new s){let Q=J,Z=this.points,K=(Z.length-1)*$,X=Math.floor(K),W=K-X,Y=Z[X===0?X:X-1],q=Z[X],G=Z[X>Z.length-2?Z.length-1:X+1],H=Z[X>Z.length-3?Z.length-1:X+2];return Q.set(_2(W,Y.x,q.x,G.x,H.x),_2(W,Y.y,q.y,G.y,H.y)),Q}copy($){super.copy($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(Z.clone())}return this}toJSON(){let $=super.toJSON();$.points=[];for(let J=0,Q=this.points.length;J<Q;J++){let Z=this.points[J];$.points.push(Z.toArray())}return $}fromJSON($){super.fromJSON($),this.points=[];for(let J=0,Q=$.points.length;J<Q;J++){let Z=$.points[J];this.points.push(new s().fromArray(Z))}return this}}var L9=Object.freeze({__proto__:null,ArcCurve:NQ,CatmullRomCurve3:zQ,CubicBezierCurve:l9,CubicBezierCurve3:OQ,EllipseCurve:W7,LineCurve:u9,LineCurve3:RQ,QuadraticBezierCurve:d9,QuadraticBezierCurve3:BQ,SplineCurve:c9});class wQ extends z5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add($){this.curves.push($)}closePath(){let $=this.curves[0].getPoint(0),J=this.curves[this.curves.length-1].getPoint(1);if(!$.equals(J)){let Q=$.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new L9[Q](J,$))}return this}getPoint($,J){let Q=$*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=Q){let X=Z[K]-Q,W=this.curves[K],Y=W.getLength(),q=Y===0?0:1-X/Y;return W.getPointAt(q,J)}K++}return null}getLength(){let $=this.getCurveLengths();return $[$.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let $=[],J=0;for(let Q=0,Z=this.curves.length;Q<Z;Q++)J+=this.curves[Q].getLength(),$.push(J);return this.cacheLengths=$,$}getSpacedPoints($=40){let J=[];for(let Q=0;Q<=$;Q++)J.push(this.getPoint(Q/$));if(this.autoClose)J.push(J[0]);return J}getPoints($=12){let J=[],Q;for(let Z=0,K=this.curves;Z<K.length;Z++){let X=K[Z],W=X.isEllipseCurve?$*2:X.isLineCurve||X.isLineCurve3?1:X.isSplineCurve?$*X.points.length:$,Y=X.getPoints(W);for(let q=0;q<Y.length;q++){let G=Y[q];if(Q&&Q.equals(G))continue;J.push(G),Q=G}}if(this.autoClose&&J.length>1&&!J[J.length-1].equals(J[0]))J.push(J[0]);return J}copy($){super.copy($),this.curves=[];for(let J=0,Q=$.curves.length;J<Q;J++){let Z=$.curves[J];this.curves.push(Z.clone())}return this.autoClose=$.autoClose,this}toJSON(){let $=super.toJSON();$.autoClose=this.autoClose,$.curves=[];for(let J=0,Q=this.curves.length;J<Q;J++){let Z=this.curves[J];$.curves.push(Z.toJSON())}return $}fromJSON($){super.fromJSON($),this.autoClose=$.autoClose,this.curves=[];for(let J=0,Q=$.curves.length;J<Q;J++){let Z=$.curves[J];this.curves.push(new L9[Z.type]().fromJSON(Z))}return this}}class p8 extends wQ{constructor($){super();if(this.type="Path",this.currentPoint=new s,$)this.setFromPoints($)}setFromPoints($){this.moveTo($[0].x,$[0].y);for(let J=1,Q=$.length;J<Q;J++)this.lineTo($[J].x,$[J].y);return this}moveTo($,J){return this.currentPoint.set($,J),this}lineTo($,J){let Q=new u9(this.currentPoint.clone(),new s($,J));return this.curves.push(Q),this.currentPoint.set($,J),this}quadraticCurveTo($,J,Q,Z){let K=new d9(this.currentPoint.clone(),new s($,J),new s(Q,Z));return this.curves.push(K),this.currentPoint.set(Q,Z),this}bezierCurveTo($,J,Q,Z,K,X){let W=new l9(this.currentPoint.clone(),new s($,J),new s(Q,Z),new s(K,X));return this.curves.push(W),this.currentPoint.set(K,X),this}splineThru($){let J=[this.currentPoint.clone()].concat($),Q=new c9(J);return this.curves.push(Q),this.currentPoint.copy($[$.length-1]),this}arc($,J,Q,Z,K,X){let W=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc($+W,J+Y,Q,Z,K,X),this}absarc($,J,Q,Z,K,X){return this.absellipse($,J,Q,Q,Z,K,X),this}ellipse($,J,Q,Z,K,X,W,Y){let q=this.currentPoint.x,G=this.currentPoint.y;return this.absellipse($+q,J+G,Q,Z,K,X,W,Y),this}absellipse($,J,Q,Z,K,X,W,Y){let q=new W7($,J,Q,Z,K,X,W,Y);if(this.curves.length>0){let H=q.getPoint(0);if(!H.equals(this.currentPoint))this.lineTo(H.x,H.y)}this.curves.push(q);let G=q.getPoint(1);return this.currentPoint.copy(G),this}copy($){return super.copy($),this.currentPoint.copy($.currentPoint),this}toJSON(){let $=super.toJSON();return $.currentPoint=this.currentPoint.toArray(),$}fromJSON($){return super.fromJSON($),this.currentPoint.fromArray($.currentPoint),this}}class X8 extends G1{constructor($=[new s(0,-0.5),new s(0.5,0),new s(0,0.5)],J=12,Q=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:$,segments:J,phiStart:Q,phiLength:Z},J=Math.floor(J),Z=L1(Z,0,Math.PI*2);let K=[],X=[],W=[],Y=[],q=[],G=1/J,H=new C,U=new s,F=new C,V=new C,N=new C,z=0,D=0;for(let M=0;M<=$.length-1;M++)switch(M){case 0:z=$[M+1].x-$[M].x,D=$[M+1].y-$[M].y,F.x=D*1,F.y=-z,F.z=D*0,N.copy(F),F.normalize(),Y.push(F.x,F.y,F.z);break;case $.length-1:Y.push(N.x,N.y,N.z);break;default:z=$[M+1].x-$[M].x,D=$[M+1].y-$[M].y,F.x=D*1,F.y=-z,F.z=D*0,V.copy(F),F.x+=N.x,F.y+=N.y,F.z+=N.z,F.normalize(),Y.push(F.x,F.y,F.z),N.copy(V)}for(let M=0;M<=J;M++){let R=Q+M*G*Z,O=Math.sin(R),w=Math.cos(R);for(let S=0;S<=$.length-1;S++){H.x=$[S].x*O,H.y=$[S].y,H.z=$[S].x*w,X.push(H.x,H.y,H.z),U.x=M/J,U.y=S/($.length-1),W.push(U.x,U.y);let k=Y[3*S+0]*O,A=Y[3*S+1],f=Y[3*S+0]*w;q.push(k,A,f)}}for(let M=0;M<J;M++)for(let R=0;R<$.length-1;R++){let O=R+M*$.length,w=O,S=O+$.length,k=O+$.length+1,A=O+1;K.push(w,S,A),K.push(k,A,S)}this.setIndex(K),this.setAttribute("position",new o0(X,3)),this.setAttribute("uv",new o0(W,2)),this.setAttribute("normal",new o0(q,3))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new X8($.points,$.segments,$.phiStart,$.phiLength)}}class i8 extends G1{constructor($=1,J=32,Q=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:$,segments:J,thetaStart:Q,thetaLength:Z},J=Math.max(3,J);let K=[],X=[],W=[],Y=[],q=new C,G=new s;X.push(0,0,0),W.push(0,0,1),Y.push(0.5,0.5);for(let H=0,U=3;H<=J;H++,U+=3){let F=Q+H/J*Z;q.x=$*Math.cos(F),q.y=$*Math.sin(F),X.push(q.x,q.y,q.z),W.push(0,0,1),G.x=(X[U]/$+1)/2,G.y=(X[U+1]/$+1)/2,Y.push(G.x,G.y)}for(let H=1;H<=J;H++)K.push(H,H+1,0);this.setIndex(K),this.setAttribute("position",new o0(X,3)),this.setAttribute("normal",new o0(W,3)),this.setAttribute("uv",new o0(Y,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new i8($.radius,$.segments,$.thetaStart,$.thetaLength)}}class g1 extends G1{constructor($=1,J=1,Q=1,Z=32,K=1,X=!1,W=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:$,radiusBottom:J,height:Q,radialSegments:Z,heightSegments:K,openEnded:X,thetaStart:W,thetaLength:Y};let q=this;Z=Math.floor(Z),K=Math.floor(K);let G=[],H=[],U=[],F=[],V=0,N=[],z=Q/2,D=0;if(M(),X===!1){if($>0)R(!0);if(J>0)R(!1)}this.setIndex(G),this.setAttribute("position",new o0(H,3)),this.setAttribute("normal",new o0(U,3)),this.setAttribute("uv",new o0(F,2));function M(){let O=new C,w=new C,S=0,k=(J-$)/Q;for(let A=0;A<=K;A++){let f=[],_=A/K,B=_*(J-$)+$;for(let T=0;T<=Z;T++){let x=T/Z,b=x*Y+W,v=Math.sin(b),m=Math.cos(b);w.x=B*v,w.y=-_*Q+z,w.z=B*m,H.push(w.x,w.y,w.z),O.set(v,k,m).normalize(),U.push(O.x,O.y,O.z),F.push(x,1-_),f.push(V++)}N.push(f)}for(let A=0;A<Z;A++)for(let f=0;f<K;f++){let _=N[f][A],B=N[f+1][A],T=N[f+1][A+1],x=N[f][A+1];if($>0||f!==0)G.push(_,B,x),S+=3;if(J>0||f!==K-1)G.push(B,T,x),S+=3}q.addGroup(D,S,0),D+=S}function R(O){let w=V,S=new s,k=new C,A=0,f=O===!0?$:J,_=O===!0?1:-1;for(let T=1;T<=Z;T++)H.push(0,z*_,0),U.push(0,_,0),F.push(0.5,0.5),V++;let B=V;for(let T=0;T<=Z;T++){let b=T/Z*Y+W,v=Math.cos(b),m=Math.sin(b);k.x=f*m,k.y=z*_,k.z=f*v,H.push(k.x,k.y,k.z),U.push(0,_,0),S.x=v*0.5+0.5,S.y=m*0.5*_+0.5,F.push(S.x,S.y),V++}for(let T=0;T<Z;T++){let x=w+T,b=B+T;if(O===!0)G.push(b,b+1,x);else G.push(b+1,b,x);A+=3}q.addGroup(D,A,O===!0?1:2),D+=A}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new g1($.radiusTop,$.radiusBottom,$.height,$.radialSegments,$.heightSegments,$.openEnded,$.thetaStart,$.thetaLength)}}class Y7 extends p8{constructor($){super($);this.uuid=L6(),this.type="Shape",this.holes=[]}getPointsHoles($){let J=[];for(let Q=0,Z=this.holes.length;Q<Z;Q++)J[Q]=this.holes[Q].getPoints($);return J}extractPoints($){return{shape:this.getPoints($),holes:this.getPointsHoles($)}}copy($){super.copy($),this.holes=[];for(let J=0,Q=$.holes.length;J<Q;J++){let Z=$.holes[J];this.holes.push(Z.clone())}return this}toJSON(){let $=super.toJSON();$.uuid=this.uuid,$.holes=[];for(let J=0,Q=this.holes.length;J<Q;J++){let Z=this.holes[J];$.holes.push(Z.toJSON())}return $}fromJSON($){super.fromJSON($),this.uuid=$.uuid,this.holes=[];for(let J=0,Q=$.holes.length;J<Q;J++){let Z=$.holes[J];this.holes.push(new p8().fromJSON(Z))}return this}}var qq={triangulate:function($,J,Q=2){let Z=J&&J.length,K=Z?J[0]*Q:$.length,X=EQ($,0,K,Q,!0),W=[];if(!X||X.next===X.prev)return W;let Y,q,G,H,U,F,V;if(Z)X=Vq($,J,X,Q);if($.length>80*Q){Y=G=$[0],q=H=$[1];for(let N=Q;N<K;N+=Q){if(U=$[N],F=$[N+1],U<Y)Y=U;if(F<q)q=F;if(U>G)G=U;if(F>H)H=F}V=Math.max(G-Y,H-q),V=V!==0?32767/V:0}return g8(X,W,Q,Y,q,V,0),W}};function EQ($,J,Q,Z,K){let X,W;if(K===Cq($,J,Q,Z)>0)for(X=J;X<Q;X+=Z)W=C2(X,$[X],$[X+1],W);else for(X=Q-Z;X>=J;X-=Z)W=C2(X,$[X],$[X+1],W);if(W&&q7(W,W.next))l8(W),W=W.next;return W}function E6($,J){if(!$)return $;if(!J)J=$;let Q=$,Z;do if(Z=!1,!Q.steiner&&(q7(Q,Q.next)||B1(Q.prev,Q,Q.next)===0)){if(l8(Q),Q=J=Q.prev,Q===Q.next)break;Z=!0}else Q=Q.next;while(Z||Q!==J);return J}function g8($,J,Q,Z,K,X,W){if(!$)return;if(!W&&X)Oq($,Z,K,X);let Y=$,q,G;while($.prev!==$.next){if(q=$.prev,G=$.next,X?Hq($,Z,K,X):Gq($)){J.push(q.i/Q|0),J.push($.i/Q|0),J.push(G.i/Q|0),l8($),$=G.next,Y=G.next;continue}if($=G,$===Y){if(!W)g8(E6($),J,Q,Z,K,X,1);else if(W===1)$=Uq(E6($),J,Q),g8($,J,Q,Z,K,X,2);else if(W===2)Fq($,J,Q,Z,K,X);break}}}function Gq($){let J=$.prev,Q=$,Z=$.next;if(B1(J,Q,Z)>=0)return!1;let K=J.x,X=Q.x,W=Z.x,Y=J.y,q=Q.y,G=Z.y,H=K<X?K<W?K:W:X<W?X:W,U=Y<q?Y<G?Y:G:q<G?q:G,F=K>X?K>W?K:W:X>W?X:W,V=Y>q?Y>G?Y:G:q>G?q:G,N=Z.next;while(N!==J){if(N.x>=H&&N.x<=F&&N.y>=U&&N.y<=V&&s6(K,Y,X,q,W,G,N.x,N.y)&&B1(N.prev,N,N.next)>=0)return!1;N=N.next}return!0}function Hq($,J,Q,Z){let K=$.prev,X=$,W=$.next;if(B1(K,X,W)>=0)return!1;let Y=K.x,q=X.x,G=W.x,H=K.y,U=X.y,F=W.y,V=Y<q?Y<G?Y:G:q<G?q:G,N=H<U?H<F?H:F:U<F?U:F,z=Y>q?Y>G?Y:G:q>G?q:G,D=H>U?H>F?H:F:U>F?U:F,M=k9(V,N,J,Q,Z),R=k9(z,D,J,Q,Z),O=$.prevZ,w=$.nextZ;while(O&&O.z>=M&&w&&w.z<=R){if(O.x>=V&&O.x<=z&&O.y>=N&&O.y<=D&&O!==K&&O!==W&&s6(Y,H,q,U,G,F,O.x,O.y)&&B1(O.prev,O,O.next)>=0)return!1;if(O=O.prevZ,w.x>=V&&w.x<=z&&w.y>=N&&w.y<=D&&w!==K&&w!==W&&s6(Y,H,q,U,G,F,w.x,w.y)&&B1(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(O&&O.z>=M){if(O.x>=V&&O.x<=z&&O.y>=N&&O.y<=D&&O!==K&&O!==W&&s6(Y,H,q,U,G,F,O.x,O.y)&&B1(O.prev,O,O.next)>=0)return!1;O=O.prevZ}while(w&&w.z<=R){if(w.x>=V&&w.x<=z&&w.y>=N&&w.y<=D&&w!==K&&w!==W&&s6(Y,H,q,U,G,F,w.x,w.y)&&B1(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Uq($,J,Q){let Z=$;do{let K=Z.prev,X=Z.next.next;if(!q7(K,X)&&_Q(K,Z,Z.next,X)&&m8(K,X)&&m8(X,K))J.push(K.i/Q|0),J.push(Z.i/Q|0),J.push(X.i/Q|0),l8(Z),l8(Z.next),Z=$=X;Z=Z.next}while(Z!==$);return E6(Z)}function Fq($,J,Q,Z,K,X){let W=$;do{let Y=W.next.next;while(Y!==W.prev){if(W.i!==Y.i&&wq(W,Y)){let q=CQ(W,Y);W=E6(W,W.next),q=E6(q,q.next),g8(W,J,Q,Z,K,X,0),g8(q,J,Q,Z,K,X,0);return}Y=Y.next}W=W.next}while(W!==$)}function Vq($,J,Q,Z){let K=[],X,W,Y,q,G;for(X=0,W=J.length;X<W;X++){if(Y=J[X]*Z,q=X<W-1?J[X+1]*Z:$.length,G=EQ($,Y,q,Z,!1),G===G.next)G.steiner=!0;K.push(Bq(G))}K.sort(Dq);for(X=0;X<K.length;X++)Q=Mq(K[X],Q);return Q}function Dq($,J){return $.x-J.x}function Mq($,J){let Q=Nq($,J);if(!Q)return J;let Z=CQ(Q,$);return E6(Z,Z.next),E6(Q,Q.next)}function Nq($,J){let Q=J,Z=-1/0,K,X=$.x,W=$.y;do{if(W<=Q.y&&W>=Q.next.y&&Q.next.y!==Q.y){let F=Q.x+(W-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(F<=X&&F>Z){if(Z=F,K=Q.x<Q.next.x?Q:Q.next,F===X)return K}}Q=Q.next}while(Q!==J);if(!K)return null;let Y=K,q=K.x,G=K.y,H=1/0,U;Q=K;do{if(X>=Q.x&&Q.x>=q&&X!==Q.x&&s6(W<G?X:Z,W,q,G,W<G?Z:X,W,Q.x,Q.y)){if(U=Math.abs(W-Q.y)/(X-Q.x),m8(Q,$)&&(U<H||U===H&&(Q.x>K.x||Q.x===K.x&&zq(K,Q))))K=Q,H=U}Q=Q.next}while(Q!==Y);return K}function zq($,J){return B1($.prev,$,J.prev)<0&&B1(J.next,$,$.next)<0}function Oq($,J,Q,Z){let K=$;do{if(K.z===0)K.z=k9(K.x,K.y,J,Q,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==$);K.prevZ.nextZ=null,K.prevZ=null,Rq(K)}function Rq($){let J,Q,Z,K,X,W,Y,q,G=1;do{Q=$,$=null,X=null,W=0;while(Q){W++,Z=Q,Y=0;for(J=0;J<G;J++)if(Y++,Z=Z.nextZ,!Z)break;q=G;while(Y>0||q>0&&Z){if(Y!==0&&(q===0||!Z||Q.z<=Z.z))K=Q,Q=Q.nextZ,Y--;else K=Z,Z=Z.nextZ,q--;if(X)X.nextZ=K;else $=K;K.prevZ=X,X=K}Q=Z}X.nextZ=null,G*=2}while(W>1);return $}function k9($,J,Q,Z,K){return $=($-Q)*K|0,J=(J-Z)*K|0,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,$|J<<1}function Bq($){let J=$,Q=$;do{if(J.x<Q.x||J.x===Q.x&&J.y<Q.y)Q=J;J=J.next}while(J!==$);return Q}function s6($,J,Q,Z,K,X,W,Y){return(K-W)*(J-Y)>=($-W)*(X-Y)&&($-W)*(Z-Y)>=(Q-W)*(J-Y)&&(Q-W)*(X-Y)>=(K-W)*(Z-Y)}function wq($,J){return $.next.i!==J.i&&$.prev.i!==J.i&&!Eq($,J)&&(m8($,J)&&m8(J,$)&&_q($,J)&&(B1($.prev,$,J.prev)||B1($,J.prev,J))||q7($,J)&&B1($.prev,$,$.next)>0&&B1(J.prev,J,J.next)>0)}function B1($,J,Q){return(J.y-$.y)*(Q.x-J.x)-(J.x-$.x)*(Q.y-J.y)}function q7($,J){return $.x===J.x&&$.y===J.y}function _Q($,J,Q,Z){let K=c4(B1($,J,Q)),X=c4(B1($,J,Z)),W=c4(B1(Q,Z,$)),Y=c4(B1(Q,Z,J));if(K!==X&&W!==Y)return!0;if(K===0&&d4($,Q,J))return!0;if(X===0&&d4($,Z,J))return!0;if(W===0&&d4(Q,$,Z))return!0;if(Y===0&&d4(Q,J,Z))return!0;return!1}function d4($,J,Q){return J.x<=Math.max($.x,Q.x)&&J.x>=Math.min($.x,Q.x)&&J.y<=Math.max($.y,Q.y)&&J.y>=Math.min($.y,Q.y)}function c4($){return $>0?1:$<0?-1:0}function Eq($,J){let Q=$;do{if(Q.i!==$.i&&Q.next.i!==$.i&&Q.i!==J.i&&Q.next.i!==J.i&&_Q(Q,Q.next,$,J))return!0;Q=Q.next}while(Q!==$);return!1}function m8($,J){return B1($.prev,$,$.next)<0?B1($,J,$.next)>=0&&B1($,$.prev,J)>=0:B1($,J,$.prev)<0||B1($,$.next,J)<0}function _q($,J){let Q=$,Z=!1,K=($.x+J.x)/2,X=($.y+J.y)/2;do{if(Q.y>X!==Q.next.y>X&&Q.next.y!==Q.y&&K<(Q.next.x-Q.x)*(X-Q.y)/(Q.next.y-Q.y)+Q.x)Z=!Z;Q=Q.next}while(Q!==$);return Z}function CQ($,J){let Q=new A9($.i,$.x,$.y),Z=new A9(J.i,J.x,J.y),K=$.next,X=J.prev;return $.next=J,J.prev=$,Q.next=K,K.prev=Q,Z.next=Q,Q.prev=Z,X.next=Z,Z.prev=X,Z}function C2($,J,Q,Z){let K=new A9($,J,Q);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function l8($){if($.next.prev=$.prev,$.prev.next=$.next,$.prevZ)$.prevZ.nextZ=$.nextZ;if($.nextZ)$.nextZ.prevZ=$.prevZ}function A9($,J,Q){this.i=$,this.x=J,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cq($,J,Q,Z){let K=0;for(let X=J,W=Q-Z;X<Q;X+=Z)K+=($[W]-$[X])*($[X+1]+$[W+1]),W=X;return K}class j8{static area($){let J=$.length,Q=0;for(let Z=J-1,K=0;K<J;Z=K++)Q+=$[Z].x*$[K].y-$[K].x*$[Z].y;return Q*0.5}static isClockWise($){return j8.area($)<0}static triangulateShape($,J){let Q=[],Z=[],K=[];L2($),k2(Q,$);let X=$.length;J.forEach(L2);for(let Y=0;Y<J.length;Y++)Z.push(X),X+=J[Y].length,k2(Q,J[Y]);let W=qq.triangulate(Q,Z);for(let Y=0;Y<W.length;Y+=3)K.push(W.slice(Y,Y+3));return K}}function L2($){let J=$.length;if(J>2&&$[J-1].equals($[0]))$.pop()}function k2($,J){for(let Q=0;Q<J.length;Q++)$.push(J[Q].x),$.push(J[Q].y)}class G7 extends G1{constructor($=new Y7([new s(0.5,0.5),new s(-0.5,0.5),new s(-0.5,-0.5),new s(0.5,-0.5)]),J={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:$,options:J},$=Array.isArray($)?$:[$];let Q=this,Z=[],K=[];for(let W=0,Y=$.length;W<Y;W++){let q=$[W];X(q)}this.setAttribute("position",new o0(Z,3)),this.setAttribute("uv",new o0(K,2)),this.computeVertexNormals();function X(W){let Y=[],q=J.curveSegments!==void 0?J.curveSegments:12,G=J.steps!==void 0?J.steps:1,H=J.depth!==void 0?J.depth:1,U=J.bevelEnabled!==void 0?J.bevelEnabled:!0,F=J.bevelThickness!==void 0?J.bevelThickness:0.2,V=J.bevelSize!==void 0?J.bevelSize:F-0.1,N=J.bevelOffset!==void 0?J.bevelOffset:0,z=J.bevelSegments!==void 0?J.bevelSegments:3,D=J.extrudePath,M=J.UVGenerator!==void 0?J.UVGenerator:Lq,R,O=!1,w,S,k,A;if(D)R=D.getSpacedPoints(G),O=!0,U=!1,w=D.computeFrenetFrames(G,!1),S=new C,k=new C,A=new C;if(!U)z=0,F=0,V=0,N=0;let f=W.extractPoints(q),_=f.shape,B=f.holes;if(!j8.isClockWise(_)){_=_.reverse();for(let $0=0,U0=B.length;$0<U0;$0++){let I=B[$0];if(j8.isClockWise(I))B[$0]=I.reverse()}}let x=j8.triangulateShape(_,B),b=_;for(let $0=0,U0=B.length;$0<U0;$0++){let I=B[$0];_=_.concat(I)}function v($0,U0,I){if(!U0)console.error("THREE.ExtrudeGeometry: vec does not exist");return $0.clone().addScaledVector(U0,I)}let m=_.length,d=x.length;function o($0,U0,I){let k0,q0,T0,Z0=$0.x-U0.x,b0=$0.y-U0.y,E0=I.x-$0.x,A0=I.y-$0.y,P=Z0*Z0+b0*b0,E=Z0*A0-b0*E0;if(Math.abs(E)>Number.EPSILON){let p=Math.sqrt(P),t=Math.sqrt(E0*E0+A0*A0),J0=U0.x-b0/p,i=U0.y+Z0/p,h0=I.x-A0/t,D0=I.y+E0/t,w0=((h0-J0)*A0-(D0-i)*E0)/(Z0*A0-b0*E0);k0=J0+Z0*w0-$0.x,q0=i+b0*w0-$0.y;let p0=k0*k0+q0*q0;if(p0<=2)return new s(k0,q0);else T0=Math.sqrt(p0/2)}else{let p=!1;if(Z0>Number.EPSILON){if(E0>Number.EPSILON)p=!0}else if(Z0<-Number.EPSILON){if(E0<-Number.EPSILON)p=!0}else if(Math.sign(b0)===Math.sign(A0))p=!0;if(p)k0=-b0,q0=Z0,T0=Math.sqrt(P);else k0=Z0,q0=b0,T0=Math.sqrt(P/2)}return new s(k0/T0,q0/T0)}let g=[];for(let $0=0,U0=b.length,I=U0-1,k0=$0+1;$0<U0;$0++,I++,k0++){if(I===U0)I=0;if(k0===U0)k0=0;g[$0]=o(b[$0],b[I],b[k0])}let K0=[],n,X0=g.concat();for(let $0=0,U0=B.length;$0<U0;$0++){let I=B[$0];n=[];for(let k0=0,q0=I.length,T0=q0-1,Z0=k0+1;k0<q0;k0++,T0++,Z0++){if(T0===q0)T0=0;if(Z0===q0)Z0=0;n[k0]=o(I[k0],I[T0],I[Z0])}K0.push(n),X0=X0.concat(n)}for(let $0=0;$0<z;$0++){let U0=$0/z,I=F*Math.cos(U0*Math.PI/2),k0=V*Math.sin(U0*Math.PI/2)+N;for(let q0=0,T0=b.length;q0<T0;q0++){let Z0=v(b[q0],g[q0],k0);_0(Z0.x,Z0.y,-I)}for(let q0=0,T0=B.length;q0<T0;q0++){let Z0=B[q0];n=K0[q0];for(let b0=0,E0=Z0.length;b0<E0;b0++){let A0=v(Z0[b0],n[b0],k0);_0(A0.x,A0.y,-I)}}}let M0=V+N;for(let $0=0;$0<m;$0++){let U0=U?v(_[$0],X0[$0],M0):_[$0];if(!O)_0(U0.x,U0.y,0);else k.copy(w.normals[0]).multiplyScalar(U0.x),S.copy(w.binormals[0]).multiplyScalar(U0.y),A.copy(R[0]).add(k).add(S),_0(A.x,A.y,A.z)}for(let $0=1;$0<=G;$0++)for(let U0=0;U0<m;U0++){let I=U?v(_[U0],X0[U0],M0):_[U0];if(!O)_0(I.x,I.y,H/G*$0);else k.copy(w.normals[$0]).multiplyScalar(I.x),S.copy(w.binormals[$0]).multiplyScalar(I.y),A.copy(R[$0]).add(k).add(S),_0(A.x,A.y,A.z)}for(let $0=z-1;$0>=0;$0--){let U0=$0/z,I=F*Math.cos(U0*Math.PI/2),k0=V*Math.sin(U0*Math.PI/2)+N;for(let q0=0,T0=b.length;q0<T0;q0++){let Z0=v(b[q0],g[q0],k0);_0(Z0.x,Z0.y,H+I)}for(let q0=0,T0=B.length;q0<T0;q0++){let Z0=B[q0];n=K0[q0];for(let b0=0,E0=Z0.length;b0<E0;b0++){let A0=v(Z0[b0],n[b0],k0);if(!O)_0(A0.x,A0.y,H+I);else _0(A0.x,A0.y+R[G-1].y,R[G-1].x+I)}}}c(),Q0();function c(){let $0=Z.length/3;if(U){let U0=0,I=m*U0;for(let k0=0;k0<d;k0++){let q0=x[k0];Y0(q0[2]+I,q0[1]+I,q0[0]+I)}U0=G+z*2,I=m*U0;for(let k0=0;k0<d;k0++){let q0=x[k0];Y0(q0[0]+I,q0[1]+I,q0[2]+I)}}else{for(let U0=0;U0<d;U0++){let I=x[U0];Y0(I[2],I[1],I[0])}for(let U0=0;U0<d;U0++){let I=x[U0];Y0(I[0]+m*G,I[1]+m*G,I[2]+m*G)}}Q.addGroup($0,Z.length/3-$0,0)}function Q0(){let $0=Z.length/3,U0=0;N0(b,U0),U0+=b.length;for(let I=0,k0=B.length;I<k0;I++){let q0=B[I];N0(q0,U0),U0+=q0.length}Q.addGroup($0,Z.length/3-$0,1)}function N0($0,U0){let I=$0.length;while(--I>=0){let k0=I,q0=I-1;if(q0<0)q0=$0.length-1;for(let T0=0,Z0=G+z*2;T0<Z0;T0++){let b0=m*T0,E0=m*(T0+1),A0=U0+k0+b0,P=U0+q0+b0,E=U0+q0+E0,p=U0+k0+E0;y0(A0,P,E,p)}}}function _0($0,U0,I){Y.push($0),Y.push(U0),Y.push(I)}function Y0($0,U0,I){m0($0),m0(U0),m0(I);let k0=Z.length/3,q0=M.generateTopUV(Q,Z,k0-3,k0-2,k0-1);f0(q0[0]),f0(q0[1]),f0(q0[2])}function y0($0,U0,I,k0){m0($0),m0(U0),m0(k0),m0(U0),m0(I),m0(k0);let q0=Z.length/3,T0=M.generateSideWallUV(Q,Z,q0-6,q0-3,q0-2,q0-1);f0(T0[0]),f0(T0[1]),f0(T0[3]),f0(T0[1]),f0(T0[2]),f0(T0[3])}function m0($0){Z.push(Y[$0*3+0]),Z.push(Y[$0*3+1]),Z.push(Y[$0*3+2])}function f0($0){K.push($0.x),K.push($0.y)}}}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}toJSON(){let $=super.toJSON(),J=this.parameters.shapes,Q=this.parameters.options;return kq(J,Q,$)}static fromJSON($,J){let Q=[];for(let K=0,X=$.shapes.length;K<X;K++){let W=J[$.shapes[K]];Q.push(W)}let Z=$.options.extrudePath;if(Z!==void 0)$.options.extrudePath=new L9[Z.type]().fromJSON(Z);return new G7(Q,$.options)}}var Lq={generateTopUV:function($,J,Q,Z,K){let X=J[Q*3],W=J[Q*3+1],Y=J[Z*3],q=J[Z*3+1],G=J[K*3],H=J[K*3+1];return[new s(X,W),new s(Y,q),new s(G,H)]},generateSideWallUV:function($,J,Q,Z,K,X){let W=J[Q*3],Y=J[Q*3+1],q=J[Q*3+2],G=J[Z*3],H=J[Z*3+1],U=J[Z*3+2],F=J[K*3],V=J[K*3+1],N=J[K*3+2],z=J[X*3],D=J[X*3+1],M=J[X*3+2];if(Math.abs(Y-H)<Math.abs(W-G))return[new s(W,1-q),new s(G,1-U),new s(F,1-N),new s(z,1-M)];else return[new s(Y,1-q),new s(H,1-U),new s(V,1-N),new s(D,1-M)]}};function kq($,J,Q){if(Q.shapes=[],Array.isArray($))for(let Z=0,K=$.length;Z<K;Z++){let X=$[Z];Q.shapes.push(X.uuid)}else Q.shapes.push($.uuid);if(Q.options=Object.assign({},J),J.extrudePath!==void 0)Q.options.extrudePath=J.extrudePath.toJSON();return Q}class o8 extends G1{constructor($=1,J=32,Q=16,Z=0,K=Math.PI*2,X=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:$,widthSegments:J,heightSegments:Q,phiStart:Z,phiLength:K,thetaStart:X,thetaLength:W},J=Math.max(3,Math.floor(J)),Q=Math.max(2,Math.floor(Q));let Y=Math.min(X+W,Math.PI),q=0,G=[],H=new C,U=new C,F=[],V=[],N=[],z=[];for(let D=0;D<=Q;D++){let M=[],R=D/Q,O=0;if(D===0&&X===0)O=0.5/J;else if(D===Q&&Y===Math.PI)O=-0.5/J;for(let w=0;w<=J;w++){let S=w/J;H.x=-$*Math.cos(Z+S*K)*Math.sin(X+R*W),H.y=$*Math.cos(X+R*W),H.z=$*Math.sin(Z+S*K)*Math.sin(X+R*W),V.push(H.x,H.y,H.z),U.copy(H).normalize(),N.push(U.x,U.y,U.z),z.push(S+O,1-R),M.push(q++)}G.push(M)}for(let D=0;D<Q;D++)for(let M=0;M<J;M++){let R=G[D][M+1],O=G[D][M],w=G[D+1][M],S=G[D+1][M+1];if(D!==0||X>0)F.push(R,O,S);if(D!==Q-1||Y<Math.PI)F.push(O,w,S)}this.setIndex(F),this.setAttribute("position",new o0(V,3)),this.setAttribute("normal",new o0(N,3)),this.setAttribute("uv",new o0(z,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new o8($.radius,$.widthSegments,$.heightSegments,$.phiStart,$.phiLength,$.thetaStart,$.thetaLength)}}class k6 extends G1{constructor($=1,J=0.4,Q=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:$,tube:J,radialSegments:Q,tubularSegments:Z,arc:K},Q=Math.floor(Q),Z=Math.floor(Z);let X=[],W=[],Y=[],q=[],G=new C,H=new C,U=new C;for(let F=0;F<=Q;F++)for(let V=0;V<=Z;V++){let N=V/Z*K,z=F/Q*Math.PI*2;H.x=($+J*Math.cos(z))*Math.cos(N),H.y=($+J*Math.cos(z))*Math.sin(N),H.z=J*Math.sin(z),W.push(H.x,H.y,H.z),G.x=$*Math.cos(N),G.y=$*Math.sin(N),U.subVectors(H,G).normalize(),Y.push(U.x,U.y,U.z),q.push(V/Z),q.push(F/Q)}for(let F=1;F<=Q;F++)for(let V=1;V<=Z;V++){let N=(Z+1)*F+V-1,z=(Z+1)*(F-1)+V-1,D=(Z+1)*(F-1)+V,M=(Z+1)*F+V;X.push(N,z,M),X.push(z,D,M)}this.setIndex(X),this.setAttribute("position",new o0(W,3)),this.setAttribute("normal",new o0(Y,3)),this.setAttribute("uv",new o0(q,2))}copy($){return super.copy($),this.parameters=Object.assign({},$.parameters),this}static fromJSON($){return new k6($.radius,$.tube,$.radialSegments,$.tubularSegments,$.arc)}}class n9 extends U1{static get type(){return"RawShaderMaterial"}constructor($){super($);this.isRawShaderMaterial=!0}}class K1 extends A5{static get type(){return"MeshStandardMaterial"}constructor($){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new V0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Z5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues($)}copy($){return super.copy($),this.defines={STANDARD:""},this.color.copy($.color),this.roughness=$.roughness,this.metalness=$.metalness,this.map=$.map,this.lightMap=$.lightMap,this.lightMapIntensity=$.lightMapIntensity,this.aoMap=$.aoMap,this.aoMapIntensity=$.aoMapIntensity,this.emissive.copy($.emissive),this.emissiveMap=$.emissiveMap,this.emissiveIntensity=$.emissiveIntensity,this.bumpMap=$.bumpMap,this.bumpScale=$.bumpScale,this.normalMap=$.normalMap,this.normalMapType=$.normalMapType,this.normalScale.copy($.normalScale),this.displacementMap=$.displacementMap,this.displacementScale=$.displacementScale,this.displacementBias=$.displacementBias,this.roughnessMap=$.roughnessMap,this.metalnessMap=$.metalnessMap,this.alphaMap=$.alphaMap,this.envMap=$.envMap,this.envMapRotation.copy($.envMapRotation),this.envMapIntensity=$.envMapIntensity,this.wireframe=$.wireframe,this.wireframeLinewidth=$.wireframeLinewidth,this.wireframeLinecap=$.wireframeLinecap,this.wireframeLinejoin=$.wireframeLinejoin,this.flatShading=$.flatShading,this.fog=$.fog,this}}function n4($,J,Q){if(!$||!Q&&$.constructor===J)return $;if(typeof J.BYTES_PER_ELEMENT==="number")return new J($);return Array.prototype.slice.call($)}function Aq($){return ArrayBuffer.isView($)&&!($ instanceof DataView)}class s8{constructor($,J,Q,Z){this.parameterPositions=$,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new J.constructor(Q),this.sampleValues=J,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate($){let J=this.parameterPositions,Q=this._cachedIndex,Z=J[Q],K=J[Q-1];Q:{$:{let X;J:{Z:if(!($<Z)){for(let W=Q+2;;){if(Z===void 0){if($<K)break Z;return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===W)break;if(K=Z,Z=J[++Q],$<Z)break $}X=J.length;break J}if(!($>=K)){let W=J[1];if($<W)Q=2,K=W;for(let Y=Q-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===Y)break;if(Z=K,K=J[--Q-1],$>=K)break $}X=Q,Q=0;break J}break Q}while(Q<X){let W=Q+X>>>1;if($<J[W])X=W;else Q=W+1}if(Z=J[Q],K=J[Q-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return Q=J.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,K,Z)}return this.interpolate_(Q,K,$,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_($){let J=this.resultBuffer,Q=this.sampleValues,Z=this.valueSize,K=$*Z;for(let X=0;X!==Z;++X)J[X]=Q[K+X];return J}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class LQ extends s8{constructor($,J,Q,Z){super($,J,Q,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_($,J,Q){let Z=this.parameterPositions,K=$-2,X=$+1,W=Z[K],Y=Z[X];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:K=$,W=2*J-Q;break;case 2402:K=Z.length-2,W=J+Z[K]-Z[K+1];break;default:K=$,W=Q}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:X=$,Y=2*Q-J;break;case 2402:X=1,Y=Q+Z[1]-Z[0];break;default:X=$-1,Y=J}let q=(Q-J)*0.5,G=this.valueSize;this._weightPrev=q/(J-W),this._weightNext=q/(Y-Q),this._offsetPrev=K*G,this._offsetNext=X*G}interpolate_($,J,Q,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,Y=$*W,q=Y-W,G=this._offsetPrev,H=this._offsetNext,U=this._weightPrev,F=this._weightNext,V=(Q-J)/(Z-J),N=V*V,z=N*V,D=-U*z+2*U*N-U*V,M=(1+U)*z+(-1.5-2*U)*N+(-0.5+U)*V+1,R=(-1-F)*z+(1.5+F)*N+0.5*V,O=F*z-F*N;for(let w=0;w!==W;++w)K[w]=D*X[G+w]+M*X[q+w]+R*X[Y+w]+O*X[H+w];return K}}class kQ extends s8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,Y=$*W,q=Y-W,G=(Q-J)/(Z-J),H=1-G;for(let U=0;U!==W;++U)K[U]=X[q+U]*H+X[Y+U]*G;return K}}class AQ extends s8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($){return this.copySampleValue_($-1)}}class T5{constructor($,J,Q,Z){if($===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(J===void 0||J.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+$);this.name=$,this.times=n4(J,this.TimeBufferType),this.values=n4(Q,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON($){let J=$.constructor,Q;if(J.toJSON!==this.toJSON)Q=J.toJSON($);else{Q={name:$.name,times:n4($.times,Array),values:n4($.values,Array)};let Z=$.getInterpolation();if(Z!==$.DefaultInterpolation)Q.interpolation=Z}return Q.type=$.ValueTypeName,Q}InterpolantFactoryMethodDiscrete($){return new AQ(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodLinear($){return new kQ(this.times,this.values,this.getValueSize(),$)}InterpolantFactoryMethodSmooth($){return new LQ(this.times,this.values,this.getValueSize(),$)}setInterpolation($){let J;switch($){case 2300:J=this.InterpolantFactoryMethodDiscrete;break;case 2301:J=this.InterpolantFactoryMethodLinear;break;case 2302:J=this.InterpolantFactoryMethodSmooth;break}if(J===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if($!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=J,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift($){if($!==0){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]+=$}return this}scale($){if($!==1){let J=this.times;for(let Q=0,Z=J.length;Q!==Z;++Q)J[Q]*=$}return this}trim($,J){let Q=this.times,Z=Q.length,K=0,X=Z-1;while(K!==Z&&Q[K]<$)++K;while(X!==-1&&Q[X]>J)--X;if(++X,K!==0||X!==Z){if(K>=X)X=Math.max(X,1),K=X-1;let W=this.getValueSize();this.times=Q.slice(K,X),this.values=this.values.slice(K*W,X*W)}return this}validate(){let $=!0,J=this.getValueSize();if(J-Math.floor(J)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),$=!1;let Q=this.times,Z=this.values,K=Q.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),$=!1;let X=null;for(let W=0;W!==K;W++){let Y=Q[W];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,W,Y),$=!1;break}if(X!==null&&X>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,W,Y,X),$=!1;break}X=Y}if(Z!==void 0){if(Aq(Z))for(let W=0,Y=Z.length;W!==Y;++W){let q=Z[W];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,W,q),$=!1;break}}}return $}optimize(){let $=this.times.slice(),J=this.values.slice(),Q=this.getValueSize(),Z=this.getInterpolation()===2302,K=$.length-1,X=1;for(let W=1;W<K;++W){let Y=!1,q=$[W],G=$[W+1];if(q!==G&&(W!==1||q!==$[0]))if(!Z){let H=W*Q,U=H-Q,F=H+Q;for(let V=0;V!==Q;++V){let N=J[H+V];if(N!==J[U+V]||N!==J[F+V]){Y=!0;break}}}else Y=!0;if(Y){if(W!==X){$[X]=$[W];let H=W*Q,U=X*Q;for(let F=0;F!==Q;++F)J[U+F]=J[H+F]}++X}}if(K>0){$[X]=$[K];for(let W=K*Q,Y=X*Q,q=0;q!==Q;++q)J[Y+q]=J[W+q];++X}if(X!==$.length)this.times=$.slice(0,X),this.values=J.slice(0,X*Q);else this.times=$,this.values=J;return this}clone(){let $=this.times.slice(),J=this.values.slice(),Z=new this.constructor(this.name,$,J);return Z.createInterpolant=this.createInterpolant,Z}}T5.prototype.TimeBufferType=Float32Array;T5.prototype.ValueBufferType=Float32Array;T5.prototype.DefaultInterpolation=2301;class W8 extends T5{constructor($,J,Q){super($,J,Q)}}W8.prototype.ValueTypeName="bool";W8.prototype.ValueBufferType=Array;W8.prototype.DefaultInterpolation=2300;W8.prototype.InterpolantFactoryMethodLinear=void 0;W8.prototype.InterpolantFactoryMethodSmooth=void 0;class TQ extends T5{}TQ.prototype.ValueTypeName="color";class PQ extends T5{}PQ.prototype.ValueTypeName="number";class IQ extends s8{constructor($,J,Q,Z){super($,J,Q,Z)}interpolate_($,J,Q,Z){let K=this.resultBuffer,X=this.sampleValues,W=this.valueSize,Y=(Q-J)/(Z-J),q=$*W;for(let G=q+W;q!==G;q+=4)k5.slerpFlat(K,0,X,q-W,X,q,Y);return K}}class i9 extends T5{InterpolantFactoryMethodLinear($){return new IQ(this.times,this.values,this.getValueSize(),$)}}i9.prototype.ValueTypeName="quaternion";i9.prototype.InterpolantFactoryMethodSmooth=void 0;class Y8 extends T5{constructor($,J,Q){super($,J,Q)}}Y8.prototype.ValueTypeName="string";Y8.prototype.ValueBufferType=Array;Y8.prototype.DefaultInterpolation=2300;Y8.prototype.InterpolantFactoryMethodLinear=void 0;Y8.prototype.InterpolantFactoryMethodSmooth=void 0;class SQ extends T5{}SQ.prototype.ValueTypeName="vector";var A2={enabled:!1,files:{},add:function($,J){if(this.enabled===!1)return;this.files[$]=J},get:function($){if(this.enabled===!1)return;return this.files[$]},remove:function($){delete this.files[$]},clear:function(){this.files={}}};class xQ{constructor($,J,Q){let Z=this,K=!1,X=0,W=0,Y=void 0,q=[];this.onStart=void 0,this.onLoad=$,this.onProgress=J,this.onError=Q,this.itemStart=function(G){if(W++,K===!1){if(Z.onStart!==void 0)Z.onStart(G,X,W)}K=!0},this.itemEnd=function(G){if(X++,Z.onProgress!==void 0)Z.onProgress(G,X,W);if(X===W){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(G){if(Z.onError!==void 0)Z.onError(G)},this.resolveURL=function(G){if(Y)return Y(G);return G},this.setURLModifier=function(G){return Y=G,this},this.addHandler=function(G,H){return q.push(G,H),this},this.removeHandler=function(G){let H=q.indexOf(G);if(H!==-1)q.splice(H,2);return this},this.getHandler=function(G){for(let H=0,U=q.length;H<U;H+=2){let F=q[H],V=q[H+1];if(F.global)F.lastIndex=0;if(F.test(G))return V}return null}}}var Tq=new xQ;class H7{constructor($){this.manager=$!==void 0?$:Tq,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync($,J){let Q=this;return new Promise(function(Z,K){Q.load($,Z,J,K)})}parse(){}setCrossOrigin($){return this.crossOrigin=$,this}setWithCredentials($){return this.withCredentials=$,this}setPath($){return this.path=$,this}setResourcePath($){return this.resourcePath=$,this}setRequestHeader($){return this.requestHeader=$,this}}H7.DEFAULT_MATERIAL_NAME="__DEFAULT";class yQ extends H7{constructor($){super($)}load($,J,Q,Z){if(this.path!==void 0)$=this.path+$;$=this.manager.resolveURL($);let K=this,X=A2.get($);if(X!==void 0)return K.manager.itemStart($),setTimeout(function(){if(J)J(X);K.manager.itemEnd($)},0),X;let W=b8("img");function Y(){if(G(),A2.add($,this),J)J(this);K.manager.itemEnd($)}function q(H){if(G(),Z)Z(H);K.manager.itemError($),K.manager.itemEnd($)}function G(){W.removeEventListener("load",Y,!1),W.removeEventListener("error",q,!1)}if(W.addEventListener("load",Y,!1),W.addEventListener("error",q,!1),$.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)W.crossOrigin=this.crossOrigin}return K.manager.itemStart($),W.src=$,W}}class o9 extends H7{constructor($){super($)}load($,J,Q,Z){let K=new j1,X=new yQ(this.manager);return X.setCrossOrigin(this.crossOrigin),X.setPath(this.path),X.load($,function(W){if(K.image=W,K.needsUpdate=!0,J!==void 0)J(K)},Q,Z),K}}class U7 extends E1{constructor($,J=1){super();this.isLight=!0,this.type="Light",this.color=new V0($),this.intensity=J}dispose(){}copy($,J){return super.copy($,J),this.color.copy($.color),this.intensity=$.intensity,this}toJSON($){let J=super.toJSON($);if(J.object.color=this.color.getHex(),J.object.intensity=this.intensity,this.groundColor!==void 0)J.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)J.object.distance=this.distance;if(this.angle!==void 0)J.object.angle=this.angle;if(this.decay!==void 0)J.object.decay=this.decay;if(this.penumbra!==void 0)J.object.penumbra=this.penumbra;if(this.shadow!==void 0)J.object.shadow=this.shadow.toJSON();if(this.target!==void 0)J.object.target=this.target.uuid;return J}}class s9 extends U7{constructor($,J,Q){super($,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(E1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V0(J)}copy($,J){return super.copy($,J),this.groundColor.copy($.groundColor),this}}var w9=new i0,T2=new C,P2=new C;class a9{constructor($){this.camera=$,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new s(512,512),this.map=null,this.mapPass=null,this.matrix=new i0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $7,this._frameExtents=new s(1,1),this._viewportCount=1,this._viewports=[new J1(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices($){let J=this.camera,Q=this.matrix;T2.setFromMatrixPosition($.matrixWorld),J.position.copy(T2),P2.setFromMatrixPosition($.target.matrixWorld),J.lookAt(P2),J.updateMatrixWorld(),w9.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),this._frustum.setFromProjectionMatrix(w9),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(w9)}getViewport($){return this._viewports[$]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy($){return this.camera=$.camera.clone(),this.intensity=$.intensity,this.bias=$.bias,this.radius=$.radius,this.mapSize.copy($.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let $={};if(this.intensity!==1)$.intensity=this.intensity;if(this.bias!==0)$.bias=this.bias;if(this.normalBias!==0)$.normalBias=this.normalBias;if(this.radius!==1)$.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)$.mapSize=this.mapSize.toArray();return $.camera=this.camera.toJSON(!1).object,delete $.camera.matrix,$}}var I2=new i0,A8=new C,E9=new C;class hQ extends a9{constructor(){super(new h1(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new s(4,2),this._viewportCount=6,this._viewports=[new J1(2,1,1,1),new J1(0,1,1,1),new J1(3,1,1,1),new J1(1,1,1,1),new J1(3,0,1,1),new J1(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices($,J=0){let Q=this.camera,Z=this.matrix,K=$.distance||Q.far;if(K!==Q.far)Q.far=K,Q.updateProjectionMatrix();A8.setFromMatrixPosition($.matrixWorld),Q.position.copy(A8),E9.copy(Q.position),E9.add(this._cubeDirections[J]),Q.up.copy(this._cubeUps[J]),Q.lookAt(E9),Q.updateMatrixWorld(),Z.makeTranslation(-A8.x,-A8.y,-A8.z),I2.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(I2)}}class A6 extends U7{constructor($,J,Q=0,Z=2){super($,J);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=Z,this.shadow=new hQ}get power(){return this.intensity*4*Math.PI}set power($){this.intensity=$/(4*Math.PI)}dispose(){this.shadow.dispose()}copy($,J){return super.copy($,J),this.distance=$.distance,this.decay=$.decay,this.shadow=$.shadow.clone(),this}}class jQ extends a9{constructor(){super(new u8(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class r9 extends U7{constructor($,J){super($,J);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(E1.DEFAULT_UP),this.updateMatrix(),this.target=new E1,this.shadow=new jQ}dispose(){this.shadow.dispose()}copy($){return super.copy($),this.target=$.target.clone(),this.shadow=$.shadow.clone(),this}}class t9 extends G1{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy($){return super.copy($),this.instanceCount=$.instanceCount,this}toJSON(){let $=super.toJSON();return $.instanceCount=this.instanceCount,$.isInstancedBufferGeometry=!0,$}}class a8{constructor($=!0){this.autoStart=$,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=S2(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let $=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let J=S2();$=(J-this.oldTime)/1000,this.oldTime=J,this.elapsedTime+=$}return $}}function S2(){return performance.now()}var e9="\\[\\]\\.:\\/",Pq=new RegExp("["+e9+"]","g"),$$="[^"+e9+"]",Iq="[^"+e9.replace("\\.","")+"]",Sq=/((?:WC+[\/:])*)/.source.replace("WC",$$),xq=/(WCOD+)?/.source.replace("WCOD",Iq),yq=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$$),hq=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$$),jq=new RegExp("^"+Sq+xq+yq+hq+"$"),fq=["material","materials","bones","map"];class fQ{constructor($,J,Q){let Z=Q||H1.parseTrackName(J);this._targetGroup=$,this._bindings=$.subscribe_(J,Z)}getValue($,J){this.bind();let Q=this._targetGroup.nCachedObjects_,Z=this._bindings[Q];if(Z!==void 0)Z.getValue($,J)}setValue($,J){let Q=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=Q.length;Z!==K;++Z)Q[Z].setValue($,J)}bind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].bind()}unbind(){let $=this._bindings;for(let J=this._targetGroup.nCachedObjects_,Q=$.length;J!==Q;++J)$[J].unbind()}}class H1{constructor($,J,Q){this.path=J,this.parsedPath=Q||H1.parseTrackName(J),this.node=H1.findNode($,this.parsedPath.nodeName),this.rootNode=$,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create($,J,Q){if(!($&&$.isAnimationObjectGroup))return new H1($,J,Q);else return new H1.Composite($,J,Q)}static sanitizeNodeName($){return $.replace(/\s/g,"_").replace(Pq,"")}static parseTrackName($){let J=jq.exec($);if(J===null)throw Error("PropertyBinding: Cannot parse trackName: "+$);let Q={nodeName:J[2],objectName:J[3],objectIndex:J[4],propertyName:J[5],propertyIndex:J[6]},Z=Q.nodeName&&Q.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=Q.nodeName.substring(Z+1);if(fq.indexOf(K)!==-1)Q.nodeName=Q.nodeName.substring(0,Z),Q.objectName=K}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+$);return Q}static findNode($,J){if(J===void 0||J===""||J==="."||J===-1||J===$.name||J===$.uuid)return $;if($.skeleton){let Q=$.skeleton.getBoneByName(J);if(Q!==void 0)return Q}if($.children){let Q=function(K){for(let X=0;X<K.length;X++){let W=K[X];if(W.name===J||W.uuid===J)return W;let Y=Q(W.children);if(Y)return Y}return null},Z=Q($.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct($,J){$[J]=this.targetObject[this.propertyName]}_getValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)$[J++]=Q[Z]}_getValue_arrayElement($,J){$[J]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray($,J){this.resolvedProperty.toArray($,J)}_setValue_direct($,J){this.targetObject[this.propertyName]=$[J]}_setValue_direct_setNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate($,J){this.targetObject[this.propertyName]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]=$[J++]}_setValue_array_setNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]=$[J++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate($,J){let Q=this.resolvedProperty;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]=$[J++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement($,J){this.resolvedProperty[this.propertyIndex]=$[J]}_setValue_arrayElement_setNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty[this.propertyIndex]=$[J],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray($,J){this.resolvedProperty.fromArray($,J)}_setValue_fromArray_setNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate($,J){this.resolvedProperty.fromArray($,J),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound($,J){this.bind(),this.getValue($,J)}_setValue_unbound($,J){this.bind(),this.setValue($,J)}bind(){let $=this.node,J=this.parsedPath,Q=J.objectName,Z=J.propertyName,K=J.propertyIndex;if(!$)$=H1.findNode(this.rootNode,J.nodeName),this.node=$;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!$){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let q=J.objectIndex;switch(Q){case"materials":if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}$=$.material.materials;break;case"bones":if(!$.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}$=$.skeleton.bones;for(let G=0;G<$.length;G++)if($[G].name===q){q=G;break}break;case"map":if("map"in $){$=$.map;break}if(!$.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!$.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}$=$.material.map;break;default:if($[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}$=$[Q]}if(q!==void 0){if($[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,$);return}$=$[q]}}let X=$[Z];if(X===void 0){let q=J.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+Z+" but it wasn't found.",$);return}let W=this.Versioning.None;if(this.targetObject=$,$.needsUpdate!==void 0)W=this.Versioning.NeedsUpdate;else if($.matrixWorldNeedsUpdate!==void 0)W=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!$.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!$.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if($.morphTargetDictionary[K]!==void 0)K=$.morphTargetDictionary[K]}Y=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=K}else if(X.fromArray!==void 0&&X.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))Y=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}H1.Composite=fQ;H1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};H1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};H1.prototype.GetterByBindingType=[H1.prototype._getValue_direct,H1.prototype._getValue_array,H1.prototype._getValue_arrayElement,H1.prototype._getValue_toArray];H1.prototype.SetterByBindingTypeAndVersioning=[[H1.prototype._setValue_direct,H1.prototype._setValue_direct_setNeedsUpdate,H1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[H1.prototype._setValue_array,H1.prototype._setValue_array_setNeedsUpdate,H1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[H1.prototype._setValue_arrayElement,H1.prototype._setValue_arrayElement_setNeedsUpdate,H1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[H1.prototype._setValue_fromArray,H1.prototype._setValue_fromArray_setNeedsUpdate,H1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $U=new Float32Array(1);class Y6{constructor($=1,J=0,Q=0){return this.radius=$,this.phi=J,this.theta=Q,this}set($,J,Q){return this.radius=$,this.phi=J,this.theta=Q,this}copy($){return this.radius=$.radius,this.phi=$.phi,this.theta=$.theta,this}makeSafe(){return this.phi=Math.max(0.000001,Math.min(Math.PI-0.000001,this.phi)),this}setFromVector3($){return this.setFromCartesianCoords($.x,$.y,$.z)}setFromCartesianCoords($,J,Q){if(this.radius=Math.sqrt($*$+J*J+Q*Q),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2($,Q),this.phi=Math.acos(L1(J/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class J$ extends X6{constructor($,J=null){super();this.object=$,this.domElement=J,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var bQ={type:"change"},Z$={type:"start"},pQ={type:"end"},F7=new Q8,vQ=new q5,bq=Math.cos(70*a0.DEG2RAD),T1=new C,a1=2*Math.PI,F1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Q$=0.000001;class K$ extends J${constructor($,J=null){super($,J);if(this.state=F1.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_6.ROTATE,MIDDLE:_6.DOLLY,RIGHT:_6.PAN},this.touches={ONE:C6.ROTATE,TWO:C6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new k5,this._lastTargetPosition=new C,this._quat=new k5().setFromUnitVectors($.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Y6,this._sphericalDelta=new Y6,this._scale=1,this._panOffset=new C,this._rotateStart=new s,this._rotateEnd=new s,this._rotateDelta=new s,this._panStart=new s,this._panEnd=new s,this._panDelta=new s,this._dollyStart=new s,this._dollyEnd=new s,this._dollyDelta=new s,this._dollyDirection=new C,this._mouse=new s,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pq.bind(this),this._onPointerDown=vq.bind(this),this._onPointerUp=gq.bind(this),this._onContextMenu=iq.bind(this),this._onMouseWheel=uq.bind(this),this._onKeyDown=dq.bind(this),this._onTouchStart=cq.bind(this),this._onTouchMove=nq.bind(this),this._onMouseDown=mq.bind(this),this._onMouseMove=lq.bind(this),this._interceptControlDown=oq.bind(this),this._interceptControlUp=sq.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bQ),this.update(),this.state=F1.NONE}update($=null){let J=this.object.position;if(T1.copy(J).sub(this.target),T1.applyQuaternion(this._quat),this._spherical.setFromVector3(T1),this.autoRotate&&this.state===F1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(Z)){if(Q<-Math.PI)Q+=a1;else if(Q>Math.PI)Q-=a1;if(Z<-Math.PI)Z+=a1;else if(Z>Math.PI)Z-=a1;if(Q<=Z)this._spherical.theta=Math.max(Q,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+Z)/2?Math.max(Q,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=X!=this._spherical.radius}if(T1.setFromSpherical(this._spherical),T1.applyQuaternion(this._quatInverse),J.copy(this.target).add(T1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let W=T1.length();X=this._clampDistance(W*this._scale);let Y=W-X;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),K=!!Y}else if(this.object.isOrthographicCamera){let W=new C(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=Y!==this.object.zoom;let q=new C(this._mouse.x,this._mouse.y,0);q.unproject(this.object),this.object.position.sub(q).add(W),this.object.updateMatrixWorld(),X=T1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(F7.origin.copy(this.object.position),F7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(F7.direction))<bq)this.object.lookAt(this.target);else vQ.setFromNormalAndCoplanarPoint(this.object.up,this.target),F7.intersectPlane(vQ,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>Q$||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Q$||this._lastTargetPosition.distanceToSquared(this.target)>Q$)return this.dispatchEvent(bQ),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return a1/60*this.autoRotateSpeed*$;else return a1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){T1.setFromMatrixColumn(J,0),T1.multiplyScalar(-$),this._panOffset.add(T1)}_panUp($,J){if(this.screenSpacePanning===!0)T1.setFromMatrixColumn(J,1);else T1.setFromMatrixColumn(J,0),T1.crossVectors(this.object.up,T1);T1.multiplyScalar($),this._panOffset.add(T1)}_pan($,J){let Q=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;T1.copy(Z).sub(this.target);let K=T1.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*K/Q.clientHeight,this.object.matrix),this._panUp(2*J*K/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),Z=$-Q.left,K=J-Q.top,X=Q.width,W=Q.height;this._mouse.x=Z/X*2-1,this._mouse.y=-(K/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(a1*this._rotateDelta.x/J.clientHeight),this._rotateUp(a1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(a1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-a1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(a1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-a1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._rotateStart.set(Q,Z)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panStart.set(Q,Z)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,K=Math.sqrt(Q*Q+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),Z=0.5*($.pageX+Q.x),K=0.5*($.pageY+Q.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(a1*this._rotateDelta.x/J.clientHeight),this._rotateUp(a1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),Z=0.5*($.pageY+J.y);this._panEnd.set(Q,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,Z=$.pageY-J.y,K=Math.sqrt(Q*Q+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,W=($.pageY+J.y)*0.5;this._updateZoomParameters(X,W)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new s,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function vq($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function pq($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function gq($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pQ),this.state=F1.NONE;break;case 1:let J=this._pointers[0],Q=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Q.x,pageY:Q.y});break}}function mq($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case _6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=F1.DOLLY;break;case _6.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=F1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=F1.ROTATE}break;case _6.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=F1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=F1.PAN}break;default:this.state=F1.NONE}if(this.state!==F1.NONE)this.dispatchEvent(Z$)}function lq($){switch(this.state){case F1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case F1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case F1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function uq($){if(this.enabled===!1||this.enableZoom===!1||this.state!==F1.NONE)return;$.preventDefault(),this.dispatchEvent(Z$),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(pQ)}function dq($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function cq($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case C6.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=F1.TOUCH_ROTATE;break;case C6.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=F1.TOUCH_PAN;break;default:this.state=F1.NONE}break;case 2:switch(this.touches.TWO){case C6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=F1.TOUCH_DOLLY_PAN;break;case C6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=F1.TOUCH_DOLLY_ROTATE;break;default:this.state=F1.NONE}break;default:this.state=F1.NONE}if(this.state!==F1.NONE)this.dispatchEvent(Z$)}function nq($){switch(this._trackPointer($),this.state){case F1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case F1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case F1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case F1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=F1.NONE}}function iq($){if(this.enabled===!1)return;$.preventDefault()}function oq($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function sq($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var D7=["drone","free","site","far","bird"],aq={site:{label:"Site",offset:[40,9,-22],frame:150},far:{label:"Far",offset:[-320,4,260],frame:120}},rq=new Y6(110,a0.degToRad(97),Math.PI/4),V7={theta:Math.atan2(-380,300),distance:484,height:22,zoom:1};function gQ($){let J=$.deltaY*($.deltaMode===1?16:$.deltaMode===2?400:1);return Math.exp(a0.clamp(J,-150,150)*0.0013)}var mQ=($,J,Q)=>$+(J-$)*(1-Math.exp(-Q*12));class X${camera;canvas;keys;subject;help;siteCameras;mode="drone";swarmShot=!1;controls;orbitOffset=new C().setFromSpherical(rq);orbitLast=new C;lastUserMove=0;fly={yaw:0,pitch:0,velocity:new C,speed:60,drag:null};swarm={...V7,drag:null};swarmZoom=V7.zoom;swarmTarget=new C;swarmSpread=200;tmp=new C;buttons;aim=new C;birdSpot=new C;zoom={site:1,far:1,bird:1};zoomGoal={site:1,far:1,bird:1};auto=null;lastVehicle=new C;push=1;spot=null;beforeSpot="wide";aerialBearing=0;constructor($,J,Q,Z,K,X=aq){this.camera=$;this.canvas=J;this.keys=Q;this.subject=Z;this.help=K;this.siteCameras=X;let W=new K$($,J);W.enabled=!1,W.enableDamping=!0,W.dampingFactor=0.08,W.enablePan=!1,W.rotateSpeed=0.45,W.zoomSpeed=0.7,W.minDistance=25,W.maxDistance=1500,W.minPolarAngle=a0.degToRad(68),W.maxPolarAngle=a0.degToRad(104),W.addEventListener("start",()=>{this.lastUserMove=performance.now()}),W.addEventListener("end",()=>{this.lastUserMove=performance.now()}),this.controls=W,this.buttons=Array.from(document.querySelectorAll("[data-cam]"));for(let Y of this.buttons){Y.onclick=()=>this.set(Y.dataset.cam??"drone");let q=D7.indexOf(Y.dataset.cam)+1;if(q>0&&!Y.querySelector(".key"))Y.insertAdjacentHTML("afterbegin",`<span class="key">${q}</span>`)}this.wireFly(),this.wireSwarm(),this.wireSite()}setAutoCut($){if($)this.auto={shot:"swarm",since:performance.now(),phase:"falling",landedAt:0,still:0,turn:0,saved:{swarmShot:this.swarmShot,orbit:this.orbitOffset.clone()}},this.subject.vehicle(this.lastVehicle),this.cut("swarm");else if(this.auto){let{saved:J}=this.auto;this.auto=null,this.push=1,this.swarmShot=J.swarmShot,this.orbitOffset.copy(J.orbit),this.set(this.mode==="free"?"free":"drone",!0)}}cut($){let J=this.auto;if(!J)return;if(J.shot=$,J.since=performance.now(),J.turn+=1,$==="swarm"||$==="chase"){if(this.swarmShot=$==="swarm",$==="chase"){let Q=J.phase==="landed";this.orbitOffset.setFromSpherical(new Y6(Q?120:160,a0.degToRad(Q?78:97),Math.PI/4+J.turn*1.9)),this.lastUserMove=0}this.set("drone",!0)}else{if($==="aerial")this.aerialBearing=Math.atan2(260,-320)+(J.turn%2?0.9:-0.6);if($==="spot")this.aim.copy(this.spotAim());this.set($==="wide"?"far":$==="aerial"?"bird":$==="deck"?"site":$==="spot"?"fixed":$)}}holdShot($){let J=this.auto;if(!J||$===this.spot)return;if($){if(!this.spot)this.beforeSpot=J.shot;this.spot=$,this.cut("spot")}else this.spot=null,this.cut(this.beforeSpot==="spot"?"wide":this.beforeSpot)}spotAim(){let $=this.subject.vehicle(new C);return $.y+=this.spot?.aimUp??0,$}updateAutoCut($){let J=this.auto;if(!J||J.shot==="spot")return;let Q=performance.now(),Z=Q-J.since,K=this.subject.vehicle(this.tmp),X=$>0?K.distanceTo(this.lastVehicle)/$:0;this.lastVehicle.copy(K);let W=K.y-this.subject.site(new C).y;if(this.push=1.1-0.18*Math.min(Z/7000,1),J.still=X<0.8&&W<120?J.still+$:0,J.phase!=="landed"&&J.still>0.6)J.phase="landed",J.landedAt=Q;if(J.phase==="falling"){if(W<260)return J.phase="final",this.cut("aerial");if(J.shot==="swarm"&&(W<1150&&Z>2500||Z>6000))return this.cut("chase");if(J.shot==="chase"&&Z>3800&&W<700)this.cut("wide");return}if(J.phase==="final"){if(Z>14000)J.phase="landed";return}if(J.landedAt&&Q-J.landedAt<3500)return;let Y=["deck","chase","wide","aerial","bird"];if(J.shot==="aerial"&&J.turn<=5)return this.cut("deck");if(Z>(J.shot==="deck"||J.shot==="chase"?4500:5500)){let q=Y.indexOf(J.shot);this.cut(Y[(q+1)%Y.length]??"wide")}}label($){if($==="site"||$==="far")return this.siteCameras[$].label;return{drone:"Drone",free:"Free",bird:"Bird's-eye",fixed:"Fixed"}[$]}setSwarmShot($){this.swarmShot=$,this.set(this.mode,!0)}set($,J=!1){let Q=!J&&this.mode==="drone";this.mode=$;let Z=$==="drone"&&!this.swarmShot;if(this.controls.enabled=Z,$==="free")this.enterFly();if($==="site"||$==="far"||$==="bird")this.subject.vehicle(this.aim),this.birdSpot.copy(this.aim);let K=$==="drone"&&this.swarmShot?"swarm":$==="fixed"?"drone":$;if(this.help.show(K,this.label($),D7.map((X)=>this.label(X))),Z&&(!Q||J)){let X=this.subject.vehicle(new C);this.orbitLast.copy(X),this.controls.target.copy(X),this.camera.position.copy(X).add(this.orbitOffset),this.controls.update()}for(let X of this.buttons)X.classList.toggle("on",X.dataset.cam===$)}pose($,J,Q=50){this.mode="fixed",this.camera.position.set(...$),this.camera.lookAt(new C(...J)),this.camera.fov=Q}headingDegrees(){let $=this.camera.getWorldDirection(this.tmp);if(Math.hypot($.x,$.z)<=0.05)return null;return a0.radToDeg(Math.atan2(-$.z,$.x))}distanceToVehicle(){return this.camera.position.distanceTo(this.subject.vehicle(this.tmp))}enterFly(){let $=new Z5().setFromQuaternion(this.camera.quaternion,"YXZ");this.fly.yaw=$.y,this.fly.pitch=$.x,this.fly.velocity.set(0,0,0)}faceVehicle(){let $=this.subject.vehicle(new C).sub(this.camera.position).normalize();this.fly.yaw=Math.atan2(-$.x,-$.z),this.fly.pitch=Math.asin(a0.clamp($.y,-1,1))}wireFly(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(this.mode!=="free"||J.button!==0)return;this.fly.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.fly.drag;if(!Q)return;this.fly.yaw-=(J.clientX-Q.x)*0.0028,this.fly.pitch=a0.clamp(this.fly.pitch-(J.clientY-Q.y)*0.0028,-1.5,1.5),this.fly.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{this.fly.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(this.mode!=="free")return;J.preventDefault(),this.fly.speed=a0.clamp(this.fly.speed*(J.deltaY<0?1.25:0.8),5,1500),this.help.note(`Flying speed ${Math.round(this.fly.speed)} m/s`)},{passive:!1})}updateFly($){let{camera:J,keys:Q,fly:Z}=this;J.quaternion.setFromEuler(new Z5(Z.pitch,Z.yaw,0,"YXZ"));let K=new C(0,0,-1).applyQuaternion(J.quaternion),X=new C(1,0,0).applyQuaternion(J.quaternion),W=new C().addScaledVector(K,Q.pair("KeyW","KeyS")).addScaledVector(X,Q.pair("KeyD","KeyA")).addScaledVector(new C(0,1,0),Q.pair("KeyE","KeyQ"));if(W.lengthSq()>0)W.normalize().multiplyScalar(Z.speed*(Q.shift()?4:1));if(Z.velocity.lerp(W,1-Math.exp(-$*6)),J.position.addScaledVector(Z.velocity,$),J.position.y<2)J.position.y=2;J.fov=50}get swarmActive(){return this.swarmShot&&this.mode==="drone"}clampSwarm(){let $=this.swarm;$.distance=a0.clamp($.distance,140,1600),$.height=a0.clamp($.height,4,600),$.zoom=a0.clamp($.zoom,0.45,2.5)}wireSwarm(){let $=this.canvas;$.addEventListener("pointerdown",(J)=>{if(!this.swarmActive||J.button!==0)return;this.swarm.drag={x:J.clientX,y:J.clientY},$.setPointerCapture(J.pointerId),$.style.cursor="grabbing"}),$.addEventListener("pointermove",(J)=>{let Q=this.swarm.drag;if(!Q)return;this.swarm.theta-=(J.clientX-Q.x)*0.004,this.swarm.height*=Math.exp((J.clientY-Q.y)*0.006),this.clampSwarm(),this.swarm.drag={x:J.clientX,y:J.clientY}}),$.addEventListener("pointerup",()=>{if(!this.swarm.drag)return;this.swarm.drag=null,$.style.cursor=""}),$.addEventListener("wheel",(J)=>{if(!this.swarmActive)return;J.preventDefault(),this.swarmZoom=a0.clamp(this.swarmZoom*gQ(J),0.45,2.5)},{passive:!1}),$.addEventListener("dblclick",()=>{if(!this.swarmActive)return;Object.assign(this.swarm,V7),this.swarmZoom=V7.zoom,this.help.note("Camera back to the default shot")})}updateSwarm($){let{camera:J,keys:Q,swarm:Z}=this,K=[this.subject.vehicle(new C),...this.subject.swarm()],X=K.reduce((H,U)=>H.add(U),new C).multiplyScalar(1/K.length),W=Math.max(...K.map((H)=>H.distanceTo(X)),40);this.swarmTarget.lerp(X,1-Math.exp(-$*3)),this.swarmSpread+=(W-this.swarmSpread)*(1-Math.exp(-$*2)),Z.theta+=Q.pair("KeyA","KeyD")*0.6*$,Z.height*=Math.exp(Q.pair("KeyE","KeyQ")*1.2*$),Z.distance*=Math.exp(Q.pair("KeyS","KeyW")*1*$),this.clampSwarm();let q=this.subject.site(new C).add(new C(Math.sin(Z.theta)*Z.distance,Z.height,Math.cos(Z.theta)*Z.distance));J.position.copy(q),J.lookAt(this.swarmTarget),J.fov=a0.clamp(a0.radToDeg(2*Math.atan((this.swarmSpread+70)*Z.zoom/q.distanceTo(this.swarmTarget))),3,70);let G=this.subject.shake();if(G>0.01)J.position.add(new C((Math.random()-0.5)*G,(Math.random()-0.5)*G,0))}wireSite(){this.canvas.addEventListener("wheel",($)=>{let J=this.mode;if(J!=="site"&&J!=="far"&&J!=="bird")return;$.preventDefault(),this.zoomGoal[J]=a0.clamp(this.zoomGoal[J]*gQ($),0.25,4)},{passive:!1})}updateSite($,J,Q){let{camera:Z}=this;Z.position.copy(this.subject.site(this.tmp)).add(new C(...J.offset));let K=this.auto?.shot==="wide",X=this.subject.vehicle(new C),W=this.subject.site(new C),Y=K?X.clone().lerp(W,0.35):X;this.aim.lerp(Y,1-Math.exp(-$*2.5)),Z.lookAt(this.aim);let q=Math.max(Z.position.distanceTo(this.aim),1),G=(K?Math.max(X.distanceTo(W)*1.5+160,280):J.frame)*Q*this.push;Z.fov=a0.clamp(a0.radToDeg(2*Math.atan(G/2/q)),4,70),this.addShake()}updateBird($){if(this.auto?.shot==="aerial")return this.updateAerial($);let{camera:J}=this,Q=this.subject.site(new C),Z=this.subject.vehicle(this.tmp),K=new C(Q.x+0.35*(Z.x-Q.x),Q.y,Q.z+0.35*(Z.z-Q.z));this.aim.lerp(K,1-Math.exp(-$*2));let X=Math.max(Z.y-Q.y+250,420)*this.zoom.bird,W=new C(this.aim.x,Q.y+X,this.aim.z+0.12*X);this.birdSpot.lerp(W,1-Math.exp(-$*1.5)),J.position.copy(this.birdSpot),J.lookAt(this.aim);let Y=Math.hypot(Z.x-Q.x,Z.z-Q.z),q=(Math.max(Y,70)+60)*this.push*(this.auto?1.8:1);J.fov=a0.clamp(a0.radToDeg(2*Math.atan(q/J.position.distanceTo(this.aim))),10,75),this.addShake()}updateAerial($){let{camera:J}=this,Q=this.subject.site(new C),Z=this.subject.vehicle(new C);this.aerialBearing+=0.025*$;let K=Q.clone().lerp(Z,0.4);this.aim.lerp(K,1-Math.exp(-$*2)),J.position.set(Q.x+Math.cos(this.aerialBearing)*760,Q.y+430,Q.z+Math.sin(this.aerialBearing)*760),J.lookAt(this.aim);let X=Math.max(Z.distanceTo(Q)*1.3,240)*this.push;J.fov=a0.clamp(a0.radToDeg(2*Math.atan(X/J.position.distanceTo(this.aim))),8,60)}addShake(){let $=this.subject.shake();if($>0.01)this.camera.position.add(new C((Math.random()-0.5)*$,(Math.random()-0.5)*$,0))}updateDrone($){let{camera:J,keys:Q,controls:Z}=this,K=this.subject.vehicle(this.tmp);J.position.add(K.clone().sub(this.orbitLast)),this.orbitLast.copy(K);let X=Q.pair("KeyA","KeyD")*1.1*$,W=Q.pair("KeyE","KeyQ")*0.7*$,Y=Q.pair("KeyS","KeyW")*1.3*$;if(X||W||Y){let G=new Y6().setFromVector3(J.position.clone().sub(K));G.theta+=X,G.phi=a0.clamp(G.phi-W,Z.minPolarAngle,Z.maxPolarAngle),G.radius=a0.clamp(G.radius*Math.exp(Y),Z.minDistance,Z.maxDistance),J.position.copy(K).add(new C().setFromSpherical(G)),this.lastUserMove=performance.now()}Z.target.copy(K),Z.autoRotate=performance.now()-this.lastUserMove>6000,Z.autoRotateSpeed=0.5,Z.update($);let q=this.subject.floor();if(J.position.y<q)J.position.y=q;this.orbitOffset.copy(J.position).sub(K),J.fov=45}updateSpot($,J){let{camera:Q}=this,Z=this.auto?(performance.now()-this.auto.since)/1000:0,K=this.subject.site(new C),X=new C(...J.offset).applyAxisAngle(new C(0,1,0),0.015*Z);Q.position.copy(K).add(X),this.aim.lerp(this.spotAim(),1-Math.exp(-$*3)),Q.lookAt(this.aim);let W=1.05-0.15*Math.min(Z/5,1),Y=J.frame*W;Q.fov=J.fov?J.fov*W:a0.clamp(a0.radToDeg(2*Math.atan(Y/2/Q.position.distanceTo(this.aim))),4,70),this.addShake()}update($){this.updateAutoCut($);for(let Q of["site","far","bird"])this.zoom[Q]=mQ(this.zoom[Q],this.zoomGoal[Q],$);if(this.swarm.zoom=mQ(this.swarm.zoom,this.swarmZoom,$),this.auto?.shot==="spot"&&this.spot)this.updateSpot($,this.spot);else if(this.mode==="drone"&&this.swarmShot)this.updateSwarm($);else if(this.mode==="free")this.updateFly($);else if(this.mode==="drone")this.updateDrone($);else if(this.mode==="site"||this.mode==="far")this.updateSite($,this.siteCameras[this.mode],this.zoom[this.mode]);else if(this.mode==="bird")this.updateBird($);let J=this.camera;if(this.mode==="drone"&&!this.swarmShot)J.setViewOffset(J.aspect,1,0,0.19,J.aspect,1);else if(J.view?.enabled)J.clearViewOffset();J.up.set(0,1,0),J.updateProjectionMatrix()}}function r($,J){let Q=document.getElementById($);if(!Q)throw Error(`The page has no #${$}`);if(J&&!(Q instanceof J))throw Error(`#${$} is not a ${J.name}`);return Q}function r8($,J=document){return Array.from(J.querySelectorAll($))}function q8($){let J=$.target;return J instanceof HTMLInputElement||J instanceof HTMLSelectElement||J instanceof HTMLTextAreaElement}var l5={get($){try{return localStorage.getItem($)}catch{return null}},set($,J){try{localStorage.setItem($,J)}catch{}}};var tq=`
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
`,eq=`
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
`;class T6{count;points;pos;vel;life;maxLife;size0;size1;alpha0;color;color1;drag;buoy;fadeIn;cooling;sizeAttr;alphaAttr;colorAttr;posAttr;seedAttr;next=0;constructor($,J,Q){this.count=J;this.pos=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J).fill(1),this.size0=new Float32Array(J),this.size1=new Float32Array(J),this.alpha0=new Float32Array(J),this.color=new Float32Array(J*3),this.color1=new Float32Array(J*3),this.drag=new Float32Array(J),this.buoy=new Float32Array(J),this.fadeIn=new Float32Array(J).fill(8),this.cooling=new Float32Array(J).fill(3);let Z=new G1;this.posAttr=new O1(this.pos,3),this.sizeAttr=new O1(new Float32Array(J),1),this.alphaAttr=new O1(new Float32Array(J),1),this.colorAttr=new O1(new Float32Array(J*3),3),Z.setAttribute("position",this.posAttr),Z.setAttribute("aSize",this.sizeAttr),Z.setAttribute("aAlpha",this.alphaAttr),Z.setAttribute("aColor",this.colorAttr);let K=12139;this.seedAttr=new O1(Float32Array.from({length:J},()=>(K=K*16807%2147483647)/2147483647),1),Z.setAttribute("aSeed",this.seedAttr),this.points=new g9(Z,new U1({vertexShader:tq,fragmentShader:eq,transparent:!0,depthWrite:!1,blending:Q?r4:a4})),this.points.frustumCulled=!1,$.add(this.points)}emit($,J,Q={}){let{life:Z=3,size0:K=2,size1:X=12,alpha:W=0.5,color:Y=[0.8,0.8,0.8],color1:q=null,drag:G=0.6,buoy:H=1,instant:U=!1,cooling:F=0.3333333333333333}=Q,V=this.next;this.next=(this.next+1)%this.count,this.pos[V*3]=$.x,this.pos[V*3+1]=$.y,this.pos[V*3+2]=$.z,this.vel[V*3]=J.x,this.vel[V*3+1]=J.y,this.vel[V*3+2]=J.z,this.life[V]=Z,this.maxLife[V]=Z,this.size0[V]=K,this.size1[V]=X,this.alpha0[V]=W,this.color.set(Y,V*3),this.color1.set(q??Y,V*3),this.drag[V]=G,this.buoy[V]=H,this.fadeIn[V]=U?1000:8,this.cooling[V]=1/F}clear(){this.life.fill(0)}update($,J){let Q=this.sizeAttr.array,Z=this.alphaAttr.array,K=this.colorAttr.array,X=this.life,W=this.pos,Y=this.vel,q=this.count,G=-1;for(let U=0;U<this.count;U++){if((X[U]??0)<=0){Z[U]=0;continue}if(U<q)q=U;G=U,X[U]=(X[U]??0)-$;let F=1-(X[U]??0)/(this.maxLife[U]??1),V=this.drag[U]??0,N=Math.exp(-V*$),z=V>0.000001?(1-N)/V:$,D=this.buoy[U]??0;for(let M=0;M<3;M++){let R=M===0?J.x:M===2?J.z:0,O=Y[U*3+M]??0;W[U*3+M]=(W[U*3+M]??0)+R*$+(O-R)*z+(M===1?0.5*D*$*$:0),Y[U*3+M]=R+(O-R)*N+(M===1?D*$:0)}if(W[U*3+1]=Math.max(W[U*3+1]??0,0.5),D<-5&&(W[U*3+1]??0)<=0.5)X[U]=0;Q[U]=(this.size0[U]??0)+((this.size1[U]??0)-(this.size0[U]??0))*Math.sqrt(F),Z[U]=(this.alpha0[U]??0)*Math.min(F*(this.fadeIn[U]??8),1)*(1-F)*(1-F);for(let M=0;M<3;M++){let R=this.color[U*3+M]??0;K[U*3+M]=R+((this.color1[U*3+M]??0)-R)*Math.min(F*(this.cooling[U]??3),1)}}let H=G-q+1;if(this.points.geometry.setDrawRange(Math.max(q,0),Math.max(H,0)),this.points.visible=H>0,H<=0)return;for(let[U,F]of[[this.posAttr,3],[this.sizeAttr,1],[this.alphaAttr,1],[this.colorAttr,3]])U.clearUpdateRanges(),U.addUpdateRange(q*F,H*F),U.needsUpdate=!0}}var $G=()=>({deck:!1,y:0}),lQ=new C,t8=new C,uQ=new C,JG=new C,G8=($)=>$.set(Math.random()-0.5,Math.random()-0.3,Math.random()-0.5).normalize();class W${scene;surface;fire;smoke;shake=0;debris=[];light=new A6(16742960,0,2000,1.5);constructor($,J=$G){this.scene=$;this.surface=J;this.fire=new T6($,1600,!0),this.smoke=new T6($,6000,!1),$.add(this.light)}setSurface($){this.surface=$}explode($,J,Q=1,Z=Q){for(let X=0;X<700*Q;X++){let W=G8(t8).multiplyScalar((10+Math.random()*45)*Math.sqrt(Q));this.fire.emit(lQ.copy($).addScaledVector(G8(uQ),Math.random()*6),W.addScaledVector(J,0.2),{life:0.8+Math.random()*1.6,size0:6,size1:22+Math.random()*18,alpha:0.9,color:[1,0.85,0.5],color1:[0.9,0.25,0.05],drag:2.5,buoy:8})}for(let X=0;X<500*Q;X++)this.smoke.emit(lQ.copy($).addScaledVector(G8(uQ),Math.random()*10),G8(t8).multiplyScalar(5+Math.random()*20),{life:6+Math.random()*8,size0:8,size1:45+Math.random()*40,alpha:0.55,color:[0.12,0.1,0.09],color1:[0.32,0.31,0.3],drag:0.6,buoy:3});let K=new K1({color:2763306,roughness:0.8,metalness:0.4,emissive:4198400});for(let X=0;X<40*Q;X++){let W=new R0(new M1(0.4+Math.random()*2,0.2+Math.random(),0.4+Math.random()*3),K);W.position.copy($),W.castShadow=!0,this.scene.add(W),this.debris.push({mesh:W,v:G8(new C).multiplyScalar(15+Math.random()*40).add(new C(0,10,0)),w:G8(new C).multiplyScalar(6),state:"flying",age:0})}this.light.position.copy($),this.light.intensity=Math.max(this.light.intensity,3000000*Z),this.shake=Math.max(this.shake,1.6*Q)}splash($,J=1){for(let Q=0;Q<900*J;Q++){let Z=Math.random()*Math.PI*2,K=5+Math.random()*25;this.smoke.emit($,t8.set(Math.cos(Z)*K,15+Math.random()*45,Math.sin(Z)*K),{life:2+Math.random()*3,size0:2,size1:14,alpha:0.7,color:[0.92,0.95,0.97],drag:0.4,buoy:-12})}this.shake=Math.max(this.shake,0.6*J)}plop($,J){for(let Q=0;Q<30+30*J;Q++){let Z=Math.random()*Math.PI*2,K=1+Math.random()*3;this.smoke.emit($,t8.set(Math.cos(Z)*K,6+Math.random()*10*(0.6+J*0.4),Math.sin(Z)*K),{life:1.1+Math.random()*1,size0:0.6,size1:4+2*J,alpha:0.7,color:[0.93,0.96,0.98],drag:0.5,buoy:-9.8})}for(let Q=0;Q<16+12*J;Q++){let Z=Math.random()*Math.PI*2,K=4+Math.random()*5;this.smoke.emit($,t8.set(Math.cos(Z)*K,1+Math.random()*2,Math.sin(Z)*K),{life:1.2+Math.random()*0.8,size0:1,size1:5+2*J,alpha:0.45,color:[0.9,0.94,0.96],drag:1.2,buoy:-3})}}removeDebris($){this.scene.remove($.mesh),$.mesh.geometry.dispose()}clear(){this.fire.clear(),this.smoke.clear();for(let $ of this.debris)this.removeDebris($);this.debris=[],this.light.intensity=0}update($,J){this.fire.update($,J),this.smoke.update($,J),this.light.intensity*=Math.exp(-$*3),this.shake*=Math.exp(-$*2.5);let Q=[];for(let Z of this.debris){Z.age+=$;let K=Z.mesh.position;if(Z.state==="flying"){if(Z.v.y-=9.81*$,K.addScaledVector(Z.v,$),Z.mesh.rotation.x+=Z.w.x*$,Z.mesh.rotation.y+=Z.w.y*$,Math.random()<0.3)this.smoke.emit(K,JG,{life:2.5,size0:1.5,size1:7,alpha:0.35,color:[0.15,0.13,0.12],color1:[0.4,0.4,0.4],drag:1,buoy:2});let X=this.surface(K);if(Z.v.y<0&&K.y<=X.y)if(Z.age=0,X.deck)K.y=X.y+0.15,Z.state="resting";else this.plop(new C(K.x,X.y+0.2,K.z),Math.min(Z.mesh.geometry.parameters.depth,2)),Z.state="sinking",Z.v.set(Z.v.x*0.1,-1.2,Z.v.z*0.1)}else if(Z.state==="sinking"){if(K.addScaledVector(Z.v,$),Z.mesh.scale.setScalar(Math.max(1-Z.age/1.5,0.01)),Z.age>1.5)Q.push(Z)}else{let X=this.surface(K);if(X.deck)K.y=X.y+0.15;if(Z.age>6)Z.mesh.scale.setScalar(Math.max(1-(Z.age-6)/1.5,0.01));if(Z.age>7.5)Q.push(Z)}}if(Q.length){for(let Z of Q)this.removeDebris(Z);this.debris=this.debris.filter((Z)=>!Q.includes(Z))}}}class H8 extends R0{constructor(){let $=H8.SkyShader,J=new U1({name:$.name,uniforms:c1.clone($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:e6,depthWrite:!1});super(new M1(1,1,1),J);this.isSky=!0}}H8.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:0.005},mieDirectionalG:{value:0.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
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

		}`};var QG=`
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
`,ZG=`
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
`;function KG($=128){let Q=12345,K=Array.from({length:256},()=>(Q=Q*16807%2147483647)/2147483647),X=(q,G)=>K[(G+16)%16*16+(q+16)%16]??0,W=new Uint8Array($*$*4);for(let q=0;q<$;q++)for(let G=0;G<$;G++){let H=G/$*16,U=q/$*16,F=Math.floor(H),V=Math.floor(U),N=(H-F)*(H-F)*(3-2*(H-F)),z=(U-V)*(U-V)*(3-2*(U-V)),D=X(F,V)+(X(F+1,V)-X(F,V))*N,M=X(F,V+1)+(X(F+1,V+1)-X(F,V+1))*N,R=Math.round((D+(M-D)*z)*255);W.set([R,R,R,255],(q*$+G)*4)}let Y=new X7(W,$,$);return Y.wrapS=Y.wrapT=$8,Y.magFilter=u2,Y.minFilter=d2,Y.generateMipmaps=!0,Y.needsUpdate=!0,Y}var M7=420,XG=500;class Y${group=new Q1;clouds=[];uniforms={uNoise:{value:KG()},uSun:{value:new C(0,1,0)},uLit:{value:new V0(2.6,2.6,2.6)},uSky:{value:new V0(1,1,1)},uOpacity:{value:0.9},uTime:{value:0},uThickness:{value:M7}};material;tmp=new C;dist=new Float64Array(256);constructor(){this.material=new U1({uniforms:c1.merge([F0.fog,{}]),vertexShader:QG,fragmentShader:ZG,transparent:!0,depthWrite:!1,fog:!0}),Object.assign(this.material.uniforms,this.uniforms);let $=new t9;$.setAttribute("position",new o0([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),$.setIndex([0,1,2,0,2,3]);let J=7,Q=()=>(J=J*16807%2147483647)/2147483647;for(let Z=0;Z<120;Z++){let K=Q()*Math.PI*2,X=Z<8?Q()*900:600+Math.sqrt(Q())*17000,W=500+Q()*1100,Y=0.4+Q()*0.6,q=Math.round(14+W/55),G=new Float32Array(q*4),H=new Float32Array(q*2),U=Q()*Math.PI;for(let D=0;D<q;D++){let M=Q()*2-1,R=(Q()*2-1)*0.5,O=Math.pow(Q(),1.6)*M7*Y*(1-0.8*M*M),w=(90+Q()*120)*(1-0.4*(O/M7))*(0.6+W/1600),S=M*W/2,k=R*W/2,A=Math.cos(U)*S-Math.sin(U)*k,f=Math.sin(U)*S+Math.cos(U)*k;G.set([A,O+w*0.35,f,w],D*4),H.set([Q()*10,O/M7],D*2)}let F=$.clone();F.instanceCount=q,F.setAttribute("aPuff",new t6(new Float32Array(G),4)),F.setAttribute("aSeed",new t6(new Float32Array(H),2));let V=new R0(F,this.material);V.frustumCulled=!1,this.group.add(V);let N=XG+W/2+250,z=X<N?N+0.6*X:X;this.clouds.push({mesh:V,offset:new C(Math.cos(K)*X,0,Math.sin(K)*X),clear:new C(Math.cos(K)*z,0,Math.sin(K)*z),puffs:G,seeds:H,rank:Q(),order:Uint16Array.from({length:q},(D,M)=>M),sortedFor:null})}}configure($){this.uniforms.uSun.value.copy($.sun).normalize(),this.uniforms.uLit.value.copy($.lit),this.uniforms.uSky.value.copy($.sky),this.uniforms.uOpacity.value=$.opacity;let J=Math.min(Math.max($.stretch,0),1);for(let Q of this.clouds)Q.mesh.visible=Q.rank<$.coverage,Q.mesh.position.lerpVectors(Q.clear,Q.offset,J).setY($.base),Q.mesh.scale.set(1+0.4*$.stretch,1+$.stretch,1+0.4*$.stretch),Q.sortedFor=null}update($,J){this.uniforms.uTime.value=$;let Q=this.dist;for(let Z of this.clouds){if(!Z.mesh.visible)continue;let K=Z.mesh.worldToLocal(this.tmp.copy(J));if(Z.sortedFor?.equals(K))continue;let X=Z.mesh.geometry.instanceCount;for(let F=0;F<X;F++){let V=(Z.puffs[F*4]??0)-K.x,N=(Z.puffs[F*4+1]??0)-K.y,z=(Z.puffs[F*4+2]??0)-K.z;Q[F]=V*V+N*N+z*z}let W=Z.order,Y=Z.sortedFor===null;for(let F=1;F<X;F++){let V=W[F]??0,N=Q[V]??0,z=F-1;while(z>=0&&(Q[W[z]??0]??0)<N)W[z+1]=W[z]??0,z--;if(z!==F-1)W[z+1]=V,Y=!0}if(Z.sortedFor=(Z.sortedFor??new C).copy(K),!Y)continue;let q=Z.mesh.geometry.getAttribute("aPuff"),G=Z.mesh.geometry.getAttribute("aSeed"),H=q.array,U=G.array;for(let F=0;F<X;F++){let V=W[F]??0;for(let N=0;N<4;N++)H[F*4+N]=Z.puffs[V*4+N]??0;U[F*2]=Z.seeds[V*2]??0,U[F*2+1]=Z.seeds[V*2+1]??0}q.needsUpdate=G.needsUpdate=!0}}}class q$ extends R0{constructor($,J={}){super($);this.isWater=!0;let Q=this,Z=J.textureWidth!==void 0?J.textureWidth:512,K=J.textureHeight!==void 0?J.textureHeight:512,X=J.clipBias!==void 0?J.clipBias:0,W=J.alpha!==void 0?J.alpha:1,Y=J.time!==void 0?J.time:0,q=J.waterNormals!==void 0?J.waterNormals:null,G=J.sunDirection!==void 0?J.sunDirection:new C(0.70707,0.70707,0),H=new V0(J.sunColor!==void 0?J.sunColor:16777215),U=new V0(J.waterColor!==void 0?J.waterColor:8355711),F=J.eye!==void 0?J.eye:new C(0,0,0),V=J.distortionScale!==void 0?J.distortionScale:20,N=J.side!==void 0?J.side:y2,z=J.fog!==void 0?J.fog:!1,D=new q5,M=new C,R=new C,O=new C,w=new i0,S=new C(0,0,-1),k=new J1,A=new C,f=new C,_=new J1,B=new i0,T=new h1,x=new p1(Z,K),b={name:"MirrorShader",uniforms:c1.merge([F0.fog,F0.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new i0},sunColor:{value:new V0(8355711)},sunDirection:{value:new C(0.70707,0.70707,0)},eye:{value:new C},waterColor:{value:new V0(5592405)}}]),vertexShader:`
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
				}`},v=new U1({name:b.name,uniforms:c1.clone(b.uniforms),vertexShader:b.vertexShader,fragmentShader:b.fragmentShader,lights:!0,side:N,fog:z});v.uniforms.mirrorSampler.value=x.texture,v.uniforms.textureMatrix.value=B,v.uniforms.alpha.value=W,v.uniforms.time.value=Y,v.uniforms.normalSampler.value=q,v.uniforms.sunColor.value=H,v.uniforms.waterColor.value=U,v.uniforms.sunDirection.value=G,v.uniforms.distortionScale.value=V,v.uniforms.eye.value=F,Q.material=v,Q.onBeforeRender=function(m,d,o){if(R.setFromMatrixPosition(Q.matrixWorld),O.setFromMatrixPosition(o.matrixWorld),w.extractRotation(Q.matrixWorld),M.set(0,0,1),M.applyMatrix4(w),A.subVectors(R,O),A.dot(M)>0)return;A.reflect(M).negate(),A.add(R),w.extractRotation(o.matrixWorld),S.set(0,0,-1),S.applyMatrix4(w),S.add(O),f.subVectors(R,S),f.reflect(M).negate(),f.add(R),T.position.copy(A),T.up.set(0,1,0),T.up.applyMatrix4(w),T.up.reflect(M),T.lookAt(f),T.far=o.far,T.updateMatrixWorld(),T.projectionMatrix.copy(o.projectionMatrix),B.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),B.multiply(T.projectionMatrix),B.multiply(T.matrixWorldInverse),D.setFromNormalAndCoplanarPoint(M,R),D.applyMatrix4(T.matrixWorldInverse),k.set(D.normal.x,D.normal.y,D.normal.z,D.constant);let g=T.projectionMatrix;_.x=(Math.sign(k.x)+g.elements[8])/g.elements[0],_.y=(Math.sign(k.y)+g.elements[9])/g.elements[5],_.z=-1,_.w=(1+g.elements[10])/g.elements[14],k.multiplyScalar(2/k.dot(_)),g.elements[2]=k.x,g.elements[6]=k.y,g.elements[10]=k.z+1-X,g.elements[14]=k.w,F.setFromMatrixPosition(o.matrixWorld);let K0=m.getRenderTarget(),n=m.xr.enabled,X0=m.shadowMap.autoUpdate;if(Q.visible=!1,m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(x),m.state.buffers.depth.setMask(!0),m.autoClear===!1)m.clear();m.render(d,T),Q.visible=!0,m.xr.enabled=n,m.shadowMap.autoUpdate=X0,m.setRenderTarget(K0);let M0=o.viewport;if(M0!==void 0)m.state.viewport(M0)}}}var WG="https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/waternormals.jpg",U8=6,YG=`
  uniform float uSimTime;
  uniform vec4 uWaves[6];      // dir.x, dir.y, amplitude, wavenumber (simulator frame)
  uniform float uOmega[6];
  uniform float uPhase[6];
  varying float vCrest;
  varying vec2 vSlope;
`,qG=`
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
`;function GG($){let J=$.uniforms;J.uSimTime={value:0},J.uWaves={value:Array.from({length:U8},()=>new J1(1,0,0,0.1))},J.uOmega={value:Array(U8).fill(0)},J.uPhase={value:Array.from({length:U8},()=>Math.random()*6.283)},J.uFoam={value:0.3},J.uAmp={value:1},J.uHaze={value:new V0(0.7,0.78,0.85)};let Q=$.vertexShader;Q=Q.replace("varying vec4 worldPosition;","varying vec4 worldPosition;"+YG),Q=Q.replace(/mirrorCoord = modelMatrix \* vec4\( position, 1\.0 \);[\s\S]*?gl_Position = projectionMatrix \* mvPosition;/,qG),$.vertexShader=Q;let Z=$.fragmentShader;return Z=Z.replace("varying vec4 worldPosition;",`varying vec4 worldPosition;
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
    vec3 outgoingLight = albedo;`),$.fragmentShader=Z,$.needsUpdate=!0,J}function HG(){let $=[],J=220,Q=256;for(let X=0;X<=220;X++){let W=X===0?0:Math.pow(X/220,2.6)*30000;for(let Y=0;Y<256;Y++){let q=Y/256*Math.PI*2;$.push(Math.cos(q)*W,Math.sin(q)*W,0)}}let Z=[];for(let X=0;X<220;X++)for(let W=0;W<256;W++){let Y=X*256+W,q=X*256+(W+1)%256,G=(X+1)*256+W,H=(X+1)*256+(W+1)%256;Z.push(Y,G,q,q,G,H)}let K=new G1;return K.setAttribute("position",new o0($,3)),K.setAttribute("normal",new o0(new Float32Array($.length).map((X,W)=>W%3===2?1:0),3)),K.setIndex(Z),K}class G${mesh;u;constructor($){let J=new o9().load(WG,(Q)=>{Q.wrapS=Q.wrapT=$8});this.mesh=new q$(HG(),{textureWidth:1024,textureHeight:1024,waterNormals:J,sunDirection:new C(0.7,0.7,0),sunColor:16777215,waterColor:731702,distortionScale:3.7,fog:!0}),this.mesh.rotation.x=-Math.PI/2,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.u=GG(this.mesh.material),$.add(this.mesh)}look($){let J=this.u;J.sunDirection.value.copy($.sun),J.sunColor.value.set($.sunColor).multiplyScalar($.sunDim),J.waterColor.value.copy($.waterColor),J.uHaze.value.copy($.haze),J.distortionScale.value=$.distortion,J.size.value=$.rippleSize,J.uFoam.value=$.foam}setWaves($,J,Q){let Z=this.u;for(let K=0;K<U8;K++){let[X,W,Y]=$[K]??[0,10,0],q=2*Math.PI/W;Z.uWaves.value[K]?.set(Math.cos(J+Y),Math.sin(J+Y),X,q*q/9.81),Z.uOmega.value[K]=q}Z.uAmp.value=Math.max(Q,0.15)}setPhases($){$.forEach((J,Q)=>{if(Q<U8)this.u.uPhase.value[Q]=J})}update($,J){this.u.uSimTime.value=J,this.u.time.value=$*0.6}level($,J){let Q=this.u,Z=Q.uSimTime.value,K=0;for(let X=0;X<U8;X++){let W=Q.uWaves.value[X];if(!W)continue;K+=W.z*Math.cos(W.w*(W.x*$+W.y*J)-(Q.uOmega.value[X]??0)*Z+(Q.uPhase.value[X]??0))}return K}}function cQ($,J,Q){return Math.min(Math.max(($-10)/8,(J-3)/6,(Q-2)/3,0),1)}var UG={storm:0,rain:0,wind:0,waveHeight:0,mars:!1,timeOfDay:0.38,waves:{trains:[],direction:0,crest:0}};function dQ($,J,Q,Z,K,X){let W=J*6;$[W]=Q,$[W+1]=Z,$[W+2]=K,$[W+3]=Q-X.x,$[W+4]=Z-X.y,$[W+5]=K-X.z}class H${scene;root=new Q1;ocean;sun=new C;onLightning=null;look=UG;sky=new H8;envScene=new d8;envSky=new H8;pmrem;envMap=null;sunLight=new r9(16777215,3);hemi=new s9(12572927,1714746,0.9);hemiBase=0.9;clouds=new Y$;rain;drops;streaks;streakItems;bolt;flashLevel=0;restrike=null;lightningTimer=3;fall=new C;streak=new C;step=new C;tail=new C;constructor($,J){this.scene=J;this.root.rotation.x=-Math.PI/2,J.add(this.root),this.sky.scale.setScalar(45000),J.add(this.sky),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);let Q=this.sunLight.shadow.camera;Q.left=Q.bottom=-90,Q.right=Q.top=90,Q.near=10,Q.far=1200,this.sunLight.shadow.bias=-0.0005,J.add(this.sunLight,this.sunLight.target),J.add(this.hemi),this.bolt=new c8(new G1,new K8({color:new V0(7,7.5,9),transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.bolt.frustumCulled=!1,this.bolt.visible=!1,J.add(this.bolt),this.pmrem=new v8($),this.envSky.scale.setScalar(1000),this.envScene.add(this.envSky),this.ocean=new G$(J),J.add(this.clouds.group),[this.rain,this.drops]=this.buildRain(),J.add(this.rain),[this.streaks,this.streakItems]=this.buildStreaks(),J.add(this.streaks)}buildRain(){let J=new G1;J.setAttribute("position",new o0(new Float32Array(54000),3));let Q=new c8(J,new K8({color:11188424,transparent:!0,opacity:0.35,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:9000},()=>new C((Math.random()-0.5)*240,Math.random()*160,(Math.random()-0.5)*240));return[Q,Z]}buildStreaks(){let J=new G1;J.setAttribute("position",new o0(new Float32Array(3000),3));let Q=new c8(J,new K8({color:16777215,transparent:!0,opacity:0.12,depthWrite:!1}));Q.frustumCulled=!1;let Z=Array.from({length:500},()=>new C((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600));return[Q,Z]}configure($){this.look=$;let{storm:J,rain:Q,mars:Z}=$,K=6+40*Math.sin(Math.PI*$.timeOfDay),X=285;this.sun.setFromSphericalCoords(1,a0.degToRad(90-K),a0.degToRad(X));for(let U of[this.sky,this.envSky]){let F=U.material.uniforms;if((F.sunPosition?.value).copy(this.sun),F.turbidity)F.turbidity.value=Z?12:2+14*J;if(F.rayleigh)F.rayleigh.value=Z?0.6:1.2+J*1.5;if(F.mieCoefficient)F.mieCoefficient.value=0.005+0.03*J;if(F.mieDirectionalG)F.mieDirectionalG.value=0.85}this.envMap?.dispose(),this.envMap=this.pmrem.fromScene(this.envScene).texture,this.scene.environment=this.envMap;let W=1-0.75*J;this.sunLight.intensity=3.2*W,this.sunLight.color.set(Z?16765608:16773856),this.hemi.intensity=0.5+0.6*W,this.hemiBase=this.hemi.intensity,this.hemi.color.set(Z?15250572:12572927),this.sunLight.position.copy(this.sun).multiplyScalar(600);let Y=Z?new V0(0.78,0.55,0.38):new V0(0.68,0.76,0.84).lerp(new V0(0.28,0.31,0.35),J);this.scene.fog=new K7(Y,0.00006+0.0006*J+0.0002*Q);let q=$.wind;this.ocean.look({sun:this.sun,sunColor:Z?16765608:16773336,sunDim:W,waterColor:new V0(Z?5911584:932685).lerp(new V0(1845806),J*0.7),haze:Y,distortion:Z?0.5:2.5+0.35*q,rippleSize:Z?0.5:1.2+0.08*q,foam:Z?0:Math.min(Math.max(q-6,0)*0.05+0.6*J,1)}),this.ocean.setWaves($.waves.trains,$.waves.direction,$.waves.crest);let G=Z?new V0(2.2,1.7,1.25):new V0(3.6,3.45,3.2).multiplyScalar(1-0.85*J),H=Z?new V0(1.1,0.75,0.55):new V0(1.6,1.75,2.05).lerp(new V0(0.6,0.63,0.68),J);this.clouds.configure({coverage:Z?0.12:0.35+0.65*J,base:Z?3200:1500-900*J,stretch:J,lit:G,sky:H,opacity:Z?0.35:0.92,sun:this.sun}),this.rain.visible=Q>0.05&&!Z,this.rain.material.opacity=0.15+0.35*Q}waterLevel($,J){return this.ocean.level($,J)}update($,J,Q,Z,K,X){if(this.ocean.update(J,Q),this.clouds.update(J,Z),this.sunLight.target.position.copy(X),this.sunLight.position.copy(X).addScaledVector(this.sun,600),this.rain.visible){let W=this.rain.geometry.attributes.position,Y=this.fall.set(K.x,-28,K.z),q=this.streak.copy(Y).multiplyScalar(0.035),G=W.array;for(let H=0;H<this.drops.length;H++){let U=this.drops[H];if(U.addScaledVector(Y,$),U.y<-2)U.y+=160,U.x=(Math.random()-0.5)*240,U.z=(Math.random()-0.5)*240;let F=U.x+Z.x,V=U.y+Z.y-60,N=U.z+Z.z;dQ(G,H,F,V,N,q)}W.needsUpdate=!0}{let W=this.streaks.geometry.attributes.position;this.streaks.material.opacity=Math.min(0.02+K.length()*0.006,0.18)*(this.look.mars?2:1);let Y=this.step.copy(K).multiplyScalar($),q=this.tail.copy(K).multiplyScalar(0.25),G=W.array;for(let H=0;H<this.streakItems.length;H++){let U=this.streakItems[H];if(U.add(Y),Math.abs(U.x)>300||Math.abs(U.z)>300)U.set((Math.random()-0.5)*600,Math.random()*400,(Math.random()-0.5)*600);let F=U.x+Z.x,V=U.y+Z.y-200,N=U.z+Z.z;dQ(G,H,F,V,N,q)}W.needsUpdate=!0}if(this.flashLevel*=Math.exp(-$*9),this.restrike!==null){if(this.restrike-=$,this.restrike<=0)this.flashLevel=Math.max(this.flashLevel,0.7),this.restrike=null}if(this.hemi.intensity=this.hemiBase+1.6*this.flashLevel,this.bolt.material.opacity=this.flashLevel,this.bolt.visible=this.flashLevel>0.03,this.look.storm>0.5){if(this.lightningTimer-=$,this.lightningTimer<0){this.lightningTimer=3+Math.random()*8/this.look.storm;let W=Math.random()*Math.PI*2,Y=2500+Math.random()*4000;this.strike(new C(Z.x+Math.cos(W)*Y,0,Z.z+Math.sin(W)*Y)),this.onLightning?.(Y)}}}strike($){let J=900+Math.random()*500,Q=[],Z=new C($.x+(Math.random()-0.5)*300,J,$.z+(Math.random()-0.5)*300),K=26;for(let X=1;X<=K;X++){let W=X/K,Y=new C(a0.lerp(Z.x,$.x,1/(K-X+1))+(Math.random()-0.5)*90,J*(1-W),a0.lerp(Z.z,$.z,1/(K-X+1))+(Math.random()-0.5)*90);if(Q.push(Z.x,Z.y,Z.z,Y.x,Y.y,Y.z),Math.random()<0.18&&X<K-4){let q=Y.clone(),G=new C(Math.random()-0.5,-0.8,Math.random()-0.5).normalize();for(let H=0;H<4;H++){let U=q.clone().addScaledVector(G,40+Math.random()*40).add(new C((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));Q.push(q.x,q.y,q.z,U.x,U.y,U.z),q=U}}Z=Y}this.bolt.geometry.dispose(),this.bolt.geometry=new G1,this.bolt.geometry.setAttribute("position",new o0(Q,3)),this.flashLevel=1,this.restrike=0.08+Math.random()*0.12}}class U${fire;smoke;nozzle=new C;dir=new C;side=new C;other=new C;vel=new C;ground=new C;p=new C;v=new C;swirl=0;constructor($){this.fire=new T6($,3000,!0),this.smoke=new T6($,9000,!1),this.fire.points.renderOrder=1}clear(){this.fire.clear(),this.smoke.clear()}update($,J){this.fire.update($,J),this.smoke.update($,J)}emit($,J,Q,Z,K){if(Q.thrust<0.01)return;let X=$.nozzle(this.nozzle),W=$.exhaustDir(this.dir),Y=this.vel.set(Q.vx,Q.vz,-Q.vy),q=$.plumeLength,G=a0.clamp(q/20,0.4,3),H=$.exhaustRadius??0,U=this.side.set(1,0,0);if(Math.abs(W.x)>0.9)U.set(0,0,1);U.cross(W).normalize();let F=this.other.copy(W).cross(U);this.swirl+=Z*(4+3*Math.sin(this.swirl*0.37));let V=(K?180:450)*(0.4+0.6*Q.thrust),N=Math.floor(V*Z)+(Math.random()<V*Z%1?1:0);for(let B=0;B<N;B++){let T=Math.random()*Math.PI*2,x=H*Math.sqrt(Math.random()),b=this.p.copy(X).addScaledVector(W,q*(0.72+0.2*Math.random())).addScaledVector(U,Math.cos(T)*x).addScaledVector(F,Math.sin(T)*x),v=4*(0.8+0.4*Math.random()),m=this.v.copy(Y).addScaledVector(W,Math.max(-Y.dot(W),0)+80+50*Math.random()).addScaledVector(U,Math.cos(this.swirl)*v+(Math.random()-0.5)*1.5).addScaledVector(F,Math.sin(this.swirl)*v+(Math.random()-0.5)*1.5);this.smoke.emit(b,m,{life:1+Math.random()*0.7,size0:1.6*G+0.5*H,size1:(11+5*Math.random())*G+H,alpha:K?0.08:0.16,instant:!0,cooling:0.35,color:K?[1.8,1.25,0.9]:[2.8,2.2,1.7],color1:K?[1.4,1,0.72]:[2,2.05,2.2],drag:1.5,buoy:K?0.3:2})}let z=J.surfaceAt(X).y,D=X.y-z,M=this.ground.copy(X);M.y=z+0.5;let R=q*1.6+2;if(D<R){let B=Math.pow(1-Math.max(D,0)/R,1.2)*Q.thrust,T=Math.round(50*B*Z*60);for(let x=0;x<T;x++){let b=Math.random()*Math.PI*2,v=35+Math.random()*40,m=1+Math.random()*2+H;this.fire.emit(this.p.set(M.x+Math.cos(b)*m,M.y+1.5,M.z+Math.sin(b)*m),this.v.set(Math.cos(b)*v,0.5+Math.random()*2,Math.sin(b)*v),{life:0.35+Math.random()*0.3,size0:3*G,size1:(10+6*Math.random())*G,alpha:0.4*B,instant:!0,cooling:0.6,color:[3.2,1.6,0.45],color1:[1.8,0.5,0.08],drag:2,buoy:1.5})}}let O=40;if(D>=O)return;let w=Math.pow(1-Math.max(D,0)/O,1.5)*Q.thrust,S=Math.min(D<R?1-D/R:0,1),k=K?[0.75,0.52,0.36]:[1.7+0.5*S,1.7-0.15*S,1.75-0.6*S],A=K?[0.7,0.5,0.36]:[1.4,1.42,1.48],f=Math.round(45*w*Z*60);for(let B=0;B<f;B++){let T=Math.random()*Math.PI*2,x=30+Math.random()*50;this.smoke.emit(this.p.set(M.x+Math.cos(T)*4,M.y,M.z+Math.sin(T)*4),this.v.set(Math.cos(T)*x,2+Math.random()*6,Math.sin(T)*x),{life:3+Math.random()*3,size0:5,size1:32+Math.random()*18,alpha:0.5*w,color:k,color1:A,drag:1.4,buoy:3})}let _=Math.round(14*w*Z*60);for(let B=0;B<_;B++){let T=Math.random()*Math.PI*2,x=6+Math.random()*14;this.smoke.emit(this.p.set(M.x+Math.cos(T)*x,M.y+2,M.z+Math.sin(T)*x),this.v.set(Math.cos(T)*6,8+Math.random()*14,Math.sin(T)*6),{life:4+Math.random()*3,size0:8,size1:40+Math.random()*20,alpha:0.4*w,color:k,color1:A,drag:1.2,buoy:4})}}puffs($,J){let Q=$.thrusterPuffs(J);for(let{position:Z,direction:K}of Q)this.smoke.emit(Z,this.v.copy(K).multiplyScalar(18),{life:0.6,size0:0.6,size1:4,alpha:0.6,color:[0.95,0.97,1],drag:2,buoy:0});return Q.length}}class F${held=new Set;constructor(){window.addEventListener("keydown",($)=>{if(!q8($))this.held.add($.code)}),window.addEventListener("keyup",($)=>this.held.delete($.code)),window.addEventListener("blur",()=>this.held.clear())}axis($){return this.held.has($)?1:0}pair($,J){return this.axis($)-this.axis(J)}shift(){return this.held.has("ShiftLeft")||this.held.has("ShiftRight")}}class V${simulator;params;policy=null;state=null;obs=[];acc=0;steps=0;out=null;confidence=[];constructor($,J){this.simulator=$;this.params=J}get active(){return this.state!==null}get confidenceSeries(){return this.confidence}launch(){this.state=this.simulator.reset(this.params),this.obs=this.simulator.firstObservation(this.state),this.acc=0,this.steps=0,this.confidence.length=0,this.out=null}stop(){this.state=null}frame($,J,Q){let Z=this.state;if(!Z)return null;let K=this.simulator;if(J&&K.outcome(Z)===R8&&this.policy){this.acc+=$*Q;while(this.acc>=K.controlDt&&K.outcome(Z)===R8)if(this.acc-=K.controlDt,this.out=this.policy.act(this.obs),this.obs=K.step(Z,this.out.action,this.params),this.steps++,this.steps%2===0)this.confidence.push(this.out.confidence)}return K.frameOf(Z,this.params,this.out?.action??null,this.out?.value??0,this.out?.confidence??0.5)}}var N7=32,FG=31,VG=`
uniform mat4 partMatrices[${N7}];
attribute float partIndex;
`,DG=`#include <beginnormal_vertex>
objectNormal = transpose( inverse( mat3( partMatrices[ int( partIndex + 0.5 ) ] ) ) ) * objectNormal;`,MG=`#include <begin_vertex>
transformed = ( partMatrices[ int( partIndex + 0.5 ) ] * vec4( transformed, 1.0 ) ).xyz;`;function NG($){let J=$;return!!(J.isMeshBasicMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial||J.isMeshStandardMaterial)}var nQ=($)=>$ instanceof g5;function M$($){let J=$;return["map","alphaMap","aoMap","lightMap","bumpMap","normalMap","emissiveMap","roughnessMap","metalnessMap","specularMap","displacementMap"].some((Q)=>!!J[Q])}function zG($){let J=$.material;if(Array.isArray(J)||!NG(J))return!1;if($.isInstancedMesh||$.isSkinnedMesh)return!1;if(Object.keys($.geometry.morphAttributes).length||!$.geometry.getAttribute("position"))return!1;if($.onBeforeRender!==E1.prototype.onBeforeRender||$.layers.mask!==1)return!1;if(J.alphaTest>0||J.alphaMap||J.vertexColors||J.onBeforeCompile!==A5.prototype.onBeforeCompile)return!1;if(J.transparent&&(J.depthWrite||M$(J)||J.blending!==a4))return!1;if(!nQ(J)&&!$.geometry.getAttribute("normal"))return!1;if(M$(J)&&!$.geometry.getAttribute("uv"))return!1;return!0}function D$($,J){$.onBeforeCompile=(Q)=>{Q.uniforms.partMatrices=J,Q.vertexShader=VG+Q.vertexShader.replace("#include <beginnormal_vertex>",DG).replace("#include <begin_vertex>",MG)}}var z7=new i0,e8=new i0,OG=new N5,RG=new i0().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);class iQ{root;parts;mesh;matrices={value:new Float32Array(N7*16)};constructor($,J,Q){this.root=$;this.parts=J;let Z=M$(Q),K=!nQ(Q),X=BG(J.map((q)=>q.mesh.geometry),K,Z);X.boundingSphere=new N5;let W=Q.clone();D$(W,this.matrices),this.mesh=new R0(X,W);let Y=J[0].mesh;if(this.mesh.castShadow=Y.castShadow,this.mesh.receiveShadow=Y.receiveShadow,this.mesh.renderOrder=Y.renderOrder,this.mesh.frustumCulled=Y.frustumCulled,this.mesh.castShadow){let q=new Q7({depthPacking:c2});D$(q,this.matrices);let G=new Z7;D$(G,this.matrices),this.mesh.customDepthMaterial=q,this.mesh.customDistanceMaterial=G}$.add(this.mesh);for(let q of J)q.mesh.layers.set(FG)}update(){z7.copy(this.root.matrixWorld).invert();let $=this.matrices.value,J=this.mesh.geometry.boundingSphere;J.makeEmpty();let Q=!1;this.parts.forEach((Z,K)=>{if(Z.path.every((X)=>X.visible))e8.multiplyMatrices(z7,Z.mesh.matrixWorld),J.union(OG.copy(Z.sphere).applyMatrix4(e8)),Q=!0;else e8.copy(RG);e8.toArray($,K*16)}),this.mesh.visible=Q}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose()}}function BG($,J,Q){let Z=$.map((N)=>N.getAttribute("position").count),K=Z.reduce((N,z)=>N+z,0),X=$.reduce((N,z,D)=>N+(z.index?z.index.count:Z[D]),0),W=new Float32Array(K*3),Y=J?new Float32Array(K*3):null,q=Q?new Float32Array(K*2):null,G=new Float32Array(K),H=K>65535?new Uint32Array(X):new Uint16Array(X),U=0,F=0;$.forEach((N,z)=>{let D=Z[z],M=(R,O,w)=>{let S=N.getAttribute(R);if(O)for(let k=0;k<D;k++)for(let A=0;A<w;A++)O[(U+k)*w+A]=S.getComponent(k,A)};if(M("position",W,3),M("normal",Y,3),M("uv",q,2),G.fill(z,U,U+D),N.index)for(let R=0;R<N.index.count;R++)H[F++]=N.index.getX(R)+U;else for(let R=0;R<D;R++)H[F++]=U+R;U+=D});let V=new G1;if(V.setAttribute("position",new O1(W,3)),Y)V.setAttribute("normal",new O1(Y,3));if(q)V.setAttribute("uv",new O1(q,2));return V.setAttribute("partIndex",new O1(G,1)),V.setIndex(new O1(H,1)),V}class O7{batches=[];constructor($){$.updateMatrixWorld(!0),z7.copy($.matrixWorld).invert();let J=new Map;$.traverse((Q)=>{let Z=Q;if(!Z.isMesh||!zG(Z))return;if(e8.multiplyMatrices(z7,Z.matrixWorld).determinant()<0)return;let K=Z.material,X=`${K.uuid}|${Z.castShadow}|${Z.receiveShadow}|${Z.renderOrder}|${Z.frustumCulled}`,W=[];for(let q=Z;q&&q!==$;q=q.parent)W.push(q);if(!Z.geometry.boundingSphere)Z.geometry.computeBoundingSphere();let Y=J.get(X)??{material:K,parts:[]};Y.parts.push({mesh:Z,path:W,sphere:Z.geometry.boundingSphere.clone()}),J.set(X,Y)});for(let{material:Q,parts:Z}of J.values()){if(Z.length<2)continue;for(let K=0;K<Z.length;K+=N7){let X=Z.slice(K,K+N7);if(X.length>1)this.batches.push(new iQ($,X,Q))}}this.update()}update(){for(let $ of this.batches)$.update()}dispose(){for(let $ of this.batches)$.dispose()}}var wG=1,oQ=($,J)=>$.length<=J?$:[...new Set(Array.from({length:J},(Q,Z)=>Math.round(Z/Math.max(J-1,1)*($.length-1))))].map((Q)=>$[Q]).filter((Q)=>!!Q),sQ=($,J,Q,Z)=>$.outcomeOf(J,Q,Z)===wG;function N$($,J,Q,Z){for(let K=Math.min(Z,J.length-1);K>=0;K--){let X=J[K];if(!X)continue;for(let W=0;W<X.R;W++)if(sQ($,X,Q,W))return{exam:K,attempt:W}}return null}function EG($,J,Q,Z,K){let X=J[Z.exam],W=X?$.frame(X,Q,Z.attempt,$.endOf(X,Q,Z.attempt)/$.hz):null;if(!W)return()=>!0;let{x:Y,y:q,z:G}=W,H={};return(U,F)=>{let V=$.endOf(U,Q,F)/$.hz;for(let N=0;N<=V;N+=0.5){let z=$.frame(U,Q,F,N,H);if(z&&Math.hypot(z.x-Y,z.y-q,z.z-G)<K)return!1}return!0}}function aQ($,J,Q,Z,{earlierLandings:K=!0,leaveOut:X,few:W,clearance:Y}={}){let q=$.bestExam,G=N$($,J,Q,q)??{exam:$.exams.length-1,attempt:0,none:!0},H=[],U=[],F=Y===void 0||"none"in G?()=>!0:EG($,J,Q,G,Y);for(let R=0;R<G.exam;R++){let O=J[R];if(!O)continue;for(let w=0;w<O.R;w++)if(sQ($,O,Q,w))U.push({exam:R,attempt:w});else if(!X?.has($.outcomeOf(O,Q,w))&&F(O,w))H.push({exam:R,attempt:w})}let V=U[0]??null,N=[];if(V&&K){N.push({...V,label:`Checkpoint ${V.exam+1} · first landing ever`});let R=(k)=>{let A=J[k.exam];return A?$.endOf(A,Q,k.attempt):0},O=R(G),w=U.filter((k)=>R(k)<=O),S=w.length>=2?w:U;for(let k of[0.3333333333333333,0.6666666666666666]){let A=V.exam+k*(G.exam-V.exam),f=S.filter((_)=>!N.some((B)=>B.exam===_.exam&&B.attempt===_.attempt)).sort((_,B)=>Math.abs(_.exam-A)-Math.abs(B.exam-A))[0];if(f)N.push({...f,label:`Checkpoint ${f.exam+1} lands`})}}let z=(R)=>{let O=J[R.exam];return!!O&&!!W?.outcomes.has($.outcomeOf(O,Q,R.attempt))},D=W?oQ(H.filter(z),W.most):[],M=[...D,...oQ(H.filter((R)=>!z(R)),Z-N.length-D.length)];return{scenario:Q,hero:G,first:V,others:[...M,...N]}}class z${specs;brand;pilots;count=r("sc-count");sub=r("sc-sub");talliesEl=r("sc-tallies");status=r("sc-status");tallies={};real=null;ended=0;story={count:0,practice:0,seconds:0,hero:0,landedAt:null};constructor($,J,Q="one AI pilot learning"){this.specs=$;this.brand=J;this.pilots=Q}show($,J,Q,Z=null){let K=$.exam(J.hero.exam);this.real=Z,this.story={count:J.others.length+1,practice:Q,seconds:K.seconds,hero:J.hero.exam,landedAt:null},this.count.textContent=`${this.story.count} attempts`,this.sub.innerHTML=J.hero.none?`No landing yet in ${$.scenario(J.scenario).title.toLowerCase()}`:`Filmed out of <b>~${x5(Q)} practice flights</b> up to the best model`}reset(){this.tallies=Object.fromEntries(this.specs.map(($)=>[$.key,0])),this.ended=0,this.story.landedAt=null,this.render()}add($){if(this.ended+=1,$)this.tallies[$]=(this.tallies[$]??0)+1;this.render()}heroLanded($){this.story.landedAt=$,this.render()}tally($){if(!this.real)return String(this.tallies[$]??0);let J=this.story.landedAt!==null?1:Math.min(this.ended/Math.max(this.story.count,1),1);return x5((this.real[$]??0)*J)}heroDetail(){return`Best model · checkpoint ${this.story.hero+1} · after ~${x5(this.story.practice)} practice flights · ${_5(this.story.seconds)} of training`}render(){this.talliesEl.innerHTML=this.specs.map(($)=>`<span class="${$.tone}"><b>${this.tally($.key)}</b>${$.label}</span>`).join("")}overlay=($,J,Q)=>{let Z=Math.min(J,Q)/1080,K=44*Z,{landedAt:X,practice:W,seconds:Y,count:q}=this.story;$.save();let G=$.createLinearGradient(0,0,0,220*Z);G.addColorStop(0,"rgba(16,23,19,0.7)"),G.addColorStop(1,"rgba(16,23,19,0)"),$.fillStyle=G,$.fillRect(0,0,J,220*Z),$.fillStyle="#a3aca4",$.font=`500 ${18*Z}px "Geist Mono", monospace`,$.fillText(`✳ ${this.brand}`,K,K+14*Z),$.fillStyle="#f1f2e9",$.font=`400 ${40*Z}px Geist, sans-serif`,$.fillText(X!==null?"Best model lands.":"From the first try to the best model",K,K+62*Z),$.fillStyle="#b5d7b4",$.font=`400 ${24*Z}px Geist, sans-serif`,$.fillText(X!==null?`After ~${x5(W)} practice flights · ${_5(Y)} of training`:`${q} of ~${x5(W)} practice flights · ${this.pilots}`,K,K+100*Z);let H=$.createLinearGradient(0,Q-160*Z,0,Q);H.addColorStop(0,"rgba(16,23,19,0)"),H.addColorStop(1,"rgba(16,23,19,0.75)"),$.fillStyle=H,$.fillRect(0,Q-160*Z,J,160*Z);let U=Math.min(190*Z,(J-2*K)/Math.max(this.specs.length,1));this.specs.forEach((F,V)=>{let N=K+V*U;$.fillStyle=F.color,$.font=`400 ${44*Z}px Geist, sans-serif`,$.fillText(this.tally(F.key),N,Q-K-28*Z),$.fillStyle="#a3aca4",$.font=`500 ${16*Z}px "Geist Mono", monospace`,$.fillText(F.label.toUpperCase(),N,Q-K)}),$.restore()}}var R7={speed:8,hold:1.1,total:45};function rQ($,J,Q,Z=R7){let K=$.length-1;if(K<=0)return[0];let X=(q)=>q.reduce((G,H)=>G+($[H]??0)/Z.speed+Z.hold,0),W=(q)=>{let G=K/(q-1),H=new Set(J.filter((U)=>U>=0&&U<=K).concat(0,K));for(let U=1;U<q-1;U++){let F=U*G;if([...H].some((N)=>Math.abs(N-F)<G/2))continue;let V=Q.filter((N)=>!H.has(N)&&Math.abs(N-F)<G/2).sort((N,z)=>Math.abs(N-F)-Math.abs(z-F))[0];H.add(V??Math.round(F))}return[...H].sort((U,F)=>U-F)},Y=W(2);for(let q=3;q<=K+1;q++){let G=W(q);if(X(G)>Z.total)break;Y=G}return Y}var tQ=["#b5d7b4","#8fb8d8","#c3a6dd","#e9d29a","#e58f7c","#d9a066","#d7a3b8","#7fc8c0","#f1f2e9","#a3aca4"],O$=($)=>tQ[$%tQ.length]??"#ffffff",_G=($)=>({skill:`How often it ${$.itDoes}, in every exam scenario, with the training curriculum behind it`,outcomes:`How each exam attempt ends: watch the ways of failing give way to ${$.nouns}`,strategy:$===y5?"How it flies the scenario: when it lights the engine, how hard it lands, how much fuel it saves":"How it flies the scenario: when it lights the engines, how it arrives, how much propellant it saves"}),eQ=($)=>$==="skill"||$==="outcomes"||$==="strategy",$4='"Geist Mono", ui-monospace, monospace',B7="Geist, system-ui, sans-serif",K5=($)=>`${Math.round(100*$)}%`,P5={get($,J){let Q=l5.get(`hoverslam.lc.${$}`);try{return Q===null?J:JSON.parse(Q)}catch{return J}},set($,J){l5.set(`hoverslam.lc.${$}`,JSON.stringify(J))}};function R$($,J,Q=2){if(!J)return[...$];return $.map((Z,K)=>{if(Z===null)return null;let X=0,W=0;for(let Y=Math.max(0,K-Q);Y<=Math.min($.length-1,K+Q);Y++){let q=$[Y];if(q!==null&&q!==void 0)X+=q,W++}return X/W})}class B${config;onSeek;canvas=r("chart-canvas",HTMLCanvasElement);tip=r("lc-tip");legend=r("lc-legend");kpis=r("lc-kpis");caption=r("lc-caption");smoothBox=r("lc-smooth",HTMLInputElement);view;hidden;curriculum;smooth;hover=null;highlight=null;cells=[];badges=[];maxSteps=1;run=null;exam=0;milestones=[];focus=0;viewerScenario=-1;words;constructor($,J){this.config=$;this.onSeek=J;this.words=$.success??y5;let Q=P5.get("view","skill");this.view=eQ(Q)?Q:"skill",this.hidden={skill:new Set(P5.get("hidden.skill",[])),outcomes:new Set(P5.get("hidden.outcomes",[])),strategy:new Set(P5.get("hidden.strategy",[]))},this.curriculum=P5.get("curriculum",!0),this.smooth=P5.get("smooth",!0);for(let Z of document.querySelectorAll("[data-view]"))Z.onclick=()=>{if(eQ(Z.dataset.view))this.view=Z.dataset.view;P5.set("view",this.view),Z.blur(),this.render()};this.smoothBox.checked=this.smooth,this.smoothBox.onchange=()=>{this.smooth=this.smoothBox.checked,P5.set("smooth",this.smooth),this.smoothBox.blur(),this.draw()},this.canvas.addEventListener("mousemove",(Z)=>this.onMove(Z)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.classList.remove("show"),this.draw()}),this.canvas.addEventListener("click",()=>{if(this.hover!==null)this.onSeek(this.hover)})}kindColor($){return this.config.kinds[$]?.color??"#e9d29a"}update($,J,Q,Z){if($!==this.run||Q!==this.viewerScenario)this.focus=Q;this.run=$,this.exam=J,this.milestones=Z,this.viewerScenario=Q,this.render()}render(){if(!this.run)return;for(let $ of document.querySelectorAll("[data-view]"))$.classList.toggle("on",$.dataset.view===this.view);this.caption.textContent=_G(this.words)[this.view],this.renderKpis(this.run),this.renderLegend(this.run),this.draw()}save($){P5.set(`hidden.${$}`,[...this.hidden[$]])}focusStats($,J){return $.exams[J]?.stats[$.scenario(this.focus).key]??{}}renderKpis($){let J=this.exam,Q=$.scenario(this.focus),Z=$.exam(J),K=(F)=>$.exams[F]?.stats[Q.key]?.[this.words.stat]??0,X=K(J),W=J>0?X-K(J-1):0,Y=0,q=0;for(let F=0;F<=J;F++)if(K(F)>Y)Y=K(F),q=F;let G=$.scenarios.filter((F)=>F.in_training),H=G.reduce((F,V)=>F+(Z.stats[V.key]?.[this.words.stat]??0),0)/Math.max(G.length,1),U=Math.abs(W)<0.005?"":`<i class="${W>0?"up":"down"}">${W>0?"▲":"▼"} ${Math.round(100*Math.abs(W))}</i>`;this.kpis.innerHTML=[[`${K5(X)}${U}`,`${Q.title} ${this.words.scenarioDoes}`],[K5(Y),Y>0?`best so far · ckpt ${q+1}`:"best so far"],[K5(H),"all trained scenarios"],[K5(Z.difficulty),"curriculum level"],[E5(Z.steps),`steps · ${_5(Z.seconds)}`]].map(([F,V])=>`<div class="kpi"><b>${F}</b><span>${V}</span></div>`).join("")}renderLegend($){let J=$.exam(this.exam),Q=this.hidden[this.view],Z=(H,U,F,V,N=!1)=>`<button class="chip${Q.has(H)?" off":""}" data-key="${H}" title="Click to show or hide · double-click to show only this">`+`<em style="${N?`border-top:2px dashed ${U}`:`background:${U}`}"></em><span>${F}</span><b>${V}</b></button>`,K=()=>`<label class="lc-pick">Scenario<select id="lc-scenario">${$.scenarios.map((H,U)=>`<option value="${U}"${U===this.focus?" selected":""}>${H.title}</option>`).join("")}</select></label>`,X="";if(this.view==="skill")X+='<div class="lc-quick"><button data-quick="all">All</button><button data-quick="trained">Trained</button><button data-quick="none">None</button></div>',X+=$.scenarios.map((H,U)=>Z(H.key,O$(U),H.title,K5(J.stats[H.key]?.[this.words.stat]??0),!H.in_training)).join(""),X+=`<button class="chip${this.curriculum?"":" off"}" data-curriculum title="The difficulty the self-paced curriculum trains at"><em class="area"></em><span>Curriculum</span><b>${K5(J.difficulty)}</b></button>`;else if(this.view==="outcomes"){let H=this.focusStats($,this.exam);X+=K()+this.config.outcomes.map((U)=>Z(U.key,U.color,U.title,K5(H[`rate_${U.key}`]??0))).join("")}else{let H=this.focusStats($,this.exam);X+=K()+this.config.metrics.map((U)=>Z(U.key,U.color,U.title,H[U.key]!==void 0?U.format(H[U.key]??0):"–")).join("")}this.legend.innerHTML=X;let W=Array.from(this.legend.querySelectorAll(".chip[data-key]")),Y=W.map((H)=>H.dataset.key??"");for(let H of W){let U=H.dataset.key??"";H.onclick=()=>{if(Q.has(U))Q.delete(U);else Q.add(U);this.save(this.view),this.render()},H.ondblclick=()=>{Q.clear();for(let F of Y)if(F!==U)Q.add(F);this.save(this.view),this.render()},H.onmouseenter=()=>{this.highlight=U,this.draw()},H.onmouseleave=()=>{this.highlight=null,this.draw()}}for(let H of this.legend.querySelectorAll("[data-quick]"))H.onclick=()=>{if(Q.clear(),H.dataset.quick==="none")for(let U of Y)Q.add(U);if(H.dataset.quick==="trained"){for(let U of $.scenarios)if(!U.in_training)Q.add(U.key)}this.save(this.view),this.render()};let q=this.legend.querySelector("[data-curriculum]");if(q)q.onclick=()=>{this.curriculum=!this.curriculum,P5.set("curriculum",this.curriculum),this.render()};let G=this.legend.querySelector("#lc-scenario");if(G)G.onchange=()=>{this.focus=Number(G.value),G.blur(),this.render()}}draw(){let $=this.run,J=this.canvas,Q=J.clientWidth,Z=J.clientHeight;if(!$||!Q||!Z)return;let K=window.devicePixelRatio||1;if(J.width!==Math.round(Q*K)||J.height!==Math.round(Z*K))J.width=Math.round(Q*K),J.height=Math.round(Z*K);let X=J.getContext("2d");if(!X)return;if(X.setTransform(K,0,0,K,0,0),X.clearRect(0,0,Q,Z),this.maxSteps=Math.max($.exams.at(-1)?.steps??1,1),this.cells=[],this.view==="skill")this.drawSkill(X,$,Q,Z);else if(this.view==="outcomes")this.drawOutcomes(X,$,Q,Z);else this.drawStrategy(X,$,Q,Z)}xOf($,J){return $.x+Math.sqrt(J/this.maxSteps)*$.w}grid($,J,Q,Z){$.font=`10px ${$4}`,$.lineWidth=1;for(let K of Q){let X=J.y+J.h-K*J.h;if($.strokeStyle=K===0?"rgba(255,255,255,0.22)":"rgba(255,255,255,0.07)",$.beginPath(),$.moveTo(J.x,X),$.lineTo(J.x+J.w,X),$.stroke(),Z)$.fillStyle="rgba(255,255,255,0.45)",$.textAlign="right",$.fillText(Z(K),J.x-6,X+3)}$.textAlign="left"}stepAxis($,J){$.font=`10px ${$4}`,$.fillStyle="rgba(255,255,255,0.4)";let Q=[1e6,1e7,50000000,1e8,250000000,500000000,1e9,2000000000,4000000000,8000000000,16000000000].filter((K)=>K<this.maxSteps*0.97),Z=-1e9;$.textAlign="center";for(let K of Q){let X=this.xOf(J,K);if(X-Z<52||X<J.x+16||X>J.x+J.w-100)continue;$.fillText(E5(K),X,J.y+J.h+14),Z=X}$.textAlign="right",$.fillText(`${E5(this.maxSteps)} steps`,J.x+J.w,J.y+J.h+14),$.textAlign="left"}markers($,J,Q,Z=[]){let K=J.exams;if(!Q.lane){for(let W of this.milestones){let Y=this.xOf(Q,K[W.exam]?.steps??0);$.globalAlpha=W.exam<=this.exam?0.95:0.35,$.fillStyle=this.kindColor(W.kind),$.beginPath(),$.moveTo(Y,Q.y+Q.h+1),$.lineTo(Y+4,Q.y+Q.h+7),$.lineTo(Y-4,Q.y+Q.h+7),$.fill()}$.globalAlpha=1}let X=(W,Y,q)=>{let G=this.xOf(Q,K[W]?.steps??0);$.strokeStyle=Y,$.setLineDash(q),$.beginPath(),$.moveTo(G,Q.y),$.lineTo(G,Q.y+Q.h),$.stroke(),$.setLineDash([]);for(let[H,U]of Z){let F=H[W];if(F===null||F===void 0)continue;$.fillStyle=U,$.beginPath(),$.arc(G,Q.y+Q.h-F*Q.h,3,0,Math.PI*2),$.fill(),$.strokeStyle="#101713",$.lineWidth=1.5,$.stroke(),$.lineWidth=1}};if($.lineWidth=1,X(this.exam,"rgba(255,255,255,0.85)",[3,3]),this.hover!==null&&this.hover!==this.exam)X(this.hover,"rgba(181,215,180,0.6)",[])}path($,J,Q,Z,{color:K,width:X=1.6,alpha:W=1,dash:Y=[],fill:q=null}){let G=[];Z.forEach((F,V)=>{if(F!==null)G.push([this.xOf(Q,J.exams[V]?.steps??0),Q.y+Q.h-Math.min(Math.max(F,0),1)*Q.h])});let H=G[0],U=G.at(-1);if(!H||!U)return;if($.globalAlpha=W,q){$.fillStyle=q,$.beginPath(),$.moveTo(H[0],Q.y+Q.h);for(let[F,V]of G)$.lineTo(F,V);$.lineTo(U[0],Q.y+Q.h),$.closePath(),$.fill()}$.strokeStyle=K,$.lineWidth=X,$.setLineDash(Y),$.lineJoin="round",$.beginPath(),G.forEach(([F,V],N)=>N?$.lineTo(F,V):$.moveTo(F,V)),$.stroke(),$.setLineDash([]),$.globalAlpha=1}lane($,J,Q){let Z=[-1e9,-1e9];this.badges=[],this.milestones.forEach((K,X)=>{let W=this.xOf(Q,J.exams[K.exam]?.steps??0),Y=Z.findIndex((U)=>W-U>=19);if(Y<0)Y=(Z[0]??0)<=(Z[1]??0)?0:1;Z[Y]=W;let q=Q.y-13-Y*19,G=this.kindColor(K.kind),H=K.exam<=this.exam||K.exam===this.hover;$.globalAlpha=H?0.6:0.2,$.strokeStyle=G,$.beginPath(),$.moveTo(W,q+8),$.lineTo(W,Q.y),$.stroke(),$.globalAlpha=H?1:0.32,$.fillStyle=G,$.beginPath(),$.arc(W,q,K.exam===this.hover?9.5:8,0,Math.PI*2),$.fill(),$.fillStyle="#101713",$.font=`600 9px ${$4}`,$.textAlign="center",$.fillText(String(X+1),W,q+3),$.textAlign="left",$.globalAlpha=1,this.badges.push({x:W,y:q,exam:K.exam})})}drawSkill($,J,Q,Z){let K={x:40,y:48,w:Q-52,h:Z-72,lane:!0};if(this.cells.push(K),this.lane($,J,K),this.grid($,K,[0,0.25,0.5,0.75,1],(W)=>W===0.25||W===0.75?"":K5(W)),this.curriculum)this.path($,J,K,J.exams.map((W)=>W.difficulty),{color:"rgba(181,215,180,0.35)",width:1,dash:[2,3],fill:"rgba(181,215,180,0.06)"});let X=[];J.scenarios.forEach((W,Y)=>{if(this.hidden.skill.has(W.key))return;let q=O$(Y),G=R$(J.exams.map((U)=>U.stats[W.key]?.[this.words.stat]??0),this.smooth),H=this.highlight?this.highlight===W.key:Y===this.focus;this.path($,J,K,G,{color:q,width:H?2.6:1.4,alpha:this.highlight&&!H?0.25:H?1:0.7,dash:W.in_training?[]:[4,3]}),X.push([G,q])}),this.stepAxis($,K),this.markers($,J,K,X)}drawOutcomes($,J,Q,Z){let K=J.scenario(this.focus).key,X={x:40,y:48,w:Q-52,h:Z-72,lane:!0};this.cells.push(X),this.lane($,J,X);let W=this.config.outcomes.filter((H)=>!this.hidden.outcomes.has(H.key)),Y=W.map((H)=>R$(J.exams.map((U)=>U.stats[K]?.[`rate_${H.key}`]??0),this.smooth)),q=J.exams,G=q.map(()=>0);W.forEach((H,U)=>{let F=Y[U]??[],V=G.map((D,M)=>D+(F[M]??0));$.globalAlpha=this.highlight&&this.highlight!==H.key?0.25:0.88,$.fillStyle=H.color,$.beginPath(),q.forEach((D,M)=>{let R=this.xOf(X,D.steps),O=X.y+X.h-Math.min(V[M]??0,1)*X.h;if(M)$.lineTo(R,O);else $.moveTo(R,O)});for(let D=q.length-1;D>=0;D--)$.lineTo(this.xOf(X,q[D]?.steps??0),X.y+X.h-Math.min(G[D]??0,1)*X.h);$.closePath(),$.fill(),$.globalAlpha=1;let N=-1,z=0;if(q.forEach((D,M)=>{let R=F[M]??0,O=this.xOf(X,D.steps);if(R>N&&O>X.x+30&&O<X.x+X.w-90)N=R,z=M}),N*X.h>16)$.fillStyle="rgba(16,23,19,0.85)",$.font=`500 11px ${B7}`,$.fillText(H.title,this.xOf(X,q[z]?.steps??0)-20,X.y+X.h-((G[z]??0)+N/2)*X.h+4);G=V}),this.grid($,X,[0,0.25,0.5,0.75,1],(H)=>H===0.25||H===0.75?"":K5(H)),this.stepAxis($,X),this.markers($,J,X)}drawStrategy($,J,Q,Z){let K=J.scenario(this.focus).key,X=this.config.metrics.filter((F)=>!this.hidden.strategy.has(F.key));if(!X.length){$.fillStyle="rgba(255,255,255,0.5)",$.font=`12px ${B7}`,$.fillText("Switch a measure on in the legend.",20,30);return}let W=Math.min(X.length,3),Y=Math.ceil(X.length/W),q=26,G=18,H=(Q-12-q*(W-1))/W,U=(Z-6-G*(Y-1))/Y;X.forEach((F,V)=>{let N={x:V%W*(H+q)+6,y:Math.floor(V/W)*(U+G)+30,w:H-6,h:U-44};this.cells.push(N);let z=J.exams.map((O)=>O.stats[K]?.[F.key]??null),D=Math.max(...z.filter((O)=>O!==null),0.000001)*1.12,M=R$(z,this.smooth).map((O)=>O===null?null:O/D);$.globalAlpha=this.highlight&&this.highlight!==F.key?0.3:1,$.font=`500 12px ${B7}`,$.fillStyle="rgba(255,255,255,0.88)",$.fillText(F.title,N.x,N.y-16);let R=z[this.hover??this.exam];if($.font=`500 12px ${$4}`,$.fillStyle=F.color,$.textAlign="right",$.fillText(R!==null&&R!==void 0?F.format(R):"–",N.x+N.w,N.y-16),$.textAlign="left",F.better)$.font=`10px ${B7}`,$.fillStyle="rgba(255,255,255,0.38)",$.fillText(F.better,N.x,N.y-4);this.grid($,N,[0,0.5,1]),this.path($,J,N,M,{color:F.color,width:1.8,fill:`${F.color}1f`}),$.font=`10px ${$4}`,$.fillStyle="rgba(255,255,255,0.35)",$.fillText(F.format(D/1.12),N.x+2,N.y+10),$.globalAlpha=1,this.markers($,J,N,[[M,F.color]])})}onMove($){let J=this.run;if(!J)return;let Q=this.canvas.getBoundingClientRect(),Z=$.clientX-Q.left,K=$.clientY-Q.top,X=this.cells.find((H)=>Z>=H.x-8&&Z<=H.x+H.w+8&&K>=H.y-30&&K<=H.y+H.h+20)??this.cells[0];if(!X)return;let W=Math.min(Math.max((Z-X.x)/X.w,0),1),Y=W*W*this.maxSteps,q=0;J.exams.forEach((H,U)=>{if(Math.abs(H.steps-Y)<Math.abs((J.exams[q]?.steps??0)-Y))q=U});let G=X.lane?this.badges.find((H)=>Math.hypot(H.x-Z,H.y-K)<10):void 0;if(G)q=G.exam;if(q!==this.hover)this.hover=q,this.draw();this.showTip(J,q,Z,K,Q.width)}showTip($,J,Q,Z,K){let X=$.exam(J),W=(H,U,F)=>`<div class="tr"><em style="background:${H}"></em><span>${U}</span><b>${F}</b></div>`,Y="";if(this.view==="skill"){if(Y=$.scenarios.map((H,U)=>({s:H,k:U,v:X.stats[H.key]?.[this.words.stat]??0})).filter(({s:H})=>!this.hidden.skill.has(H.key)).sort((H,U)=>U.v-H.v).map(({s:H,k:U,v:F})=>W(O$(U),H.title,K5(F))).join(""),this.curriculum)Y+=W("rgba(181,215,180,0.4)","Curriculum",K5(X.difficulty))}else if(this.view==="outcomes"){let H=this.focusStats($,J);Y=this.config.outcomes.filter((U)=>!this.hidden.outcomes.has(U.key)).map((U)=>W(U.color,U.title,K5(H[`rate_${U.key}`]??0))).join("")}else{let H=this.focusStats($,J);Y=this.config.metrics.filter((U)=>!this.hidden.strategy.has(U.key)).map((U)=>W(U.color,U.title,H[U.key]!==void 0?U.format(H[U.key]??0):"–")).join(""),Y+=W("#b5d7b4",this.words.title,K5(H[this.words.stat]??0))}let q=this.milestones.map((H,U)=>({m:H,n:U})).filter(({m:H})=>H.exam===J).map(({m:H,n:U})=>`<div class="tm" style="--c:${this.kindColor(H.kind)}"><b>${U+1}</b><span>${H.title}<i>${H.detail}</i></span></div>`).join("");this.tip.innerHTML=`<div class="th"><b>Checkpoint ${J+1}</b><span>${E5(X.steps)} steps · ${_5(X.seconds)}</span></div>`+q+Y+`<div class="tf">${J===this.exam?"Shown in 3D now":"Click to watch this checkpoint"}</div>`,this.tip.classList.add("show");let G=this.tip.offsetWidth;this.tip.style.left=`${Q+16+G>K?Q-G-16:Q+16}px`,this.tip.style.top=`${Math.max(4,Z-40)}px`}}class w${kinds;onSeek;words;slider=r("exam",HTMLInputElement);marks=r("marks");list=r("milestone-list");count=r("ms-count");checkpoint=r("checkpoint");score=r("exam-score");constructor($,J,Q=y5){this.kinds=$;this.onSeek=J;this.words=Q;this.slider.oninput=()=>J(Number(this.slider.value))}color($){return this.kinds[$.kind]?.color??"var(--warn)"}load($,J){this.slider.max=String($.exams.length-1);let Q=$.exams.length;this.marks.innerHTML=J.map((Z,K)=>`<button class="mark" style="left:${100*Z.exam/Math.max(Q-1,1)}%;background:${this.color(Z)}" data-exam="${Z.exam}" title="${K+1}. ${Z.title}: ${Z.detail}"></button>`).join(""),this.list.innerHTML=J.length?J.map((Z,K)=>`<li data-exam="${Z.exam}" style="--c:${this.color(Z)}"><span><em>${K+1}</em>${E5($.exams[Z.exam]?.steps??0)}</span><b>${Z.title}</b><i>${Z.detail}</i></li>`).join(""):"<li><i>No milestones yet: the model is still learning.</i></li>";for(let Z of document.querySelectorAll("#marks [data-exam], #milestone-list [data-exam]"))Z.onclick=()=>this.onSeek(Number(Z.dataset.exam))}show($,J,Q,Z){this.slider.value=String(J);let K=$.exam(J);this.checkpoint.innerHTML=`<b>Checkpoint ${J+1}</b> / ${$.exams.length} · ${E5(K.steps)} steps · `+`${_5(K.seconds)} of training · curriculum ${(100*K.difficulty).toFixed(0)}%`;let X=K.stats[$.scenario(Q).key]??{};this.score.textContent=`${Math.round(100*(X[this.words.stat]??0))}% of ${$.index.seeds} exam attempts ${this.words.attemptsDo}`;let W=Z.filter((q)=>q.exam<=J),Y=W.at(-1);for(let q of this.list.querySelectorAll("li[data-exam]"))q.classList.toggle("ahead",Number(q.dataset.exam)>J),q.classList.toggle("now",Y!==void 0&&Number(q.dataset.exam)===Y.exam);for(let q of this.marks.querySelectorAll(".mark"))q.classList.toggle("ahead",Number(q.dataset.exam)>J);this.count.textContent=Z.length?`${W.length} / ${Z.length} reached`:""}}var F8=($)=>{let J=Math.abs($);return J>=100?$.toFixed(0):J>=10?$.toFixed(1):$.toFixed(2)};function $Z($,J){return $.find(([Q])=>J<Q)?.[1]??$.at(-1)?.[1]??""}function CG($){if($.unit==="deg"&&$.hi>=360)return[0,360];let J=Math.min($.lo,$.nominal,$.easy),Q=Math.max($.hi,$.nominal,$.easy);if(J===Q)return[J*0.5,Q*1.5||1];let Z=Q-J;if(J<0&&Q>0){let K=Math.max(-J,Q)*1.25;return[-K,K]}return[J>=0?Math.max(0,J-Z*0.25):J-Z*0.25,Q+Z*0.5]}var LG=($)=>`
  <svg class="dial" data-dial="${$}" viewBox="-32 -32 64 64" aria-label="Drag to set the direction">
    <circle r="29" class="ring" />
    ${[0,90,180,270].map((J)=>`<line class="tick" x1="0" y1="-29" x2="0" y2="-25" transform="rotate(${J})" />`).join("")}
    <g class="ship"><path d="M -4 7 L -4 -5 L 0 -9 L 4 -5 L 4 7 Z" /></g>
    <g class="arrow"><line x1="0" y1="10" x2="0" y2="-20" /><path d="M -5 -15 L 0 -23 L 5 -15 Z" /></g>
  </svg>`;class E${root;table;values;vocabulary;hooks;byName;paired;view=0;constructor($,J,Q,Z,K){this.root=$;this.table=J;this.values=Q;this.vocabulary=Z;this.hooks=K;this.byName=new Map(J.map((X)=>[X.name,X])),this.paired=new Set(Object.values(Z.compasses).map((X)=>X.magnitude)),this.render()}value($){return this.values[$]??0}formatParam($,J){let Q=this.vocabulary,Z=Q.words[$.name];if(Z)return`${$Z(Z,J)}${$.unit==="0-1"?"":` · ${F8(J)} ${$.unit}`}`;if(Q.percent.has($.name))return`${Math.round(J*100)}%`;let K=Q.formats?.[$.name];if(K)return K(J);if($.unit==="kg")return`${(J/1000).toFixed(1)} t`;if($.unit==="N")return`${(J/1000).toFixed(J>=1e5?0:1)} kN`;if($.unit==="N/m")return`${(J/1000).toFixed(0)} kN/m`;if($.unit==="N·s/m")return`${(J/1000).toFixed(0)} kN·s/m`;if($.unit==="x")return`×${J.toFixed(2)}`;if($.unit==="-")return F8(J);return`${F8(J)} ${$.unit}`}render(){let $=new Map;for(let Q of this.table)$.set(Q.group,[...$.get(Q.group)??[],Q]);let J=this.root.querySelector("details")?new Set(Array.from(this.root.querySelectorAll("details[open]")).map((Q)=>Q.dataset.group)):new Set(this.vocabulary.openGroups);if(this.root.innerHTML=this.vocabulary.groups.filter((Q)=>$.has(Q)).map((Q)=>{let Z=this.vocabulary.compasses,K=[...$.get(Q)??[]].sort((W,Y)=>Number(!!Z[Y.name])-Number(!!Z[W.name])),X=Q==="planet"&&this.vocabulary.planets?this.planetRow():K.map((W)=>this.row(W)).join("");return`<details data-group="${Q}" ${J.has(Q)?"open":""}><summary>${Q}</summary>${X}</details>`}).join(""),this.table.some((Q)=>Q.train))this.root.insertAdjacentHTML("afterbegin",`<div class="trained-legend">
          <span title="Conditions real boosters fly in"><span class="swatch"></span>Realistic</span>
          <span title="No real mission would try this"><span class="swatch beyond"></span>Beyond real limits</span>
        </div>`);this.wire(),this.refresh()}head($,J){let Q=this.hooks.nextLaunch(J)?'<i title="Applies at the next launch">⟲</i>':"";return`<div class="ctl-head"><span class="name">${$}${Q}</span><span class="val" data-val="${J}"></span></div>`}slider($){let[J,Q]=CG($),Z=J<0&&Q>0?"bipolar":"",K=(q)=>Math.min(Math.max((q-J)/(Q-J),0),1),[X=J,W=Q]=$.train??[],Y=$.train?` style="--t0:${K(X).toFixed(4)};--t1:${K(W).toFixed(4)}"`:"";return`<input type="range" class="${Z}${$.train?" zoned":""}"${Y} min="${J}" max="${Q}" step="${(Q-J)/400}" value="${this.value($.name)}" data-param="${$.name}" />`}untrained($,J){if(!$.train)return!1;let[Q=$.lo,Z=$.hi]=$.train,K=Math.max(Math.abs(Z-Q),Math.abs($.hi-$.lo),0.000000001)*0.005;return J<Q-K||J>Z+K}row($){let J=this.vocabulary;if(this.paired.has($.name)||$.name==="gravity"&&J.planets)return"";let Q=J.compasses[$.name];if(Q){let K=this.byName.get(Q.magnitude);if(!K)return"";return`<div class="ctl compass-row" title="${$.help}. Drag the compass; it turns with the camera, so the arrow points the real way on screen.">
        ${LG($.name)}
        <div class="compass-side">${this.head(Q.title,Q.magnitude)}${this.slider(K)}<div class="sub" data-sub="${$.name}"></div></div>
      </div>`}let Z=J.titles[$.name]??$.name.replaceAll("_"," ");if($.unit==="count"){let K=[];for(let W=Math.min($.lo,$.nominal);W<=Math.max($.hi,$.nominal);W++)K.push(W);let X=J.notes?.[$.name];return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}
        <div class="segmented" data-param="${$.name}">${K.map((W)=>`<button data-value="${W}">${W}</button>`).join("")}</div>${X?`<div class="sub">${X}</div>`:""}</div>`}return`<div class="ctl" title="${$.help}">${this.head(Z,$.name)}${this.slider($)}</div>`}planetRow(){let $=this.vocabulary.planets??{},J=["air_density","scale_height"].map((Q)=>this.byName.get(Q)).filter((Q)=>!!Q);return`<div class="ctl" title="Gravity and air of the world it lands on">${this.head("Planet","gravity")}
      <div class="segmented" data-planet>${Object.keys($).map((Q)=>`<button data-value="${Q}">${Q}</button>`).join("")}</div></div>
      ${J.map((Q)=>this.row(Q)).join("")}`}wire(){for(let $ of this.root.querySelectorAll("input[type=range]"))$.oninput=()=>this.set($.dataset.param??"",Number($.value));for(let $ of this.root.querySelectorAll(".segmented[data-param] button"))$.onclick=()=>{this.set($.parentElement?.dataset.param??"",Number($.dataset.value)),$.blur()};for(let $ of this.root.querySelectorAll("[data-planet] button"))$.onclick=()=>{for(let[J,Q]of Object.entries(this.vocabulary.planets?.[$.dataset.value??""]??{}))this.set(J,Q);this.render(),$.blur()};for(let $ of this.root.querySelectorAll("svg.dial")){let J=$.dataset.dial??"",Q=(Z)=>{let K=$.getBoundingClientRect(),X=Z.clientX-(K.left+K.width/2),W=Z.clientY-(K.top+K.height/2);if(Math.hypot(X,W)<3)return;let Y=Math.atan2(-X,-W)*180/Math.PI;this.set(J,(Math.round(Y+this.view)%360+360)%360)};$.onpointerdown=(Z)=>{$.setPointerCapture(Z.pointerId),$.classList.add("dragging"),Q(Z),$.onpointermove=Q},$.onpointerup=()=>{$.onpointermove=null,$.classList.remove("dragging")}}}set($,J){if(!$)return;this.values[$]=J,this.refresh(),this.hooks.onChange($)}refresh(){let $=this.vocabulary;for(let Q of this.root.querySelectorAll("[data-val]")){let Z=this.byName.get(Q.dataset.val??"");if(!Z)continue;Q.textContent=Z.name==="gravity"?`${this.value("gravity").toFixed(2)} m/s²`:this.paired.has(Z.name)?`${F8(this.value(Z.name))} ${Z.unit}`:this.formatParam(Z,this.value(Z.name));let K=this.untrained(Z,this.value(Z.name));Q.classList.toggle("untrained",K),Q.title=K&&Z.train?`Beyond real limits (realistic: ${F8(Z.train[0]??Z.lo)} to ${F8(Z.train[1]??Z.hi)} ${Z.unit})`:""}for(let Q of this.root.querySelectorAll("input[type=range]")){let Z=this.byName.get(Q.dataset.param??"");if(document.activeElement!==Q)Q.value=String(this.value(Q.dataset.param??""));Q.classList.toggle("beyond",!!Z&&this.untrained(Z,this.value(Z.name)))}for(let Q of this.root.querySelectorAll(".segmented[data-param]")){let Z=this.byName.get(Q.dataset.param??"");for(let K of Q.querySelectorAll("button"))K.classList.toggle("on",Number(K.dataset.value)===this.value(Q.dataset.param??"")),K.classList.toggle("untrained",!!Z&&this.untrained(Z,Number(K.dataset.value)))}let J=Object.entries($.planets??{}).find(([,Q])=>Math.abs((Q.gravity??0)-this.value("gravity"))<0.05)?.[0];for(let Q of this.root.querySelectorAll("[data-planet] button"))Q.classList.toggle("on",Q.dataset.value===J);for(let[Q,Z]of Object.entries($.compasses)){let K=this.root.querySelector(`[data-sub="${Q}"]`);if(!K)continue;let X=this.value(Q)+180,W=$Z($.words[Z.magnitude]??[],this.value(Z.magnitude)),Y=this.value(Z.magnitude)<0.05;K.textContent=Y?W:Z.from?`${W} from ${$.sideOf(X)}`:`${W}, rolling in from ${$.sideOf(X)}`}this.turn(this.view,!0)}turn($,J=!1){if(!J&&Math.abs($-this.view)<0.2)return;this.view=$;for(let Q of this.root.querySelectorAll("svg.dial")){let Z=Q.dataset.dial??"",K=this.vocabulary.compasses[Z],X=K?this.byName.get(K.magnitude):void 0;if(!K||!X)continue;let W=Math.min(this.value(K.magnitude)/Math.max(X.hi,0.000001),1);Q.querySelector(".ship")?.setAttribute("transform",`rotate(${$})`),Q.querySelector(".arrow")?.setAttribute("transform",`rotate(${$-this.value(Z)}) scale(${0.55+0.45*W})`),Q.classList.toggle("still",W<0.02)}}}var _$=["supercut","test","watch"],kG=99,JZ=0.75;class C${mission;params;services;cameras;landing;model;parts;learning;timeline;supercutView;live;controls=null;mode="watch";run=null;exam=0;scenario=0;attempt=0;t=0;playing=!0;speed=1;flight=null;milestones=[];ghostsOn=!1;ghosts=[];frame={};ghostFrame={};prev=null;lastIndex=-1;happened=new Set;endHold=0;fired=!1;autoRestart=!1;confidence=null;lapse=null;lapseAt=0;lapseWanted=!0;advancing=!1;plan=null;lastBoom=0;labelLandedAt=0;elapsed=0;clock=new a8;swarmPoints=[];wind=new C;anchor=new C;worldTimer=null;success;constructor($,J,Q){this.mission=$;this.params=J;this.services=Q;let{stage:Z,environment:K,effects:X,sound:W,keyboard:Y,help:q}=Q;this.success=$.success??y5,this.landing=$.createSite(K),this.model=$.createVehicle(K.root),this.parts=new O7(this.model.group),Z.onPrepare(()=>{this.parts.update();for(let H of this.ghosts)if(H.model.group.visible)H.parts.update()}),X.setSurface((H)=>this.landing.surfaceAt(H)),K.onLightning=(H)=>W.thunder(H);let G={vehicle:(H)=>this.model.group.getWorldPosition(H),swarm:()=>{let H=this.ghosts.filter((U)=>U.model.group.visible);while(this.swarmPoints.length<H.length)this.swarmPoints.push(new C);return H.map((U,F)=>U.model.group.getWorldPosition(this.swarmPoints[F]))},site:(H)=>this.landing.anchor(H),floor:()=>this.landing.floor(),shake:()=>X.shake};this.cameras=new X$(Z.camera,Z.canvas,Y,G,q,$.siteCameras),this.learning=new B$({...$.learning,kinds:$.milestones.kinds,success:this.success},(H)=>void this.seek(H)),this.timeline=new w$($.milestones.kinds,(H)=>void this.seek(H),this.success),this.supercutView=new z$($.tallies,$.brand,$.supercutPilots),this.live=new V$($.simulator,J.values()),Z.onResize(()=>this.learning.draw()),this.wire(),this.cameras.set("drone",!0)}async start(){let $=r("loading"),J=new URLSearchParams(location.search),Q=await this.services.runs.list(),Z=Q.find((q)=>q.name===J.get("run")),K=J.has("runs")?Q:[Z??Q.find((q)=>q.best)??Q[0]].filter((q)=>q!==void 0),X=r("run",HTMLSelectElement);X.innerHTML=K.map((q)=>`<option value="${q.name}">${q.name} · ${q.exams} exams</option>`).join(""),X.style.display=K.length>1?"":"none";let W=K[0];if(!W){$.textContent="No runs yet. Fetch one with `bun run fetch NAME`, then reload.";return}X.value=W.name,X.onchange=()=>{this.loadRun(X.value),X.blur()},this.animate(),await this.loadRun(W.name);let Y=J.get("mode");await this.setMode(_$.find((q)=>q===Y)??_$.find((q)=>document.body.classList.contains(q))??"watch")}pickable($){return $.scenarios.map((J,Q)=>[Q,J.title]).filter(([J])=>!this.mission.hiddenScenarios.has($.scenario(J).key))}async loadRun($){let J=r("loading");J.style.display="flex",J.textContent=`Loading ${$}…`;let Q=await this.services.runs.open($);this.run=Q,r("scenario",HTMLSelectElement).innerHTML=this.pickable(Q).map(([K,X])=>`<option value="${K}">${X}</option>`).join(""),this.milestones=DJ(Q,this.mission.milestones.book,Object.keys(this.mission.milestones.kinds),this.success.stat);let Z=Q.bestExam;r("model-facts").textContent=`${x5(a5.pilotParameters(Q.index.policy_layout))}-parameter neural pilot · `+`~${x5(l7(Q,Z,this.mission.simulator.controlDt))} practice flights · ${_5(Q.exam(Z).seconds)} on one GPU`,this.timeline.load(Q,this.milestones),this.scenario=0,await Q.loadScenario(0),await this.setExam(0),await this.setScenario(0),J.style.display="none",Q.warmUp()}async setExam($){let J=this.run;if(!J)return;if(this.exam=Math.max(0,Math.min(J.exams.length-1,$)),this.flight=await J.flightsOf(this.exam),this.restart(),this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.mode==="watch"){let Q=this.milestones.map((Z,K)=>({milestone:Z,number:K+1})).filter(({milestone:Z})=>Z.exam===this.exam);this.services.announcer.milestones(Q,this.milestones.length,this.mission.milestones.kinds)}if(this.ghostsOn)await this.buildGhosts();if(this.mode==="test")await this.loadPolicy()}async seek($){if(this.lapse)this.lapseWanted=!1,this.stopLapse();await this.setExam($)}scenarioParams(){return this.run?.scenario(this.scenario).params??{}}async setScenario($){let J=this.run;if(!J)return;await J.loadScenario($),this.scenario=$,r("scenario",HTMLSelectElement).value=String($);let Q=J.scenario($);this.configureWorld(Q.params);let Z=this.mission.comHeight(null,Q.params);this.model.setComHeight(Z);for(let K of this.ghosts)K.model.setComHeight(Z);r("scenario-tag").textContent=Q.in_training?"":"NEVER TRAINED ON",this.timeline.show(J,this.exam,this.scenario,this.milestones),this.learning.update(J,this.exam,this.scenario,this.milestones),this.restart()}configureWorld($){this.services.environment.configure(this.mission.look($)),this.landing.configure($)}restart(){if(this.mode==="test"){this.launch();return}this.restartVisuals()}restartVisuals(){let{effects:$,exhaust:J,announcer:Q}=this.services;if(this.t=0,this.landing.resetEffects(),this.endHold=0,this.fired=!1,this.lastIndex=-1,this.happened=new Set,$.clear(),J.clear(),this.model.group.visible=!0,this.model.reset(),Q.clear(),this.prev=null,this.flight&&this.run&&this.mode!=="test")this.confidence=this.run.series(this.flight,this.scenario,this.attempt,"confidence");if(this.plan)this.resetSupercut()}async setMode($){let J=this.mode==="supercut";this.mode=$;for(let Q of _$)document.body.classList.toggle(Q,Q===$);for(let Q of r8("[data-mode]"))Q.classList.toggle("on",Q.dataset.mode===$);if(r("charts").classList.remove("open"),r("charts-toggle").classList.remove("on"),$!=="test")this.live.stop();if(this.lapse)this.stopLapse();if(r("watch-next").classList.remove("show"),$==="supercut"){await this.buildSupercut();return}if(J)this.plan=null,this.cameras.setSwarmShot(!1),await this.setExam(this.exam),await this.buildGhosts();if($==="test")this.fillPilots(!0),this.applyPreset(this.scenario),await this.loadPolicy(),this.launch();else if(await this.setScenario(this.scenario),this.lapseWanted)await this.startLapse()}async startLapse(){let $=this.run;if(!$)return;let J=$.bestExam,Q=await Promise.all($.exams.slice(0,J+1).map((X,W)=>$.flightsOf(W))),Z=(X)=>this.outcome($.outcomeOf(X,this.scenario,this.attempt))?.name===this.success.outcome,K=Q.findIndex(Z);this.lapse=rQ(Q.map((X)=>$.endOf(X,this.scenario,this.attempt)/$.hz),K>=0?[K]:[],this.milestones.map((X)=>X.exam)),this.lapseAt=0,this.setSpeed(R7.speed),this.playing=!0,r("play").textContent="❚❚",r("lapse").classList.add("on"),r("watch-next").classList.remove("show"),await this.setExam(this.lapse[0]??0)}stopLapse(){this.lapse=null,this.setSpeed(1),r("lapse").classList.remove("on")}async advanceLapse(){let $=this.lapse?.[this.lapseAt+1];if($===void 0){this.stopLapse(),r("watch-next").classList.add("show");return}this.advancing=!0,this.lapseAt+=1,this.autoRestart=!0,await this.setExam($),this.advancing=!1}setSpeed($){this.speed=$,r("speed",HTMLSelectElement).value=String($)}fillPilots($){let J=this.run;if(!J)return;let Q=J.exams.length-1,Z=J.bestExam,K=(Y)=>Y===Z?"Best model":Y===Q?"Final checkpoint":`Checkpoint ${Y+1}`,X=r("pilot",HTMLSelectElement);if(X.innerHTML=J.exams.map((Y,q)=>({e:Y,i:q})).filter(({i:Y})=>!J.packed||Y===Z).reverse().map(({e:Y,i:q})=>`<option value="${q}">${K(q)} · ${E5(Y.steps)} steps</option>`).join(""),$)this.exam=Z;let W=X.closest("label");if(W)W.style.display=J.packed?"none":"";X.value=String(this.exam)}async loadPolicy(){let $=this.run;if(!$)return;let J=await fetch($.policyUrl(this.exam));if(!J.ok)throw Error(`Cannot load the model: ${J.status}`);let Q=a5.fromBuffer(await J.arrayBuffer(),$.index.policy_layout);this.live.policy=this.mission.preparePilot?await this.mission.preparePilot($,Q):Q,r("pilot",HTMLSelectElement).value=String(this.exam)}applyPreset($){let J=this.run;if(!J)return;this.live.params=this.params.values(J.scenario($).params),this.controls=new E$(r("sandbox-sliders"),this.params.specs,this.live.params,this.mission.controls,{nextLaunch:(Z)=>this.mission.startOnly.has(Z)||this.params.spec(Z)?.group==="start",onChange:(Z)=>{let K=this.params.spec(Z)?.group??"";if(this.mission.worldGroups.has(K)||Z.startsWith("wind"))this.scheduleWorldUpdate()}});let Q=r("sandbox-preset",HTMLSelectElement);Q.innerHTML=this.pickable(J).map(([Z,K])=>`<option value="${Z}">${K}</option>`).join(""),Q.value=String($),this.configureWorld(this.live.params)}scheduleWorldUpdate(){if(this.worldTimer)clearTimeout(this.worldTimer);this.worldTimer=setTimeout(()=>this.configureWorld(this.live.params),150)}launch(){this.live.launch(),this.model.setComHeight(this.mission.comHeight(null,this.live.params)),this.restartVisuals()}clearGhosts(){for(let $ of this.ghosts)$.parts.dispose(),$.model.dispose(),$.model.group.traverse((J)=>J.geometry?.dispose());this.ghosts=[]}ghostModel($,J){let Q=this.mission.createVehicle(this.services.environment.root,{ghost:!0,tint:$,opacity:J});return{model:Q,parts:new O7(Q.group)}}async buildGhosts(){this.clearGhosts();let $=this.run;if(!this.ghostsOn||!$)return;let J=Math.min(10,this.exam+1),Q=[...new Set(Array.from({length:J},(K,X)=>Math.round(X/Math.max(J-1,1)*this.exam)))],Z=this.mission.comHeight(null,this.scenarioParams());for(let K of Q){if(K===this.exam)continue;let X=this.exam?K/this.exam:0,{model:W,parts:Y}=this.ghostModel(new V0().setHSL(0.33*X,0.9,0.55));W.setComHeight(Z),this.ghosts.push({exam:K,attempt:null,label:null,model:W,parts:Y,flight:await $.flightsOf(K),ended:!1})}}async buildSupercut($=null){let J=this.run;if(!J)return;let Q=r("loading");Q.style.display="flex",Q.textContent="Gathering every attempt…";let Z=await Promise.all(J.exams.map((F,V)=>J.flightsOf(V)));Q.style.display="none";let K=J.bestExam,X=(F)=>N$(J,Z,F,K)!==null,W=$??J.scenarios.findIndex((F)=>F.key===this.mission.supercutScenario);if(W<0||!X(W))W=this.pickable(J).find(([F])=>X(F))?.[0]??Math.max(W,0);let Y=r("supercut-scenario",HTMLSelectElement);Y.innerHTML=this.pickable(J).map(([F,V])=>`<option value="${F}" ${X(F)?"":"disabled"}>${V}${X(F)?"":" · no landing yet"}</option>`).join(""),Y.value=String(W);let q=aQ(J,Z,W,kG,{earlierLandings:this.mission.supercutLandings,leaveOut:this.mission.supercutLeavesOut,few:this.mission.supercutFew,clearance:this.mission.supercutClearance});await J.loadScenario(W),this.scenario=W,this.attempt=q.hero.attempt,this.exam=q.hero.exam,this.flight=Z[q.hero.exam]??null;let G=J.scenario(W).params;this.configureWorld(G);let H=this.mission.comHeight(null,G);this.model.setComHeight(H),this.clearGhosts();for(let F of q.others){let V=q.hero.exam>1?F.exam/(q.hero.exam-1):0,N=F.label?new V0().setHSL(0.33,0.55,0.62):new V0().setHSL(0.11*V,0.85,0.55),z=Z[F.exam];if(!z)continue;let{model:D,parts:M}=this.ghostModel(N,F.label?0.8:0.55);D.setComHeight(H),this.ghosts.push({exam:F.exam,attempt:F.attempt,label:F.label??null,model:D,parts:M,flight:z,ended:!1})}this.plan=q;let U=this.mission.simulator.controlDt;this.supercutView.show(J,q,l7(J,q.hero.exam,U),this.trainingTallies(J.exams[q.hero.exam]?.totals)),this.setSpeed(1),this.playing=!0,this.cameras.setSwarmShot(!0),this.restart()}trainingTallies($){if(!$)return null;let J={};for(let Q of this.mission.outcomes)if(Q.tally)J[Q.tally]=(J[Q.tally]??0)+($[Q.name]??0);return J}resetSupercut(){this.supercutView.reset();for(let $ of this.ghosts)$.ended=!1,$.model.group.visible=!0}outcome($){return this.mission.outcomes[Math.round($)]}ghostEnded($,J){let Q=this.outcome(J.outcome);if(!Q)return;this.supercutView.add(Q.tally);let{effects:Z,sound:K}=this.services,X=$.model.group.getWorldPosition(new C),W=performance.now(),Y=this.services.stage.camera.position.distanceTo(X);if(Q.effect==="splash"){if(Z.splash(new C(X.x,0.5,X.z),0.35),W-this.lastBoom>220)K.splash(Y*1.5,JZ)}else if(Q.effect!=="none"){if(Z.explode(X,new C(J.vx,J.vz,-J.vy),0.3,0.03),W-this.lastBoom>220)K.explosion(Y*1.5,JZ)}if(this.lastBoom=W,$.label&&Q.name===this.success.outcome)this.services.announcer.callout($.label,"good"),this.labelLandedAt=W}async startRecording($){let{recorder:J,sound:Q}=this.services;if(J.active||!this.run)return;let Z=this.recordOptions();if(Z.sound&&!Q.enabled)r("sound").click();if(await new Promise((K)=>setTimeout(K,300)),document.body.classList.add("recording"),this.supercutView.status.textContent="Recording… it stops by itself after the landing",J.start($,{audio:Z.sound?Q.recordingStream():null,overlay:Z.titles?this.supercutView.overlay:()=>{return},filename:`${this.mission.brand.split("/").pop()?.trim().toLowerCase()??"video"}-${this.run.name}-${this.run.scenario(this.scenario).key}`,scale:Z.scale}),Z.camera==="auto")this.cameras.setAutoCut(!0);else this.cameras.set(Z.camera);this.playing=!0,this.restart()}recordOptions(){return{camera:r("rec-camera",HTMLSelectElement).value,scale:r("rec-quality",HTMLSelectElement).value==="2"?2:1,titles:r("rec-titles",HTMLInputElement).checked,sound:r("rec-sound",HTMLInputElement).checked}}wireRecordOptions(){r("rec-landscape").insertAdjacentHTML("afterend",'<button id="rec-square" title="1080×1080 for Instagram and X feeds">● Record 1:1</button>');let $=["drone","site","far","bird"].map((Z)=>`<option value="${Z}">${Z==="drone"?"Wide, every attempt":this.cameras.label(Z)}</option>`);this.supercutView.status.insertAdjacentHTML("beforebegin",`<div id="rec-options">
        <label title="Cut between the cameras by itself like a broadcast, or keep one camera throughout">Camera<select id="rec-camera"><option value="auto">Auto-cut</option>${$.join("")}</select></label>
        <label title="1080p, or 4K (each side doubled; larger files)">Quality<select id="rec-quality"><option value="1">1080p</option><option value="2">4K</option></select></label>
        <label><input type="checkbox" id="rec-titles" />Titles</label>
        <label><input type="checkbox" id="rec-sound" />Sound</label>
      </div>`);let J=[["rec-camera","value","auto"],["rec-quality","value","1"],["rec-titles","checked","1"],["rec-sound","checked","1"]],Q=()=>{let Z=this.recordOptions(),K=[Z.sound?"sound":"",Z.titles?"titles":""].filter(Boolean).join(" and ");this.supercutView.status.textContent=`Records from the start to the landing${K?`, with ${K}`:""}.`};for(let[Z,K,X]of J){let W=r(Z),Y=l5.get(`hoverslam.${Z}`)??X;if(K==="checked")W.checked=Y==="1";else if([...W.options].some((q)=>q.value===Y))W.value=Y;W.onchange=()=>{l5.set(`hoverslam.${Z}`,K==="checked"?W.checked?"1":"0":W.value),Q(),W.blur()}}Q(),r("rec-square").onclick=()=>void this.startRecording("square")}holdRecordingShot($){let J=this.mission.recordingShots,Q=this.run;if(!J?.length||!Q||!this.plan||"none"in this.plan.hero||!this.flight)return;let Z=Q.endOf(this.flight,this.scenario,this.attempt)/Q.hz,K=$.ended?this.endHold:$.t-Z;this.cameras.holdShot(J.find((X)=>K>=X.from&&K<X.to)?.camera??null)}async finishRecording(){let $=await this.services.recorder.stop();if(this.cameras.setAutoCut(!1),document.body.classList.remove("recording"),$)this.supercutView.status.textContent=`Saved ${$.name} · ${$.seconds.toFixed(0)} s · ${($.blob.size/1e6).toFixed(1)} MB`}wire(){let{sound:$}=this.services,J=r("play"),Q=()=>{this.playing=!this.playing,J.textContent=this.playing?"❚❚":"▶"};J.onclick=Q,r("restart").onclick=()=>this.restart();for(let[M,R]of[["top","--top-h"],["timeline","--bottom-h"],["telemetry","--telemetry-h"]]){let O=r(M);new ResizeObserver(()=>document.body.style.setProperty(R,`${O.offsetHeight}px`)).observe(O)}let Z=r("scenario",HTMLSelectElement);Z.onchange=()=>{this.setScenario(Number(Z.value)),Z.blur()};let K=r("attempt",HTMLSelectElement);K.onchange=()=>{this.attempt=Number(K.value),this.restart()};let X=r("speed",HTMLSelectElement);X.onchange=()=>{this.speed=Number(X.value),X.blur()};let W=r("lapse");W.onclick=()=>{if(this.lapseWanted=!this.lapse,this.lapse)this.stopLapse();else this.startLapse();W.blur()};for(let M of r8("[data-goto]"))M.onclick=()=>void this.setMode(M.dataset.goto??"test");let Y=r("rec-toggle");Y.onclick=()=>{Y.classList.toggle("on",r("supercut-panel").classList.toggle("open")),Y.blur()};let q=r("ghosts",HTMLInputElement);this.ghostsOn=q.checked,q.onchange=async()=>{this.ghostsOn=q.checked,await this.buildGhosts(),this.restart()};let G=r("charts"),H=r("charts-toggle");H.onclick=()=>{G.classList.toggle("open"),H.classList.toggle("on",G.classList.contains("open")),setTimeout(()=>this.learning.draw(),380)};for(let M of r8("[data-mode]"))M.onclick=()=>void this.setMode(M.dataset.mode??"watch");let U=r("supercut-scenario",HTMLSelectElement);U.onchange=()=>{this.buildSupercut(Number(U.value)),U.blur()},r("rec-vertical").onclick=()=>void this.startRecording("vertical"),r("rec-landscape").onclick=()=>void this.startRecording("landscape"),this.wireRecordOptions();let F=r("pilot",HTMLSelectElement);F.onchange=async()=>{await this.setExam(Number(F.value)),this.launch(),F.blur()},r("sandbox-launch").onclick=()=>this.launch();let V=r("sandbox"),N=r("sandbox-fold");N.onclick=()=>N.classList.toggle("on",!V.classList.toggle("folded"));let z=r("sandbox-preset",HTMLSelectElement);z.onchange=()=>{this.applyPreset(Number(z.value)),z.blur()},window.addEventListener("keydown",(M)=>{if(q8(M))return;let R=D7[Number(M.key)-1];if(/^[1-9]$/.test(M.key)&&R)this.cameras.set(R);if(M.code==="KeyF"&&this.cameras.mode==="free")this.cameras.faceVehicle();if(M.key===" ")M.preventDefault(),Q();if(M.key==="ArrowRight"&&this.mode==="watch")this.seek(this.exam+1);if(M.key==="ArrowLeft"&&this.mode==="watch")this.seek(this.exam-1);if(M.key==="r")this.restart();if(M.key==="t"&&this.mode==="watch")W.click();if(M.key==="g")q.checked=!q.checked,q.dispatchEvent(new Event("change"))});let D=r("sound");D.onclick=()=>{if($.enabled)$.stop(),D.textContent="\uD83D\uDD07 Sound";else $.start(),D.textContent="\uD83D\uDD0A Sound";D.classList.toggle("on",$.enabled)},r("mix").onclick=()=>r("mixer").classList.toggle("open");for(let M of r8("#mixer input"))M.oninput=()=>{$.setVolume(M.dataset.bus,Number(M.value));let R=M.nextElementSibling;if(R)R.textContent=`${Math.round(Number(M.value)*100)}%`}}debug(){return{viewer:this,pose:($,J,Q)=>this.cameras.pose($,J,Q),camera:($)=>this.cameras.set($)}}detectEvents($,J,Q){let{announcer:Z,sound:K}=this.services,X=this.cameras.distanceToVehicle();if(!$){let Y=this.mission.attemptStart;if(Z.callout(Y.callout),!this.autoRestart)Y.sound?.(K,X);this.autoRestart=!1;return}let W={height:Q,happened:(Y)=>this.happened.has(Y)};for(let Y of this.mission.events){if(Y.once&&this.happened.has(Y.key))continue;if(!Y.happens($,J,W))continue;if(this.happened.add(Y.key),Y.callout)Z.callout(Y.callout,Y.tone??"");Y.sound?.(K,X,$,J)}}attemptEnded($){let{effects:J,sound:Q,announcer:Z}=this.services,K=this.outcome($.outcome);if(!K)return;if(this.plan){if(this.supercutView.add(K.tally),K.name===this.success.outcome)this.supercutView.heroLanded(this.t);r("sc-next").classList.add("show")}Z.showBanner(K.banner,K.tone,this.plan&&K.name===this.success.outcome?this.supercutView.heroDetail():void 0);let X=this.model.group.getWorldPosition(new C),W=new C($.vx,$.vz,-$.vy),Y=this.services.stage.camera.position.distanceTo(X);if(K.effect==="none")return;if(this.model.group.visible=!1,K.effect==="splash")J.splash(new C(X.x,0.5,X.z)),Q.splash(Y);else J.explode(K.effect==="explode-low"?X.add(new C(0,-8,0)):X,W),Q.explosion(Y)}animate=()=>{requestAnimationFrame(this.animate);let{stage:$,environment:J,effects:Q,exhaust:Z,sound:K,recorder:X,hud:W}=this.services,Y=Math.min(this.clock.getDelta(),0.05);this.elapsed+=Y;let q=this.run;if(!q||!this.flight){$.render();return}if(this.playing)this.t+=Y*this.speed;let G=this.mode==="test"&&this.live.active,H=G?this.live.frame(Y,this.playing,this.speed):q.frame(this.flight,this.scenario,this.attempt,this.t,this.frame);if(!H){$.render();return}let U=G?this.live.params:this.scenarioParams();if(G)this.confidence=this.live.confidenceSeries;this.model.setComHeight(this.mission.comHeight(H,U));let F=this.mission.readout(H,U);this.landing.update(H,this.elapsed);let V=this.wind.set(H.wind_x,H.wind_z,-H.wind_y);J.update(Y,this.elapsed,H.t+this.endHold,$.camera.position,V,this.landing.anchor(this.anchor));let N=this.mission.airDensity(H,U);if(H.ended)H.thrust=0;if(this.model.update(H,Y,this.elapsed,N,U),J.root.updateMatrixWorld(!0),H.index!==this.lastIndex)this.detectEvents(this.prev,H,F.altitude),this.prev={...H},this.lastIndex=H.index;let z=J.look;if(!H.ended&&this.playing){if(Z.emit(this.model,this.landing,H,Y*this.speed,z.mars),Z.puffs(this.model,H)&&Math.random()<0.08)K.rcs(this.cameras.distanceToVehicle())}if(H.ended&&!this.fired)this.fired=!0,this.attemptEnded(H);if(H.ended){if(this.playing)this.endHold+=Y;let D=this.plan!==null&&this.endHold<25&&(this.ghosts.some((R)=>R.label&&!R.ended)||performance.now()-this.labelLandedAt<4000),M=Math.max(4.5,...(this.mission.recordingShots??[]).map((R)=>R.to));if(X.active&&this.endHold>M&&!D)this.finishRecording();if(this.lapse&&!this.plan){if(this.playing&&this.endHold>R7.hold&&!this.advancing)this.advanceLapse()}else if(this.playing&&this.endHold>(this.plan?7:5)&&!D)this.autoRestart=!0,this.restart()}if(!G)for(let D of this.ghosts){let M=q.frame(D.flight,this.scenario,D.attempt??this.attempt,this.t,this.ghostFrame);if(!M)continue;if(M.ended)M.thrust=0;D.model.update(M,Y,this.elapsed,N,U);let R=this.outcome(M.outcome);if(M.ended&&!D.ended){if(D.ended=!0,this.plan)this.ghostEnded(D,M)}D.model.group.visible=!M.ended||R?.name===this.success.outcome}else for(let D of this.ghosts)D.model.group.visible=!1;if(this.playing)this.landing.emitEffects(Y*this.speed,Z.smoke);if(Z.update(this.playing?Y*this.speed:0,V),Q.update(Y,V),X.active)this.holdRecordingShot(H);if(this.cameras.update(Y),G&&this.controls){let D=this.cameras.headingDegrees();if(D!==null)this.controls.turn(D)}W.update(H,F,this.confidence),K.update({time:this.elapsed,thrust:H.ended?0:H.thrust,distance:this.cameras.distanceToVehicle(),airspeed:H.ended?0:Math.hypot(H.vx-H.wind_x,H.vy-H.wind_y,H.vz-H.wind_z),windSpeed:Math.hypot(H.wind_x,H.wind_y),rain:z.rain,waveHeight:z.waveHeight,sea:z.sea,storm:z.storm,timeScale:this.playing?this.speed:0}),$.render(),X.capture()}}var AG=`
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  void main() {
    vLocal = position;
    // The camera actually rendering this pass (the main view or the water's mirror), in unit space.
    vCamLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,TG=`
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
`;class L${exitZ;followed;pivot=new Q1;length=0;mesh;glowScale=1;uniforms={uScale:{value:new C(1,1,10)},uFlame:{value:10},uTime:{value:0},uThrottle:{value:0},uThin:{value:0},uSpread:{value:0.1},uPress:{value:0},uDiamonds:{value:0},uTrail:{value:1},uSteps:{value:40},uTint:{value:new V0(1,1,1)}};constructor($,J,Q=!1){this.exitZ=$;this.followed=Q;if(J)this.uniforms.uTint.value.lerp(J,0.2),this.uniforms.uSteps.value=28,this.glowScale=0.55;this.uniforms.uTrail.value=Q?0:1;let Z=new g1(1,1,1,24,1,!1);Z.rotateX(Math.PI/2),Z.translate(0,0,-0.5),this.mesh=new R0(Z,new U1({uniforms:this.uniforms,vertexShader:AG,fragmentShader:TG,transparent:!0,depthWrite:!1,blending:j2,blendSrc:f2,blendDst:b2,side:e6})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.pivot.add(this.mesh)}update({thrust:$,airDensity:J,airspeed:Q,time:Z,dim:K=1}){let X=Math.min(Math.max(1-J/1.225,0),1),W=0.5*J*Q*Q,Y=$>0.01?(6+20*$)*(1+1.5*X)/(1+W/20000):0,q=0.07+0.55*X+0.05*Math.min(W/20000,2),G=0.3*Math.min(W/20000,2);if(this.length=Y,this.mesh.visible=Y>0,Y>0){let H=Y*(this.followed?1.15:1+0.6*(1-X)),F=(Math.max(1.1500000000000001*(1+G)*1.4,X*(0.46+Y*q))*1.5+0.3)*1.3+0.07*Y;this.mesh.scale.set(F,F,H),this.mesh.position.set(0,0,this.exitZ),this.uniforms.uScale.value.set(F,F,H),this.uniforms.uFlame.value=Y,this.uniforms.uThin.value=X,this.uniforms.uSpread.value=q,this.uniforms.uPress.value=G,this.uniforms.uDiamonds.value=(1-X)*$*(J>0.5?1:0)}this.uniforms.uThrottle.value=(0.4+0.6*$)*(1-0.5*X)*K*this.glowScale,this.uniforms.uTime.value=Z}direction($=new C){return $.set(0,0,-1).transformDirection(this.pivot.matrixWorld)}}var w7={vertical:{width:1080,height:1920,label:"9:16"},landscape:{width:1920,height:1080,label:"16:9"},square:{width:1080,height:1080,label:"1:1"}};function PG(){return["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find((J)=>typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(J))??"video/webm"}class k${stage;session=null;constructor($){this.stage=$;$.onResize(()=>{if(this.session)this.fitPreview(this.session.format)})}get active(){return this.session!==null}start($,{audio:J=null,overlay:Q=()=>{return},filename:Z="recording",scale:K=1}={}){let X=w7[$].width*K,W=w7[$].height*K,Y=document.createElement("canvas");Y.width=X,Y.height=W;let q=Y.getContext("2d");if(!q)throw Error("No 2D canvas for recording");let{renderer:G,composer:H,camera:U}=this.stage;G.setPixelRatio(1),G.setSize(X,W,!1),H.setPixelRatio(1),H.setSize(X,W),U.aspect=X/W,U.updateProjectionMatrix(),this.fitPreview($);let F=Y.captureStream(30);if(J)for(let D of J.getAudioTracks())F.addTrack(D);let V=PG(),N=[],z=new MediaRecorder(F,{mimeType:V,videoBitsPerSecond:K===2?45000000:14000000,audioBitsPerSecond:192000});z.ondataavailable=(D)=>{if(D.data.size)N.push(D.data)},z.start(250),this.session={format:$,scale:K,canvas:Y,ctx:q,overlay:Q,filename:Z,media:z,mime:V,chunks:N,startedAt:performance.now()}}fitPreview($){let{width:J,height:Q}=w7[$],Z=Math.min(window.innerWidth/J,window.innerHeight/Q),K=this.stage.canvas;K.style.width=`${J*Z}px`,K.style.height=`${Q*Z}px`,K.style.left=`${(window.innerWidth-J*Z)/2}px`,K.style.top=`${(window.innerHeight-Q*Z)/2}px`,K.style.right=K.style.bottom="auto"}capture(){let $=this.session;if(!$)return;$.ctx.drawImage(this.stage.canvas,0,0,$.canvas.width,$.canvas.height),$.overlay($.ctx,$.canvas.width,$.canvas.height,(performance.now()-$.startedAt)/1000)}async stop(){let $=this.session;if(!$)return null;this.session=null;let J=new Promise((Y)=>{$.media.onstop=()=>Y()});$.media.stop(),await J;let Q=new Blob($.chunks,{type:$.mime.split(";")[0]}),Z=$.mime.startsWith("video/mp4")?"mp4":"webm",K=URL.createObjectURL(Q),X=document.createElement("a");X.href=K,X.download=`${$.filename}-${w7[$.format].label.replace(":","x")}${$.scale===2?"-4k":""}.${Z}`,document.body.appendChild(X),X.click(),X.remove(),setTimeout(()=>URL.revokeObjectURL(K),60000);let W=this.stage.canvas;return W.style.width=W.style.height=W.style.left=W.style.top=W.style.right=W.style.bottom="",this.stage.fitWindow(),{blob:Q,name:X.download,seconds:(performance.now()-$.startedAt)/1000}}}var E7={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class G5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var IG=new u8(-1,1,1,-1,0,1);class QZ extends G1{constructor(){super();this.setAttribute("position",new o0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new o0([0,2,0,0,2,0],2))}}var SG=new QZ;class P6{constructor($){this._mesh=new R0(SG,$)}dispose(){this._mesh.geometry.dispose()}render($){$.render(this._mesh,IG)}get material(){return this._mesh.material}set material($){this._mesh.material=$}}class A$ extends G5{constructor($,J){super();if(this.textureID=J!==void 0?J:"tDiffuse",$ instanceof U1)this.uniforms=$.uniforms,this.material=$;else if($)this.uniforms=c1.clone($.uniforms),this.material=new U1({name:$.name!==void 0?$.name:"unspecified",defines:Object.assign({},$.defines),uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader});this.fsQuad=new P6(this.material)}render($,J,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class _7 extends G5{constructor($,J){super();this.scene=$,this.camera=J,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render($,J,Q){let Z=$.getContext(),K=$.state;K.buffers.color.setMask(!1),K.buffers.depth.setMask(!1),K.buffers.color.setLocked(!0),K.buffers.depth.setLocked(!0);let X,W;if(this.inverse)X=0,W=1;else X=1,W=0;if(K.buffers.stencil.setTest(!0),K.buffers.stencil.setOp(Z.REPLACE,Z.REPLACE,Z.REPLACE),K.buffers.stencil.setFunc(Z.ALWAYS,X,4294967295),K.buffers.stencil.setClear(W),K.buffers.stencil.setLocked(!0),$.setRenderTarget(Q),this.clear)$.clear();if($.render(this.scene,this.camera),$.setRenderTarget(J),this.clear)$.clear();$.render(this.scene,this.camera),K.buffers.color.setLocked(!1),K.buffers.depth.setLocked(!1),K.buffers.color.setMask(!0),K.buffers.depth.setMask(!0),K.buffers.stencil.setLocked(!1),K.buffers.stencil.setFunc(Z.EQUAL,1,4294967295),K.buffers.stencil.setOp(Z.KEEP,Z.KEEP,Z.KEEP),K.buffers.stencil.setLocked(!0)}}class T$ extends G5{constructor(){super();this.needsSwap=!1}render($){$.state.buffers.stencil.setLocked(!1),$.state.buffers.stencil.setTest(!1)}}class P${constructor($,J){if(this.renderer=$,this._pixelRatio=$.getPixelRatio(),J===void 0){let Q=$.getSize(new s);this._width=Q.width,this._height=Q.height,J=new p1(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:J8}),J.texture.name="EffectComposer.rt1"}else this._width=J.width,this._height=J.height;this.renderTarget1=J,this.renderTarget2=J.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new A$(E7),this.copyPass.material.blending=h2,this.clock=new a8}swapBuffers(){let $=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=$}addPass($){this.passes.push($),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass($,J){this.passes.splice(J,0,$),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass($){let J=this.passes.indexOf($);if(J!==-1)this.passes.splice(J,1)}isLastEnabledPass($){for(let J=$+1;J<this.passes.length;J++)if(this.passes[J].enabled)return!1;return!0}render($){if($===void 0)$=this.clock.getDelta();let J=this.renderer.getRenderTarget(),Q=!1;for(let Z=0,K=this.passes.length;Z<K;Z++){let X=this.passes[Z];if(X.enabled===!1)continue;if(X.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(Z),X.render(this.renderer,this.writeBuffer,this.readBuffer,$,Q),X.needsSwap){if(Q){let W=this.renderer.getContext(),Y=this.renderer.state.buffers.stencil;Y.setFunc(W.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,$),Y.setFunc(W.EQUAL,1,4294967295)}this.swapBuffers()}if(_7!==void 0){if(X instanceof _7)Q=!0;else if(X instanceof T$)Q=!1}}this.renderer.setRenderTarget(J)}reset($){if($===void 0){let J=this.renderer.getSize(new s);this._pixelRatio=this.renderer.getPixelRatio(),this._width=J.width,this._height=J.height,$=this.renderTarget1.clone(),$.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=$,this.renderTarget2=$.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize($,J){this._width=$,this._height=J;let Q=this._width*this._pixelRatio,Z=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,Z),this.renderTarget2.setSize(Q,Z);for(let K=0;K<this.passes.length;K++)this.passes[K].setSize(Q,Z)}setPixelRatio($){this._pixelRatio=$,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var ZZ={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class I$ extends G5{constructor(){super();let $=ZZ;this.uniforms=c1.clone($.uniforms),this.material=new n9({name:$.name,uniforms:this.uniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader}),this.fsQuad=new P6(this.material),this._outputColorSpace=null,this._toneMapping=null}render($,J,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=$.toneMappingExposure,this._outputColorSpace!==$.outputColorSpace||this._toneMapping!==$.toneMapping){if(this._outputColorSpace=$.outputColorSpace,this._toneMapping=$.toneMapping,this.material.defines={},$1.getTransfer(this._outputColorSpace)===n2)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===v2)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===p2)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===g2)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===t4)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===m2)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===l2)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)$.setRenderTarget(null),this.fsQuad.render($);else{if($.setRenderTarget(J),this.clear)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);this.fsQuad.render($)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class S$ extends G5{constructor($,J,Q=null,Z=null,K=null){super();this.scene=$,this.camera=J,this.overrideMaterial=Q,this.clearColor=Z,this.clearAlpha=K,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new V0}render($,J,Q){let Z=$.autoClear;$.autoClear=!1;let K,X;if(this.overrideMaterial!==null)X=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)$.getClearColor(this._oldClearColor),$.setClearColor(this.clearColor,$.getClearAlpha());if(this.clearAlpha!==null)K=$.getClearAlpha(),$.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)$.clearDepth();if($.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)$.clear($.autoClearColor,$.autoClearDepth,$.autoClearStencil);if($.render(this.scene,this.camera),this.clearColor!==null)$.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)$.setClearAlpha(K);if(this.overrideMaterial!==null)this.scene.overrideMaterial=X;$.autoClear=Z}}var KZ={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class I6 extends G5{constructor($,J,Q,Z){super();this.strength=J!==void 0?J:1,this.radius=Q,this.threshold=Z,this.resolution=$!==void 0?new s($.x,$.y):new s(256,256),this.clearColor=new V0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let K=Math.round(this.resolution.x/2),X=Math.round(this.resolution.y/2);this.renderTargetBright=new p1(K,X,{type:J8}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let H=0;H<this.nMips;H++){let U=new p1(K,X,{type:J8});U.texture.name="UnrealBloomPass.h"+H,U.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(U);let F=new p1(K,X,{type:J8});F.texture.name="UnrealBloomPass.v"+H,F.texture.generateMipmaps=!1,this.renderTargetsVertical.push(F),K=Math.round(K/2),X=Math.round(X/2)}let W=KZ;this.highPassUniforms=c1.clone(W.uniforms),this.highPassUniforms.luminosityThreshold.value=Z,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new U1({uniforms:this.highPassUniforms,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this.separableBlurMaterials=[];let Y=[3,5,7,9,11];K=Math.round(this.resolution.x/2),X=Math.round(this.resolution.y/2);for(let H=0;H<this.nMips;H++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(Y[H])),this.separableBlurMaterials[H].uniforms.invSize.value=new s(1/K,1/X),K=Math.round(K/2),X=Math.round(X/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=J,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let q=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=q,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let G=E7;this.copyUniforms=c1.clone(G.uniforms),this.blendMaterial=new U1({uniforms:this.copyUniforms,vertexShader:G.vertexShader,fragmentShader:G.fragmentShader,blending:r4,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new V0,this.oldClearAlpha=1,this.basic=new g5,this.fsQuad=new P6(null)}dispose(){for(let $=0;$<this.renderTargetsHorizontal.length;$++)this.renderTargetsHorizontal[$].dispose();for(let $=0;$<this.renderTargetsVertical.length;$++)this.renderTargetsVertical[$].dispose();this.renderTargetBright.dispose();for(let $=0;$<this.separableBlurMaterials.length;$++)this.separableBlurMaterials[$].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize($,J){let Q=Math.round($/2),Z=Math.round(J/2);this.renderTargetBright.setSize(Q,Z);for(let K=0;K<this.nMips;K++)this.renderTargetsHorizontal[K].setSize(Q,Z),this.renderTargetsVertical[K].setSize(Q,Z),this.separableBlurMaterials[K].uniforms.invSize.value=new s(1/Q,1/Z),Q=Math.round(Q/2),Z=Math.round(Z/2)}render($,J,Q,Z,K){$.getClearColor(this._oldClearColor),this.oldClearAlpha=$.getClearAlpha();let X=$.autoClear;if($.autoClear=!1,$.setClearColor(this.clearColor,0),K)$.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,$.setRenderTarget(null),$.clear(),this.fsQuad.render($);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,$.setRenderTarget(this.renderTargetBright),$.clear(),this.fsQuad.render($);let W=this.renderTargetBright;for(let Y=0;Y<this.nMips;Y++)this.fsQuad.material=this.separableBlurMaterials[Y],this.separableBlurMaterials[Y].uniforms.colorTexture.value=W.texture,this.separableBlurMaterials[Y].uniforms.direction.value=I6.BlurDirectionX,$.setRenderTarget(this.renderTargetsHorizontal[Y]),$.clear(),this.fsQuad.render($),this.separableBlurMaterials[Y].uniforms.colorTexture.value=this.renderTargetsHorizontal[Y].texture,this.separableBlurMaterials[Y].uniforms.direction.value=I6.BlurDirectionY,$.setRenderTarget(this.renderTargetsVertical[Y]),$.clear(),this.fsQuad.render($),W=this.renderTargetsVertical[Y];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,$.setRenderTarget(this.renderTargetsHorizontal[0]),$.clear(),this.fsQuad.render($),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,K)$.state.buffers.stencil.setTest(!0);if(this.renderToScreen)$.setRenderTarget(null),this.fsQuad.render($);else $.setRenderTarget(Q),this.fsQuad.render($);$.setClearColor(this._oldClearColor,this.oldClearAlpha),$.autoClear=X}getSeperableBlurMaterial($){let J=[];for(let Q=0;Q<$;Q++)J.push(0.39894*Math.exp(-0.5*Q*Q/($*$))/$);return new U1({defines:{KERNEL_RADIUS:$},uniforms:{colorTexture:{value:null},invSize:{value:new s(0.5,0.5)},direction:{value:new s(0.5,0.5)},gaussianCoefficients:{value:J}},vertexShader:`varying vec2 vUv;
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
				}`})}}I6.BlurDirectionX=new s(1,0);I6.BlurDirectionY=new s(0,1);class x${renderer;scene=new d8;camera;composer;bloom;resizeListeners=[];prepareListeners=[];constructor($){let J=new v9({antialias:!1,powerPreference:"high-performance"});J.setPixelRatio(Math.min(window.devicePixelRatio,2)),J.setSize(window.innerWidth,window.innerHeight),J.toneMapping=t4,J.toneMappingExposure=0.42,J.shadowMap.enabled=!0,J.shadowMap.type=x2,J.shadowMap.autoUpdate=!1,$.appendChild(J.domElement),this.renderer=J,this.scene.matrixWorldAutoUpdate=!1,this.camera=new h1(40,window.innerWidth/window.innerHeight,0.8,60000),this.composer=new P$(J),this.composer.addPass(new S$(this.scene,this.camera)),this.bloom=new I6(new s(window.innerWidth,window.innerHeight),0.5,0.35,2.5),this.composer.addPass(this.bloom),this.composer.addPass(new I$),window.addEventListener("resize",()=>this.fitWindow())}get canvas(){return this.renderer.domElement}onResize($){this.resizeListeners.push($)}onPrepare($){this.prepareListeners.push($)}fitWindow(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(window.innerWidth,window.innerHeight);for(let $ of this.resizeListeners)$()}render(){this.scene.updateMatrixWorld();for(let $ of this.prepareListeners)$();this.renderer.shadowMap.needsUpdate=!0,this.composer.render()}}class y${callouts=r("callouts");banner=r("banner");card=r("milestone-card");cardTimer=null;callout($,J=""){let Q=document.createElement("div");Q.className=`callout ${J}`,Q.textContent=$,this.callouts.prepend(Q),setTimeout(()=>Q.classList.add("fade"),3500),setTimeout(()=>Q.remove(),4500)}showBanner($,J,Q){if(this.banner.textContent=$,Q){let Z=document.createElement("small");Z.textContent=Q,this.banner.append(Z)}this.banner.className=`show ${J}`}clear(){this.banner.className="",this.callouts.innerHTML=""}milestones($,J,Q){if(!$.length)return;let Z=0;if(this.cardTimer)clearTimeout(this.cardTimer);let K=()=>{let X=$[Z++];if(!X){this.card.classList.remove("show");return}let{milestone:W,number:Y}=X,q=Q[W.kind]??{label:"Milestone",color:"var(--warn)"};this.card.style.setProperty("--c",q.color),this.card.innerHTML=`<div class="num">${Y}</div><div class="kind">Milestone ${Y} of ${J} · ${q.label}</div><div class="title">${W.title}</div><div class="detail">${W.detail}</div>`,this.card.classList.add("show"),this.cardTimer=setTimeout(K,4200)};K()}}var xG={drone:["Drone camera",[["Drag","orbit the booster"],["Scroll","zoom"],["A D","circle around"],["W S","closer / farther"],["Q E","lower / higher"]],"Left alone, it slowly circles."],swarm:["Supercut camera",[["Drag","move around the ship"],["Scroll","zoom in / out"],["A D","circle the ship"],["W S","closer / farther"],["Q E","lower / higher"],["Double-click","default shot"]],"Your shot is what gets recorded."],free:["Free camera",[["W A S D","fly"],["Q E","down / up"],["Shift","fly faster"],["Drag","look around"],["Scroll","flying speed"],["F","face the booster"]],""],site:["Site camera",[["Scroll","zoom in / out"]],"Stands at the landing site and turns to follow the booster."],far:["Far camera",[["Scroll","zoom in / out"]],"A long lens far off, following the booster."],bird:["Bird's-eye view",[["Scroll","higher / lower"]],"From above, coming down with the booster."]},yG=($)=>($.includes(" ")&&$.length<9?$.split(" "):[$]).map((J)=>`<kbd>${J}</kbd>`).join("");class h${card=r("cam-help");title=r("cam-help-title");list=r("cam-help-list");fold=r("cam-help-fold");hint=r("cam-hint");hintTimer=null;constructor(){this.setFolded(l5.get("hoverslam.camHelpFolded")!=="");let $=r("cam-help-head");$.onclick=()=>{this.toggle(),$.blur()},window.addEventListener("keydown",(J)=>{if(J.code==="KeyH"&&!q8(J))this.toggle()})}show($,J,Q=["Drone","Free"]){let[Z,K,X]=xG[$];this.title.textContent=J&&$!=="swarm"&&$!=="drone"&&$!=="free"?`${J} camera`:Z;let W=Q.map((Y,q)=>`<kbd>${q+1}</kbd>`).join("");this.list.innerHTML=K.map(([Y,q])=>`<dt>${yG(Y)}</dt><dd>${q}</dd>`).join("")+`<dt>${W}</dt><dd>${Q.join(" / ")}</dd>`+(X?`<div class="note">${X}</div>`:"")}note($){if(this.hint.textContent=$,this.hint.classList.add("show"),this.hintTimer)clearTimeout(this.hintTimer);this.hintTimer=setTimeout(()=>this.hint.classList.remove("show"),2500)}toggle(){this.setFolded(!this.card.classList.contains("folded"))}setFolded($){this.card.classList.toggle("folded",$),this.fold.textContent=$?"Show":"Hide",l5.set("hoverslam.camHelpFolded",$?"1":"")}}class j${time=r("t-time");speed=r("t-speed");alt=r("t-alt");altUnit=r("t-alt-unit");vs=r("t-vs");dist=r("t-dist");throttleBar=r("bar-throttle");fuelBar=r("bar-fuel");throttle=r("v-throttle");fuel=r("v-fuel");gimbalDot=r("gimbal-dot");gimbalDeg=r("gimbal-deg");wind=r("wind");windArrow=r("wind-arrow");confFill=r("conf-fill");confValue=r("conf-value");spark=r("spark",HTMLCanvasElement);shown=new Map;styled=new Map;sparkDrawn={data:null,length:-1,index:-1};text($,J){if(this.shown.get($)===J)return;this.shown.set($,J),$.textContent=J}style($,J,Q){let Z=this.styled.get($)??{};if(Z[J]===Q)return;Z[J]=Q,this.styled.set($,Z),$.style[J]=Q}update($,J,Q){let{altitude:Z}=J;this.text(this.time,`T+ ${String(Math.floor($.t/60)).padStart(2,"0")}:${String(Math.floor($.t%60)).padStart(2,"0")}`),this.text(this.speed,Math.round(Math.hypot($.vx,$.vy,$.vz)*3.6).toLocaleString()),this.text(this.alt,Z>1000?(Z/1000).toFixed(2):String(Math.round(Z))),this.text(this.altUnit,Z>1000?"KM":"M"),this.text(this.vs,`${$.vz>=0?"▲":"▼"} ${Math.abs($.vz).toFixed(1)} m/s`),this.text(this.dist,`${J.distanceToTarget.toFixed(1)} m from target`),this.style(this.throttleBar,"width",`${100*$.thrust}%`),this.style(this.fuelBar,"width",`${100*$.fuel}%`),this.text(this.throttle,$.engine_on>0.5?`${Math.round(100*$.thrust)}%`:$.starting>0.5?"IGN":"OFF"),this.text(this.fuel,`${Math.round(100*$.fuel)}%`),this.style(this.gimbalDot,"transform",`translate(${$.gimbal_x*26}px, ${-$.gimbal_y*26}px)`),this.text(this.gimbalDeg,`${($.gimbal_x*J.gimbalRange).toFixed(1)}° ${($.gimbal_y*J.gimbalRange).toFixed(1)}°`),this.text(this.wind,`${Math.hypot($.wind_x,$.wind_y).toFixed(0)} m/s`),this.style(this.windArrow,"transform",`rotate(${-Math.atan2($.wind_y,$.wind_x)}rad)`);let K=Math.max(0,Math.min(1,$.confidence));this.style(this.confFill,"height",`${100*K}%`),this.style(this.confFill,"background",K>0.6?"#b5d7b4":K>0.3?"#e9d29a":"#e58f7c"),this.text(this.confValue,`${Math.round(100*K)}%`),this.drawSpark(Q,$.index)}drawSpark($,J){let Q=this.sparkDrawn,Z=$?.length??0;if(Q.data===$&&Q.length===Z&&Q.index===J)return;this.sparkDrawn={data:$,length:Z,index:J};let K=this.spark,X=K.getContext("2d");if(!X)return;let{width:W,height:Y}=K;if(X.clearRect(0,0,W,Y),!$||$.length<2)return;X.strokeStyle="rgba(255,255,255,0.15)",X.beginPath(),X.moveTo(0,Y/2),X.lineTo(W,Y/2),X.stroke(),X.lineWidth=2,X.strokeStyle="#b5d7b4",X.beginPath();let q=Math.min(J+1,$.length);for(let G=0;G<q;G++){let H=G/($.length-1)*W,U=Y-($[G]??0)*(Y-4)-2;if(G)X.lineTo(H,U);else X.moveTo(H,U)}X.stroke()}}var XZ={control:{label:"Control",color:"#c3a6dd"},aim:{label:"Aim",color:"#8fb8d8"},catch:{label:"Catch",color:"#b5d7b4"},weather:{label:"Weather",color:"#7fc8c0"},finesse:{label:"Finesse",color:"#e9d29a"},curriculum:{label:"Curriculum",color:"#a3aca4"}},WZ=($)=>{let J=[],Q=(Y,q,G,H,U)=>J.push({kind:Y,key:q,title:G,detail:H,reached:U}),Z=(Y)=>$.stats(Y,"calm"),K=(Y,q)=>$.rate(Y,q),X=(Y)=>(Z(Y).rate_caught??0)+(Z(Y).rate_slid??0)+(Z(Y).rate_crushed??0);Q("control","engines","Lights the landing burn","Starts its engines on purpose in calm conditions",(Y)=>(Z(Y).starts??0)>=0.9),Q("control","upright","Stays upright","Nine of ten calm attempts end without losing control",(Y)=>(Z(Y).rate_lost??1)<0.1),Q("control","commits","Commits to the approach","Stops hovering until the clock runs out",(Y)=>(Z(Y).rate_timeout??1)<0.05&&(Z(Y).starts??0)>=0.9),Q("aim","home","Comes home","Most calm attempts reach the tower instead of crashing on the ground",(Y)=>(Z(Y).rate_ground??1)<0.25),Q("aim","clear","Misses the tower","Fewer than one calm attempt in ten strikes the tower or its arms",(Y)=>(Z(Y).rate_struck??1)<0.1&&(Z(Y).rate_ground??1)<0.25),Q("aim","rails","Finds the rails","A calm attempt brings its pins down on the arms",(Y)=>X(Y)>0),Q("aim","rails50","Lands on the arms","Half of calm attempts bring their pins down on the arms",(Y)=>X(Y)>=0.5),Q("catch","first","First catch","A catch in any exam scenario",(Y)=>Object.keys(Y.stats).some((q)=>K(Y,q)>0)),Q("catch","calm10","Catches one in ten","10% of calm attempts are caught",(Y)=>K(Y,"calm")>=0.1),Q("catch","calm50","Catches half","50% of calm attempts are caught",(Y)=>K(Y,"calm")>=0.5),Q("catch","calm90","Reliable in calm weather","90% of calm attempts are caught",(Y)=>K(Y,"calm")>=0.9),Q("catch","every","Caught in every condition","At least one catch in every trained scenario",(Y)=>$.landedIn(Y)===$.trained.length);let W=[["sea_breeze","First catch in a sea breeze"],["gusty","First catch in gusts"],["engine_out","Caught with an engine out"],["low_propellant","Caught on fumes"],["late_divert","Saves a late divert"],["roll_error","Rolls round and is caught"],["degraded","Caught half-blind"],["abort","Sets down at the abort site when the catch is called off"],["slow_arms","Waits for slow arms"]];for(let[Y,q]of W)if($.has(Y))Q("weather",`first_${Y}`,q,`A success in the ${$.title(Y).toLowerCase()} exam`,(G)=>$.lands(G,Y));Q("weather","all","Masters every condition","90% success averaged over all trained scenarios",(Y)=>$.trainedLandingRate(Y)>=0.9),Q("finesse","centred","Dead centre","Calm catches within 15 cm of the middle of the arms",(Y)=>K(Y,"calm")>=0.3&&(Z(Y).miss_across??9)<0.15),Q("finesse","gentle","Gentle on the rails","Calm catches settle on the rails below 0.7 m/s",(Y)=>K(Y,"calm")>=0.3&&(Z(Y).contact_sink??9)<0.7),Q("finesse","fuel","Saves propellant","Calm catches with more than a third of the propellant left",(Y)=>K(Y,"calm")>=0.3&&(Z(Y).propellant_left??0)>0.33);for(let Y of[0.25,0.5,0.75,1])Q("curriculum",`level${Y}`,Y<1?`Curriculum at ${Y*100}%`:"Full difficulty",Y<1?`Earned harder training conditions: ${Y*100}% of the full range`:"Trains from the full range of heights, distances, weather and faults",(q)=>(q.difficulty??0)>=Y);return J};var hG=9.80665,C1=69,e0=4.5,n1=[{name:"centre",count:3,radius:0.95,phase:Math.PI/2,gimballed:!0,relight:!0},{name:"inner",count:10,radius:2.45,phase:0,gimballed:!0,relight:!0},{name:"outer",count:20,radius:4.16,phase:Math.PI/20,gimballed:!1,relight:!1}],r1=n1.flatMap(($,J)=>Array.from({length:$.count},(Q,Z)=>{let K=$.phase+2*Math.PI*Z/$.count;return{ring:J,position:[$.radius*Math.cos(K),$.radius*Math.sin(K)],tangent:[-Math.sin(K),Math.cos(K)],gimballed:$.gimballed}})),YZ=Math.PI*0.42250000000000004,jG=1630,GZ=1.6,f$=101325,fG=4,bG=3000,q6=C1-3,O5=2.4,G6=new v7({azimuths:[0,Math.PI/2,Math.PI,3*Math.PI/2],height:q6,radius:e0+O5/2,area:4.9*O5,maxDeflection:t0(20),stallFalloff:t0(4),dragArea:2.5,inducedDrag:1}),C7=[0,Math.PI],u5=q6-3.5,V8=5,qZ=3.6,vG=1141,pG=422.6,gG=6,mG=40,HZ=e0-0.004,J4=1.8412;function L7($){let J=$*qZ/(1+qZ),Q=$-J,Z=Math.PI*HZ**2;return[{mass:J,floor:gG,depth:J/(vG*Z)},{mass:Q,floor:mG,depth:Q/(pG*Z)}]}function UZ($,J){let Q=HZ,Z=J4*Math.max($.depth,0.001)/Q,K=2*Math.tanh(Z)/(J4*(J4**2-1)*(Math.max($.depth,0.001)/Q)),X=Math.sqrt(J*J4/Q*Math.tanh(Z)),W=$.floor+$.depth-2*Q/J4*Math.tanh(Z/2);return{share:K,omega:X,height:W}}function FZ($){let J=r1.length*jG,Q=fG*bG;return{engines:J,fins:Q,tube:$-J-Q}}function lG($){let{engines:J,fins:Q,tube:Z}=FZ($);return(J*GZ+Q*q6+Z*(C1/2))/$}function b$($,J){let[Q,Z]=L7(J);return($*lG($)+Q.mass*(Q.floor+Q.depth/2)+Z.mass*(Z.floor+Z.depth/2))/($+J)}function VZ($,J){let{engines:Q,fins:Z,tube:K}=FZ($),X=b$($,J),[W,Y]=L7(J),q=r1.reduce((F,V)=>F+V.position[0]**2+V.position[1]**2,0)/r1.length,G=e0+O5/2,H=K*(e0**2/2+C1**2/12+(C1/2-X)**2)+Q*(q/2+(GZ-X)**2)+Z*(G**2/2+(q6-X)**2)+W.mass*(W.floor+W.depth/2-X)**2+Y.mass*(Y.floor+Y.depth/2-X)**2,U=K*e0**2+Q*q+Z*G**2;return[H,H,U]}function DZ($,J,Q){let Z=Q+f$*YZ;return Math.max($*Z-J*YZ,0)}var MZ=($,J,Q)=>$*J/(Q*hG);var uG=4,NZ=22,Q4={heading:t0(-34),halfWidth:6.2,height:143,mountDistance:30,mountHalfWidth:10,mountTop:NZ,armLength:36,armWidth:2.5,armDepth:7,closedFace:e0+0.1,openAngle:t0(15),closeAngle:t0(10),bumper:0.1,bumperTravel:0.4,railTop:NZ+uG+u5,carriageRange:[-60,30],abortSite:[1020*Math.cos(t0(4)),1020*Math.sin(t0(4))],abortRadius:150,groundElevation:2.5};class S6{g;u;v;get minOpen(){return-this.g.closeAngle/this.g.openAngle}constructor($=Q4){this.g=$;this.u=[Math.cos($.heading),Math.sin($.heading)],this.v=[-Math.sin($.heading),Math.cos($.heading)]}get pinHeading(){return this.g.heading+Math.PI/2}catchPoint($=0){let J=this.g.mountDistance;return[J*this.u[0],J*this.u[1],this.g.railTop+$]}local($){return[$[0]*this.u[0]+$[1]*this.u[1],$[0]*this.v[0]+$[1]*this.v[1],$[2]]}arms($){let J=this.g,Q=[1,-1].map((Z,K)=>{let X=j0($.open[K],this.minOpen,1)*J.openAngle,W=[J.halfWidth,Z*(J.closedFace+J.armWidth/2)],Y=[Math.cos(X),Z*Math.sin(X)],q=[-Math.sin(X),Z*Math.cos(X)];return{hinge:this.world(W),along:this.world(Y),out:this.world(q)}});return{railTop:J.railTop+$.carriage,poses:Q}}armCoordinates($,J){let Q=$[0]-J.hinge[0],Z=$[1]-J.hinge[1];return[Q*J.along[0]+Z*J.along[1],Q*J.out[0]+Z*J.out[1]]}touchesArm($,J,Q){let Z=this.g;if($.p[2]>Q||$.p[2]<Q-Z.armDepth)return!1;let[K,X]=this.armCoordinates($.p,J);return K>-$.r&&K<Z.armLength+$.r&&Math.abs(X)<Z.armWidth/2+$.r}overRail($,J){let[Q,Z]=this.armCoordinates($,J);return Q>=0&&Q<=this.g.armLength&&Math.abs(Z)<=this.g.armWidth/2}touchesTower($){let[J,Q,Z]=this.local($.p),K=this.g.halfWidth+$.r;return Z<this.g.height&&Math.abs(J)<K&&Math.abs(Q)<K}terrainAt($){let J=this.g,[Q,Z,K]=this.local($.p),X=J.mountHalfWidth+$.r;if(K<J.mountTop&&Math.abs(Q-J.mountDistance)<X&&Math.abs(Z)<X)return"mount";return K<0?"ground":"air"}atAbortSite($){return Math.hypot($[0]-this.g.abortSite[0],$[1]-this.g.abortSite[1])<=this.g.abortRadius}wakeShadow($,J){if($[2]>this.g.height)return 0;let Q=$[0]*Math.cos(J)+$[1]*Math.sin(J),Z=-$[0]*Math.sin(J)+$[1]*Math.cos(J),K=2*this.g.halfWidth;if(Q<0)return 0;let X=K*(1+Q/(5*K));return Math.exp(-Q/(10*K))*Math.exp(-((Z/X)**2))}stallOpening($,J,Q,Z){let K=this.g,X=J===0?1:-1,[W,Y]=this.local($),q=W-K.halfWidth,G=K.closedFace+K.armWidth/2-X*Y,H=K.armWidth/2+e0+K.bumper;if(q<-e0||q>K.armLength+e0)return this.minOpen;let U=Math.hypot(q,G);if(H>U)return Z;let F=Math.asin(H/U)-Math.atan2(G,q);return j0(F/K.openAngle,this.minOpen,Z)}bodyStall($,J,Q,Z,K){let X=this.g.railTop+Z,W=this.minOpen;for(let Y of[X,X-this.g.armDepth]){let q=(Y-$[2])/Math.max(J[2],0.1);if(q<0||q>C1)continue;W=Math.max(W,this.stallOpening([$[0]+J[0]*q,$[1]+J[1]*q,Y],Q,Z,K))}return W}world($){return[$[0]*this.u[0]+$[1]*this.v[0],$[0]*this.u[1]+$[1]*this.v[1]]}}var dG=new M1(1,1,1),R5=new C,Z4=new C,X5=new C,K4=new i0,v$=[1,0,0];function Y4($){let J=$>>>0||1;return()=>{return J^=J<<13,J^=J>>>17,J^=J<<5,(J>>>0)/4294967296}}class i1{spread;warm;matrices=[];colors=[];random;constructor($,J=0.12,Q=0.05){this.spread=J;this.warm=Q;this.random=Y4($)}tint($=1){let J=$*(1-this.spread/2+this.random()*this.spread),Q=this.random()*this.warm;return new V0(J*(1+Q),J,J*(1-Q))}member($,J,Q,Z,K=[0,0,1],X,W=0,Y=0){R5.set(J[0]-$[0],J[1]-$[1],J[2]-$[2]);let q=R5.length();if(q<0.000001)return;if(R5.divideScalar(q),X5.set(K[0],K[1],K[2]),X5.addScaledVector(R5,-X5.dot(R5)),X5.lengthSq()<0.000001){if(X5.set(v$[0],v$[1],v$[2]).addScaledVector(R5,-R5.x),X5.lengthSq()<0.000001)X5.set(0,1,0).addScaledVector(R5,-R5.y)}X5.normalize(),Z4.crossVectors(X5,R5),K4.makeBasis(R5.clone().multiplyScalar(q),Z4.clone().multiplyScalar(Q),X5.clone().multiplyScalar(Z)),K4.setPosition(($[0]+J[0])/2+Z4.x*W+X5.x*Y,($[1]+J[1])/2+Z4.y*W+X5.y*Y,($[2]+J[2])/2+Z4.z*W+X5.z*Y),this.matrices.push(K4.clone()),this.colors.push(X??this.tint())}ibeam($,J,Q,Z,K=[0,0,1],X,W=0){let Y=X??this.tint(),q=Math.min(0.08+Q*0.06,Q/4);this.member($,J,Z,q,K,Y,0,W+Q/2-q/2),this.member($,J,Z,q,K,Y,0,W-Q/2+q/2),this.member($,J,Math.max(Z*0.12,0.04),Q-2*q,K,Y,0,W)}box($,J,Q,Z=0){let K=Math.cos(Z),X=Math.sin(Z);K4.set(K*J[0],-X*J[1],0,$[0],X*J[0],K*J[1],0,$[1],0,0,J[2],$[2],0,0,0,1),this.matrices.push(K4.clone()),this.colors.push(Q??this.tint())}get count(){return this.matrices.length}mesh($,J=!0){let Q=new p9(dG,$,this.matrices.length);if(this.matrices.forEach((Z,K)=>{Q.setMatrixAt(K,Z),Q.setColorAt(K,this.colors[K])}),Q.instanceMatrix.needsUpdate=!0,Q.instanceColor)Q.instanceColor.needsUpdate=!0;return Q.computeBoundingSphere(),Q.castShadow=J,Q.receiveShadow=!0,Q}}function d5($,J,Q){let Z=document.createElement("canvas");Z.width=$,Z.height=J;let K=Z.getContext("2d");if(!K)throw Error("No 2D canvas");Q(K);let X=new n8(Z);return X.colorSpace=e4,X.wrapS=X.wrapT=$8,X.anisotropy=8,X}function p$($,J,Q,Z,K,X,W=Math.random){$.fillStyle=Q,$.fillRect(0,0,J,J);for(let Y=0;Y<Z;Y++){let q=(W()-0.5)*X;$.fillStyle=`rgba(${K[0]+q},${K[1]+q},${K[2]+q},${0.25+W()*0.3})`,$.fillRect(W()*J,W()*J,1+W()*4,1+W()*4)}}function S1($,J,Q,Z,K=12){let X=new R0(new g1(Q,Q,1,K),Z);return q4(X,$,J),X.castShadow=X.receiveShadow=!0,X}var X4=new C,W4=new C,cG=new C(0,1,0);function q4($,J,Q){if(J instanceof C)X4.copy(J);else X4.set(J[0],J[1],J[2]);if(Q instanceof C)W4.copy(Q);else W4.set(Q[0],Q[1],Q[2]);let Z=X4.distanceTo(W4);$.position.copy(X4).add(W4).multiplyScalar(0.5),$.quaternion.setFromUnitVectors(cG,W4.sub(X4).divideScalar(Math.max(Z,0.000001))),$.scale.set(1,Math.max(Z,0.000001),1)}function RZ(){let $=new K1({color:6119524,roughness:0.72,metalness:0.55}),J=new K1({color:4540235,roughness:0.7,metalness:0.6}),Q=new K1({color:1907998,roughness:0.95,metalness:0}),Z=new K1({color:13148210,roughness:0.55,metalness:0.35}),K=new K1({color:13224908,roughness:0.45,metalness:0.5}),X=new K1({color:14211804,roughness:0.2,metalness:0.95}),W=new K1({color:2763564,roughness:0.5,metalness:0.8}),Y=d5(256,256,(G)=>{G.fillStyle="#8c9196",G.fillRect(0,0,256,256);for(let U=0;U<256;U+=8){let F=G.createLinearGradient(U,0,U+8,0);F.addColorStop(0,"rgba(255,255,255,0.18)"),F.addColorStop(0.5,"rgba(0,0,0,0.12)"),F.addColorStop(1,"rgba(255,255,255,0.18)"),G.fillStyle=F,G.fillRect(U,0,8,256)}let H=G.createLinearGradient(0,256,0,0);H.addColorStop(0,"rgba(90,80,60,0.35)"),H.addColorStop(0.3,"rgba(90,80,60,0)"),G.fillStyle=H,G.fillRect(0,0,256,256)}),q=new K1({map:Y,roughness:0.6,metalness:0.4});return{steel:$,darkSteel:J,rubber:Q,sled:Z,insulated:K,chrome:X,cable:W,cladding:q}}var D8=103,g$=3.6,k7=19,m$=[-9.4,-10.4],l$=9,zZ=2,G4=1.1,OZ=2,nG=-11,c5=7.2,H4=2.5,iG=8.5,t1=1.6,U4=[-15,0,0],n5=[13,12,10];class u${g;m;group=new Q1;carriage=new Q1;arms;actuators=[];liftCables=[];lugWorld=new C;direction=new C;end=new C;constructor($,J){this.g=$;this.m=J;this.group.add(this.lattice(),this.crown(),this.backOfTower()),this.group.add(this.shipArm()),this.arms=[this.arm(1),this.arm(-1)],this.buildCarriage(),this.group.add(this.carriage)}update($,J,Q){let Z=this.g;this.carriage.position.z=Z.railTop+$;let K=[J,Q];this.arms.forEach((Y,q)=>{Y.rotation.z=(q===0?1:-1)*K[q]*Z.openAngle}),this.actuators.forEach((Y,q)=>{let G=this.arms[q];this.lugWorld.copy(Y.lug).applyEuler(G.rotation).add(G.position),this.direction.copy(this.lugWorld).sub(Y.anchor).normalize(),this.end.copy(Y.anchor).addScaledVector(this.direction,6),q4(Y.barrel,Y.anchor,this.end),this.end.copy(Y.anchor).addScaledVector(this.direction,5.5),q4(Y.rod,this.end,this.lugWorld)});let X=Z.height+2,W=Z.railTop+$+OZ;for(let[Y,q]of this.liftCables.entries()){let G=(Y%2?1:-1)*(H4+(Y<2?0:0.5));q4(q,[c5,G,X],[c5,G,W])}}lattice(){let $=this.g,J=new i1(11,0.1,0.06),Q=$.halfWidth-G4/2,Z=$.height/l$,K=Z/zZ;for(let G=0;G<l$;G++){let H=J.tint(1),U=G*Z;for(let[F,V]of[[1,1],[1,-1],[-1,1],[-1,-1]])if(J.box([F*Q,V*Q,U+Z/2],[G4,G4,Z],H),G>0)J.box([F*Q,V*Q,U],[G4+0.36,G4+0.36,0.5],H);for(let F=0;F<4;F++){let V=F*Math.PI/2,N=[Math.cos(V),Math.sin(V),0],z=[-Math.sin(V),Math.cos(V),0],D=(O,w)=>[N[0]*Q+z[0]*O,N[1]*Q+z[1]*O,w];for(let O=0;O<zZ;O++){let w=U+O*K+(G===0&&O===0?0.6:0),S=U+(O+1)*K;if(O===0)J.ibeam(D(-Q,w+0.45),D(Q,w+0.45),0.9,0.6,N,H);else J.ibeam(D(-Q,w),D(Q,w),0.7,0.45,N,H);J.ibeam(D(-Q,w+0.5),D(Q,S-0.3),0.5,0.42,N,H,0),J.ibeam(D(Q,w+0.5),D(-Q,S-0.3),0.5,0.42,N,H,-0.18)}let M=U+(G===0?1.05:0.45),R=(F+1)*Math.PI/2;J.ibeam([N[0]*Q,N[1]*Q,M],[Math.cos(R)*Q,Math.sin(R)*Q,M],0.4,0.34,[0,0,1],H)}}for(let G=0;G<4;G++){let H=G*Math.PI/2,U=[Math.cos(H),Math.sin(H),0],F=[-Math.sin(H),Math.cos(H),0];J.ibeam([U[0]*Q-F[0]*Q,U[1]*Q-F[1]*Q,$.height-0.75],[U[0]*Q+F[0]*Q,U[1]*Q+F[1]*Q,$.height-0.75],1,0.7,U)}let X=1.9,W=J.tint(1.12);for(let[G,H]of[[1,1],[1,-1],[-1,1],[-1,-1]])J.box([G*X,H*X,$.height/2],[0.4,0.4,$.height-1.4],W);for(let G=3.3;G<$.height-2;G+=3.3){for(let U=0;U<4;U++){let F=U*Math.PI/2,V=[Math.cos(F),Math.sin(F),0],N=[-Math.sin(F),Math.cos(F),0];J.member([V[0]*X-N[0]*X,V[1]*X-N[1]*X,G],[V[0]*X+N[0]*X,V[1]*X+N[1]*X,G],0.22,0.3,V,W)}let H=Math.round(G/3.3)%2?1:-1;J.member([-X,H*(X-0.6),G-3.3+0.2],[X,H*(X-0.6),G-0.1],1.1,0.18,[0,0,1],W)}for(let G=1;G<l$;G++)J.box([0,0,G*Z+1.6],[2*X-0.1,2*X-0.1,0.16],W);let Y=new Q1;Y.add(J.mesh(this.m.steel));let q=new R0(new M1(2*$.halfWidth+3,2*$.halfWidth+3,1.2),this.m.cladding);return q.material=new K1({color:10131085,roughness:0.95}),q.position.z=0.35,q.receiveShadow=q.castShadow=!0,Y.add(q),Y}crown(){let $=this.g,J=new Q1,Q=new i1(23,0.08,0.04),Z=$.height,K=$.halfWidth;Q.box([0,0,Z-0.05],[2*K,2*K,0.5]);for(let Y=0;Y<4;Y++){let q=Y*Math.PI/2,G=[Math.cos(q),Math.sin(q),0],H=[-Math.sin(q),Math.cos(q),0],U=K-0.15;Q.member([G[0]*U-H[0]*U,G[1]*U-H[1]*U,Z+1.3],[G[0]*U+H[0]*U,G[1]*U+H[1]*U,Z+1.3],0.1,0.1,[0,0,1]);for(let F=-4;F<=4;F++){let V=F/4*U;Q.box([G[0]*U+H[0]*V,G[1]*U+H[1]*V,Z+0.75],[0.1,0.1,1.1])}}let X=[];for(let Y of[c5-t1,-(c5-t1)])for(let q of[-H4-0.25,H4+0.25]){X.push([Y,q,Z+2]);for(let G of[-0.45,0.45])Q.box([Y,q+G,Z+1.15],[2*t1+0.8,0.18,2.1]);Q.box([Y,q,Z+0.45],[2*t1+1.2,1.4,0.4])}Q.ibeam([-(c5-t1),0,Z+0.85],[c5-t1,0,Z+0.85],0.8,0.6),J.add(Q.mesh(this.m.darkSteel));let W=new g1(t1,t1,0.5,32);for(let Y of X){let q=new R0(W,this.m.steel);q.position.set(Y[0],Y[1],Y[2]),q.castShadow=!0,J.add(q),J.add(S1([-(c5-t1),Y[1],Z+2+t1],[c5-t1,Y[1],Z+2+t1],0.08,this.m.cable,6))}return J.add(S1([0,0,Z+1.25],[0,0,Z+3],0.12,this.m.chrome,8)),J.add(S1([-K+0.8,-K+0.8,Z+0.2],[-K+0.8,-K+0.8,Z+4.2],0.08,this.m.steel,6)),J.add(S1([-K+0.8,-K+1.6,Z+4],[-K+0.8,-K,Z+4],0.05,this.m.steel,6)),J}backOfTower(){let $=this.g,J=new Q1,Q=new R0(new M1(n5[0],n5[1],n5[2]),this.m.cladding);Q.position.set(U4[0],U4[1],n5[2]/2-0.2);let Z=new R0(new M1(n5[0]+0.6,n5[1]+0.6,0.5),this.m.darkSteel);Z.position.set(U4[0],U4[1],n5[2]-0.2+0.2);for(let q of[Q,Z])q.castShadow=q.receiveShadow=!0;J.add(Q,Z);let K=-(c5-t1)-t1;for(let q of[-H4-0.25,H4+0.25])J.add(S1([U4[0]+n5[0]/2-1.2,q,n5[2]],[K,q,$.height+2],0.08,this.m.cable,6));let X=-$.halfWidth-0.6;[[-1.2,0.42],[0,0.36],[1,0.28]].forEach(([q,G],H)=>{let U=D8-2.2-H*1,F=m$[0]+1.1;J.add(S1([X,q,0],[X,q,U],G,this.m.insulated,14)),J.add(S1([X,q,U],[F,q,U],G,this.m.insulated,14)),J.add(S1([F,q,U],[F,m$[1]+0.8,U],G,this.m.insulated,14))});let Y=new i1(31);for(let q=6;q<D8-3;q+=8)Y.member([X+0.45,-1.8,q],[X+0.45,1.6,q],0.3,0.3);return J.add(Y.mesh(this.m.darkSteel)),J}shipArm(){let $=this.g,J=new i1(41,0.08,0.04),Q=2.2,Z=3,[K,X]=m$,W=K+k7,Y=D8+1.5,q=D8-1.5;for(let H of[-0.9000000000000001,0.9000000000000001]){J.member([K,X+H,Y-0.2],[W,X+H,Y-0.2],0.4,0.4),J.member([K,X+H,q+0.2],[W,X+H,q+0.2],0.4,0.4);for(let U=0;U<8;U++){let F=K+U*k7/8,V=K+(U+1)*k7/8;J.member([F,X+H,U%2?Y-0.2:q+0.2],[V,X+H,U%2?q+0.2:Y-0.2],0.26,0.26),J.member([F,X+H,q+0.2],[F,X+H,Y-0.2],0.24,0.24)}}J.box([(K+W)/2,X,Y+0.05],[k7,2.1,0.15]),J.box([K,X,D8],[1.4,1.4,5]);for(let H of[Y+0.7,q-0.7])J.member([K,X,H],[K,-$.halfWidth+2.2,H],0.9,0.6),J.member([K,-$.halfWidth+2.2,H],[-$.halfWidth+0.3,-$.halfWidth+2.2,H],0.9,0.6);J.box([W-0.8,X,D8-0.6],[2.4,2,3.8],J.tint(1.2));let G=new Q1;G.add(J.mesh(this.m.darkSteel));for(let[H,U]of[[-0.45,0.3],[0.45,0.24]])G.add(S1([K,X+H,Y+0.45],[W-2,X+H,Y+0.45],U,this.m.insulated,12));return G}arm($){let J=this.g,Q=J.armLength,Z=J.armWidth,K=J.armDepth,X=-$,W=new i1(51+$,0.08,0.05),Y=Z/2-0.25,q=-0.8,G=J.mountDistance-J.halfWidth+3,H=(O)=>-K+0.3+Math.max(0,(O-G)/(Q-G))*(K-g$),U=0.3,F=14,V=(Q-0.3)/14;for(let O of[Y,-Y]){W.member([0.3,O,-0.8],[Q,O,-0.8],0.5,0.6),W.member([0.3,O,H(0.3)],[G,O,H(G)],0.5,0.6),W.member([G,O,H(G)],[Q,O,H(Q)],0.5,0.6);for(let w=0;w<14;w++){let S=0.3+w*V,k=S+V;W.member([S,O,-1],[S,O,H(S)+0.2],0.28,0.34,[1,0,0]),W.member([S,O,w%2?-1:H(S)+0.2],[k,O,w%2?H(k)+0.2:-1],0.3,0.36,[0,1,0])}}for(let O=0;O<14;O++){let w=0.3+O*V,S=w+V;W.member([w,Y,H(w)+0.1],[S,-Y,H(S)+0.1],0.22,0.22)}W.box([Q-0.3,0,-g$/2],[0.6,Z-0.3,g$-0.1]),W.box([1.5,0,-K/2],[2.4,Z-0.3,K-0.1]),W.box([Q/2+1,0,-0.45],[Q-2,Z-0.1,0.3]),W.box([7,$*(Z/2+0.45),-3.5],[1.4,0.9,1.2]);for(let O of[X*0.45,X*1])W.member([2.5,O,-0.2],[Q-0.6,O,-0.2],0.14,0.2);let N=new Q1;N.add(W.mesh(this.m.steel));let z=J.mountDistance-J.halfWidth,D=new R0(new M1(3.4,0.95,0.22),this.m.sled);D.position.set(z,X*(Z/2-0.5),-0.14);let M=new R0(new M1(2.9,0.72,0.04),this.m.rubber);M.position.set(z,X*(Z/2-0.5),-0.02),N.add(D,M);for(let O of[-1.1,1.1])N.add(S1([z+O,X*(Z/2-0.5),-0.2],[z+O,X*(Z/2-0.5),-1.6],0.16,this.m.chrome,10));let R=new M1(1.8,0.3,1.4);for(let O of[z-5.5,z+5.5]){let w=new R0(R,this.m.rubber);w.position.set(O,X*(Z/2-0.07),-2.2),N.add(w)}return N.traverse((O)=>{if(O instanceof R0)O.castShadow=O.receiveShadow=!0}),N.position.set(J.halfWidth,$*(J.closedFace+Z/2),0),N}buildCarriage(){let $=this.g,J=new i1(61,0.08,0.04),Q=$.halfWidth+0.1,Z=OZ,K=nG,X=(Z+K)/2,W=Z-K;for(let G of[1,-1])J.box([Q+0.8,G*($.halfWidth-0.5),X],[1.6,2.6,W]),J.box([Q+2.2,G*($.closedFace+$.armWidth/2),1.05],[3,$.armWidth+0.8,1.3]),J.box([Q+2.2,G*($.closedFace+$.armWidth/2),-$.armDepth-0.9],[3,$.armWidth+0.8,1.3]),J.box([-Q-0.7,G*($.halfWidth-0.4),X],[1.4,2,W]),J.box([$.halfWidth-0.5,G*(Q+0.5),X],[2.6,1,W-0.3]),J.box([-$.halfWidth+0.4,G*(Q+0.7),X],[2,1.4,W-0.3]);let Y=$.closedFace-0.2,q=Q+0.6;J.box([q,0,Z-0.9],[1.2,2*Y,1.8]),J.box([q,0,K+0.8],[1.2,2*Y,1.6]),J.ibeam([q,-Y,K+1.6],[q,Y,Z-1.8],0.6,0.5,[1,0,0],void 0,0.1),J.ibeam([q,Y,K+1.6],[q,-Y,Z-1.8],0.6,0.5,[1,0,0],void 0,-0.12);for(let G of[1,-1]){let H=G*(Q+0.5),U=[0,G,0],F=-$.halfWidth+1.4,V=$.halfWidth-1.8,N=(F+V)/2;for(let z of[Z-0.6,X,K+0.6])J.ibeam([F,H,z],[V,H,z],0.7,0.6,U);for(let[z,D]of[[F,N],[N,V]])J.ibeam([z,H,K+0.9],[D,H,Z-0.9],0.5,0.45,U,void 0,-0.1),J.ibeam([D,H,K+0.9],[z,H,Z-0.9],0.5,0.45,U,void 0,0.08);J.box([N,H,X],[0.7,0.8,W-0.4]),J.box([-2,G*(Q+1.6),-3.5],[1.6,2,1.6])}this.carriage.add(J.mesh(this.m.darkSteel)),this.arms.forEach((G,H)=>{let U=H===0?1:-1;this.carriage.add(G);let F=S1([0,0,0],[0,0,1],0.42,this.m.darkSteel,14),V=S1([0,0,0],[0,0,1],0.2,this.m.chrome,12);this.carriage.add(F,V),this.actuators.push({barrel:F,rod:V,anchor:new C(-2,U*iG,-3.5),lug:new C(7,U*($.armWidth/2+0.7),-3.5)})});for(let G=0;G<4;G++){let H=S1([0,0,0],[0,0,1],0.07,this.m.cable,6);H.castShadow=!1,this.liftCables.push(H),this.group.add(H)}this.carriage.position.z=$.railTop,this.update(0,1,1)}}function d$($,J){let Q=Y4($*7+J);return d5(256,512,(Z)=>{Z.fillStyle=`rgb(${J},${J+2},${J+5})`,Z.fillRect(0,0,256,512);for(let X=0;X<$;X++){let W=X*512/$,Y=J-12+Q()*24;Z.fillStyle=`rgba(${Y},${Y+2},${Y+4},0.5)`,Z.fillRect(0,W,256,512/$),Z.fillStyle="rgba(70,68,64,0.5)",Z.fillRect(0,W,256,2)}for(let X=0;X<256;X+=2)Z.fillStyle=`rgba(255,255,255,${0.06*(1+Math.sin(X/256*Math.PI*6))})`,Z.fillRect(X,0,2,512);let K=Z.createLinearGradient(0,512,0,300);K.addColorStop(0,"rgba(110,95,70,0.4)"),K.addColorStop(1,"rgba(110,95,70,0)"),Z.fillStyle=K,Z.fillRect(0,300,256,212)})}function oG(){let $=Y4(5);return d5(1024,1024,(J)=>{J.fillStyle="#77797b",J.fillRect(0,0,1024,1024);for(let Z=0;Z<9000;Z++){let K=90+$()*50;J.fillStyle=`rgba(${K},${K},${K-4},0.35)`,J.fillRect($()*1024,$()*1024,2+$()*6,2+$()*6)}J.strokeStyle="rgba(40,40,40,0.55)",J.lineWidth=3;for(let Z=90;Z<512;Z+=85){J.beginPath(),J.arc(512,512,Z,0,Math.PI*2),J.stroke();let K=Math.round(Z/30);for(let X=0;X<K;X++){let W=(X+Z%2*0.5)/K*Math.PI*2;J.beginPath(),J.moveTo(512+Math.cos(W)*Z,512+Math.sin(W)*Z),J.lineTo(512+Math.cos(W)*(Z+85),512+Math.sin(W)*(Z+85)),J.stroke()}}J.fillStyle="rgba(20,20,20,0.6)";for(let Z=130;Z<500;Z+=42){let K=Math.round(Z/7);for(let X=0;X<K;X++){let W=X/K*Math.PI*2;J.fillRect(512+Math.cos(W)*Z-2,512+Math.sin(W)*Z-2,4,4)}}let Q=J.createRadialGradient(512,512,30,512,512,512);Q.addColorStop(0,"rgba(18,15,12,0.92)"),Q.addColorStop(0.45,"rgba(35,28,22,0.65)"),Q.addColorStop(0.8,"rgba(60,48,36,0.2)"),Q.addColorStop(1,"rgba(60,48,36,0)"),J.fillStyle=Q,J.fillRect(0,0,1024,1024)})}function sG(){let $=Y4(9);return d5(256,512,(J)=>{J.fillStyle="#8f9193",J.fillRect(0,0,256,512);for(let Q=0;Q<70;Q++){let Z=$()*256,K=40+$()*200,X=J.createLinearGradient(0,0,0,K);X.addColorStop(0,`rgba(40,36,32,${0.08+$()*0.18})`),X.addColorStop(1,"rgba(30,26,22,0)"),J.fillStyle=X,J.fillRect(Z,0,2+$()*8,K)}for(let Q=0;Q<512;Q+=64)J.fillStyle="rgba(50,50,50,0.4)",J.fillRect(0,Q,256,2)})}function BZ($,J){let Q=new Q1,Z=$.mountTop,K=3.6,X=Z-3.6,W=4.45,Y=new K1({map:oG(),roughness:0.75,metalness:0.55}),q=new K1({color:5592922,roughness:0.8,metalness:0.5}),G=new R0(new g1(12.5,13.2,1.2,64),[q,Y,q]);G.rotation.x=Math.PI/2,G.position.z=0.35,G.receiveShadow=!0,Q.add(G);let H=new K1({map:sG(),roughness:0.85,metalness:0.25}),U=1.6,F=8.2,V=new g1(U,U*1.05,X-0.4,32),N=new i1(71,0.08,0.05);for(let B=0;B<6;B++){let T=(B+0.5)/6*Math.PI*2,x=Math.cos(T)*F,b=Math.sin(T)*F,v=new R0(V,H);v.rotation.x=Math.PI/2,v.position.set(x,b,(X-0.4)/2+0.2),Q.add(v),N.box([x,b,X-0.6],[3.9,3.9,1.2],void 0,T),N.box([x,b,1.3],[4.4,4.4,1.6],void 0,T)}for(let B=0;B<6;B++){let T=(B+0.5)/6*Math.PI*2,x=(B+1.5)/6*Math.PI*2;N.ibeam([Math.cos(T)*F,Math.sin(T)*F,X-1],[Math.cos(x)*F,Math.sin(x)*F,X-1],1.2,0.8)}let z=$.mountHalfWidth,D=3.2,M=new Y7,R=[[z,-z+D],[z,z-D],[z-D,z],[-z+D,z],[-z,z-D],[-z,-z+D],[-z+D,-z],[z-D,-z]];M.moveTo(R[0][0],R[0][1]);for(let[B,T]of R.slice(1))M.lineTo(B,T);M.closePath();let O=new p8;O.absarc(0,0,4.45,0,Math.PI*2,!0),M.holes.push(O);let w=new R0(new G7(M,{depth:3.6,bevelEnabled:!1,curveSegments:48}),J.darkSteel);w.position.z=X,Q.add(w);for(let B=0;B<8;B++){let[T,x]=R[B],[b,v]=R[(B+1)%8];for(let m=1;m<4;m++){let d=m/4,o=(v-x)/Math.hypot(b-T,v-x),g=-(b-T)/Math.hypot(b-T,v-x);N.box([T+(b-T)*d+o*0.12,x+(v-x)*d+g*0.12,X+1.8],[0.3,0.3,3.3000000000000003],void 0,Math.atan2(g,o))}}let S=[new s(4.5,0),new s(5.7,0),new s(5.7,0.55),new s(4.5,0.55),new s(4.5,0)],k=new R0(new X8(S,64),J.steel);k.rotation.x=Math.PI/2,k.position.z=Z,Q.add(k);let A=new i1(73,0.06,0.03);for(let B=0;B<20;B++){let T=B/20*Math.PI*2,x=Math.cos(T),b=Math.sin(T);A.box([x*5.35,b*5.35,Z+0.55+0.8],[1.1,0.9,1.6],void 0,T),A.box([x*4.95,b*4.95,Z+0.55+1.75],[0.9,0.7,0.3],void 0,T),A.box([x*6.3,b*6.3,Z+0.5],[1.4,0.7,1.1],void 0,T)}Q.add(A.mesh(J.darkSteel));let f=new i1(79,0.06,0.04);f.box([-7.6,0,Z+2],[3.2,4.6,4]),f.box([-6.2,0,Z+1.6],[2.4,2.6,1.6]),f.box([-8.6,0,Z+4.3],[1.4,3.6,0.6]),Q.add(f.mesh(J.steel));for(let[B,T]of[[-1,0.35],[0.9,0.3]])Q.add(S1([-F-2.2,B,0],[-F-2.2,B,Z+0.3],T,J.insulated,12)),Q.add(S1([-F-2.2,B,Z+0.3],[-8.9,B,Z+0.3],T,J.insulated,12));let _=new R0(new k6(5.8,0.4,10,48),J.insulated);return _.position.z=X-0.9,Q.add(_),Q.add(N.mesh(J.darkSteel)),Q.traverse((B)=>{if(B instanceof R0)B.castShadow=B.receiveShadow=!0}),G.castShadow=!1,Q}function c$($,J,Q,Z=0,K){let X=new Q1,W=new R0(new g1($,$,J,48,1,!0),Q);W.rotation.x=Math.PI/2,W.position.z=J/2-0.3;let Y=new R0(new o8($,48,12,0,Math.PI*2,0,Math.PI/2),Q);if(Y.rotation.x=Math.PI/2,Y.scale.set(1,0.35,1),Y.position.z=J-0.3,X.add(W,Y),K){let q=new k6($+0.08,0.14,6,48);for(let G=1;G<=Z;G++){let H=new R0(q,K);H.position.z=G/(Z+1)*J,X.add(H)}}return X.traverse((q)=>{if(q instanceof R0)q.castShadow=q.receiveShadow=!0}),X}function aG($,J,Q,Z){let K=new Q1,X=$+1.2,W=new R0(new g1($,$,J,32,1,!0),Q);W.rotation.z=Math.PI/2,W.position.z=X,K.add(W);for(let Y of[1,-1]){let q=new R0(new o8($,32,12,0,Math.PI*2,0,Math.PI/2),Q);q.rotation.z=-Y*(Math.PI/2),q.scale.set(1,0.4,1),q.position.set(Y*J/2,0,X),K.add(q);let G=new R0(new M1(1.2,$*1.8,X),Z);G.position.set(Y*J*0.3,0,X/2-0.3),K.add(G)}return K.traverse((Y)=>{if(Y instanceof R0)Y.castShadow=Y.receiveShadow=!0}),K}function wZ($,J,Q){let Z=new Q1,K=d$(14,196);K.repeat.set(3,1);let X=d$(8,214);X.repeat.set(4,1);let W=new K1({map:K,roughness:0.32,metalness:0.75,side:K6}),Y=new K1({map:X,roughness:0.4,metalness:0.6,side:K6}),q=d$(6,204),G=new K1({map:q,roughness:0.38,metalness:0.7,side:K6}),H=new Q1;H.position.set(-22,128,0),H.rotation.z=$.heading,Z.add(H);let U=new i1(81,0.04,0.02);U.box([0,0,-0.1],[92,58,0.6]);for(let D=0;D<4;D++){let M=c$(6.4,30,Y,4,J.steel);M.position.set(-31+D*15,14,0),H.add(M);let R=c$(4.6,26,W);R.position.set(-31+D*15,-1,0),H.add(R),U.box([-31+D*15,-1,0.8],[10.5,10.5,1.6])}for(let D=0;D<6;D++){let M=aG(2.1,21,G,J.darkSteel);M.rotation.z=Math.PI/2,M.position.set(28+D%3*6.2,-18+Math.floor(D/3)*26,0),H.add(M)}H.add(U.mesh(new K1({color:10131085,roughness:0.95}),!1));let F=new i1(83,0.1,0.03);for(let D=0;D<3;D++)F.box([12+D*5,-20,2.5],[4,9,5]);H.add(F.mesh(J.cladding));for(let D=0;D<4;D++){let M=c$(2.6,21,G),[R,O]=Q(-30-D*7,-30);M.position.set(R,O,0),Z.add(M)}let V=new i1(87,0.08,0.04),N=[],z=[[H.position.x+6*Math.cos($.heading)+32*Math.sin($.heading),H.position.y+6*Math.sin($.heading)-32*Math.cos($.heading)],Q(-12,16),Q(14,16),Q($.mountDistance-13,12)];for(let D=0;D+1<z.length;D++){let[M,R]=z[D],[O,w]=z[D+1],S=Math.hypot(O-M,w-R),k=(O-M)/S,A=(w-R)/S,f=Math.max(1,Math.round(S/9)),_=5.5;for(let B=0;B<=f;B++){let T=M+k*S*B/f,x=R+A*S*B/f;V.member([T,x,-0.3],[T,x,5.5],0.4,0.4),V.member([T-A*1.6,x+k*1.6,5.5],[T+A*1.6,x-k*1.6,5.5],0.35,0.45)}for(let B of[-1.1,-0.35,0.35,1.1])N.push([[M-A*B,R+k*B,6.05],[O-A*B,w+k*B,6.05]])}return Z.add(V.mesh(J.darkSteel)),N.forEach(([D,M],R)=>Z.add(S1(D,M,R%4===0?0.42:0.3,J.insulated,10))),Z}var P1=Q4;function EZ($,J){return $.repeat.set(J,J),$}class n${environment;site=new Q1;tower=new S6(P1);mechazilla;probe=new C;beacon=new A6(16724000,0,120,2);constructor($){this.environment=$;let J=RZ(),Q=new K1({map:EZ(d5(512,512,(U)=>p$(U,512,"#8d8a83",9000,[130,126,118],40)),30),roughness:0.95}),Z=new K1({map:EZ(d5(512,512,(U)=>p$(U,512,"#8a8a5c",12000,[110,112,70],60)),60),roughness:1}),K=(U,F)=>{let V=U.clone();return V.polygonOffset=!0,V.polygonOffsetFactor=-F,V.polygonOffsetUnits=-4*F,V},X=this.tower.u,W=40000,Y=new R0(new m5(40000,40000),Z);Y.position.set(0,0,-0.05),Y.receiveShadow=!0,$.ocean.mesh.visible=!1;let q=new R0(new m5(260,220),K(Q,2));q.position.set(X[0]*20,X[1]*20+40,0.01),q.rotation.z=P1.heading,q.receiveShadow=!0,this.site.add(Y,q),this.mechazilla=new u$(P1,J),this.mechazilla.group.rotation.z=P1.heading,this.mechazilla.group.add(this.beacon),this.beacon.position.set(0,0,P1.height+3.2),this.site.add(this.mechazilla.group);let G=BZ(P1,J);G.position.set(X[0]*P1.mountDistance,X[1]*P1.mountDistance,0),G.rotation.z=P1.heading,this.site.add(G);let H=this.tower.v;this.site.add(wZ(P1,J,(U,F)=>[U*X[0]+F*H[0],U*X[1]+F*H[1]])),$.root.position.y=P1.groundElevation,$.root.add(this.site)}configure($){}update($,J){this.mechazilla.update($.carriage??0,$.arm_a??1,$.arm_b??1),this.beacon.intensity=Math.sin(J*3)>0.7?400:0}anchor($){let J=this.tower.catchPoint();return this.environment.root.localToWorld($.set(J[0],J[1],P1.mountTop))}floor(){return P1.groundElevation+2}surfaceAt($){let J=this.environment.root.worldToLocal(this.probe.copy($)),[Q,Z]=this.tower.local([J.x,J.y,J.z]);if(Math.abs(Q-P1.mountDistance)<P1.mountHalfWidth&&Math.abs(Z)<P1.mountHalfWidth)return{deck:!0,y:P1.groundElevation+P1.mountTop};return{deck:!0,y:P1.groundElevation}}resetEffects(){}emitEffects($,J){}}var rG=2,i$=1.4;function o$($,J,Q){let Z=document.createElement("canvas");Z.width=$,Z.height=J;let K=Z.getContext("2d");if(!K)throw Error("No 2D canvas");Q(K);let X=new n8(Z);return X.colorSpace=e4,X}function tG(){let $=o$(1024,2048,(J)=>{J.fillStyle="#b9bcbf",J.fillRect(0,0,1024,2048);let Q=Math.round(C1/1.83);for(let X=0;X<Q;X++){let W=2048-X*2048/Q,Y=175+Math.random()*25;J.fillStyle=`rgba(${Y},${Y+2},${Y+5},0.55)`,J.fillRect(0,W-2048/Q,1024,2048/Q),J.fillStyle="rgba(60,58,55,0.45)",J.fillRect(0,W-2,1024,3)}let Z=J.createLinearGradient(0,2048,0,0);Z.addColorStop(0,"rgba(22,18,14,0.95)"),Z.addColorStop(0.18,"rgba(40,32,24,0.75)"),Z.addColorStop(0.35,"rgba(90,70,50,0.35)"),Z.addColorStop(0.6,"rgba(120,100,80,0.12)"),Z.addColorStop(1,"rgba(120,100,80,0)"),J.fillStyle=Z,J.fillRect(0,0,1024,2048);for(let X=0;X<420;X++){let W=Math.random()*1024,Y=150+Math.random()*1100,q=J.createLinearGradient(0,2048,0,2048-Y);q.addColorStop(0,`rgba(25,18,12,${0.2+Math.random()*0.35})`),q.addColorStop(1,"rgba(25,18,12,0)"),J.fillStyle=q,J.fillRect(W,2048-Y,2+Math.random()*9,Y)}let K=J.createLinearGradient(0,0,0,220);K.addColorStop(0,"rgba(150,110,60,0.45)"),K.addColorStop(0.5,"rgba(80,90,140,0.25)"),K.addColorStop(1,"rgba(80,90,140,0)"),J.fillStyle=K,J.fillRect(0,0,1024,220)});return $.anisotropy=8,$}function eG(){return o$(256,256,($)=>{$.clearRect(0,0,256,256),$.strokeStyle="#9da0a2",$.lineWidth=6;for(let J=0;J<=256;J+=24)$.beginPath(),$.moveTo(J,0),$.lineTo(J,256),$.stroke(),$.beginPath(),$.moveTo(0,J),$.lineTo(256,J),$.stroke();$.lineWidth=14,$.strokeRect(0,0,256,256)})}function $H(){let $=[],J=0.22,Q=0.65,Z=1.6;for(let W=0;W<=20;W++){let Y=W/20;$.push(new s(0.22+0.43000000000000005*(1-Math.pow(1-Y,1.7)),-Y*1.6))}let K=new X8($,32);K.rotateX(Math.PI/2);let X=o$(256,128,(W)=>{let Y=W.createLinearGradient(0,0,0,128);Y.addColorStop(0,"#3a2e28"),Y.addColorStop(0.6,"#6a5444"),Y.addColorStop(1,"#a59a8a"),W.fillStyle=Y,W.fillRect(0,0,256,128);for(let q=0;q<256;q+=3)W.fillStyle=`rgba(0,0,0,${0.12+Math.random()*0.1})`,W.fillRect(q,0,1,128)});return{bell:K,length:1.6,bellMat:new K1({map:X,roughness:0.5,metalness:0.8,side:K6}),innerMat:new K1({color:1709330,roughness:0.8,metalness:0.4,side:e6}),lip:new k6(0.65,0.03,6,32),lipMat:new K1({color:10130570,roughness:0.35,metalness:0.9})}}class s${group=new Q1;model=new Q1;engines=[];fins=[];glow=null;plumeLen=0;burnRadius=0;constructor($,{ghost:J=!1,tint:Q=new V0(1,1,1),opacity:Z=0.28}={}){$.add(this.group),this.group.add(this.model);let K=new g5({color:Q,transparent:!0,opacity:Z,depthWrite:!1}),X=(M)=>J?K:new K1(M),W=J?K:new K1({map:tG(),roughness:0.38,metalness:0.85}),Y=X({color:2302755,roughness:0.7,metalness:0.5}),q=J?16:72,G=new g1(e0,e0,C1-1.5,q,1,!0);G.rotateX(Math.PI/2);let H=new R0(G,W);H.position.z=1.5+(C1-1.5)/2;let U=new R0(new i8(e0,q),X({color:7301990,roughness:0.6,metalness:0.8}));U.position.z=C1;let F=new R0(new g1(e0,e0*1.02,1.5,q,1,!0),Y);F.rotation.x=Math.PI/2,F.position.z=0.75;let V=new R0(new i8(e0,q),X({color:3025446,roughness:0.95,metalness:0.1,side:K6}));if(V.position.z=0.05,this.model.add(H,U,F,V),!J){for(let O of[Math.PI/4,5*Math.PI/4]){let w=new R0(new M1(0.5,0.25,C1*0.62),W);w.position.set(Math.cos(O)*(e0+0.12),Math.sin(O)*(e0+0.12),C1*0.38),w.rotation.z=O,this.model.add(w)}let M=new R0(new M1(0.4,0.3,C1-8),W),R=3*Math.PI/4;M.position.set(Math.cos(R)*(e0+0.1),Math.sin(R)*(e0+0.1),(C1-8)/2+4),M.rotation.z=R,this.model.add(M)}let N=$H();for(let M of r1){let R=new Q1;if(R.position.set(M.position[0],M.position[1],0.1),!J){let w=new R0(N.bell,N.bellMat),S=new R0(N.bell,N.innerMat);S.scale.set(0.98,0.98,1);let k=new R0(N.lip,N.lipMat);k.position.z=-N.length,R.add(w,S,k)}let O=null;if(n1[M.ring].relight)O=new L$(-N.length/i$,J?Q:void 0,!J),O.pivot.scale.setScalar(i$),R.add(O.pivot);this.model.add(R),this.engines.push({group:R,ring:M.ring,plume:O,tangent:M.tangent})}let z=J?K:new K1({map:eG(),color:9409172,transparent:!0,alphaTest:0.4,side:K6,metalness:0.85,roughness:0.4}),D=X({color:8159106,roughness:0.45,metalness:0.9});for(let M of G6.geometry.azimuths){let R=new Q1;R.position.set(Math.cos(M)*e0,Math.sin(M)*e0,q6),R.rotation.z=M;let O=new Q1;if(O.position.x=O5/2+0.1,O.add(new R0(new m5(O5,4.9),z)),!J){let w=new R0(new M1(O5+0.2,0.25,0.6),D);w.position.y=2.45;let S=w.clone();S.position.y=-2.45,O.add(w,S);let k=new R0(new M1(0.6,1.4,2.2),D);k.position.x=-O5/2-0.2,O.add(k)}R.add(O),this.model.add(R),this.fins.push(O)}for(let M of C7){let R=new R0(new M1(V8-e0+0.3,1,0.8),X({color:3947582,roughness:0.5,metalness:0.9})),O=(e0+V8)/2;R.position.set(Math.cos(M)*O,Math.sin(M)*O,u5),R.rotation.z=M,this.model.add(R)}if(!J)this.model.traverse((M)=>{if(M instanceof R0)M.castShadow=!0}),this.glow=new A6(16754784,0,600,2),this.glow.position.set(0,0,-20),this.model.add(this.glow)}get plumeLength(){return this.plumeLen}get exhaustRadius(){return this.burnRadius}setComHeight(){}reset(){}update($,J,Q,Z,K){this.group.position.set($.x,$.y,$.z),this.group.quaternion.set($.qx,$.qy,$.qz,$.qw);let X=G6.mix([$.fin_x,$.fin_y,$.fin_roll]);this.fins.forEach((V,N)=>{V.rotation.x=(X[N]??0)*0.35});let W=[$.centre_lit,$.inner_lit,$.outer_lit],Y=[0,0,0],q=a0.degToRad(K.gimbal_range??15)*rG,G=($.gimbal_roll??0)*q/3,H=Math.hypot($.vx-$.wind_x,$.vy-$.wind_y,$.vz-$.wind_z),U=0;for(let V of this.engines){let N=Y[V.ring]<(W[V.ring]??0);if(Y[V.ring]+=1,n1[V.ring].gimballed){let z=$.gimbal_x*q+G*V.tangent[0],D=$.gimbal_y*q+G*V.tangent[1];V.group.rotation.set(-D,z,0)}if(V.plume)V.plume.update({thrust:N?$.thrust:0,airDensity:Z,airspeed:H,time:Q}),U=Math.max(U,V.plume.length*i$)}this.plumeLen=U;let F=($.centre_lit??0)+($.inner_lit??0);if(this.burnRadius=($.inner_lit??0)>0?n1[1].radius:F>0?n1[0].radius:0,this.glow)this.glow.intensity=F>0?900*F*(0.6+0.4*$.thrust)*(0.9+0.1*Math.random()):0}nozzle($){return this.model.localToWorld($.set(0,0,-1.6))}exhaustDir($){let J=this.engines.find((Q)=>Q.plume);return J?.plume?J.plume.direction($):$.set(0,-1,0)}thrusterPuffs(){return[]}dispose(){this.group.parent?.remove(this.group)}}var kZ=0.01,AZ=5,i5=kZ*AZ,a$=90,JH=10,e$=5,T7=[0,5,10,20,40,60],A7=e$+Math.max(...T7),r$=($,J)=>T7.flatMap((Q)=>$[J+Q]??[]),t$=0.3333333333333333,_Z=1,CZ=47,QH=new f7({length:C1,axialArea:Math.PI*e0**2,lateralArea:C1*2*e0,crossflowDrag:1.2,crossflowFactor:0.64,baseArea:Math.PI*e0**2,sideLoad:"slender-body",finArea:0,finDrop:0,finMaxDeflection:t0(20),finStallFalloff:t0(4),finDragArea:0,finInducedDrag:0,legDragArea:0,plumeShield:0.8,plumeThrustScale:0.5}),x1={FLYING:R8,CAUGHT:1,SLID:2,CRUSHED:3,STRUCK:4,MOUNT:5,GROUND:6,SET_DOWN:7,LOST:8,TIMEOUT:9};var ZH=["centre_ring","inner_ring","outer_ring","throttle","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll"],KH=["carriage","arm_a","arm_b"],XH=["rel_x","rel_y","rel_z","rel_x_fine","rel_y_fine","rel_z_fine","vel_x","vel_y","vel_z","vel_x_fine","vel_y_fine","vel_z_fine","up_x","up_y","up_z","pins_x","pins_y","pins_z","gyro_x","gyro_y","gyro_z","accel_x","accel_y","accel_z","propellant","throttle","centre_lit","inner_lit","outer_lit","centre_starting","inner_starting","outer_starting","centre_starts","inner_starts","outer_starts","gimbal_x","gimbal_y","gimbal_roll","fin_x","fin_y","fin_roll","time","min_throttle","thrust_to_weight","gravity","go","arm_a","arm_b","arm_a_rate","arm_b_rate","carriage","carriage_rate","rail_load_a","rail_load_b"],PV=XH.length*T7.length,TZ=["rel_x","rel_y","rel_z","rel_x_fine","rel_y_fine","rel_z_fine","vel_x","vel_y","vel_z","vel_x_fine","vel_y_fine","vel_z_fine","up_x","up_y","up_z","pins_x","pins_y","pins_z","spin_x","spin_y","spin_z","centre_lit","inner_lit","outer_lit","throttle","time","go","arm_a","arm_b","arm_a_rate","arm_b_rate","carriage","carriage_rate","rail_load_a","rail_load_b"],IV=TZ.length*T7.length;class $J{triggerRadius;triggerHeight;constructor($=4,J=20){this.triggerRadius=$;this.triggerHeight=J}act($,J){let Q=(W)=>$[TZ.indexOf(W)]??0,Z=Math.hypot(Q("rel_x")*50,Q("rel_y")*50),K=Q("rel_z")*100,X=Q("go")>0.5&&Z<this.triggerRadius&&K>0&&K<this.triggerHeight;return[j0(-Q("carriage"),-1,1),X?1:-1,X?1:-1]}}class JJ{policy;constructor($){this.policy=$}act($){return this.policy.act($).action.map((J)=>j0(J,-1,1))}}class QJ{scripted=new $J;learned=null;useLearned=!0;get flying(){return this.useLearned&&this.learned?"learned":"scripted"}act($,J){return this.flying==="learned"&&this.learned?this.learned.act($):this.scripted.act($,J)}}function WH($){let J=$.start_altitude,Q=j0((J-200)/900,0,1),Z=j0((J-200)/4800,0,1);return{altitude:J,speed:Math.max(20+($.start_speed-20)*Q,0),offset:Math.max(Z*$.start_offset,Math.min($.start_offset,10)),lateral:Math.max(Z*$.start_lateral_speed,Math.min($.start_lateral_speed,1))}}var LZ=($,J)=>b$(J.dry_mass,$.propellant),YH=($,J)=>f$*b7($,J)/1.225,F4=($,J)=>D1($.pos,F6(V6($.quat),J)),qH=($)=>C7.map((J)=>F4($,[V8*Math.cos(J),V8*Math.sin(J),u5])),GH=($)=>F4($,[0,0,u5]),l1=($,J)=>r1.reduce((Q,Z,K)=>Q+(Z.ring===J?$.lit[K]:0),0);function HH($){let J=Array.from({length:CZ},(Z,K)=>({p:F4($,[0,0,C1*K/(CZ-1)]),r:e0})),Q=G6.geometry.azimuths.map((Z)=>({p:F4($,[(e0+O5)*Math.cos(Z),(e0+O5)*Math.sin(Z),q6]),r:0}));return[...J,...Q]}class ZJ{rng;tower;towerPilot;controlDt=i5;constructor($=new g7,J=new S6,Q=new $J){this.rng=$;this.tower=J;this.towerPilot=Q}reset($){let J=this.rng,Q=WH($),Z=t0($.start_bearing)+J.gaussian()*0.15,K=Q.offset*(0.6+0.8*J.uniform()),X=Z+Math.PI+J.gaussian()*0.8,W=[J.gaussian(),J.gaussian(),0],Y=$5(W)+0.000000001,q=t0($.start_tilt),G=this.tower.pinHeading+(J.uniform()<0.5?-1:1)*t0($.start_roll)*J.uniform(),H=[J.gaussian(),J.gaussian(),J.gaussian()],U=$5(H)+0.000000001,F=J.uniform()*6.283,V=J.uniform()*6.283,N=r1.map(()=>J.uniform()<$.relight_failure?1:0),z=J.uniform()<$.engine_out_chance?J.uniform()*40:-1,D=J.uniform()<$.catch_abort_chance?0:1,M=[Math.cos(q/2),Math.sin(q/2)*W[0]/Y,Math.sin(q/2)*W[1]/Y,0],R=[Math.cos(G/2),0,0,Math.sin(G/2)],O=RJ($,J),w=this.tower.catchPoint();return this.place($,{pos:[w[0]+K*Math.cos(Z),w[1]+K*Math.sin(Z),Q.altitude],vel:[Q.lateral*Math.cos(X),Q.lateral*Math.sin(X),-Q.speed],quat:y7(M,R),omega:C5(H,t0($.start_spin)/U),...O,propellant:$.propellant,misalign:[t0($.thrust_misalignment)*Math.cos(F),t0($.thrust_misalignment)*Math.sin(F)],comXY:[$.com_offset*Math.cos(V),$.com_offset*Math.sin(V)],micro:BJ($,J),dead:N,engineOutAt:z,go:D,bias:[J.gaussian()*t0($.gyro_bias),J.gaussian()*t0($.gyro_bias),J.gaussian()*t0($.gyro_bias),J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias,J.gaussian()*$.accel_bias]})}place($,J){let Q=Math.round($.max_ignitions),Z={t:0,pos:[...J.pos],vel:[...J.vel],quat:[...J.quat],omega:[...J.omega??[0,0,0]],propellant:J.propellant??$.propellant,throttle:0,lit:r1.map(()=>0),dead:J.dead?[...J.dead]:r1.map(()=>0),igniteTimer:[0,0,0],ignitionsLeft:n1.map((W)=>W.relight?Q:0),gimbal:[0,0,0],fins:G6.geometry.azimuths.map(()=>0),finCommand:[0,0,0],engineOutAt:J.engineOutAt??-1,gust:J.gust??[0,0],turb:J.turb??[0,0,0],updraft:J.updraft??0,micro:J.micro??[0,0,0],misalign:J.misalign??[0,0],comXY:J.comXY??[0,0],gpsOut:0,gpsHold:[0,0,0],specificForce:[0,0,0],slosh:[0,0,0,0,0,0,0,0],go:J.go??1,carriage:J.carriage??0,carriageRate:0,armOpen:J.armOpen?[...J.armOpen]:[1,1],armRate:[0,0],railLoad:[0,0],contact:0,outcome:x1.FLYING,bias:J.bias??[0,0,0,0,0,0],buffer:[],towerBuffer:[]};Z.gpsHold=this.relative(Z);let K=this.sense(Z,$);Z.buffer=Array.from({length:A7},()=>K.slice());let X=this.towerSense(Z,$);return Z.towerBuffer=Array.from({length:A7},()=>X.slice()),Z}firstObservation($){return r$($.buffer,0)}towerObservation($,J){let Q=j0(Math.round(J.tower_latency/i5),0,e$-1);return r$($.towerBuffer,Q)}outcome($){return $.outcome}step($,J,Q){let Z=this.towerPilot.act(this.towerObservation($,Q),Q),K=this.decode(J,Q);this.engineLogic($,K,Q,i5),this.towerLogic($,Z,Q,i5),OJ($,Q,i5,this.rng);for(let W=0;W<AZ;W++)this.physicsStep($,K,Q);if($.gpsOut>0){if(this.rng.uniform()<0.5*i5)$.gpsOut=0}else if(this.rng.uniform()<Q.gps_dropout*i5)$.gpsOut=1;if(!$.gpsOut)$.gpsHold=this.relative($);$.outcome=this.judge($,Q),$.buffer.unshift(this.sense($,Q).map((W)=>Number.isFinite(W)?W:0)),$.buffer.length=A7,$.towerBuffer.unshift(this.towerSense($,Q)),$.towerBuffer.length=A7;let X=j0(Math.round(Q.sensor_latency/i5),0,e$-1);return r$($.buffer,X)}frameOf($,J,Q,Z,K){let X=this.windAt($,J),W=l1($,0)+l1($,1)+l1($,2),Y=t0(J.gimbal_range);return{x:$.pos[0],y:$.pos[1],z:$.pos[2],qw:$.quat[0],qx:$.quat[1],qy:$.quat[2],qz:$.quat[3],vx:$.vel[0],vy:$.vel[1],vz:$.vel[2],thrust:W>0?$.throttle:0,engine_on:W>0?1:0,starting:$.igniteTimer.some((q)=>q>0)?1:0,gimbal_x:$.gimbal[0]/Y,gimbal_y:$.gimbal[1]/Y,gimbal_roll:$.gimbal[2]/(t$*Y),fin_x:$.finCommand[0],fin_y:$.finCommand[1],fin_roll:$.finCommand[2],rcs_x:0,rcs_y:0,rcs_z:0,fuel:$.propellant/Math.max(J.propellant,1),wind_x:X[0],wind_y:X[1],wind_z:X[2],contacts:$.contact>0?2:0,value:Z,confidence:K,t:$.t,outcome:$.outcome,gps_out:$.gpsOut,centre_lit:l1($,0),inner_lit:l1($,1),outer_lit:l1($,2),go:$.go,carriage:$.carriage,arm_a:$.armOpen[0],arm_b:$.armOpen[1],com_z:LZ($,J),ended:$.outcome!==x1.FLYING,index:Math.round($.t/i5)}}arms($){return this.tower.arms(this.armState($))}windAt($,J){let Q=F4($,[0,0,C1/2]),Z=zJ(Q[2],$.t,$,J),K=1-J.tower_wake*this.tower.wakeShadow(Q,t0(J.wind_direction));return[Z[0]*K,Z[1]*K,Z[2]]}decode($,J){let Q=ZH.map((W,Y)=>j0(($[Y]??0)+J.actuator_noise*this.rng.gaussian(),-1,1)),Z=J.min_throttle,K=t0(J.gimbal_range),X=[Q[7],Q[8],Q[9]];return{rings:[Q[0],Q[1],Q[2]],throttle:Z+(1-Z)*(Q[3]+1)/2,gimbal:[Q[4]*K,Q[5]*K,Q[6]*t$*K],fins:G6.mix(X),finCommand:X}}engineLogic($,J,Q,Z){let K=$.specificForce[2]>=Q.ullage_min;if(n1.forEach((X,W)=>{let Y=l1($,W)>0,q=$.igniteTimer[W]>0;if(X.relight&&J.rings[W]>0.3&&!Y&&!q&&$.ignitionsLeft[W]>0&&$.propellant>0&&$.contact===0){if($.ignitionsLeft[W]-=1,K)$.igniteTimer[W]=Q.ignition_delay}let H=$.igniteTimer[W],U=H>0&&H-Z<=0.0001;if(H=U?0:Math.max(H-Z,0),$.igniteTimer[W]=H,U){if(l1($,0)+l1($,1)+l1($,2)===0)$.throttle=Q.min_throttle;r1.forEach((F,V)=>{if(F.ring===W&&!$.dead[V])$.lit[V]=1})}if(Y&&J.rings[W]<-0.3)r1.forEach((F,V)=>F.ring===W&&($.lit[V]=0))}),$.engineOutAt>=0&&$.t>=$.engineOutAt){let X=r1.map((W,Y)=>Y).filter((W)=>$.lit[W]);if(X.length>0){let W=X[Math.min(Math.floor(this.rng.uniform()*X.length),X.length-1)];$.lit[W]=0,$.dead[W]=1,$.engineOutAt=-1}}if($.propellant<=0||$.contact>0)$.lit=$.lit.map(()=>0)}towerLogic($,J,Q,Z){let K=KH.map((H,U)=>j0((J[U]??0)+Q.tower_actuator_noise*this.rng.gaussian(),-1,1)),[X,W]=this.tower.g.carriageRange,Y=j0($.carriage+K[0]*Q.carriage_speed*Z,X,W);$.carriageRate=(Y-$.carriage)/Z,$.carriage=Y;let q=M4(V6($.quat),2),G=[$.armOpen[0],$.armOpen[1]];[0,1].forEach((H)=>{let U=$.go>0?-K[H+1]:1,F=Z/Q.arm_close_time,V=j0($.armOpen[H]+U*F,this.tower.minOpen,1),N=this.tower.bodyStall($.pos,q,H,$.carriage,1);$.armOpen[H]=Math.max(V,Math.min(N,$.armOpen[H]+F))}),$.armRate=[($.armOpen[0]-G[0])/Z,($.armOpen[1]-G[1])/Z]}armState($){return{carriage:$.carriage,open:$.armOpen}}physicsStep($,J,Q){let Z=kZ,K=Q.dry_mass+$.propellant,X=LZ($,Q),W=VZ(Q.dry_mass,$.propellant),Y=V6($.quat),q=Q.gravity,[G,H]=$.comXY;$.throttle+=(J.throttle-$.throttle)*(1-Math.exp(-Z/Q.throttle_lag));let U=t0(Q.gimbal_rate)*Z;$.gimbal=$.gimbal.map((n,X0)=>n+j0(J.gimbal[X0]-n,-U,U)),$.fins=$.fins.map((n,X0)=>n+(J.fins[X0]-n)*(1-Math.exp(-Z*Q.fin_rate))),$.finCommand=J.finCommand;let F=[0,0,-K*q],V=[0,0,0],N=1+Q.thrust_noise*this.rng.gaussian(),z=($.propellant>0?1:0)*N*DZ($.throttle,YH($.pos[2],Q),Q.max_thrust),D=0,M=0;r1.forEach((n,X0)=>{if(!$.lit[X0])return;let M0=n.gimballed?Math.tan($.gimbal[2]):0,c=n.gimballed?[Math.tan($.gimbal[0])+M0*n.tangent[0]+$.misalign[0],Math.tan($.gimbal[1])+M0*n.tangent[1]+$.misalign[1],1]:[$.misalign[0],$.misalign[1],1],Q0=C5(c,z/$5(c));F=D1(F,F6(Y,Q0)),V=D1(V,s1([n.position[0]-G,n.position[1]-H,-X],Q0)),D+=z,M+=1});let R=Math.min(M*MZ($.throttle,Q.max_thrust,Q.isp)*Z,$.propellant),O=x7(Y,S7($.vel,this.windAt($,Q))),w=b7($.pos[2],Q),S=NJ($.pos[2]),k=QH.loads({vAir:O,omega:$.omega,air:w,sound:S,fins:[0,0],legs:0,thrust:D,h:X,comXY:$.comXY},Q);F=D1(F,F6(Y,k.drag)),V=D1(V,k.dragTorque);let A=G6.loads({vAir:O,omega:$.omega,air:w,sound:S,deflections:$.fins,h:X,comXY:$.comXY},Q);F=D1(F,F6(Y,A.force)),V=D1(V,A.torque);let f=Math.max($.specificForce[2],0.5),_=Q.slosh_damping,B=0,T=[...$.slosh];L7($.propellant).forEach((n,X0)=>{let M0=UZ(n,f),c=M0.omega,Q0=M0.share*n.mass,N0=4*X0,_0=[-(c*c)*T[N0]-2*_*c*T[N0+2]-$.specificForce[0],-(c*c)*T[N0+1]-2*_*c*T[N0+3]-$.specificForce[1]],Y0=[T[N0+2]+_0[0]*Z,T[N0+3]+_0[1]*Z],y0=[j0(T[N0]+Y0[0]*Z,-0.9*e0,0.9*e0),j0(T[N0+1]+Y0[1]*Z,-0.9*e0,0.9*e0)],m0=[Q0*(c*c*y0[0]+2*_*c*Y0[0]),Q0*(c*c*y0[1]+2*_*c*Y0[1]),0];F=D1(F,F6(Y,m0)),V=D1(V,s1([-G,-H,M0.height-X],m0)),[T[N0],T[N0+1],T[N0+2],T[N0+3]]=[y0[0],y0[1],Y0[0],Y0[1]],B+=Q0}),$.slosh=T;let x=x7(Y,D1(F,[0,0,K*q])),b=[x[0]/(K-B),x[1]/(K-B),x[2]/K],v=D1([0,0,-q],F6(Y,b));$.vel=D1($.vel,C5(v,Z)),$.pos=D1($.pos,C5($.vel,Z));let m=[$.omega[0]+V[0]/W[0]*Z,$.omega[1]+V[1]/W[1]*Z,$.omega[2]+V[2]/W[2]*Z],d=(W[2]-W[0])/W[0]*$.omega[2]*Z;$.omega=[Math.cos(d)*m[0]-Math.sin(d)*m[1],Math.sin(d)*m[0]+Math.cos(d)*m[1],m[2]];let o=y7($.quat,[0,$.omega[0],$.omega[1],$.omega[2]]),g=[$.quat[0]+0.5*o[0]*Z,$.quat[1]+0.5*o[1]*Z,$.quat[2]+0.5*o[2]*Z,$.quat[3]+0.5*o[3]*Z],K0=Math.hypot(g[0],g[1],g[2],g[3]);$.quat=[g[0]/K0,g[1]/K0,g[2]/K0,g[3]/K0],$.t=Math.round(($.t+Z)/Z)*Z,$.propellant-=R,$.specificForce=b}relative($){return S7(GH($),this.tower.catchPoint($.carriage))}sense($,J){let Q=this.rng,Z=J.rain,K=V6($.quat),W=($.gpsOut>0?$.gpsHold:this.relative($)).map((F)=>F+J.gps_noise*(1+2*Z)*Q.gaussian()),Y=$.vel.map((F)=>F+J.velocity_noise*(1+Z)*Q.gaussian()),q=()=>t0(J.attitude_noise)*Q.gaussian(),G=J.dry_mass+$.propellant,H=t0(J.gimbal_range);return[j0(W[0]/1000,-5,5),j0(W[1]/1000,-5,5),j0(W[2]/3000,-5,5),j0(W[0]/20,-3,3),j0(W[1]/20,-3,3),j0(W[2]/20,-3,3),Y[0]/50,Y[1]/50,Y[2]/200,j0(Y[0]/5,-3,3),j0(Y[1]/5,-3,3),j0(Y[2]/5,-3,3),K[0][2]+q(),K[1][2]+q(),K[2][2]+q(),K[0][0]+q(),K[1][0]+q(),K[2][0]+q(),($.omega[0]+$.bias[0])*2,($.omega[1]+$.bias[1])*2,($.omega[2]+$.bias[2])*2,($.specificForce[0]+$.bias[3])/20,($.specificForce[1]+$.bias[4])/20,($.specificForce[2]+$.bias[5])/20,$.propellant/1e5,$.throttle,l1($,0)/n1[0].count,l1($,1)/n1[1].count,l1($,2)/n1[2].count,$.igniteTimer[0]>0?1:0,$.igniteTimer[1]>0?1:0,$.igniteTimer[2]>0?1:0,Math.min($.ignitionsLeft[0],3)/3,Math.min($.ignitionsLeft[1],3)/3,Math.min($.ignitionsLeft[2],3)/3,$.gimbal[0]/H,$.gimbal[1]/H,$.gimbal[2]/(t$*H),$.finCommand[0],$.finCommand[1],$.finCommand[2],$.t/a$,J.min_throttle,13*J.max_thrust/(G*J.gravity)/10,J.gravity/10,...this.towerState($)]}towerSense($,J){let Q=this.rng,Z=V6($.quat),K=this.relative($).map((W)=>W+J.tower_sensor_noise*Q.gaussian()),X=$.vel.map((W)=>W+J.tower_sensor_noise*Q.gaussian());return[j0(K[0]/50,-5,5),j0(K[1]/50,-5,5),j0(K[2]/100,-5,5),j0(K[0]/5,-3,3),j0(K[1]/5,-3,3),j0(K[2]/5,-3,3),X[0]/50,X[1]/50,X[2]/200,j0(X[0]/5,-3,3),j0(X[1]/5,-3,3),j0(X[2]/5,-3,3),Z[0][2],Z[1][2],Z[2][2],Z[0][0],Z[1][0],Z[2][0],$.omega[0]*2,$.omega[1]*2,$.omega[2]*2,l1($,0)/n1[0].count,l1($,1)/n1[1].count,l1($,2)/n1[2].count,$.throttle,$.t/a$,...this.towerState($)]}towerState($){return[$.go,$.armOpen[0],$.armOpen[1],$.armRate[0],$.armRate[1],$.carriage/10,$.carriageRate,$.railLoad[0],$.railLoad[1]]}judge($,J){let Q=V6($.quat),Z=Math.acos(j0(M4(Q,2)[2],-1,1)),K=this.relative($),X=this.arms($),W=HH($),Y=x1.FLYING;if($.t>=a$-0.001)Y=x1.TIMEOUT;if(Math.hypot(K[0],K[1])>12000||K[2]>12000||Z>1.2||$5($.omega)>JH)Y=x1.LOST;if(![...$.pos,...$.vel,...$.quat,...$.omega,...$.slosh].every(Number.isFinite))return x1.LOST;for(let U of W){let F=this.tower.terrainAt(U);if(F==="air")continue;let V=$5($.vel)<=J.set_down_speed&&Z<=t0(10)&&this.tower.atAbortSite(U.p);Y=F==="mount"?x1.MOUNT:V?x1.SET_DOWN:x1.GROUND;break}let q=qH($);if(W.some((U)=>this.tower.touchesTower(U)||X.poses.some((F)=>this.tower.touchesArm({p:U.p,r:Math.max(U.r-this.tower.g.bumperTravel,0)},F,X.railTop)))||q.some((U)=>this.tower.touchesTower({p:U,r:0})||X.poses.some((F)=>this.tower.touchesArm({p:U,r:0},F,X.railTop-_Z))))Y=x1.STRUCK;let H=q.map((U)=>U[2]<=X.railTop&&U[2]>X.railTop-_Z&&X.poses.some((F)=>this.tower.overRail(U,F)));if(H.some(Boolean)){$.contact=1,$.lit=$.lit.map(()=>0);let U=-$.vel[2],F=Math.hypot($.vel[0],$.vel[1]),V=M4(Q,2),N=[0,1].every((D)=>$.armOpen[D]<=this.tower.bodyStall($.pos,V,D,$.carriage,1)+0.02),z=U<=J.catch_sink_speed&&F<=J.catch_drift_speed&&Z<=t0(J.catch_tilt)&&$5($.omega)<=t0(J.catch_rate);if(U>J.pin_crush_speed)Y=x1.CRUSHED;else Y=H.every(Boolean)&&z&&N?x1.CAUGHT:x1.SLID}return Y}}var PZ=[{name:"gravity",group:"planet",unit:"m/s²",nominal:9.81,easy:9.81,lo:9.81,hi:9.81,help:"Surface gravity: Earth's, fixed (§7)",train:[9.81,9.81]},{name:"air_density",group:"planet",unit:"kg/m³",nominal:1.18,easy:1.18,lo:1.13,hi:1.27,help:"Air density at the ground: Starbase from a humid 35 °C day to a 5 °C morning (§7)",train:[1.13,1.27]},{name:"scale_height",group:"planet",unit:"m",nominal:8650,easy:8650,lo:8100,hi:9000,help:"How fast the air thins with altitude: R T / g from 5 to 35 °C (§7)",train:[8100,9000]},{name:"wind_speed",group:"wind",unit:"m/s",nominal:5,easy:2,lo:0,hi:15,help:"Mean wind 10 m above the ground: the onshore sea breeze (§7)",train:[0,12]},{name:"wind_direction",group:"wind",unit:"deg",nominal:135,easy:135,lo:0,hi:360,help:"Where the wind blows towards, from east anticlockwise: 135 is from the south-east (§7)",train:[0,360]},{name:"wind_shear",group:"wind",unit:"-",nominal:0.14,easy:0.14,lo:0.08,hi:0.3,help:"Power-law exponent: how much stronger wind gets aloft",train:[0.08,0.3]},{name:"wind_veer",group:"wind",unit:"deg/km",nominal:0,easy:0,lo:-40,hi:40,help:"How much the wind direction turns per km of altitude",train:[-40,40]},{name:"gust_strength",group:"wind",unit:"m/s",nominal:1,easy:0.5,lo:0,hi:6,help:"Spread of slow horizontal gusts",train:[0,3]},{name:"gust_timescale",group:"wind",unit:"s",nominal:3,easy:3,lo:1,hi:8,help:"How long a gust lasts",train:[1,8]},{name:"turbulence",group:"wind",unit:"m/s",nominal:0.3,easy:0,lo:0,hi:2,help:"Fast, small 3D buffeting, more in the tower's wake",train:[0,1]},{name:"updraft",group:"wind",unit:"m/s",nominal:0,easy:0,lo:0,hi:2,help:"Spread of slow vertical air currents",train:[0,1]},{name:"microburst_chance",group:"wind",unit:"-",nominal:0,easy:0,lo:0,hi:0.1,help:"Chance of a violent downdraft: catches are not attempted in storms (§7)",train:[0,0]},{name:"microburst_strength",group:"wind",unit:"m/s",nominal:12,easy:12,lo:6,hi:20,help:"Downdraft speed at the core of a microburst",train:[6,20]},{name:"rain",group:"weather",unit:"0-1",nominal:0,easy:0,lo:0,hi:1,help:"Noisier sensors",train:[0,1]},{name:"dry_mass",group:"booster",unit:"kg",nominal:266000,easy:266000,lo:245000,hi:285000,help:"Empty booster after the hot-stage ring is jettisoned (§2)",train:[245000,285000]},{name:"propellant",group:"booster",unit:"kg",nominal:60000,easy:75000,lo:50000,hi:110000,help:"Landing propellant at the start, estimated from the landing burn's Δv: a real-length burn needs about 50 t (§2)",train:[50000,75000]},{name:"com_offset",group:"booster",unit:"m",nominal:0.05,easy:0,lo:0,hi:0.15,help:"Sideways offset of the centre of mass",train:[0,0.15]},{name:"slosh_damping",group:"booster",unit:"-",nominal:0.05,easy:0.1,lo:0.02,hi:0.12,help:"Damping ratio of slosh: tank baffles, unpublished (§2)",train:[0.02,0.12]},{name:"drag_coefficient",group:"booster",unit:"-",nominal:1,easy:1,lo:0.8,hi:1.25,help:"Body drag coefficient falling engines first, fitted to the landing-burn speed (§4)",train:[0.8,1.25]},{name:"max_thrust",group:"engine",unit:"N",nominal:2256000,easy:2256000,lo:2150000,hi:2300000,help:"Sea-level thrust of one Raptor 2, 230 tf (§3)",train:[2150000,2300000]},{name:"isp",group:"engine",unit:"s",nominal:327,easy:327,lo:320,hi:335,help:"Sea-level specific impulse of Raptor 2 (§3)",train:[320,335]},{name:"min_throttle",group:"engine",unit:"-",nominal:0.4,easy:0.4,lo:0.4,hi:0.5,help:"Lowest throttle: three engines at 40% about hold the empty booster (§3)",train:[0.4,0.5]},{name:"throttle_lag",group:"engine",unit:"s",nominal:0.3,easy:0.2,lo:0.2,hi:0.6,help:"Time constant of throttle response (§3, estimated)",train:[0.2,0.45]},{name:"gimbal_range",group:"engine",unit:"deg",nominal:15,easy:15,lo:12,hi:15,help:"Largest deflection of a gimballed engine (§3)",train:[12,15]},{name:"gimbal_rate",group:"engine",unit:"deg/s",nominal:20,easy:25,lo:10,hi:25,help:"How fast the gimballed engines swivel (§3, estimated)",train:[15,25]},{name:"thrust_misalignment",group:"engine",unit:"deg",nominal:0.1,easy:0,lo:0,hi:0.4,help:"Fixed error in where the engines point",train:[0,0.25]},{name:"ignition_delay",group:"engine",unit:"s",nominal:2,easy:1.5,lo:1.5,hi:3,help:"Time from a ring's start command to thrust (§3, estimated)",train:[1.5,2.5]},{name:"max_ignitions",group:"engine",unit:"count",nominal:2,easy:3,lo:1,hi:3,help:"Starts each ring has left for this attempt (§3)",train:[1,3]},{name:"relight_failure",group:"engine",unit:"-",nominal:0.03,easy:0,lo:0,hi:0.2,help:"Chance each engine fails to light: 1 of 13 on Flight 8 (§6)",train:[0,0.1]},{name:"engine_out_chance",group:"engine",unit:"-",nominal:0.05,easy:0,lo:0,hi:0.5,help:"Chance a lit engine shuts down during the burn (§6)",train:[0,0.1]},{name:"thrust_noise",group:"engine",unit:"-",nominal:0.01,easy:0,lo:0,hi:0.03,help:"Random thrust fluctuation",train:[0,0.03]},{name:"ullage_min",group:"engine",unit:"m/s²",nominal:0.3,easy:0,lo:0,hi:1,help:"Settling push along the stage needed to start engines: the vented-gas settling thrusters are unpublished (§3, estimated)",train:[0,1]},{name:"grid_fin_authority",group:"controls",unit:"x",nominal:1,easy:1.1,lo:0.7,hi:1.3,help:"Grid fin effectiveness (§5)",train:[0.7,1.3]},{name:"fin_rate",group:"controls",unit:"1/s",nominal:2,easy:3,lo:1,hi:3,help:"How fast the fins reach their commanded angle (§5, estimated)",train:[1,3]},{name:"fin_stall_angle",group:"controls",unit:"deg",nominal:22,easy:24,lo:18,hi:26,help:"Grid fin angle to the airflow where lift breaks down",train:[18,26]},{name:"arm_close_time",group:"tower",unit:"s",nominal:6,easy:4,lo:4,hi:10,help:"Time for an arm to swing from fully open to closed (§8, estimated)",train:[4,8]},{name:"carriage_speed",group:"tower",unit:"m/s",nominal:0.25,easy:0.4,lo:0.2,hi:0.5,help:"Fastest the carriage climbs or descends: 120 m in 7 to 9 min (§8)",train:[0.2,0.5]},{name:"tower_sensor_noise",group:"tower",unit:"m",nominal:0.05,easy:0,lo:0,hi:0.3,help:"Noise of the tower's measurement of the booster (§8, estimated)",train:[0,0.1]},{name:"tower_latency",group:"tower",unit:"s",nominal:0.1,easy:0,lo:0,hi:0.2,help:"Delay before the tower's measurements reach its computer",train:[0,0.1]},{name:"tower_actuator_noise",group:"tower",unit:"-",nominal:0.01,easy:0,lo:0,hi:0.05,help:"Noise added to every arm and carriage command",train:[0,0.02]},{name:"tower_wake",group:"tower",unit:"-",nominal:0.3,easy:0,lo:0,hi:0.6,help:"Share of the wind the tower's lattice takes away just behind it (§8, estimated)",train:[0,0.6]},{name:"rail_stiffness",group:"tower",unit:"N/m",nominal:7000000,easy:7000000,lo:3000000,hi:15000000,help:"Spring of each rail's shock absorber under a pin (Phase 2; §9, estimated)",train:[3000000,15000000]},{name:"rail_damping",group:"tower",unit:"N·s/m",nominal:1e6,easy:1e6,lo:500000,hi:2000000,help:"Damping of each rail's shock absorber (Phase 2; §9, estimated)",train:[500000,2000000]},{name:"rail_stroke",group:"tower",unit:"m",nominal:0.85,easy:0.85,lo:0.6,hi:1,help:"Travel of each rail's shock absorber (Phase 2; §9)",train:[0.6,1]},{name:"rail_friction",group:"tower",unit:"-",nominal:0.3,easy:0.3,lo:0.15,hi:0.5,help:"Friction of a pin sliding along its rail (Phase 2; §9, estimated)",train:[0.15,0.5]},{name:"bumper_stiffness",group:"tower",unit:"N/m",nominal:2000000,easy:2000000,lo:1e6,hi:4000000,help:"Spring of the bumpers where an arm meets the skin (Phase 2; §9, estimated)",train:[1e6,4000000]},{name:"catch_hold_time",group:"tower",unit:"s",nominal:3,easy:2,lo:2,hi:5,help:"Time the booster must rest on the rails to count as caught (Phase 2)",train:[2,5]},{name:"catch_abort_chance",group:"tower",unit:"-",nominal:0,easy:0,lo:0,hi:0.3,help:"Chance the catch is called off and the booster must set down at the abort site on land, as Flight 6's was (§6)",train:[0,0.3]},{name:"set_down_speed",group:"tower",unit:"m/s",nominal:5,easy:8,lo:3,hi:8,help:"Fastest touchdown at the abort site that counts as setting down under control (§6, estimated)",train:[3,8]},{name:"catch_sink_speed",group:"tower",unit:"m/s",nominal:1.5,easy:2.5,lo:1,hi:2.5,help:"Fastest sink of the catch pins onto the rails that the arms' dampers absorb (§9, estimated)",train:[1.5,2.5]},{name:"catch_drift_speed",group:"tower",unit:"m/s",nominal:1.5,easy:2,lo:1,hi:2,help:"Fastest sideways speed at contact for the pins to stay on the rails (§9, estimated)",train:[1.5,2]},{name:"catch_tilt",group:"tower",unit:"deg",nominal:3,easy:5,lo:2,hi:5,help:"Largest lean at contact (§9, estimated)",train:[3,5]},{name:"catch_rate",group:"tower",unit:"deg/s",nominal:3,easy:5,lo:2,hi:5,help:"Largest turning rate at contact (§9, estimated)",train:[3,5]},{name:"pin_crush_speed",group:"tower",unit:"m/s",nominal:4,easy:6,lo:3,hi:6,help:"Sink speed onto the rails that breaks a catch pin (§9, estimated)",train:[4,6]},{name:"start_altitude",group:"start",unit:"m",nominal:7000,easy:200,lo:3000,hi:8000,help:"Height of the booster's base at the start, about 20 s before the landing burn (§4)",train:[200,8000]},{name:"start_speed",group:"start",unit:"m/s",nominal:340,easy:20,lo:220,hi:400,help:"Descent speed at the start: about Mach 1 (§4)",train:[20,400]},{name:"start_offset",group:"start",unit:"m",nominal:1500,easy:10,lo:200,hi:3000,help:"Horizontal distance out east from the catch point (§4, §10, estimated)",train:[10,3000]},{name:"start_bearing",group:"start",unit:"deg",nominal:0,easy:0,lo:-40,hi:40,help:"Bearing of the start from the tower, from east anticlockwise: the return comes in from the east (§10)",train:[-40,40]},{name:"start_lateral_speed",group:"start",unit:"m/s",nominal:20,easy:1,lo:0,hi:60,help:"Horizontal speed at the start",train:[0,60]},{name:"start_tilt",group:"start",unit:"deg",nominal:3,easy:1,lo:0,hi:10,help:"Tilt from vertical at the start",train:[0,10]},{name:"start_spin",group:"start",unit:"deg/s",nominal:0.5,easy:0.2,lo:0,hi:3,help:"Tumble rate at the start",train:[0,3]},{name:"start_roll",group:"start",unit:"deg",nominal:10,easy:3,lo:0,hi:90,help:"Roll error at the start: how far the catch pins are turned from facing the arms",train:[0,90]},{name:"gps_noise",group:"sensors",unit:"m",nominal:0.3,easy:0.1,lo:0,hi:3,help:"Position measurement noise",train:[0,1]},{name:"velocity_noise",group:"sensors",unit:"m/s",nominal:0.1,easy:0.05,lo:0,hi:0.8,help:"Velocity measurement noise",train:[0,0.3]},{name:"attitude_noise",group:"sensors",unit:"deg",nominal:0.1,easy:0.05,lo:0,hi:1,help:"Attitude measurement noise",train:[0,0.3]},{name:"sensor_latency",group:"sensors",unit:"s",nominal:0.05,easy:0,lo:0,hi:0.2,help:"Delay before measurements reach the computer",train:[0,0.1]},{name:"gps_dropout",group:"sensors",unit:"1/s",nominal:0,easy:0,lo:0,hi:0.05,help:"Rate of losing position fixes for a few seconds",train:[0,0]},{name:"gyro_bias",group:"sensors",unit:"deg/s",nominal:0.05,easy:0,lo:0,hi:0.3,help:"Constant error of the rate gyros, different every flight",train:[0,0.1]},{name:"accel_bias",group:"sensors",unit:"m/s²",nominal:0.02,easy:0,lo:0,hi:0.2,help:"Constant error of the accelerometers, different every flight",train:[0,0.05]},{name:"actuator_noise",group:"sensors",unit:"-",nominal:0.01,easy:0,lo:0,hi:0.08,help:"Noise added to every actuator command",train:[0,0.03]}];var FH=PZ,KJ=["gravity","air_density","scale_height","wind_speed","wind_direction","wind_shear","wind_veer","gust_strength","gust_timescale","turbulence","updraft","microburst_chance","microburst_strength","rain","dry_mass","propellant","com_offset","slosh_damping","drag_coefficient","max_thrust","isp","min_throttle","throttle_lag","gimbal_range","gimbal_rate","thrust_misalignment","ignition_delay","max_ignitions","relight_failure","engine_out_chance","thrust_noise","ullage_min","grid_fin_authority","fin_rate","fin_stall_angle","arm_close_time","carriage_speed","tower_sensor_noise","tower_latency","tower_actuator_noise","tower_wake","rail_stiffness","rail_damping","rail_stroke","rail_friction","bumper_stiffness","catch_hold_time","catch_abort_chance","set_down_speed","catch_sink_speed","catch_drift_speed","catch_tilt","catch_rate","pin_crush_speed","start_altitude","start_speed","start_offset","start_bearing","start_lateral_speed","start_tilt","start_spin","start_roll","gps_noise","velocity_noise","attitude_noise","sensor_latency","gps_dropout","gyro_bias","accel_bias","actuator_noise"],IZ=new p7(FH,KJ);var VH=[[0.5,"Calm"],[1.6,"Light air"],[3.4,"Light breeze"],[5.5,"Gentle breeze"],[8,"Moderate breeze"],[10.8,"Fresh breeze"],[13.9,"Strong breeze"],[17.2,"Near gale"],[1/0,"Gale"]],DH=["east","north-east","north","north-west","west","south-west","south","south-east"],SZ={groups:["wind","weather","booster","engine","controls","tower","sensors","start"],openGroups:["wind","weather","tower"],titles:{rain:"Rain",air_density:"Air density",scale_height:"Atmosphere height",wind_shear:"Wind shear",wind_veer:"Wind turning with height",gust_strength:"Gusts",gust_timescale:"Gust length",turbulence:"Turbulence",updraft:"Updrafts",microburst_chance:"Microburst chance",microburst_strength:"Microburst strength",dry_mass:"Empty mass",propellant:"Propellant at start",com_offset:"Centre of mass offset",slosh_damping:"Slosh baffles",drag_coefficient:"Drag",max_thrust:"Raptor thrust",isp:"Raptor efficiency (Isp)",min_throttle:"Lowest throttle",throttle_lag:"Throttle lag",gimbal_range:"Engine gimbal",gimbal_rate:"Gimbal speed",thrust_misalignment:"Engine misalignment",ignition_delay:"Engine start time",max_ignitions:"Starts per ring",relight_failure:"Engines failing to light",engine_out_chance:"Engine out in flight",thrust_noise:"Thrust jitter",ullage_min:"Settling needed to start",grid_fin_authority:"Grid fin power",fin_rate:"Grid fin speed",fin_stall_angle:"Grid fin stall angle",arm_close_time:"Arm closing time",carriage_speed:"Carriage speed",tower_sensor_noise:"Tower tracking noise",tower_latency:"Tower delay",tower_actuator_noise:"Tower actuator noise",tower_wake:"Tower wake",rail_stiffness:"Rail springs",rail_damping:"Rail shock absorbers",rail_stroke:"Rail travel",rail_friction:"Rail friction",bumper_stiffness:"Bumper springs",catch_hold_time:"Hold to count as caught",catch_abort_chance:"Catch called off",set_down_speed:"Set down softly below",catch_sink_speed:"Sink onto the rails up to",catch_drift_speed:"Drift at contact up to",catch_tilt:"Lean at contact up to",catch_rate:"Turning at contact up to",pin_crush_speed:"Pins break above",start_altitude:"Start height",start_speed:"Start descent speed",start_offset:"Start distance out",start_bearing:"Start bearing",start_lateral_speed:"Start sideways speed",start_tilt:"Start tilt",start_spin:"Start tumble",start_roll:"Start roll error",gps_noise:"GPS noise",velocity_noise:"Velocity noise",attitude_noise:"Attitude noise",sensor_latency:"Sensor delay",gps_dropout:"GPS dropouts",gyro_bias:"Gyro bias",accel_bias:"Accelerometer bias",actuator_noise:"Actuator noise"},compasses:{wind_direction:{title:"Wind",magnitude:"wind_speed",from:!0},start_bearing:{title:"Comes from",magnitude:"start_offset",from:!1}},words:{wind_speed:VH,rain:[[0.05,"Dry"],[0.3,"Drizzle"],[0.65,"Rain"],[1/0,"Downpour"]],turbulence:[[0.05,"Smooth"],[1,"Light"],[1/0,"Moderate"]],gust_strength:[[0.05,"None"],[3,"Light"],[1/0,"Strong"]]},percent:new Set(["min_throttle","thrust_noise","actuator_noise","relight_failure","engine_out_chance","catch_abort_chance","tower_wake","tower_actuator_noise","microburst_chance"]),formats:{max_ignitions:($)=>$===1?"One start":`${$} starts`,wind_veer:($)=>Math.abs($)<0.5?"Steady":`${$>0?"↺ left":"↻ right"} ${Math.abs($).toFixed(0)}°/km`,gps_dropout:($)=>$<0.0001?"Never":`Every ~${Math.round(1/$)} s`},notes:{max_ignitions:"Starts left for each of the two rings that can relight: the 3 centre and 10 inner Raptors. Block 1's outer 20 are started from the ground and cannot relight.",catch_abort_chance:"With the catch called off (as on Flight 6) the arms stay open and the booster must set down softly at the abort site on land, 1 km east of the tower. The real aborts ditch in the Gulf, which is not simulated here."},sideOf:($)=>DH[Math.round(($%360+360)%360/45)%8]??""};var M8=($,J,Q)=>$[J]??Q,XJ=new S6(Q4).catchPoint(),H6=new QJ;async function MH($,J){let Q=$.index.tower;if(H6.learned=null,Q){let X=await fetch($.fileUrl(Q.file));if(X.ok)H6.learned=new JJ(a5.fromBuffer(await X.arrayBuffer(),Q.layout))}document.dispatchEvent(new CustomEvent("tower-pilot",{detail:{learned:H6.learned!==null,source:Q?.source??""}}));let Z=J.steady(),K=Object.create(J);return K.act=(X)=>(H6.flying==="learned"?Z:J).act(X),K}var xZ={brand:"LABQOAT / SUPER HEAVY CATCH",simulator:new ZJ(void 0,void 0,H6),preparePilot:MH,paramNames:KJ,outcomes:[{name:"flying",banner:"",tone:"",effect:"none",tally:""},{name:"caught",banner:"BOOSTER CAUGHT",tone:"good",effect:"none",tally:"caught"},{name:"slid",banner:"SLID OFF THE ARMS",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"crushed",banner:"CATCH PIN CRUSHED",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"struck",banner:"STRUCK THE TOWER",tone:"bad",effect:"explode",tally:"exploded"},{name:"mount",banner:"HIT THE LAUNCH MOUNT",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"ground",banner:"CRASHED ON THE GROUND",tone:"bad",effect:"explode-low",tally:"exploded"},{name:"set_down",banner:"SET DOWN AT THE ABORT SITE",tone:"warn",effect:"none",tally:"exploded"},{name:"lost",banner:"LOSS OF CONTROL",tone:"bad",effect:"explode",tally:"lost"},{name:"timeout",banner:"OUT OF TIME",tone:"bad",effect:"none",tally:""}],success:{outcome:"caught",stat:"catch_rate",attemptsDo:"are caught",itDoes:"is caught",scenarioDoes:"caught",title:"Caught",nouns:"catches"},tallies:[{key:"exploded",label:"Failed",tone:"bad",color:"#e58f7c"},{key:"lost",label:"Lost control",tone:"warn",color:"#e9d29a"},{key:"caught",label:"Caught",tone:"good",color:"#b5d7b4"}],attemptStart:{callout:"BOOSTER RETURN",sound:($,J)=>$.sonicBoom(J)},events:[{key:"startup",callout:"LANDING BURN STARTUP",happens:($,J)=>J.starting>0.5&&$.starting<0.5,sound:($,J)=>$.ignition(J)},{key:"thirteen",once:!0,callout:"13 ENGINES",happens:($,J)=>J.centre_lit+J.inner_lit>=12&&$.centre_lit+$.inner_lit<12},{key:"three",once:!0,callout:"CENTRE THREE",happens:($,J)=>J.inner_lit===0&&$.inner_lit>0&&J.centre_lit>0},{key:"arms",once:!0,callout:"ARMS CLOSING",happens:($,J)=>J.arm_a<0.99&&$.arm_a>=0.99},{key:"abort",once:!0,callout:"CATCH CALLED OFF",tone:"warn",happens:($,J)=>J.go<0.5&&$.index===0},{key:"cutoff",callout:"ENGINE CUTOFF",tone:"warn",happens:($,J)=>J.engine_on<0.5&&$.engine_on>0.5&&J.contacts<0.5},{key:"gps",callout:"GPS SIGNAL LOST",tone:"warn",happens:($,J)=>J.gps_out>0.5&&$.gps_out<0.5},{key:"contact",once:!0,callout:"CONTACT",happens:($,J)=>J.contacts>0.5&&$.contacts<0.5,sound:($,J,Q,Z)=>$.touchdown(Math.abs(Z.vz-Q.vz)+Math.abs(Z.vz),J)}],milestones:{kinds:XZ,book:WZ},learning:{outcomes:[{key:"caught",title:"Caught",color:"#b5d7b4"},{key:"slid",title:"Slid off",color:"#d9a066"},{key:"crushed",title:"Crushed a pin",color:"#e0b070"},{key:"struck",title:"Struck the tower",color:"#e58f7c"},{key:"mount",title:"Hit the mount",color:"#c97a6a"},{key:"ground",title:"Crashed on the ground",color:"#b86b5c"},{key:"set_down",title:"Set down at the abort site",color:"#c9b98a"},{key:"lost",title:"Lost control",color:"#c3a6dd"},{key:"timeout",title:"Out of time",color:"#a3aca4"}],metrics:[{key:"burn_height",title:"Landing burn starts",format:($)=>`${Math.round($)} m`,color:"#e9d29a",better:"about 1 km on the real catches"},{key:"contact_sink",title:"Onto the rails at",format:($)=>`${$.toFixed(2)} m/s`,color:"#e58f7c",better:"lower is gentler"},{key:"miss_across",title:"Off the middle",format:($)=>`${(100*$).toFixed(0)} cm`,color:"#8fb8d8",better:"lower is better"},{key:"propellant_left",title:"Propellant left",format:($)=>`${Math.round(100*$)}%`,color:"#7fc8c0",better:"higher is better"},{key:"flight_time",title:"Flight time",format:($)=>`${$.toFixed(1)} s`,color:"#f1f2e9",better:""},{key:"starts",title:"Engine starts",format:($)=>$.toFixed(2),color:"#c3a6dd",better:"1 is a single landing burn"}]},controls:SZ,startOnly:new Set(["propellant","max_ignitions","thrust_misalignment","com_offset","microburst_chance","relight_failure","engine_out_chance","catch_abort_chance"]),worldGroups:new Set(["weather","planet"]),hiddenScenarios:new Set,supercutScenario:"calm",supercutLandings:!1,supercutLeavesOut:new Set([x1.SLID,x1.CRUSHED,x1.STRUCK,x1.MOUNT]),supercutClearance:150,supercutPilots:"two AI pilots learning: booster and Mechazilla",siteCameras:{site:{label:"Pad",offset:[100,-18,67],frame:150},far:{label:"Far",offset:[599,-17,42],frame:200}},recordingShots:[{camera:{label:"From the tower",offset:[-18,40,-12],frame:0,fov:70,aimUp:35},from:-24,to:-18},{camera:{label:"The arms",offset:[0,95,36],frame:0,fov:50,aimUp:62},from:-3,to:1},{camera:{label:"Caught",offset:[207,150,140],frame:160,aimUp:55},from:1,to:6}],createVehicle:($,J)=>new s$($,J),createSite:($)=>new n$($),look($){return{storm:cQ(M8($,"wind_speed",0),M8($,"gust_strength",0),0),rain:M8($,"rain",0),wind:M8($,"wind_speed",0),waveHeight:0,sea:!1,mars:!1,timeOfDay:0.32,waves:{trains:[[0,6,0]],direction:Math.PI,crest:0}}},readout($){return{altitude:Math.max($.z+u5-XJ[2]-($.carriage??0),0),distanceToTarget:Math.hypot($.x-XJ[0],$.y-XJ[1]),gimbalRange:15}},airDensity:($,J)=>M8(J,"air_density",1.18)*Math.exp(-Math.max($.z,0)/M8(J,"scale_height",8500)),comHeight:()=>0};function NH(){let $=document.createElement("label");$.className="sb-field",$.title="Who drives the tower's arms and carriage: a neural network trained to catch this booster, or a fixed rule",$.append("Tower");let J=document.createElement("select");J.id="tower-pilot",J.innerHTML='<option value="learned">Learned (neural network)</option><option value="scripted">Scripted (fixed rule)</option>',$.append(J),$.style.display="none",r("pilot").closest("label")?.after($),J.onchange=()=>{H6.useLearned=J.value==="learned",J.blur(),r("sandbox-launch").click()},document.addEventListener("tower-pilot",(Q)=>{let Z=Q.detail.learned;$.style.display=Z?"":"none",J.value=H6.flying})}async function zH(){NH();let $=new x$(r("stage")),J=new H$($.renderer,$.scene),Q=new C$(xZ,IZ,{stage:$,environment:J,effects:new W$($.scene),exhaust:new U$($.scene),sound:new U5("sounds/"),recorder:new k$($),runs:new m7("runs"),keyboard:new F$,help:new h$,announcer:new y$,hud:new j$});Object.assign(window,{hoverslam:{stage:$,environment:J,...Q.debug()}}),await Q.start()}zH().catch(($)=>{let J=document.getElementById("loading");if(J)J.textContent=`Failed to load: ${$ instanceof Error?$.message:String($)}`;console.error($)});
