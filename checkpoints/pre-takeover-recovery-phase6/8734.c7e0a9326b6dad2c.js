"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8734], {
        28734: (t, e, s) => {
            s.r(e), s.d(e, {
                GalleryScene: () => S,
                STEP: () => r
            });
            var i = s(97650),
                a = s(29625);
            let o = 2 * Math.PI,
                r = o / 36,
                l = .89 * o,
                h = 15.100000000000001,
                n = .14 + .1,
                d = .468 - o + .1324503311258278,
                c = "/images/mohamedandaloussi/gallery/",
                p = [
                    [.05, .85],
                    [.06, 0],
                    [.03, .55],
                    [.09, 0],
                    [.04, 1],
                    [.04, .12],
                    [.07, .9],
                    [.05, .2],
                    [.03, .75],
                    [.08, .05]
                ],
                u = t => 1 - Math.pow(1 - t, 3),
                w = (t, e, s) => t + (e - t) * s,
                f = t => Math.min(n, Math.max(d, t)),
                m = (t, e) => Math.abs(((t - e) % o + o + Math.PI) % o - Math.PI);

            function g(t) {
                let e = t >>> 0;
                return () => {
                    let t = e = e + 0x6d2b79f5 >>> 0;
                    return t = Math.imul(t ^ t >>> 15, 1 | t), (((t ^= t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t >>> 14) >>> 0) / 0x100000000
                }
            }

            function b(t, e, s) {
                let a = document.createElement("canvas");
                a.width = t, a.height = e, s(a.getContext("2d"));
                let o = new i.GOR(a);
                return o.colorSpace = i.er$, o
            }

            function M(t) {
                return b(4, 256, e => {
                    let s = e.createLinearGradient(0, 256, 0, 0);
                    t.forEach(([t, e]) => s.addColorStop(t, e)), e.fillStyle = s, e.fillRect(0, 0, 4, 256)
                })
            }

            function y(t, e, s) {
                return b(256, 256, i => {
                    let a = i.createRadialGradient(128, 128, 0, 128, 128, 128);
                    a.addColorStop(0, t), a.addColorStop(s, t), a.addColorStop(1, e), i.fillStyle = a, i.fillRect(0, 0, 256, 256)
                })
            }

            function v(t, e, s, a = 1, r = 720) {
                let l = new Float32Array((r + 1) * 6),
                    h = new Float32Array((r + 1) * 4),
                    n = [];
                for (let i = 0; i <= r; i += 1) {
                    let d = i / r * o,
                        c = i / r * s;
                    l.set([t * Math.cos(d), 0, t * Math.sin(d), e * Math.cos(d), 0, e * Math.sin(d)], 6 * i), h.set([c, 0, c, a], 4 * i), i < r && n.push(2 * i, 2 * i + 2, 2 * i + 1, 2 * i + 1, 2 * i + 2, 2 * i + 3)
                }
                let d = new i.LoY;
                return d.setAttribute("position", new i.THS(l, 3)), d.setAttribute("uv", new i.THS(h, 2)), d.setIndex(n), d
            }
            class S {
                constructor(t, e, s, o) {
                    this.canvas = t, this.items = e, this.callbacks = s, this.scene = new i.Z58, this.loader = new i.Tap, this.slots = [], this.printSlot = new Map, this.targets = [], this.raycaster = new i.tBo, this.pointer = new i.I9Y, this.small = !1, this.portrait = !1, this.walkOffset = .14, this.th = 0, this.target = 0, this.glide = null, this.focused = null, this.hovered = null, this.entrance = 1, this.phase = "dark", this.introAt = 0, this.introTh = 0, this.frame = 0, this.last = 0, this.running = !1, this.down = null, this.dragWalk = 0, this.scrollWalk = 0, this.portal = 0, this.doorShown = !1, this.doorCorners = [], this.disposables = [], this.flowers = [], this.baseFov = 56, this.tmp = {
                        m: new i.kn4,
                        q: new i.PTz,
                        e: new i.O9p,
                        v: new i.Pq0,
                        s: new i.Pq0,
                        c: new i.Q1f,
                        dir: new i.Pq0
                    }, this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches, this.renderer = new a.WebGLRenderer({
                        canvas: t,
                        antialias: !0
                    }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), this.renderer.outputColorSpace = i.er$, this.renderer.toneMapping = i.y_p, this.scene.background = new i.Q1f("#0a0a0b"), this.scene.fog = new i.jUj("#0a0a0b", 9, 40), this.camera = new i.ubm(56, 1, .05, 100), this.measure(), this.th = this.target = this.walkOffset, this.pose = this.walkPose(this.th), this.buildRoom(), this.buildLights(), this.buildPrints(o), this.buildFlowers(), this.buildEnd(), this.slots.forEach(t => this.paintSlot(t)), this.paintFlowers(), this.bindPointer(), this.resize()
                }
                texture(t, e = !1) {
                    let s = this.loader.load(c + t);
                    return s.colorSpace = i.er$, s.wrapS = i.GJx, e && (s.wrapT = i.GJx), s.anisotropy = this.renderer.capabilities.getMaxAnisotropy(), this.disposables.push(s), s
                }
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
                buildEnd() {
                    let t = new i.YJl;
                    t.rotation.y = -.468;
                    let e = M([
                            [0, "#0b0b0c"],
                            [.2, "#141416"],
                            [.6, "#17171a"],
                            [.86, "#121214"],
                            [1, "#0b0b0c"]
                        ]),
                        s = new i.V9B({
                            map: e
                        }),
                        a = (e, a, o, r) => {
                            let l = new i.eaF(new i.iNn(a - e, r - o, .3), s);
                            l.position.set((e + a) / 2, (o + r) / 2, 0), t.add(l)
                        },
                        o = h - 1.2,
                        r = h + 1.2;
                    a(12.2 - .05, o, 0, 6.2), a(r, 18.05, 0, 6.2), a(o, r, 3.3, 6.2);
                    let l = b(256, 512, t => {
                        let e = t.createRadialGradient(128, 330, 8, 128, 330, 360);
                        e.addColorStop(0, "#fff2c9"), e.addColorStop(.28, "#efc57f"), e.addColorStop(.68, "#8c6835"), e.addColorStop(1, "#332c21"), t.fillStyle = e, t.fillRect(0, 0, 256, 512)
                    });
                    this.doorLight = new i.V9B({
                        map: l,
                        side: i.$EB,
                        fog: !1
                    });
                    let n = new i.eaF(new i.bdM(2.4, 3.3), this.doorLight);
                    n.position.set(h, 1.65, 0), t.add(n);
                    let d = new i.V9B({
                            color: "#ffda9e"
                        }),
                        c = (e, s, a, o) => {
                            let r = new i.eaF(new i.iNn(e, s, .06), d);
                            r.position.set(a, o, .15 + .02), t.add(r)
                        };
                    c(.06, 3.36, o - .03, 1.65), c(.06, 3.36, r + .03, 1.65), c(2.52, .06, h, 3.3 + .03);
                    let p = y("rgba(255,255,255,0.75)", "rgba(255,255,255,0)", .12),
                        u = y("rgba(255,255,255,0.5)", "rgba(255,255,255,0)", .1);
                    this.doorHalo = new i.V9B({
                        map: p,
                        color: "#b58035",
                        transparent: !0,
                        depthWrite: !1,
                        blending: i.EZo
                    });
                    let w = new i.eaF(new i.bdM(5.28, 5.28), this.doorHalo);
                    w.position.set(h, 1.65, .18);
                    let f = new i.eaF(new i.bdM(4.56, 4.2), new i.V9B({
                        map: u,
                        color: "#805527",
                        transparent: !0,
                        depthWrite: !1,
                        blending: i.EZo
                    }));
                    f.rotation.x = -Math.PI / 2, f.position.set(h, .012, 2.05), t.add(w, f), this.scene.add(t), t.updateMatrixWorld(!0), this.doorCorners = [
                        [r, 0],
                        [r, 3.3],
                        [o, 3.3],
                        [o, 0]
                    ].map(([e, s]) => t.localToWorld(new i.Pq0(e, s, .15))), this.disposables.push(e, l, p, u)
                }
                doorPose(t) {
                    let e = .468 + (this.portrait ? 1.9 : .4) / h;
                    return {
                        th: e + o * Math.floor((t - e) / o),
                        r: h,
                        yaw: 0,
                        y: 1.72,
                        pitch: .02
                    }
                }
                projectDoor() {
                    let t = this.canvas.clientWidth,
                        e = this.canvas.clientHeight;
                    this.camera.updateMatrixWorld();
                    let s = [];
                    for (let i of this.doorCorners) {
                        let a = this.tmp.v.copy(i).applyMatrix4(this.camera.matrixWorldInverse);
                        if (a.z > -.05) return "full";
                        a.applyMatrix4(this.camera.projectionMatrix), s.push([(a.x + 1) / 2 * t, (1 - a.y) / 2 * e])
                    }
                    return [
                        [0, 0],
                        [t, 0],
                        [t, e],
                        [0, e]
                    ].every(([t, e]) => (function(t, e, s) {
                        let i = 0;
                        for (let a = 0; a < s.length; a += 1) {
                            let [o, r] = s[a], [l, h] = s[(a + 1) % s.length], n = (l - o) * (e - r) - (h - r) * (t - o);
                            if (0 !== n) {
                                if (0 === i) i = Math.sign(n);
                                else if (Math.sign(n) !== i) return !1
                            }
                        }
                        return !0
                    })(t, e, s)) ? "full" : s
                }
                buildLights() {
                    let t = new i.iNn(1, 1, 1),
                        e = new i.bdM(1, 1),
                        s = y("rgba(255,255,255,0.9)", "rgba(255,255,255,0)", .04),
                        a = y("rgba(255,255,255,0.55)", "rgba(255,255,255,0)", .08),
                        o = b(128, 256, t => {
                            let e = t.createLinearGradient(0, 0, 0, 256);
                            e.addColorStop(0, "rgba(255,255,255,0.6)"), e.addColorStop(.35, "rgba(255,255,255,0.18)"), e.addColorStop(.75, "rgba(255,255,255,0)"), t.fillStyle = e, t.fillRect(0, 0, 128, 256);
                            t.globalCompositeOperation = "destination-in";
                            let s = t.createLinearGradient(0, 0, 128, 0);
                            s.addColorStop(0, "rgba(0,0,0,0)"), s.addColorStop(.22, "rgba(0,0,0,1)"), s.addColorStop(.78, "rgba(0,0,0,1)"), s.addColorStop(1, "rgba(0,0,0,0)"), t.fillStyle = s, t.fillRect(0, 0, 128, 256)
                        });
                    this.disposables.push(s, a, o);
                    let r = t => new i.V9B({
                            map: t,
                            transparent: !0,
                            depthWrite: !1,
                            blending: i.EZo
                        }),
                        l = (t, e, s, a) => {
                            let o = new i.ZLX(t, e, s);
                            if (o.frustumCulled = !1, o.instanceMatrix.setUsage(i.Vnu), a)
                                for (let t = 0; t < s; t += 1) o.setColorAt(t, this.tmp.c.setScalar(0));
                            return this.scene.add(o), this.disposables.push(o), o
                        };
                    this.housings = l(t, new i.V9B({
                        color: "#121214"
                    }), 60, !1), this.arms = l(t, new i.V9B({
                        color: "#0e0e10"
                    }), 120, !1), this.leds = l(t, new i.V9B({
                        color: "#ffd19a"
                    }), 60, !0), this.glows = l(e, r(s), 60, !0), this.washes = l(e, r(o), 60, !0), this.bedPools = l(e, r(a), 60, !0), this.roadPools = l(e, r(a), 60, !0)
                }
                buildPrints(t) {
                    let e = b(256, 512, t => {
                            let e = t.createImageData(256, 512);
                            for (let t = 0; t < 512; t += 1) {
                                let s = t / 511,
                                    i = .55 * Math.min(1, s / .03) * Math.pow(1 - s, 1.7),
                                    a = .2 + .28 * Math.sqrt(s);
                                for (let s = 0; s < 256; s += 1) {
                                    let o = Math.abs(s / 255 - .5) / a,
                                        r = o >= 1 ? 0 : 1 - o * o * (3 - 2 * o),
                                        l = (256 * t + s) * 4;
                                    e.data[l] = e.data[l + 1] = e.data[l + 2] = 255, e.data[l + 3] = Math.round(255 * i * r)
                                }
                            }
                            t.putImageData(e, 0, 0)
                        }),
                        s = y("rgba(0,0,0,0.6)", "rgba(0,0,0,0)", .28),
                        a = this.items.map(t => {
                            let e = this.loader.load(t.src, e => {
                                e.colorSpace = i.er$, e.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
                                let s = e.image,
                                    a = s.naturalWidth / s.naturalHeight || .8;
                                this.slots.filter(e => e.item === this.items.indexOf(t)).forEach(t => this.fit(t, a))
                            });
                            return e.colorSpace = i.er$, e
                        }),
                        l = this.items.map(e => this.label(e, t)),
                        h = g(5),
                        n = (t, o, r) => {
                            let n = this.slots.length,
                                d = new i.YJl,
                                c = "outer" === o ? 17.98 : 12.2 + .02;
                            d.position.set(c * Math.cos(t), 0, c * Math.sin(t)), "outer" === o ? d.lookAt(0, 0, 0) : d.lookAt(2 * d.position.x, 0, 2 * d.position.z);
                            let p = t => new i.V9B({
                                    map: t,
                                    transparent: !0,
                                    depthWrite: !1
                                }),
                                u = new i.eaF(new i.bdM(1, 1), new i.V9B({
                                    map: e,
                                    transparent: !0,
                                    depthWrite: !1,
                                    blending: i.EZo
                                }));
                            u.name = "halo";
                            let w = new i.eaF(new i.bdM(1, 1), p(s));
                            w.name = "shadow";
                            let f = new i.eaF(new i.iNn(1, 1, .06), new i.V9B({
                                color: "#655d49"
                            }));
                            f.name = "frame";
                            let m = new i.eaF(new i.bdM(1, 1), new i.V9B({
                                color: "#c9c1aa"
                            }));
                            m.name = "mat";
                            let g = new i.eaF(new i.bdM(1, 1), new i.V9B({
                                map: a[r]
                            }));
                            g.name = "print";
                            let b = new i.eaF(new i.bdM(.92, .48875), p(l[r]));
                            b.name = "label", d.add(u, w, f, m, g, b), this.scene.add(d);
                            let M = {
                                index: n,
                                item: r,
                                angle: t,
                                wall: o,
                                group: d,
                                print: g,
                                mat: m,
                                label: b,
                                halo: u,
                                center: new i.Pq0(c * Math.cos(t), 1.95, c * Math.sin(t)),
                                on: !1,
                                from: 0,
                                changed: 0,
                                level: 0,
                                seed: h()
                            };
                            this.slots.push(M), this.printSlot.set(g, M), this.fit(M, .8)
                        };
                    for (let t = 0; t < 36; t += 1) n(t * r, "outer", t % this.items.length);
                    for (let t = 0; t < 24; t += 1) n(o / 24 * (t + .5), "inner", (3 * t + 7) % this.items.length);
                    [this.housings, this.leds, this.glows, this.washes, this.bedPools, this.roadPools].forEach(t => {
                        t.count = this.slots.length
                    }), this.arms.count = 2 * this.slots.length, this.targets = [...this.slots.map(t => t.print), this.housings, this.leds], this.disposables.push(e, s, ...a, ...l)
                }
                fit(t, e) {
                    let s = Math.min(1.9, 1.36 / e),
                        i = s * e,
                        a = 1.95 + s / 2 + .36,
                        o = .86 * i + .08,
                        r = 1.95 - s / 2 - .55;
                    for (let e of t.group.children) "halo" === e.name && (e.scale.set(2.5 * i, a - r, 1), e.position.set(0, (a + r) / 2, .005)), "shadow" === e.name && (e.scale.set(1.3 * i, 1.22 * s, 1), e.position.set(.06, 1.88, .01)), "frame" === e.name && (e.scale.set(i + .2, s + .2, 1), e.position.set(0, 1.95, .045)), "mat" === e.name && (e.scale.set(i + .14, s + .14, 1), e.position.set(0, 1.95, .076)), "print" === e.name && (e.scale.set(i, s, 1), e.position.set(0, 1.95, .078)), "label" === e.name && e.position.set(-i / 2 + .46, 1.95 - s / 2 - .465, .02);
                    t.group.updateMatrixWorld(!0);
                    let {
                        m: l,
                        q: h,
                        e: n,
                        v: d,
                        s: c
                    } = this.tmp, p = (e, s, i, a, o, r, p, u, w = 0) => {
                        h.setFromEuler(n.set(w, 0, 0)), l.compose(d.set(i, a, o), h, c.set(r, p, u)).premultiply(t.group.matrixWorld), e.setMatrixAt(s, l), e.instanceMatrix.needsUpdate = !0, e.boundingSphere = null, e.boundingBox = null
                    }, u = t.index;
                    p(this.housings, u, 0, a, .34, o, .05, .08), p(this.leds, u, 0, a - .03, .34 + .012, .94 * o, .012, .045), p(this.arms, 2 * u, -(.3 * o), a + .01, .17, .022, .022, .34), p(this.arms, 2 * u + 1, .3 * o, a + .01, .17, .022, .022, .34), p(this.glows, u, 0, a - .04, .39, 1.8 * o, .34, 1), p(this.washes, u, 0, 1.97, .083, i + .26, s + .26, 1), p(this.bedPools, u, 0, .07 + .006, .39, 2.2 * i, 1, 1, -Math.PI / 2), p(this.roadPools, u, 0, .006, 1.55, 2.8 * i, 1.7, 1, -Math.PI / 2)
                }
                label(t, e) {
                    let s = document.createElement("canvas");
                    s.width = 640, s.height = 340;
                    let a = new i.GOR(s);
                    a.colorSpace = i.er$;
                    let o = () => {
                        let i = s.getContext("2d");
                        i.clearRect(0, 0, 640, 340), i.fillStyle = "#ececee", i.font = `500 46px ${e.title}`;
                        let o = t.title.split(" "),
                            r = [],
                            l = "";
                        for (let t of o) {
                            let e = l ? `${l} ${t}` : t;
                            i.measureText(e).width > 580 && l ? (r.push(l), l = t) : l = e
                        }
                        r.push(l), r.slice(0, 2).forEach((t, e) => i.fillText(1 === e && r.length > 2 ? `${t}…` : t, 30, 62 + 54 * e)), i.globalAlpha = .6, i.font = `400 26px ${e.mono}`, i.fillText(t.meta.toUpperCase(), 30, 188), i.globalAlpha = .92, i.font = `500 23px ${e.mono}`;
                        let h = e.cta.toUpperCase(),
                            n = i.measureText(h).width;
                        i.strokeStyle = "#ececee", i.lineWidth = 2, i.beginPath(), i.roundRect(31, 226, n + 48, 52, 26), i.stroke(), i.fillText(h, 55, 260), i.globalAlpha = 1, a.needsUpdate = !0
                    };
                    return o(), document.fonts?.ready.then(o).catch(() => {}), a
                }
                updateLights(t) {
                    this.entrance < .25 && (this.phase = "dark"), "dark" === this.phase && this.entrance > .97 && (this.phase = "intro", this.introAt = t, this.introTh = this.th), "intro" === this.phase && Math.abs(this.th - this.introTh) > .02 && (this.phase = "walk");
                    let e = this.camera.position,
                        s = this.camera.getWorldDirection(this.tmp.dir),
                        i = this.portrait ? 5.6 : this.small ? 6.4 : 7.4,
                        a = !1;
                    for (let o of this.slots) {
                        let r, l, h = o.center.x - e.x,
                            n = o.center.z - e.z,
                            d = Math.hypot(h, n) || 1,
                            c = (h * s.x + n * s.z) / d > -.25;
                        if (r = !!this.reduced || "dark" !== this.phase && ("intro" === this.phase ? c && d < 30 : c && d < i + 1.2 * !!o.on), (o === this.focused || o === this.hovered) && (r = !0), r !== o.on) {
                            o.on = r, o.from = o.level;
                            let e = r && "intro" === this.phase && t - this.introAt < 120 ? (.15 + d / 30 * .9 + .25 * o.seed) * 1e3 : 0;
                            o.changed = t + e
                        }
                        let u = (t - o.changed) / 1e3;
                        (l = this.reduced ? +!!o.on : o.on ? u < 0 ? o.from : o.from > .95 ? 1 : function(t, e) {
                            let s = .75 + .5 * e,
                                i = Math.floor(5 * e),
                                a = 0;
                            for (let e = 0; e < p.length; e += 1) {
                                let [o, r] = p[(e + i) % p.length];
                                if (t < (a += o * s)) return r
                            }
                            return 1
                        }(u, o.seed) : u < .05 ? .3 * o.from : u < .09 ? o.from : o.from * Math.max(0, 1 - (u - .09) / .3)) !== o.level && (o.level = l, this.paintSlot(o), a = !0)
                    }
                    a && ([this.leds, this.glows, this.washes, this.bedPools, this.roadPools].forEach(t => {
                        t.instanceColor && (t.instanceColor.needsUpdate = !0)
                    }), this.paintFlowers())
                }
                paintSlot(t) {
                    let e = t.level,
                        s = this.tmp.c;
                    t.print.material.color.setScalar(.58 + .42 * e), t.mat.material.color.setScalar(.7 + .3 * e), t.label.material.opacity = .78 + .22 * e, t.halo.material.opacity = e, this.leds.setColorAt(t.index, s.setScalar(.02 + .98 * e)), this.glows.setColorAt(t.index, s.setRGB(.75 * e,.40 * e,.14 * e)), this.washes.setColorAt(t.index, s.setRGB(.2 * e,.12 * e,.055 * e)), this.bedPools.setColorAt(t.index, s.setRGB(.55 * e,.31 * e,.12 * e)), this.roadPools.setColorAt(t.index, s.setRGB(.42 * e,.27 * e,.13 * e))
                }
                paintFlowers() {
                    for (let {
                            mesh: t,
                            plants: e
                        }
                        of this.flowers) e.forEach((e, s) => {
                        let i = Math.min(1.1, .1 + this.slots[e.slotA].level * e.weightA + this.slots[e.slotB].level * e.weightB);
                        t.setColorAt(s, this.tmp.c.setScalar(i * e.tint))
                    }), t.instanceColor && (t.instanceColor.needsUpdate = !0)
                }
                measure() {
                    let t = this.canvas.clientWidth || window.innerWidth,
                        e = this.canvas.clientHeight || window.innerHeight;
                    this.small = t < 820 || e > t && t < 1100 || t > e && e <= 500, this.portrait = this.small && e > t, this.walkOffset = .14
                }
                walkPose(t) {
                    return this.portrait ? {
                        th: t,
                        r: 15.2,
                        yaw: .72,
                        y: 1.9,
                        pitch: .02
                    } : this.small ? {
                        th: t,
                        r: 15.4,
                        yaw: -.42,
                        y: 1.9,
                        pitch: .01
                    } : {
                        th: t,
                        r: 15.6,
                        yaw: -.3,
                        y: 1.92,
                        pitch: .025
                    }
                }
                focusPose(t) {
                    let e = t.angle + o * Math.round((this.pose.th - t.angle) / o),
                        s = this.portrait ? 3.8 : this.small ? 5.2 : 4.26,
                        i = this.portrait ? 1.2 : this.small ? 1.95 - 1.05 : 1.43;
                    return "outer" === t.wall ? {
                        th: e,
                        r: 18 - s,
                        yaw: Math.PI / 2,
                        y: i,
                        pitch: 0
                    } : {
                        th: e,
                        r: 12.2 + s,
                        yaw: -Math.PI / 2,
                        y: i,
                        pitch: 0
                    }
                }
                apply(t) {
                    let {
                        th: e,
                        r: s,
                        yaw: a,
                        y: o,
                        pitch: r
                    } = t, l = new i.Pq0(Math.sin(e), 0, -Math.cos(e)), h = new i.Pq0(Math.cos(e), 0, Math.sin(e));
                    this.camera.position.set(s * Math.cos(e), o, s * Math.sin(e));
                    let n = l.multiplyScalar(Math.cos(a)).add(h.multiplyScalar(Math.sin(a)));
                    this.camera.lookAt(this.camera.position.clone().add(n).add(new i.Pq0(0, r, 0)))
                }
                setScrollWalk(t) {
                    let e = t * l;
                    this.focused && Math.abs(e - this.scrollWalk) > .002 && this.stepBack(), this.scrollWalk = e, this.target = f(this.walkOffset - this.scrollWalk - this.dragWalk)
                }
                setPortal(t) {
                    t > 0 && this.focused && this.stepBack(), this.portal = this.reduced ? 0 : t
                }
                setEntrance(t) {
                    this.entrance = t
                }
                step(t) {
                    this.focused && this.stepBack();
                    let e = this.target,
                        s = f((Math.round((e - this.walkOffset) / r) - t) * r + this.walkOffset);
                    this.dragWalk += e - s, this.target = s
                }
                stepBack() {
                    if (!this.focused) return;
                    this.focused = null, this.callbacks.onFocus(!1);
                    let t = this.walkPose(this.target);
                    this.startGlide(t)
                }
                startGlide(t) {
                    this.glide = {
                        from: {
                            ...this.pose
                        },
                        to: t,
                        start: performance.now(),
                        duration: 950 * !this.reduced
                    }
                }
                hit(t, e) {
                    if (this.portal > .02) return null;
                    let s = this.canvas.getBoundingClientRect();
                    this.pointer.set((t - s.left) / s.width * 2 - 1, -(2 * ((e - s.top) / s.height)) + 1), this.raycaster.setFromCamera(this.pointer, this.camera);
                    let [i] = this.raycaster.intersectObjects(this.targets, !1);
                    return i ? i.object === this.housings || i.object === this.leds ? void 0 === i.instanceId ? null : this.slots[i.instanceId] ?? null : this.printSlot.get(i.object) ?? null : null
                }
                bindPointer() {
                    let t = t => {
                            this.down = {
                                x: t.clientX,
                                y: t.clientY,
                                moved: !1,
                                offset: this.dragWalk
                            }
                        },
                        e = t => {
                            if (this.down && (1 & t.buttons || "mouse" !== t.pointerType)) {
                                let e = t.clientX - this.down.x,
                                    s = t.clientY - this.down.y;
                                !this.down.moved && Math.hypot(e, s) > 6 && (this.down.moved = !0, this.focused && this.stepBack()), this.down.moved && Math.abs(e) > Math.abs(s) && (this.dragWalk = this.down.offset - e * (this.small ? .0042 : .0022), this.target = f(this.walkOffset - this.scrollWalk - this.dragWalk));
                                return
                            }
                            if ("mouse" !== t.pointerType) return;
                            let e = this.hit(t.clientX, t.clientY);
                            this.hovered = e, this.callbacks.onHover(!!(e && e === this.focused), t.clientX, t.clientY, !!e)
                        },
                        s = t => {
                            let e = this.down;
                            if (this.down = null, !e || e.moved) return;
                            let s = this.hit(t.clientX, t.clientY);
                            s ? s === this.focused ? this.callbacks.onOpen(s.item) : (this.focused = s, this.callbacks.onFocus(!0), this.startGlide(this.focusPose(s))) : this.stepBack()
                        },
                        i = () => {
                            this.hovered = null, this.callbacks.onHover(!1, 0, 0, !1)
                        };
                    this.canvas.addEventListener("pointerdown", t), this.canvas.addEventListener("pointermove", e), this.canvas.addEventListener("pointerup", s), this.canvas.addEventListener("pointerleave", i), this.disposables.push({
                        dispose: () => {
                            this.canvas.removeEventListener("pointerdown", t), this.canvas.removeEventListener("pointermove", e), this.canvas.removeEventListener("pointerup", s), this.canvas.removeEventListener("pointerleave", i)
                        }
                    })
                }
                resize() {
                    let t = this.canvas.clientWidth,
                        e = this.canvas.clientHeight;
                    t && e && (this.measure(), this.renderer.setSize(t, e, !1), this.camera.aspect = t / e, this.baseFov = t >= e ? 56 : 70, this.camera.fov = this.baseFov, this.camera.updateProjectionMatrix())
                }
                start() {
                    if (this.running) return;
                    this.running = !0, this.last = performance.now();
                    let t = e => {
                        if (!this.running) return;
                        let s = Math.min(.05, (e - this.last) / 1e3);
                        if (this.last = e, this.glide) {
                            let {
                                from: t,
                                to: s,
                                start: i,
                                duration: a
                            } = this.glide, o = a ? Math.min(1, (e - i) / a) : 1;
                            this.pose = {
                                th: t.th + (s.th - t.th) * (1 - Math.pow(1 - o, 4)),
                                yaw: t.yaw + (s.yaw - t.yaw) * (1 - Math.pow(1 - o, 2)),
                                r: t.r + (s.r - t.r) * u(o),
                                y: t.y + (s.y - t.y) * u(o),
                                pitch: t.pitch + (s.pitch - t.pitch) * u(o)
                            }, o >= 1 && (this.glide = null, this.focused || (this.th = this.pose.th))
                        } else this.focused || (this.th = this.reduced ? this.target : this.th + (this.target - this.th) * (1 - Math.exp(-s / .26)), this.pose = this.walkPose(this.th));
                        let i = this.focused || this.glide ? 0 : 1 - this.entrance,
                            a = {
                                ...this.pose,
                                th: this.pose.th + .16 * i,
                                r: this.pose.r - .35 * i
                            };
                        if (this.portal > 0 && !this.focused) {
                            let t = this.doorPose(a.th),
                                e = u(Math.min(1, this.portal / .45)),
                                s = Math.pow(this.portal, 1.7);
                            a = {
                                th: w(a.th, t.th, s),
                                r: w(a.r, t.r, e),
                                yaw: w(a.yaw, t.yaw, e),
                                y: w(a.y, t.y, e),
                                pitch: w(a.pitch, t.pitch, e)
                            }
                        }
                        this.apply(a);
                        let o = .92 + .08 * Math.sin(e / 900);
                        this.doorLight.color.setScalar(o), this.doorHalo.opacity = .32 + .1 * Math.sin(e / 900), this.portal > 0 ? (this.callbacks.onDoor?.(this.projectDoor()), this.doorShown = !0) : this.doorShown && (this.callbacks.onDoor?.(null), this.doorShown = !1), this.updateLights(e), this.updateEnvironment(e), this.renderer.render(this.scene, this.camera), this.frame = requestAnimationFrame(t)
                    };
                    this.frame = requestAnimationFrame(t)
                }
                stop() {
                    this.running = !1, cancelAnimationFrame(this.frame)
                }
                dispose() {
                    this.stop(), this.disposables.forEach(t => t.dispose()), this.scene.traverse(t => {
                        t.isMesh && (t.geometry.dispose(), (Array.isArray(t.material) ? t.material : [t.material]).forEach(t => t.dispose()))
                    }), this.renderer.dispose()
                }
            }
        }
    }
]);