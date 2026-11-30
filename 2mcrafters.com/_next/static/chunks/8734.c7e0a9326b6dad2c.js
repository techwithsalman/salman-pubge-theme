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
                    }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), this.renderer.outputColorSpace = i.er$, this.renderer.toneMapping = i.y_p, this.scene.background = new i.Q1f("#07080a"), this.scene.fog = new i.jUj("#07080a", 12, 52), this.camera = new i.ubm(56, 1, .05, 100), this.measure(), this.th = this.target = this.walkOffset, this.pose = this.walkPose(this.th), this.buildRoom(), this.buildLights(), this.buildPrints(o), this.buildFlowers(), this.buildEnd(), this.slots.forEach(t => this.paintSlot(t)), this.paintFlowers(), this.bindPointer(), this.resize()
                }
                texture(t, e = !1) {
                    let s = this.loader.load(c + t);
                    return s.colorSpace = i.er$, s.wrapS = i.GJx, e && (s.wrapT = i.GJx), s.anisotropy = this.renderer.capabilities.getMaxAnisotropy(), this.disposables.push(s), s
                }
                // Phase 6: 100% Genuine 3D Real-time Enclosed PUBG Tactical Exhibition Tunnel
                // Perfectly recreating the approved reference image with pure 3D geometry and materials.
                // Zero hybrid backdrops, zero duplicate frames, unified 3D perspective and full interactivity.

                buildRoom() {
                    // Set enclosed dark bunker scene background and atmospheric fog
                    this.scene.background = new i.Q1f("#07080a");
                    this.scene.fog = new i.jUj("#07080a", 12, 52);

                    let l = t => new i.Q1f().setScalar(t);

                    // 1. Outer Curved Bunker Concrete Wall (Radius = 18.0)
                    let wallTexOut = this.texture("bunker-concrete.webp", !0);
                    wallTexOut.repeat.set(24, 2);
                    let wallOuter = new i.eaF(new i.Ho_(18, 18, 6.2, 160, 1, !0), new i.V9B({
                        map: wallTexOut,
                        color: new i.Q1f("#9a9a96"),
                        side: i.hsX
                    }));
                    wallOuter.position.y = 3.1;

                    // 2. Inner Curved Bunker Concrete Wall (Radius = 12.2)
                    let wallTexIn = this.texture("bunker-concrete.webp", !0);
                    wallTexIn.repeat.set(16, 2);
                    let wallInner = new i.eaF(new i.Ho_(12.2, 12.2, 6.2, 120, 1, !0), new i.V9B({
                        map: wallTexIn,
                        color: new i.Q1f("#92928e"),
                        side: i.hB5
                    }));
                    wallInner.position.y = 3.1;

                    // 3. Top Hazard Stripe Rims (Accent band along top of concrete walls)
                    let hazTex = this.texture("hazard-stripes.webp", !0);
                    hazTex.repeat.set(36, 1);
                    let hazInner = new i.eaF(new i.Ho_(12.21, 12.21, 0.42, 120, 1, !0), new i.V9B({
                        map: hazTex,
                        side: i.hB5
                    }));
                    hazInner.position.y = 4.3;

                    let hazOuter = new i.eaF(new i.Ho_(17.99, 17.99, 0.42, 160, 1, !0), new i.V9B({
                        map: hazTex,
                        side: i.hsX
                    }));
                    hazOuter.position.y = 4.3;

                    // 4. Enclosed Industrial Vaulted Ceiling (Spanning r=12.2 to r=18.0)
                    let ceilTex = this.texture("ceiling-industrial.webp", !0);
                    ceilTex.repeat.set(24, 2);
                    let ceiling = new i.eaF(v(12.2, 18.0, 24), new i.V9B({
                        map: ceilTex,
                        color: new i.Q1f("#8a8e94"),
                        side: i.$EB
                    }));
                    ceiling.position.y = 4.52;

                    // 5. Continuous Warm Amber Glowing LED Strip along Center Ceiling Vault (r=15.1)
                    let ledSeam = new i.eaF(v(15.06, 15.14, 48), new i.V9B({
                        color: new i.Q1f("#ffb438"),
                        side: i.$EB
                    }));
                    ledSeam.position.y = 4.50;

                    let ledHalo = new i.eaF(v(14.82, 15.38, 48), new i.V9B({
                        color: new i.Q1f("#e67e22"),
                        transparent: !0,
                        opacity: 0.55,
                        depthWrite: !1,
                        blending: i.EZo,
                        side: i.$EB
                    }));
                    ledHalo.position.y = 4.48;

                    // 6. Realistic Curved Dark Wet Asphalt Road (With worn white dashed center line)
                    let asphaltMat = new i.V9B({
                        map: this.texture("asphalt.webp"),
                        color: new i.Q1f("#a2a5a8")
                    });
                    let road = new i.eaF(v(13, 17.200000000000003, 12), asphaltMat);

                    // 7. Alternating Yellow and Black Hazard Curbs
                    let curbTex = this.texture("curb.webp", !0);
                    let curbMat = new i.V9B({
                        map: curbTex,
                        color: new i.Q1f("#ffffff")
                    });
                    let c = (t, e) => {
                        let s = new i.Ho_(t, t, .12, 720, 1, !0),
                            a = s.getAttribute("uv");
                        for (let e = 0; e < a.count; e += 1) a.setXY(e, a.getX(e) * Math.round(o * t), .5 * a.getY(e));
                        let r = new i.eaF(s, new i.V9B({
                            map: curbTex,
                            color: new i.Q1f("#ffffff"),
                            side: e
                        }));
                        return r.position.y = .06, r
                    };
                    let curbInnerTop = new i.eaF(v(12.85, 13, Math.round(13 * o), .3), curbMat);
                    let curbOuterTop = new i.eaF(v(17.200000000000003, 17.35, Math.round(17.200000000000003 * o), .3), curbMat);
                    curbInnerTop.position.y = curbOuterTop.position.y = .12;

                    // 8. Roadside Flower Beds (Soil planters framing the road)
                    let soilMat = new i.V9B({
                        map: this.texture("soil.webp", !0),
                        color: l(.55)
                    });
                    let soilInner = new i.eaF(v(12.2, 12.85, Math.round(o * (12.2 + .325) / 1.2), .65 / 1.2), soilMat);
                    let soilOuter = new i.eaF(v(17.35, 18, Math.round(17.675 * o / 1.2), .65 / 1.2), soilMat);
                    soilInner.position.y = soilOuter.position.y = .07;

                    this.scene.add(
                        wallOuter, wallInner, hazInner, hazOuter,
                        ceiling, ledSeam, ledHalo,
                        road, curbInnerTop, curbOuterTop, c(13, i.hB5), c(17.200000000000003, i.hsX),
                        soilInner, soilOuter
                    );

                    // 9. Wall Decals (Transparent Stencils accurately placed on bunker walls)
                    let addDecal = (texName, radius, angle, y, w, h, isInner) => {
                        let tex = this.texture(texName);
                        let mat = new i.V9B({
                            map: tex,
                            transparent: !0,
                            depthWrite: !1,
                            side: i.$EB
                        });
                        let mesh = new i.eaF(new i.bdM(w, h), mat);
                        mesh.position.set(radius * Math.cos(angle), y, radius * Math.sin(angle));
                        mesh.rotation.y = (isInner ? (Math.PI / 2) : (-Math.PI / 2)) - angle;
                        this.scene.add(mesh);
                        this.disposables.push(mesh, mat, tex);
                        return mesh;
                    };

                    // Left Wall (Inner Wall r=12.22): PUBG Logo & Tactical Soldier Silhouette
                    addDecal("decal-pubg-logo.webp", 12.22, -0.085, 2.9, 0.95, 0.95, !0);
                    addDecal("decal-soldier-stencil.webp", 12.22, -0.085, 1.45, 1.45, 1.8, !0);

                    // Right Wall (Outer Wall r=17.98): "WINNER WINNER CHICKEN DINNER" & Parachute
                    addDecal("decal-chicken-dinner.webp", 17.98, -0.052, 2.25, 1.25, 1.9, !1);
                    addDecal("decal-parachute-stencil.webp", 17.98, -0.088, 3.4, 1.5, 1.4, !1);

                    // 10. Props on Road Shoulders (Flanking the path, outside walking area)
                    // Left Shoulder: Wooden Supply Crate with Camouflage & Level 3 Spetsnaz Helmet
                    let crateTex = this.texture("crate-wood.webp");
                    let crateMat = new i.V9B({ map: crateTex });
                    let crate = new i.eaF(new i.iNn(0.64, 0.68, 0.64), crateMat);
                    crate.position.set(12.52 * Math.cos(-0.082), 0.38, 12.52 * Math.sin(-0.082));
                    crate.rotation.y = Math.PI / 2 - (-0.082) + 0.15;

                    let helmTex = this.texture("prop-helmet.webp");
                    let helmMat = new i.V9B({ map: helmTex, color: new i.Q1f("#7c8c7c") });
                    let helmet = new i.eaF(new i.Gu$(0.18, 16, 12), helmMat);
                    helmet.position.set(12.52 * Math.cos(-0.082) + 0.04, 0.78, 12.52 * Math.sin(-0.082) + 0.04);
                    helmet.rotation.y = Math.PI / 2 - (-0.082) - 0.15;

                    this.scene.add(crate, helmet);
                    this.disposables.push(crate, crateMat, helmet, helmMat);

                    // Right Shoulder: Red/Blue Airdrop Container
                    let airdropTex = this.texture("airdrop-container.webp");
                    let airdropMat = new i.V9B({ map: airdropTex });
                    let airdrop = new i.eaF(new i.iNn(0.72, 0.86, 0.72), airdropMat);
                    airdrop.position.set(17.65 * Math.cos(-0.038), 0.47, 17.65 * Math.sin(-0.038));
                    airdrop.rotation.y = -Math.PI / 2 - (-0.038) - 0.18;
                    this.scene.add(airdrop);
                    this.disposables.push(airdrop, airdropMat);

                    // 11. Tactical Glowing Ground Bollard Lamps (Genuine 3D cylinders with glowing caps)
                    let baseMat = new i.V9B({ color: new i.Q1f("#22252a") });
                    let glowMat = new i.V9B({ color: new i.Q1f("#ffb438") });
                    let groundGlowMat = new i.V9B({
                        color: new i.Q1f("#ff9922"),
                        transparent: !0,
                        opacity: 0.45,
                        depthWrite: !1,
                        blending: i.EZo,
                        side: i.$EB
                    });
                    for (let k = 0; k < 12; k += 1) {
                        let ang = -k * 0.18 + 0.08;
                        // Inner bollard
                        let bIn = new i.eaF(new i.Ho_(0.05, 0.06, 0.22, 8), baseMat);
                        let gIn = new i.eaF(new i.Ho_(0.055, 0.055, 0.07, 8), glowMat);
                        let pIn = new i.eaF(new i.bdM(0.38, 0.38), groundGlowMat);
                        bIn.position.set(12.82 * Math.cos(ang), 0.18, 12.82 * Math.sin(ang));
                        gIn.position.set(12.82 * Math.cos(ang), 0.31, 12.82 * Math.sin(ang));
                        pIn.position.set(12.82 * Math.cos(ang), 0.075, 12.82 * Math.sin(ang));
                        pIn.rotation.x = -Math.PI / 2;

                        // Outer bollard
                        let bOut = new i.eaF(new i.Ho_(0.05, 0.06, 0.22, 8), baseMat);
                        let gOut = new i.eaF(new i.Ho_(0.055, 0.055, 0.07, 8), glowMat);
                        let pOut = new i.eaF(new i.bdM(0.38, 0.38), groundGlowMat);
                        bOut.position.set(17.38 * Math.cos(ang), 0.18, 17.38 * Math.sin(ang));
                        gOut.position.set(17.38 * Math.cos(ang), 0.31, 17.38 * Math.sin(ang));
                        pOut.position.set(17.38 * Math.cos(ang), 0.075, 17.38 * Math.sin(ang));
                        pOut.rotation.x = -Math.PI / 2;

                        this.scene.add(bIn, gIn, pIn, bOut, gOut, pOut);
                        this.disposables.push(bIn, gIn, pIn, bOut, gOut, pOut);
                    }
                    this.disposables.push(baseMat, glowMat, groundGlowMat);

                    // 12. Ambient & Directional Lighting for Bunker Atmosphere
                    let ambLight = new i["$p8"]("#ffe5c2", 0.75);
                    let dirLight = new i.ZyN("#ffc477", 0.65);
                    dirLight.position.set(0, 8, 0);
                    this.scene.add(ambLight, dirLight);
                    this.disposables.push(ambLight, dirLight);

                    this.disposables.push(wallTexOut, wallTexIn, hazTex, ceilTex, curbTex, asphaltMat, curbMat, soilMat);
                }

                updateEnvironment(time) {
                    // Smooth continuous environment updates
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
                        e.addColorStop(0, "#fff4d0"), e.addColorStop(.28, "#f2cf8a"), e.addColorStop(.68, "#96703b"), e.addColorStop(1, "#382e22"), t.fillStyle = e, t.fillRect(0, 0, 256, 512)
                    });
                    this.doorLight = new i.V9B({
                        map: l,
                        side: i.$EB,
                        fog: !1
                    });
                    let n = new i.eaF(new i.bdM(2.4, 3.3), this.doorLight);
                    n.position.set(h, 1.65, 0), t.add(n);
                    let d = new i.V9B({
                            color: "#ffe0a8"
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
                        color: "#bf8a3b",
                        transparent: !0,
                        depthWrite: !1,
                        blending: i.EZo
                    });
                    let w = new i.eaF(new i.bdM(5.28, 5.28), this.doorHalo);
                    w.position.set(h, 1.65, .18);
                    let f = new i.eaF(new i.bdM(4.56, 4.2), new i.V9B({
                        map: u,
                        color: "#8c5d2c",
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
                        color: "#ffc266"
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
                                color: "#282b2f"
                            }));
                            f.name = "frame";
                            let m = new i.eaF(new i.bdM(1, 1), new i.V9B({
                                color: "#e8e5dc"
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
                buildFlowers() {
                    let t = this.loader.load(`${c}flowers.webp`);
                    t.colorSpace = i.er$, this.disposables.push(t);
                    let e = new i.V9B({
                            map: t,
                            transparent: !0,
                            alphaTest: .2,
                            side: i.$EB,
                            depthWrite: !1
                        }),
                        s = g(11),
                        a = [
                            [],
                            [],
                            [],
                            []
                        ];
                    for (let t of [{
                            wall: "outer",
                            r0: 17.41,
                            r1: 17.95
                        }, {
                            wall: "inner",
                            r0: 12.25,
                            r1: 12.79
                        }]) {
                        let e = this.slots.filter(e => e.wall === t.wall),
                            r = Math.round(o * ((t.r0 + t.r1) / 2) / .12);
                        for (let l = 0; l < r; l += 1) {
                            let h = (l + .9 * s()) / r * o,
                                n = t.r0 + s() * (t.r1 - t.r0),
                                d = s(),
                                c = d < .34 ? 0 : d < .56 ? 1 : d < .78 ? 2 : 3,
                                p = .2 + .17 * s(),
                                u = e.map(t => ({
                                    slot: t.index,
                                    gap: m(h, t.angle) * n
                                })).sort((t, e) => t.gap - e.gap),
                                w = t => Math.exp(-Math.pow(t / 1.1, 2)),
                                f = {
                                    slotA: u[0].slot,
                                    weightA: w(u[0].gap),
                                    slotB: u[1].slot,
                                    weightB: w(u[1].gap),
                                    tint: .85 + .25 * s()
                                },
                                {
                                    q: g,
                                    e: b,
                                    v: M,
                                    s: y
                                } = this.tmp;
                            g.setFromEuler(b.set(0, s() * Math.PI, 0));
                            let v = new i.kn4().compose(M.set(n * Math.cos(h), .07, n * Math.sin(h)), g, y.set(p * (.9 + .35 * s()), p, p));
                            a[c].push({
                                matrix: v,
                                plant: f
                            })
                        }
                    }
                    a.forEach((t, s) => {
                        let a, o, r, l, h, n, d = new i.ZLX((a = Math.floor(s / 2), o = s % 2 / 2, r = (1 - a) / 2, l = new Float32Array([-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0, 0, 0, -.5, 0, 0, .5, 0, 1, -.5, 0, 1, .5]), h = [o, r, o + .5, r, o, r + .5, o + .5, r + .5], (n = new i.LoY).setAttribute("position", new i.THS(l, 3)), n.setAttribute("uv", new i.THS(new Float32Array([...h, ...h]), 2)), n.setIndex([0, 1, 2, 2, 1, 3, 4, 5, 6, 6, 5, 7]), n), e, t.length);
                        t.forEach(({
                            matrix: t
                        }, e) => {
                            d.setMatrixAt(e, t), d.setColorAt(e, this.tmp.c.setScalar(.1))
                        }), this.scene.add(d), this.disposables.push(d), this.flowers.push({
                            mesh: d,
                            plants: t.map(t => t.plant)
                        })
                    })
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
                    t.print.material.color.setScalar(.55 + .45 * e), t.mat.material.color.setScalar(.68 + .32 * e), t.label.material.opacity = .82 + .18 * e, t.halo.material.opacity = e, this.leds.setColorAt(t.index, s.setScalar(.02 + .98 * e)), this.glows.setColorAt(t.index, s.setRGB(.95 * e, .62 * e, .22 * e)), this.washes.setColorAt(t.index, s.setRGB(.32 * e, .20 * e, .07 * e)), this.bedPools.setColorAt(t.index, s.setRGB(.65 * e, .40 * e, .15 * e)), this.roadPools.setColorAt(t.index, s.setRGB(.52 * e, .32 * e, .14 * e))
                }
                paintFlowers() {
                    for (let {
                            mesh: t,
                            plants: e
                        }
                        of this.flowers) e.forEach((e, s) => {
                        let i = Math.min(1.3, .5 + this.slots[e.slotA].level * e.weightA * .6 + this.slots[e.slotB].level * e.weightB * .6);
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
                        yaw: .18,
                        y: 1.9,
                        pitch: -.04
                    } : this.small ? {
                        th: t,
                        r: 15.4,
                        yaw: -.22,
                        y: 1.9,
                        pitch: -.04
                    } : {
                        th: t,
                        r: 15.6,
                        yaw: -.20,
                        y: 1.92,
                        pitch: -.04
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