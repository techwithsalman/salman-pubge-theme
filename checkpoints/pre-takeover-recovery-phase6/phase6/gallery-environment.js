                // Phase 6: original geometry and generated material assets. No game models.
                environmentTexture(name, repeatX = 1, repeatY = 1) {
                    const tex = this.loader.load('/images/salman/theme/environment/' + name);
                    tex.colorSpace = i.er$; tex.wrapS = tex.wrapT = i.GJx;
                    tex.repeat.set(repeatX, repeatY);
                    tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
                    this.disposables.push(tex); return tex;
                }
                buildRoom() {
                    const rng = g(601), wallMap = this.environmentTexture('weathered-concrete.webp', 24, 1);
                    const innerMap = this.environmentTexture('weathered-concrete.webp', 16, 1);
                    const material = (map, color, side) => new i._4j({map, color, side, roughness: .94, metalness: .08});
                    const outer = new i.eaF(new i.Ho_(18,18,3.75,180,1,true),material(wallMap,'#999887',i.hsX));
                    const inner = new i.eaF(new i.Ho_(12.2,12.2,3.75,144,1,true),material(innerMap,'#898b7d',i.hB5));
                    outer.position.y=inner.position.y=1.875; outer.receiveShadow=inner.receiveShadow=true;
                    this.scene.add(outer,inner);
                    // The ceiling has been removed. A panorama surrounds, rather than replaces, the scene.
                    const sky = new i.eaF(new i.Ho_(100,100,90,96,1,true),new i.V9B({map:this.environmentTexture('sunset-sky.webp'),side:i.hsX,fog:false}));
                    sky.position.y=43; sky.rotation.y=.8; this.scene.add(sky);
                    this.scene.background=new i.Q1f('#61788b'); this.scene.fog=new i.jUj('#79858a',35,115);
                    this.camera.far=160; this.camera.updateProjectionMatrix();
                    const skyLight=new i.dth('#9ebbd8','#51442c',2.2); this.scene.add(skyLight);
                    const sun=new i.ZyN('#ffd49a',3.3); sun.position.set(-22,32,-35); this.scene.add(sun);
                    sun.castShadow=!this.small; sun.shadow.mapSize.set(1024,1024); sun.shadow.camera.left=-24; sun.shadow.camera.right=24;
                    sun.shadow.camera.top=24;sun.shadow.camera.bottom=-24;sun.shadow.camera.far=90;sun.shadow.bias=-.002;
                    this.renderer.shadowMap.enabled=!this.small;this.renderer.shadowMap.type=1;
                    // Deterministic asphalt with aggregate, cracks and worn painted lane lines.
                    const asphalt=b(1024,512,ctx=>{
                        ctx.fillStyle='#3d4142';ctx.fillRect(0,0,1024,512);
                        for(let k=0;k<70000;k++){const v=42+Math.floor(rng()*56);ctx.fillStyle=`rgba(${v},${v+2},${v+3},.48)`;ctx.fillRect(rng()*1024,rng()*512,1+rng()*2,1+rng()*2);}
                        ctx.strokeStyle='rgba(224,218,191,.65)';ctx.lineWidth=5;
                        for(const yy of [23,489]){ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(1024,yy);ctx.stroke();}
                        ctx.lineWidth=7;ctx.setLineDash([104,110]);ctx.beginPath();ctx.moveTo(0,256);ctx.lineTo(1024,256);ctx.stroke();ctx.setLineDash([]);
                        for(let k=0;k<14;k++){let x=rng()*1024,y=rng()*512;ctx.strokeStyle='rgba(15,18,19,.4)';ctx.lineWidth=.5+rng();ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<7;j++){x+=rng()*40-15;y+=rng()*25-12;ctx.lineTo(x,y);}ctx.stroke();}
                        for(let k=0;k<4000;k++){ctx.fillStyle='rgba(42,46,47,.3)';ctx.fillRect(rng()*1024,rng()*512,2+rng()*6,1+rng()*3);}
                    });asphalt.wrapS=asphalt.wrapT=i.GJx;asphalt.anisotropy=8;this.disposables.push(asphalt);
                    const road=new i.eaF(v(13,17.2,15),new i._4j({map:asphalt,roughness:.97,color:'#bbb8ae'}));road.receiveShadow=true;this.scene.add(road);
                    const soil=b(256,256,ctx=>{ctx.fillStyle='#4d4936';ctx.fillRect(0,0,256,256);for(let k=0;k<11000;k++){ctx.fillStyle=rng()>.5?'#70664b':'#393e2f';ctx.globalAlpha=.5;ctx.fillRect(rng()*256,rng()*256,1+rng()*3,1+rng()*3);}});soil.wrapS=soil.wrapT=i.GJx;this.disposables.push(soil);
                    const dirt=new i._4j({map:soil,roughness:1,color:'#8a805d'});
                    for(const [a,b] of [[12.2,13],[17.2,18]]){const bed=new i.eaF(v(a,b,30),dirt);bed.position.y=.055;bed.receiveShadow=true;this.scene.add(bed);}
                    const edge=new i._4j({color:'#777364',roughness:.96});
                    for(const [a,b] of [[12.87,13],[17.2,17.33]]){const curb=new i.eaF(v(a,b,80),edge);curb.position.y=.12;this.scene.add(curb);}
                    const steel=new i._4j({color:'#3b433e',roughness:.7,metalness:.55});
                    const boltMat=new i._4j({color:'#99927f',roughness:.65,metalness:.7});
                    const pierGeometry=new i.iNn(.16,3.85,.2),boltGeometry=new i.iNn(.21,.065,.24);
                    // Repeated steel wall piers, coping and rivets give the curved concrete real depth.
                    for(const radius of [12.2,18]){
                        for(let j=0;j<36;j++){
                            const angle=(j+.49)*o/36, group=new i.YJl();group.position.set(radius*Math.cos(angle),0,radius*Math.sin(angle));group.rotation.y=-angle;
                            const pier=new i.eaF(pierGeometry,steel);pier.position.y=1.925;pier.castShadow=true;group.add(pier);
                            for(const y of [.22,1.15,2.4,3.56]){const bolt=new i.eaF(boltGeometry,boltMat);bolt.position.y=y;group.add(bolt);}
                            this.scene.add(group);
                        }
                        const cap=new i.eaF(v(radius-.14,radius+.14,36),steel);cap.position.y=3.78;this.scene.add(cap);
                    }
                    this.buildTacticalSet(rng);this.batchEnvironmentMeshes();
                }
                buildTacticalSet(rng) {
                    const crateMap=b(256,256,ctx=>{ctx.fillStyle='#9c997d';ctx.fillRect(0,0,256,256);for(let k=0;k<14000;k++){ctx.fillStyle=rng()>.5?'rgba(44,47,31,.2)':'rgba(190,179,130,.18)';ctx.fillRect(rng()*256,rng()*256,1+rng()*3,1+rng()*5);}for(let k=0;k<5;k++){ctx.fillStyle='rgba(25,32,24,.3)';ctx.fillRect(0,k*64,256,3);}ctx.strokeStyle='#aaa482';ctx.lineWidth=2;ctx.strokeRect(14,20,228,214);});this.disposables.push(crateMap);
                    const olive=new i._4j({map:crateMap,color:'#727b58',roughness:.88,metalness:.16}),wood=new i._4j({map:crateMap,color:'#9a815c',roughness:.94}),iron=new i._4j({color:'#343e3d',roughness:.72,metalness:.65}),sand=new i._4j({color:'#81765d',roughness:1});
                    const cube=new i.iNn(1,1,1), cylinder=new i.Ho_(1,1,1,12);
                    const box=(parent,x,y,z,w,h,d,mat=olive)=>{let m=new i.eaF(cube,mat);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;parent.add(m);return m;};
                    const crate=(parent,x,y,z,size=1)=>{
                        const group=new i.YJl();group.position.set(x,y,z);group.scale.setScalar(size);parent.add(group);
                        box(group,0,.32,0,.88,.64,.62);box(group,0,.68,0,.94,.08,.68);
                        for(const xx of [-.32,.32]){box(group,xx,.34,.322,.055,.64,.025,iron);box(group,xx,.34,-.322,.055,.64,.025,iron);box(group,xx,.73,0,.055,.025,.66,iron);}
                        box(group,0,.37,.34,.24,.07,.035,wood);return group;
                    };
                    const helmet=(parent,x,y,z)=>{const shell=new i.eaF(new i.Gu$(.27,20,12,0,o,0,Math.PI*.58),iron);shell.position.set(x,y,z);shell.rotation.z=.16;parent.add(shell);const rim=new i.eaF(new i.O3Y(.263,.025,6,28),olive);rim.rotation.x=Math.PI/2;rim.position.set(x,y-.06,z);parent.add(rim);box(parent,x,y-.02,z+.23,.31,.12,.04,iron);};
                    const shadow=y('rgba(0,0,0,.45)','rgba(0,0,0,0)',.32);this.disposables.push(shadow);
                    for(let j=0;j<24;j++){
                        const angle=(j+.6)*o/24, radius=j%2?12.67:17.52, group=new i.YJl();group.position.set(radius*Math.cos(angle),.1,radius*Math.sin(angle));group.rotation.y=-angle+Math.PI/2;
                        crate(group,-.15,0,0,.7+rng()*.35);if(j%3===0)crate(group,.3,.52,0,.64);
                        if(j%4===0)helmet(group,-.13,.85,.05);
                        const shade=new i.eaF(new i.bdM(2,1.4),new i.V9B({map:shadow,transparent:true,depthWrite:false}));shade.rotation.x=-Math.PI/2;shade.position.y=.012;group.add(shade);this.scene.add(group);
                    }
                    // Original low-poly ridgelines, industrial silhouettes, and watchtowers outside the corridor.
                    const positions=[],uvs=[],triangles=[],segments=180,rings=9;
                    for(let r=0;r<=rings;r++)for(let j=0;j<=segments;j++){
                        const angle=j/segments*o,rad=26+r*6,noise=Math.sin(angle*5+.4)*3+Math.sin(angle*13+r*.2)*1.3+Math.sin(angle*27+r*.5)*.5;
                        const height=-2+Math.sin(r/rings*Math.PI*.7)*(7+noise+r*.7);
                        positions.push(rad*Math.cos(angle),height,rad*Math.sin(angle));uvs.push(j/segments*18,r*.7);
                        if(r<rings&&j<segments){const a=r*(segments+1)+j,b=a+segments+1;triangles.push(a,b,a+1,b,b+1,a+1);}
                    }
                    const terrainGeometry=new i.LoY();terrainGeometry.setAttribute('position',new i.THS(new Float32Array(positions),3));terrainGeometry.setAttribute('uv',new i.THS(new Float32Array(uvs),2));terrainGeometry.setIndex(triangles);terrainGeometry.computeVertexNormals();
                    const terrain=new i.eaF(terrainGeometry,new i._4j({map:this.environmentTexture('weathered-concrete.webp'),color:'#7a8278',roughness:1,side:i.$EB}));this.scene.add(terrain);
                    for(const angle of [-.8,1.6,3.3,4.9]){
                        const tower=new i.YJl();tower.position.set(28*Math.cos(angle),0,28*Math.sin(angle));tower.rotation.y=-angle;
                        for(const x of [-1,1])for(const z of [-1,1]){box(tower,x,4,z,.17,8,.17,iron);const brace=box(tower,x,4,0,.1,5,.1,wood);brace.rotation.x=x*.5;}
                        box(tower,0,8,0,2.8,.22,2.8,wood);box(tower,0,10.8,0,3.25,.18,3.25,iron);
                        for(const x of [-1.25,1.25])for(const z of [-1.25,1.25])box(tower,x,9.35,z,.1,2.6,.1,iron);
                        for(const z of [-1.3,1.3]){box(tower,0,8.65,z,2.7,.95,.12,olive);box(tower,0,9.3,z,2.7,.075,.075,wood);}
                        const sign=b(256,128,ctx=>{ctx.fillStyle='#343f36';ctx.fillRect(0,0,256,128);ctx.strokeStyle='#d0a343';ctx.lineWidth=4;ctx.strokeRect(12,12,232,104);ctx.fillStyle='#d0a343';ctx.font='bold 46px monospace';ctx.textAlign='center';ctx.fillText('SK',128,65);ctx.font='18px monospace';ctx.fillText('FIELD STATION',128,96);});this.disposables.push(sign);
                        const banner=new i.eaF(new i.bdM(1.8,.9),new i.V9B({map:sign,side:i.$EB}));banner.position.set(0,8.65,1.38);tower.add(banner);this.scene.add(tower);
                    }
                    const industry=new i.YJl();industry.position.set(-26,0,-24);
                    const cooling=new i.eaF(new i.Ho_(2.8,4.5,13,20,6),sand);cooling.position.y=6.5;industry.add(cooling);box(industry,8,3,0,9,6,7,iron);
                    for(let j=0;j<3;j++){let pipe=new i.eaF(cylinder,iron);pipe.position.set(6+j*2,10,0);pipe.scale.set(.35,12,.35);industry.add(pipe);}this.scene.add(industry);
                    this.smokePuffs=[];const smokeMap=b(128,128,ctx=>{let grad=ctx.createRadialGradient(64,64,2,64,64,64);grad.addColorStop(0,'rgba(255,255,255,.6)');grad.addColorStop(.45,'rgba(255,255,255,.38)');grad.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);});this.disposables.push(smokeMap);
                    for(const angle of [-1.8,.8,3.9]){
                        const drop=new i.YJl();drop.position.set(30*Math.cos(angle),4,30*Math.sin(angle));
                        const mound=new i.eaF(new i.qFE(7,7,7),sand);mound.position.y=-1;drop.add(mound);
                        const red=new i._4j({color:'#923c2c',roughness:.87}),blue=new i._4j({color:'#344d68',roughness:.84});box(drop,0,3.2,0,2.3,2.3,2.1,red);box(drop,0,4.42,0,2.45,.32,2.25,blue);
                        for(const xx of [-.8,0,.8])box(drop,xx,3.3,1.07,.09,2.5,.04,iron);
                        this.scene.add(drop);
                        for(let k=0;k<18;k++){const puff=new i.eaF(new i.bdM(1,1),new i.V9B({map:smokeMap,color:k<7?'#c4442a':'#9f3540',transparent:true,depthWrite:false,opacity:.5,side:i.$EB}));const yy=5+k*.64;puff.position.set(drop.position.x+k*.16,drop.position.y+yy,drop.position.z);puff.scale.setScalar(1.7+k*.17);this.scene.add(puff);this.smokePuffs.push({mesh:puff,base:puff.position.clone(),seed:k});}
                    }
                    // Aircraft and parachutes are simple local geometry, never downloaded game assets.
                    const plane=new i.YJl();plane.position.set(-8,19,-34);plane.rotation.y=.4;box(plane,0,0,0,.32,.3,3.5,iron);box(plane,0,0,.1,4.8,.08,.65,iron);box(plane,0,.3,1.25,.08,.7,.65,iron);box(plane,0,.05,1.35,1.5,.08,.32,iron);this.scene.add(plane);
                    for(let j=0;j<3;j++){
                        const chute=new i.YJl();chute.position.set(10+j*8,14+j*3,-32+j*4);
                        const canopy=new i.eaF(new i.Gu$(1.5,20,8,0,o,0,Math.PI/2),new i.G_z({color:'#6c7256',side:i.$EB}));canopy.scale.set(1,.5,.65);chute.add(canopy);
                        for(const x of [-1,1]){const cord=box(chute,x*.5,-.9,0,.017,2,.017,sand);cord.rotation.z=x*.45;}box(chute,0,-2.1,0,.2,.55,.18,iron);this.scene.add(chute);
                    }
                }
                batchEnvironmentMeshes() {
                    // Shared boxes/pier geometry is instanced to keep the mobile draw-call budget small.
                    this.scene.updateMatrixWorld(true);const batches=new Map();
                    this.scene.traverse(mesh=>{if(!mesh.isMesh||mesh.isInstancedMesh||mesh.material.transparent)return;const key=mesh.geometry.uuid+mesh.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(mesh);});
                    for(const meshes of batches.values()){if(meshes.length<4)continue;const first=meshes[0],batch=new i.ZLX(first.geometry,first.material,meshes.length);meshes.forEach((mesh,k)=>{batch.setMatrixAt(k,mesh.matrixWorld);mesh.removeFromParent();});batch.castShadow=batch.receiveShadow=true;this.scene.add(batch);}
                }
                buildFlowers() {
                    // Crossed instanced dry grass; no decorative flowers or legacy texture dependency.
                    const rng=g(67), grass=b(256,256,ctx=>{
                        for(let k=0;k<65;k++){const x=100+rng()*56,height=40+rng()*190,tip=x+(rng()-.5)*160;ctx.strokeStyle=['#b5a76c','#8b8952','#706f45','#c0ac73'][k%4];ctx.lineWidth=1+rng()*2;ctx.beginPath();ctx.moveTo(x,255);ctx.quadraticCurveTo(x,230-height*.5,tip,255-height);ctx.stroke();if(k%3===0){ctx.beginPath();ctx.moveTo(tip,255-height);ctx.lineTo(tip+4,244-height);ctx.stroke();}}
                    });this.disposables.push(grass);
                    const mat=new i.G_z({map:grass,alphaTest:.3,side:i.$EB}),geometry=new i.bdM(.7,.55);geometry.translate(0,.275,0);
                    const count=this.small?360:740,mesh=new i.ZLX(geometry,mat,count),dummy=new i.YJl();
                    for(let j=0;j<count;j++){const angle=rng()*o,rad=j%2?12.32+rng()*.43:17.38+rng()*.5;dummy.position.set(rad*Math.cos(angle),.065,rad*Math.sin(angle));dummy.rotation.y=rng()*o;dummy.scale.setScalar(.5+rng()*.8);dummy.updateMatrix();mesh.setMatrixAt(j,dummy.matrix);}this.scene.add(mesh);
                    this.flowers=[];
                }
                updateEnvironment(time) {
                    for(const puff of this.smokePuffs||[]){puff.mesh.quaternion.copy(this.camera.quaternion);if(!this.reduced){puff.mesh.position.x=puff.base.x+Math.sin(time*.0004+puff.seed)*.25;puff.mesh.position.y=puff.base.y+Math.sin(time*.0003+puff.seed)*.2;}}
                }
