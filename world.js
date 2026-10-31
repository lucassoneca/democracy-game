/**
 * DESPACHA, BRASÍLIA! - Mundo 3D Humanizado (Estética "Cozy Toy / Overcooked!")
 * Inclui Quiosques de Café/Água de Coco (Turbo de Velocidade), Carimbos Animados nas Bancadas,
 * Cidadãos Interativos na Praça, Ipês Floridos e Personagens Chibi.
 */

class BrasiliaWorld {
  constructor(scene) {
    this.scene = scene;
    this.colliders = [];
    this.stations = {};
    this.boostPads = [];
    this.npcs = [];
    this.wanderingCitizens = [];
    this.clouds = [];
    this.pigeons = [];
    this.particles = [];
    this.dustPuffs = [];
    this.flagMesh = null;
    this.flagGeoOrig = null;
    this.demandOrbGroup = null;
    this.waterMeshes = [];

    this.materials = this.createMaterials();
    this.buildLighting();
    this.buildFloorAndPlaza();
    this.buildCongressoNacional();
    this.buildPalacioDoPlanalto();
    this.buildSTF();
    this.buildCenterMonuments();
    this.buildLocalMailboxStation();
    this.buildBoostKiosks();
    this.buildTreesAndCozyProps();
    this.buildWanderingCitizens();
  }

  createMaterials() {
    return {
      whiteConcrete: new THREE.MeshStandardMaterial({ color: 0xfffdf9, roughness: 0.4, metalness: 0.02 }),
      warmConcrete: new THREE.MeshStandardMaterial({ color: 0xf5f0e6, roughness: 0.5, metalness: 0.02 }),
      plazaFloor: new THREE.MeshStandardMaterial({ color: 0xfaf3e3, roughness: 0.7, metalness: 0.0 }),
      grass: new THREE.MeshStandardMaterial({ color: 0x52c45a, roughness: 0.8 }),
      grassDark: new THREE.MeshStandardMaterial({ color: 0x3da646, roughness: 0.85 }),
      water: new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.88 }),
      glassTower: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.2, metalness: 0.45 }),
      senadoAccent: new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.32 }),
      camaraAccent: new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.32 }),
      planaltoAccent: new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.32 }),
      stfAccent: new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.32 }),
      localAccent: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.28 }),
      redCarpet: new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.55 }),
      bronze: new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.35, metalness: 0.65 }),
      graniteStatue: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.38, metalness: 0.08 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.45, emissive: 0x92400e, emissiveIntensity: 0.18 }),
      woodDesk: new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6 }),
      woodLight: new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 }),
      woodTrunk: new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 }),
      palmLeaf: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55, side: THREE.DoubleSide }),
      ipeYellow: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.6 }),
      ipePink: new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.6 }),
      ipePurple: new THREE.MeshStandardMaterial({ color: 0xc084fc, roughness: 0.6 }),
      blushPink: new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.65 }),
      cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }),
      dust: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }),
      boostGlow: new THREE.MeshBasicMaterial({ color: 0x34d399, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    };
  }

  buildLighting() {
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0xfde68a, 0.82);
    hemiLight.position.set(0, 65, 0);
    this.scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfff7ed, 1.18);
    dirLight.position.set(32, 56, 34);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 5;
    dirLight.shadow.camera.far = 150;
    const d = 56;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.bias = -0.0005;
    this.scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xfef08a, 0.28);
    fillLight.position.set(-30, 25, -20);
    this.scene.add(fillLight);
  }

  createNiemeyerColumn(scale = 1) {
    const group = new THREE.Group();
    const shape = new THREE.Shape();
    shape.moveTo(-0.16 * scale, 0);
    shape.quadraticCurveTo(-0.88 * scale, 2.2 * scale, -0.36 * scale, 4.5 * scale);
    shape.lineTo(0.36 * scale, 4.5 * scale);
    shape.quadraticCurveTo(0.88 * scale, 2.2 * scale, 0.16 * scale, 0);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      steps: 1,
      depth: 0.3 * scale,
      bevelEnabled: true,
      bevelThickness: 0.07 * scale,
      bevelSize: 0.06 * scale,
      bevelSegments: 2
    });
    geo.center();
    const mesh = new THREE.Mesh(geo, this.materials.whiteConcrete);
    mesh.position.y = 2.25 * scale;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return group;
  }

  buildFloorAndPlaza() {
    const grassGeo = new THREE.PlaneGeometry(240, 240);
    const grassMesh = new THREE.Mesh(grassGeo, this.materials.grass);
    grassMesh.rotation.x = -Math.PI / 2;
    grassMesh.position.y = -0.16;
    grassMesh.receiveShadow = true;
    this.scene.add(grassMesh);

    for (let z = -90; z <= 90; z += 12) {
      const stripeGeo = new THREE.PlaneGeometry(240, 6);
      const stripe = new THREE.Mesh(stripeGeo, this.materials.grassDark);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(0, -0.15, z);
      stripe.receiveShadow = true;
      this.scene.add(stripe);
    }

    const woodBase = new THREE.Mesh(new THREE.BoxGeometry(96, 0.5, 78), this.materials.woodLight);
    woodBase.position.set(0, -0.28, -4);
    woodBase.receiveShadow = true;
    this.scene.add(woodBase);

    const plazaMesh = new THREE.Mesh(new THREE.BoxGeometry(92, 0.32, 74), this.materials.plazaFloor);
    plazaMesh.position.set(0, -0.12, -4);
    plazaMesh.receiveShadow = true;
    this.scene.add(plazaMesh);

    const createDottedPath = (x1, z1, x2, z2, colorHex) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const dist = Math.hypot(dx, dz);
      const steps = Math.floor(dist / 2.1);
      const tileMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.65 });

      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const px = x1 + dx * t;
        const pz = z1 + dz * t;
        const stepStone = new THREE.Mesh(
          new THREE.CylinderGeometry(0.75, 0.82, 0.08, 16),
          tileMat
        );
        stepStone.position.set(px, 0.04, pz);
        stepStone.receiveShadow = true;
        this.scene.add(stepStone);
      }
    };

    createDottedPath(0, 1.5, -22.5, -2, 0xa7f3d0);
    createDottedPath(0, 1.5, -11, -19.5, 0xc7d2fe);
    createDottedPath(0, 1.5, 11, -19.5, 0xbfdbfe);
    createDottedPath(0, 1.5, 22.5, -2, 0xe9d5ff);
    createDottedPath(0, 1.5, 0, 17.5, 0xfef08a);
  }

  // =========================================================================
  // 1. AO LESTE (FUNDO): CONGRESSO NACIONAL
  // =========================================================================
  buildCongressoNacional() {
    const group = new THREE.Group();
    group.position.set(0, 0, -34);

    const pool = new THREE.Mesh(new THREE.BoxGeometry(48, 0.25, 11), this.materials.water);
    pool.position.set(0, 0.05, 7.5);
    group.add(pool);
    this.waterMeshes.push(pool);

    const poolRim = new THREE.Mesh(new THREE.BoxGeometry(49.2, 0.38, 12.2), this.materials.whiteConcrete);
    poolRim.position.set(0, -0.05, 7.5);
    group.add(poolRim);

    const platform = new THREE.Mesh(new THREE.BoxGeometry(44, 3.2, 12), this.materials.whiteConcrete);
    platform.position.set(0, 1.8, 0);
    platform.castShadow = true;
    platform.receiveShadow = true;
    group.add(platform);

    const windowBand = new THREE.Mesh(new THREE.BoxGeometry(42, 1.1, 12.2), this.materials.glassTower);
    windowBand.position.set(0, 1.4, 0);
    group.add(windowBand);

    [-2.4, 2.4].forEach((tx) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(3.6, 22, 5.2), this.materials.whiteConcrete);
      tower.position.set(tx, 12.5, -2.2);
      tower.castShadow = true;
      tower.receiveShadow = true;
      group.add(tower);

      const glass = new THREE.Mesh(new THREE.BoxGeometry(3.15, 20.5, 5.35), this.materials.glassTower);
      glass.position.set(tx, 12.5, -2.2);
      group.add(glass);

      for (let y = 5; y <= 21; y += 2) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.2, 5.4), this.materials.whiteConcrete);
        bar.position.set(tx, y, -2.2);
        group.add(bar);
      }
    });

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 2.5), this.materials.whiteConcrete);
    bridge.position.set(0, 14.5, -2.2);
    bridge.castShadow = true;
    group.add(bridge);

    const senadoDome = new THREE.Mesh(
      new THREE.SphereGeometry(5.5, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.48),
      this.materials.whiteConcrete
    );
    senadoDome.scale.set(1, 0.6, 1);
    senadoDome.position.set(-12.5, 3.3, 0.3);
    senadoDome.castShadow = true;
    group.add(senadoDome);

    const senadoRing = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.25, 12, 32), this.materials.senadoAccent);
    senadoRing.rotation.x = Math.PI / 2;
    senadoRing.position.set(-12.5, 3.45, 0.3);
    group.add(senadoRing);

    const camaraOuter = new THREE.Mesh(
      new THREE.SphereGeometry(6.2, 32, 16, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48),
      this.materials.whiteConcrete
    );
    camaraOuter.scale.set(1, 0.62, 1);
    camaraOuter.position.set(12.5, 5.7, 0.3);
    camaraOuter.castShadow = true;
    group.add(camaraOuter);

    const camaraInner = new THREE.Mesh(new THREE.CylinderGeometry(5.9, 4.2, 1.2, 32), this.materials.camaraAccent);
    camaraInner.position.set(12.5, 5.1, 0.3);
    group.add(camaraInner);

    [-11, 11].forEach((rx, idx) => {
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.35, 11.5), this.materials.whiteConcrete);
      ramp.position.set(rx, 1.6, 7.5);
      ramp.rotation.x = 0.26;
      ramp.castShadow = true;
      group.add(ramp);

      const carpet = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.38, 11.4),
        idx === 0 ? this.materials.senadoAccent : this.materials.camaraAccent
      );
      carpet.position.set(rx, 1.62, 7.5);
      carpet.rotation.x = 0.26;
      group.add(carpet);
    });

    this.scene.add(group);

    for (let x = -22; x <= 22; x += 6) {
      this.colliders.push({ x, z: -29, radius: 5.5 });
    }

    this.createDeliveryStation({
      id: 'senado',
      x: -11,
      z: -20,
      color: 0x6366f1,
      npcConfig: {
        roleId: 'senado',
        suitColor: 0x4338ca,
        skinColor: 0xf1c27d,
        hairColor: 0xe2e8f0,
        hasGlasses: true,
        mustache: true,
        accessory: 'senado_folder',
        facingAngle: 0
      }
    });

    this.createDeliveryStation({
      id: 'camara',
      x: 11,
      z: -20,
      color: 0x3b82f6,
      npcConfig: {
        roleId: 'camara',
        suitColor: 0x2563eb,
        skinColor: 0xc68642,
        hairColor: 0x1e293b,
        hairBun: true,
        accessory: 'camara_tablet',
        facingAngle: 0
      }
    });
  }

  // =========================================================================
  // 2. AO NORTE (ESQUERDA): PALÁCIO DO PLANALTO
  // =========================================================================
  buildPalacioDoPlanalto() {
    const group = new THREE.Group();
    group.position.set(-37, 0, -2);
    group.rotation.y = Math.PI / 2;

    const pool = new THREE.Mesh(new THREE.BoxGeometry(28, 0.25, 9), this.materials.water);
    pool.position.set(0, 0.05, 5.5);
    group.add(pool);
    this.waterMeshes.push(pool);

    const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(25, 0.65, 13), this.materials.whiteConcrete);
    baseSlab.position.set(0, 0.8, -1);
    baseSlab.castShadow = true;
    group.add(baseSlab);

    const glassCore = new THREE.Mesh(new THREE.BoxGeometry(21.5, 4.3, 10.2), this.materials.glassTower);
    glassCore.position.set(0, 3.1, -1);
    glassCore.castShadow = true;
    group.add(glassCore);

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(25.5, 0.7, 13.5), this.materials.whiteConcrete);
    roofSlab.position.set(0, 5.4, -1);
    roofSlab.castShadow = true;
    group.add(roofSlab);

    for (let i = -10.5; i <= 10.5; i += 3.5) {
      const col = this.createNiemeyerColumn(1.15);
      col.position.set(i, 0.5, 5.1);
      col.rotation.y = Math.PI / 2;
      group.add(col);
    }

    const rampUpper = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.35, 6.2), this.materials.whiteConcrete);
    rampUpper.position.set(3.5, 1.8, 6.8);
    rampUpper.rotation.x = 0.25;
    rampUpper.castShadow = true;
    group.add(rampUpper);

    const carpet = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.38, 6.1), this.materials.redCarpet);
    carpet.position.set(3.5, 1.82, 6.8);
    carpet.rotation.x = 0.25;
    group.add(carpet);

    const parlatorio = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.9, 1.5, 16), this.materials.whiteConcrete);
    parlatorio.position.set(-4.5, 1.8, 5.2);
    group.add(parlatorio);

    this.scene.add(group);

    for (let z = -14; z <= 10; z += 6) {
      this.colliders.push({ x: -34, z, radius: 6.0 });
    }

    this.createDeliveryStation({
      id: 'planalto',
      x: -23.5,
      z: -2,
      color: 0x10b981,
      npcConfig: {
        roleId: 'planalto',
        suitColor: 0x0f172a,
        skinColor: 0xe0ac69,
        hairColor: 0x475569,
        accessory: 'presidential_sash',
        facingAngle: Math.PI / 2
      }
    });
  }

  // =========================================================================
  // 3. AO SUL (DIREITA): SUPREMO TRIBUNAL FEDERAL (STF)
  // =========================================================================
  buildSTF() {
    const group = new THREE.Group();
    group.position.set(37, 0, -2);
    group.rotation.y = -Math.PI / 2;

    const pool = new THREE.Mesh(new THREE.BoxGeometry(24, 0.25, 8.5), this.materials.water);
    pool.position.set(0, 0.05, 5.2);
    group.add(pool);
    this.waterMeshes.push(pool);

    const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(22, 0.65, 12), this.materials.whiteConcrete);
    baseSlab.position.set(0, 0.8, -1);
    baseSlab.castShadow = true;
    group.add(baseSlab);

    const glassCore = new THREE.Mesh(new THREE.BoxGeometry(19, 4.1, 9.5), this.materials.glassTower);
    glassCore.position.set(0, 3.0, -1);
    glassCore.castShadow = true;
    group.add(glassCore);

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(22.5, 0.7, 12.5), this.materials.whiteConcrete);
    roofSlab.position.set(0, 5.2, -1);
    roofSlab.castShadow = true;
    group.add(roofSlab);

    for (let i = -9; i <= 9; i += 3.0) {
      const col = this.createNiemeyerColumn(1.1);
      col.position.set(i, 0.5, 4.8);
      col.rotation.y = Math.PI / 2;
      group.add(col);
    }

    const statueGroup = new THREE.Group();
    statueGroup.position.set(-5.2, 0, 7.6);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 2.2), this.materials.whiteConcrete);
    ped.position.y = 0.7;
    ped.castShadow = true;
    statueGroup.add(ped);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.68, 1.6, 12), this.materials.graniteStatue);
    torso.position.set(0, 2.1, -0.1);
    torso.castShadow = true;
    statueGroup.add(torso);

    const knees = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.9), this.materials.graniteStatue);
    knees.position.set(0, 1.75, 0.35);
    statueGroup.add(knees);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), this.materials.graniteStatue);
    head.position.set(0, 3.15, -0.05);
    statueGroup.add(head);

    const blindfold = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.15, 16), this.materials.stfAccent);
    blindfold.position.set(0, 3.18, -0.04);
    statueGroup.add(blindfold);

    const sword = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.18), this.materials.gold);
    sword.position.set(0, 2.25, 0.55);
    statueGroup.add(sword);
    group.add(statueGroup);

    this.scene.add(group);

    for (let z = -12; z <= 8; z += 6) {
      this.colliders.push({ x: 34, z, radius: 6.0 });
    }

    this.createDeliveryStation({
      id: 'stf',
      x: 23.5,
      z: -2,
      color: 0xa855f7,
      npcConfig: {
        roleId: 'stf',
        suitColor: 0x18181b,
        skinColor: 0x8d5524,
        hairColor: 0x09090b,
        hasGlasses: true,
        accessory: 'stf_toga_constitution',
        facingAngle: -Math.PI / 2
      }
    });
  }

  // =========================================================================
  // 4. NO CENTRO: POMBAL DE NIEMEYER, OS CANDANGOS E MASTRO DA BANDEIRA
  // =========================================================================
  buildCenterMonuments() {
    const pombalGroup = new THREE.Group();
    pombalGroup.position.set(0, 0, 0);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.4, 0.38, 32), this.materials.whiteConcrete);
    base.position.y = 0.19;
    base.receiveShadow = true;
    pombalGroup.add(base);

    const legGeo = new THREE.BoxGeometry(1.15, 6.2, 2.2);
    const legLeft = new THREE.Mesh(legGeo, this.materials.whiteConcrete);
    legLeft.position.set(-0.95, 3.1, -1.6);
    legLeft.rotation.z = -0.11;
    legLeft.castShadow = true;

    const legRight = new THREE.Mesh(legGeo, this.materials.whiteConcrete);
    legRight.position.set(0.95, 3.1, -1.6);
    legRight.rotation.z = 0.11;
    legRight.castShadow = true;

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.35, 2.3), this.materials.whiteConcrete);
    bridge.position.set(0, 3.8, -1.6);
    bridge.castShadow = true;
    pombalGroup.add(legLeft, legRight, bridge);

    [
      { x: -1.2, y: 6.35, z: -1.5, rot: 0.4 },
      { x: 1.1, y: 6.35, z: -1.4, rot: -0.5 },
      { x: 0.0, y: 4.6, z: -0.7, rot: 0.1 },
      { x: -2.2, y: 0.55, z: 0.4, rot: 0.9 }
    ].forEach((p, idx) => {
      const pigeon = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), this.materials.whiteConcrete);
      body.scale.set(1.1, 0.9, 1.3);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), this.materials.whiteConcrete);
      head.position.set(0, 0.22, 0.22);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.18, 8), this.materials.gold);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.22, 0.4);
      pigeon.add(body, head, beak);
      pigeon.position.set(p.x, p.y, p.z);
      pigeon.rotation.y = p.rot;
      pombalGroup.add(pigeon);
      this.pigeons.push({ mesh: pigeon, baseY: p.y, phase: idx * 1.5 });
    });

    const matPad = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.14, 2.6),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 })
    );
    matPad.position.set(0, 0.22, 1.6);
    matPad.receiveShadow = true;
    pombalGroup.add(matPad);

    const innerPad = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.16, 2.1),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.5 })
    );
    innerPad.position.set(0, 0.23, 1.6);
    pombalGroup.add(innerPad);

    const ringGeo = new THREE.RingGeometry(2.1, 2.55, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
    const spawnRing = new THREE.Mesh(ringGeo, ringMat);
    spawnRing.rotation.x = -Math.PI / 2;
    spawnRing.position.set(0, 0.25, 1.6);
    pombalGroup.add(spawnRing);

    this.demandOrbGroup = new THREE.Group();
    this.demandOrbGroup.position.set(0, 1.9, 1.6);

    const boardMesh = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.38, 0.18), this.materials.woodLight);
    boardMesh.castShadow = true;
    const paperMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.12, 0.21), this.materials.whiteConcrete);
    const clipMesh = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.25), this.materials.gold);
    clipMesh.position.y = 0.58;
    const sealMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.24, 16), this.materials.planaltoAccent);
    sealMesh.rotation.x = Math.PI / 2;
    sealMesh.position.set(0.2, -0.25, 0);

    this.demandOrbGroup.add(boardMesh, paperMesh, clipMesh, sealMesh);
    pombalGroup.add(this.demandOrbGroup);
    this.scene.add(pombalGroup);

    this.colliders.push({ x: 0, z: -1.6, radius: 1.9 });

    this.stations.pombal = {
      id: 'pombal',
      x: 0,
      z: 1.6,
      radius: 4.3,
      ringMesh: spawnRing,
      labelPos: new THREE.Vector3(0, 6.5, -0.5)
    };

    // Os Candangos
    const candangosGroup = new THREE.Group();
    candangosGroup.position.set(-11, 0, 8);
    const candangoPed = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 2.2), this.materials.whiteConcrete);
    candangoPed.position.y = 0.9;
    candangoPed.castShadow = true;
    candangosGroup.add(candangoPed);

    [-0.65, 0.65].forEach((cx, i) => {
      const warrior = new THREE.Group();
      warrior.position.set(cx, 1.8, 0);
      const legGeo2 = new THREE.CylinderGeometry(0.11, 0.09, 2.2, 8);
      const leg1 = new THREE.Mesh(legGeo2, this.materials.bronze);
      leg1.position.set(-0.15, 1.1, 0);
      const leg2 = new THREE.Mesh(legGeo2, this.materials.bronze);
      leg2.position.set(0.15, 1.1, 0);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.18, 1.8, 8), this.materials.bronze);
      body.position.set(0, 2.9, 0);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), this.materials.bronze);
      head.position.set(0, 4.05, 0);
      const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 5.2, 6), this.materials.bronze);
      spear.position.set(i === 0 ? -0.38 : 0.38, 2.6, 0.15);
      warrior.add(leg1, leg2, body, head, spear);
      candangosGroup.add(warrior);
    });
    this.scene.add(candangosGroup);
    this.colliders.push({ x: -11, z: 8, radius: 2.1 });

    // Mastro da Bandeira Nacional
    const mastroGroup = new THREE.Group();
    mastroGroup.position.set(12, 0, 8);
    const mastroBase = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.3, 1.2, 16), this.materials.whiteConcrete);
    mastroBase.position.y = 0.6;
    mastroBase.castShadow = true;
    mastroGroup.add(mastroBase);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.68, 22, 12), this.materials.whiteConcrete);
    pole.position.y = 11;
    pole.castShadow = true;
    mastroGroup.add(pole);

    const flagTex = this.createBrazilianFlagTexture();
    const flagGeo = new THREE.PlaneGeometry(7.0, 4.8, 18, 10);
    const flagMat = new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide, roughness: 0.45 });
    this.flagMesh = new THREE.Mesh(flagGeo, flagMat);
    this.flagMesh.position.set(3.55, 19.5, 0);
    this.flagMesh.castShadow = true;
    this.flagGeoOrig = flagGeo.attributes.position.array.slice();
    mastroGroup.add(this.flagMesh);

    this.scene.add(mastroGroup);
    this.colliders.push({ x: 12, z: 8, radius: 2.0 });
  }

  createBrazilianFlagTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 358;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#009b3a';
    ctx.fillRect(0, 0, 512, 358);

    ctx.fillStyle = '#fedf00';
    ctx.beginPath();
    ctx.moveTo(256, 32);
    ctx.lineTo(472, 179);
    ctx.lineTo(256, 326);
    ctx.lineTo(40, 179);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#002776';
    ctx.beginPath();
    ctx.arc(256, 179, 92, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.arc(230, 265, 155, -Math.PI * 0.72, -Math.PI * 0.18);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    [[220, 200], [250, 215], [285, 195], [260, 235], [200, 225], [305, 220], [235, 145], [280, 175]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    return new THREE.CanvasTexture(canvas);
  }

  // =========================================================================
  // 5. CAIXA DE CORREIO MUNICIPAL / ESTADUAL
  // =========================================================================
  buildLocalMailboxStation() {
    const group = new THREE.Group();
    group.position.set(0, 0, 23.5);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.45, 5.4), this.materials.whiteConcrete);
    pad.position.set(0, 0.22, 0);
    pad.receiveShadow = true;
    group.add(pad);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.55, 4.6), this.materials.localAccent);
    roof.position.set(0, 4.3, -0.3);
    roof.castShadow = true;
    group.add(roof);

    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.25, 4.8), this.materials.camaraAccent);
    roofTrim.position.set(0, 4.0, -0.3);
    group.add(roofTrim);

    [-3.8, 3.8].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 4.0, 12), this.materials.whiteConcrete);
      post.position.set(px, 2.0, -1.5);
      post.castShadow = true;
      group.add(post);
    });

    const mailboxGroup = new THREE.Group();
    mailboxGroup.position.set(-2.3, 0.4, 0.2);
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.1, 12), this.materials.camaraAccent);
    stand.position.y = 0.55;
    const boxBody = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.55, 1.15), this.materials.localAccent);
    boxBody.position.y = 1.75;
    boxBody.castShadow = true;
    const boxTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 1.45, 16, 1, false, 0, Math.PI),
      this.materials.localAccent
    );
    boxTop.rotation.z = Math.PI / 2;
    boxTop.position.y = 2.52;
    boxTop.castShadow = true;
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.16, 0.12), this.materials.glassTower);
    slot.position.set(0, 2.15, 0.56);
    mailboxGroup.add(stand, boxBody, boxTop, slot);
    group.add(mailboxGroup);

    const miniCity = new THREE.Group();
    miniCity.position.set(2.3, 0.4, -0.3);
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.85, 0.95), this.materials.camaraAccent);
    b1.position.set(-0.5, 0.92, 0);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.35, 0.9), this.materials.planaltoAccent);
    b2.position.set(0.5, 0.67, 0.2);
    miniCity.add(b1, b2);
    group.add(miniCity);

    this.scene.add(group);
    this.colliders.push({ x: 0, z: 24.2, radius: 3.4 });

    this.createDeliveryStation({
      id: 'local',
      x: 0,
      z: 18.5,
      color: 0xeab308,
      npcConfig: {
        roleId: 'local',
        suitColor: 0x0284c7,
        skinColor: 0xd99b66,
        hairColor: 0x451a03,
        accessory: 'postal_cap_letter',
        facingAngle: Math.PI
      }
    });
  }

  // =========================================================================
  // 6. QUIOSQUES DE CAFÉ EXPRESSO & ÁGUA DE COCO (TURBO DE VELOCIDADE NA PRAÇA!)
  // =========================================================================
  buildBoostKiosks() {
    const kiosks = [
      { id: 'coffee', x: -13.5, z: -8.5, title: '☕ Café Expresso do Planalto', color: 0xf97316 },
      { id: 'coconut', x: 13.5, z: -8.5, title: '🥥 Água de Coco do Cerrado', color: 0x10b981 }
    ];

    kiosks.forEach((cfg) => {
      const group = new THREE.Group();
      group.position.set(cfg.x, 0, cfg.z);

      // Tapete de Turbo no chão
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.95, 24), this.materials.boostGlow);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.1;
      group.add(ring);

      // Carrinho simpático ao lado do tapete
      const cart = new THREE.Group();
      cart.position.set(0, 0, -1.9);
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 1.0), this.materials.woodLight);
      body.position.y = 0.65;
      body.castShadow = true;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 8), this.materials.whiteConcrete);
      pole.position.y = 1.6;
      const umbrella = new THREE.Mesh(
        new THREE.ConeGeometry(1.45, 0.75, 12),
        new THREE.MeshStandardMaterial({ color: cfg.color, roughness: 0.4 })
      );
      umbrella.position.y = 2.85;
      umbrella.castShadow = true;
      cart.add(body, pole, umbrella);
      group.add(cart);

      // Ícone 3D flutuante (Xícara / Coco) sobre o tapete de turbo
      const iconOrb = new THREE.Group();
      iconOrb.position.set(0, 1.25, 0);
      const cup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.28, 0.55, 14),
        new THREE.MeshStandardMaterial({ color: cfg.color, emissive: cfg.color, emissiveIntensity: 0.25 })
      );
      const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.06, 8, 16), this.materials.whiteConcrete);
      topRim.rotation.x = Math.PI / 2;
      topRim.position.y = 0.28;
      iconOrb.add(cup, topRim);
      group.add(iconOrb);

      this.scene.add(group);

      this.boostPads.push({
        id: cfg.id,
        title: cfg.title,
        x: cfg.x,
        z: cfg.z,
        radius: 2.2,
        cooldown: 0,
        iconOrb,
        ring
      });
    });
  }

  // =========================================================================
  // BANCADAS DE ATENDIMENTO COM CARIMBO ANIMADO + NPCs
  // =========================================================================
  createDeliveryStation({ id, x, z, color, npcConfig }) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    const matOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(2.85, 3.05, 0.16, 24),
      new THREE.MeshStandardMaterial({ color, roughness: 0.45 })
    );
    matOuter.position.y = 0.08;
    matOuter.receiveShadow = true;
    group.add(matOuter);

    const matInner = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.45, 0.18, 24),
      this.materials.whiteConcrete
    );
    matInner.position.y = 0.09;
    matInner.receiveShadow = true;
    group.add(matInner);

    const ringGeo = new THREE.RingGeometry(2.65, 3.15, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.19;
    group.add(ring);

    // Balcão Tátil de Despacho
    const deskGroup = new THREE.Group();
    const perpAngle = npcConfig.facingAngle + Math.PI / 2;
    const npcBackX = -Math.sin(npcConfig.facingAngle) * 1.45;
    const npcBackZ = -Math.cos(npcConfig.facingAngle) * 1.45;

    deskGroup.position.set(
      npcBackX + Math.sin(perpAngle) * 1.65,
      0.15,
      npcBackZ + Math.cos(perpAngle) * 1.65
    );
    deskGroup.rotation.y = npcConfig.facingAngle;

    const deskBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 0.95), this.materials.woodDesk);
    deskBody.position.y = 0.52;
    deskBody.castShadow = true;
    deskGroup.add(deskBody);

    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.18, 1.12), this.materials.whiteConcrete);
    deskTop.position.y = 1.1;
    deskTop.castShadow = true;
    deskGroup.add(deskTop);

    const bellBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.08, 12), this.materials.gold);
    bellBase.position.set(-0.35, 1.22, 0.1);
    const bellDome = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), this.materials.gold);
    bellDome.position.set(-0.35, 1.24, 0.1);

    // Carimbo Gigante Animável em grupo próprio!
    const stampGroup = new THREE.Group();
    stampGroup.position.set(0.32, 1.25, 0.05);
    const stampBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.42), new THREE.MeshStandardMaterial({ color }));
    const stampHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.38, 10), this.materials.woodLight);
    stampHandle.position.y = 0.2;
    const stampKnob = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshStandardMaterial({ color }));
    stampKnob.position.y = 0.42;
    stampGroup.add(stampBase, stampHandle, stampKnob);

    deskGroup.add(bellBase, bellDome, stampGroup);
    group.add(deskGroup);

    const npc = this.createCharacterMesh({
      suitColor: npcConfig.suitColor,
      skinColor: npcConfig.skinColor,
      hairColor: npcConfig.hairColor,
      hasGlasses: npcConfig.hasGlasses,
      mustache: npcConfig.mustache,
      hairBun: npcConfig.hairBun,
      accessory: npcConfig.accessory,
      isPlayer: false
    });

    npc.root.position.set(npcBackX, 0.15, npcBackZ);
    npc.root.rotation.y = npcConfig.facingAngle;
    group.add(npc.root);

    this.scene.add(group);

    const npcEntry = {
      ...npc,
      roleId: id,
      baseY: 0.15,
      defaultAngle: npcConfig.facingAngle,
      worldX: x + npcBackX,
      worldZ: z + npcBackZ,
      phase: Math.random() * Math.PI * 2,
      reactionTimer: 0,
      reactionType: null,
      stampGroup
    };
    this.npcs.push(npcEntry);

    this.stations[id] = {
      id,
      x,
      z,
      radius: 4.4,
      color,
      ringMesh: ring,
      npcEntry,
      labelPos: new THREE.Vector3(x + npcBackX, 4.9, z + npcBackZ)
    };
  }

  triggerNpcReaction(roleId, isSuccess) {
    const st = this.stations[roleId];
    if (st && st.npcEntry) {
      st.npcEntry.reactionTimer = 1.4;
      st.npcEntry.reactionType = isSuccess ? 'celebrate' : 'deny';
    }
  }

  // =========================================================================
  // PERSONAGENS CHIBI ESTILO "OVERCOOKED!"
  // =========================================================================
  createCharacterMesh({
    suitColor = 0x2563eb,
    skinColor = 0xf1c27d,
    hairColor = 0x1e293b,
    hasGlasses = false,
    mustache = false,
    hairBun = false,
    accessory = null,
    isPlayer = false,
    hasCitizenQuestIcon = false
  }) {
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const suitMat = new THREE.MeshStandardMaterial({ color: suitColor, roughness: 0.48 });
    const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.45 });
    const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.65 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25 });

    const createFoot = (offsetX) => {
      const footGroup = new THREE.Group();
      footGroup.position.set(offsetX, 0.32, 0);
      const legCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.55, 12), darkMat);
      const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), darkMat);
      shoe.scale.set(1.0, 0.65, 1.35);
      shoe.position.set(0, -0.22, 0.08);
      footGroup.add(legCyl, shoe);
      footGroup.castShadow = true;
      return footGroup;
    };

    const leftLeg = createFoot(-0.26);
    const rightLeg = createFoot(0.26);
    bodyGroup.add(leftLeg, rightLeg);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.64, 1.12, 18), suitMat);
    torso.position.y = 1.12;
    torso.castShadow = true;
    bodyGroup.add(torso);

    const hipGeo = new THREE.SphereGeometry(0.62, 16, 12);
    hipGeo.scale(1, 0.45, 0.95);
    const hip = new THREE.Mesh(hipGeo, suitMat);
    hip.position.y = 0.65;
    bodyGroup.add(hip);

    const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.15), whiteMat);
    shirt.position.set(0, 1.36, 0.48);
    bodyGroup.add(shirt);

    const tie = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.38, 4),
      isPlayer ? this.materials.gold : this.materials.redCarpet
    );
    tie.rotation.x = Math.PI;
    tie.rotation.y = Math.PI / 4;
    tie.position.set(0, 1.26, 0.56);
    bodyGroup.add(tie);

    const createArm = (isLeft) => {
      const armPivot = new THREE.Group();
      armPivot.position.set(isLeft ? -0.68 : 0.68, 1.42, 0);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.62, 12), suitMat);
      sleeve.position.y = -0.24;
      sleeve.castShadow = true;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 12), skinMat);
      hand.position.y = -0.58;
      hand.castShadow = true;
      armPivot.add(sleeve, hand);
      armPivot.rotation.z = isLeft ? 0.26 : -0.26;
      return armPivot;
    };

    const leftArm = createArm(true);
    const rightArm = createArm(false);
    bodyGroup.add(leftArm, rightArm);

    const headGroup = new THREE.Group();
    headGroup.position.y = 2.28;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.68, 24, 24), skinMat);
    head.scale.set(1.06, 0.98, 1.02);
    head.castShadow = true;
    headGroup.add(head);

    [-0.68, 0.68].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), skinMat);
      ear.position.set(ex, -0.02, 0);
      headGroup.add(ear);
    });

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), skinMat);
    nose.position.set(0, -0.02, 0.68);
    headGroup.add(nose);

    [-0.36, 0.36].forEach((bx) => {
      const blush = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), this.materials.blushPink);
      blush.position.set(bx, -0.1, 0.62);
      blush.rotation.y = bx < 0 ? -0.42 : 0.42;
      headGroup.add(blush);
    });

    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.032, 8, 16, Math.PI), darkMat);
    smile.rotation.x = Math.PI;
    smile.position.set(0, -0.18, 0.64);
    headGroup.add(smile);

    const makeEye = (ex) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(ex, 0.1, 0.59);
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 14), whiteMat);
      sclera.scale.set(1, 1.15, 0.65);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), darkMat);
      pupil.position.set(0, 0, 0.065);
      const shine = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), whiteMat);
      shine.position.set(0.032, 0.038, 0.13);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.055, 0.06), hairMat);
      brow.position.set(0, 0.21, 0.04);
      brow.rotation.z = ex < 0 ? 0.12 : -0.12;
      eyeGroup.add(sclera, pupil, shine, brow);
      return eyeGroup;
    };

    const leftEye = makeEye(-0.24);
    const rightEye = makeEye(0.24);
    headGroup.add(leftEye, rightEye);

    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.71, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.position.y = 0.04;
    hairCap.rotation.x = -0.18;
    headGroup.add(hairCap);

    const tuft1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), hairMat);
    tuft1.scale.set(1.3, 0.75, 1.0);
    tuft1.position.set(-0.15, 0.52, 0.42);
    const tuft2 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), hairMat);
    tuft2.position.set(0.2, 0.54, 0.38);
    headGroup.add(tuft1, tuft2);

    if (hairBun) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), hairMat);
      bun.position.set(0, 0.42, -0.58);
      headGroup.add(bun);
    }

    if (mustache) {
      const stacheL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), hairMat);
      stacheL.scale.set(1.5, 0.65, 0.8);
      stacheL.position.set(-0.1, -0.12, 0.66);
      stacheL.rotation.z = 0.25;
      const stacheR = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), hairMat);
      stacheR.scale.set(1.5, 0.65, 0.8);
      stacheR.position.set(0.1, -0.12, 0.66);
      stacheR.rotation.z = -0.25;
      headGroup.add(stacheL, stacheR);
    }

    if (hasGlasses) {
      [-0.24, 0.24].forEach((gx) => {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20), this.materials.gold);
        rim.position.set(gx, 0.1, 0.66);
        headGroup.add(rim);
      });
    }

    bodyGroup.add(headGroup);

    let carriedDocMesh = null;
    let questIconGroup = null;

    if (accessory === 'presidential_sash') {
      const sashGreen = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.1, 10, 24), this.materials.planaltoAccent);
      sashGreen.position.set(0, 1.15, 0.06);
      sashGreen.rotation.set(0.28, 0, 0.65);
      const sashYellow = new THREE.Mesh(new THREE.TorusGeometry(0.61, 0.055, 10, 24), this.materials.localAccent);
      sashYellow.position.set(0, 1.15, 0.08);
      sashYellow.rotation.set(0.28, 0, 0.65);
      bodyGroup.add(sashGreen, sashYellow);
    } else if (accessory === 'stf_toga_constitution') {
      const cape = new THREE.Mesh(new THREE.ConeGeometry(0.82, 1.35, 18, 1, true), darkMat);
      cape.position.y = 1.12;
      bodyGroup.add(cape);
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.58, 0.14), this.materials.planaltoAccent);
      book.position.set(0.68, 1.05, 0.38);
      book.rotation.y = -0.4;
      bodyGroup.add(book);
    } else if (accessory === 'camara_tablet') {
      const pl = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.6, 0.1), this.materials.camaraAccent);
      pl.position.set(0.68, 1.08, 0.38);
      bodyGroup.add(pl);
    } else if (accessory === 'senado_folder') {
      const folder = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.58, 0.12), this.materials.senadoAccent);
      folder.position.set(-0.68, 1.08, 0.38);
      bodyGroup.add(folder);
    } else if (accessory === 'postal_cap_letter') {
      const capTop = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), this.materials.localAccent);
      capTop.position.y = 0.14;
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.1, 0.5), this.materials.camaraAccent);
      visor.position.set(0, 0.32, 0.48);
      headGroup.add(capTop, visor);
    }

    if (hasCitizenQuestIcon) {
      // Ponto de exclamação dourado acima dos cidadãos na praça (permite pegar demanda direto com eles!)
      questIconGroup = new THREE.Group();
      questIconGroup.position.set(0, 3.6, 0);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.55, 10), this.materials.gold);
      bar.position.y = 0.25;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), this.materials.gold);
      dot.position.y = -0.18;
      questIconGroup.add(bar, dot);
      root.add(questIconGroup);
    }

    if (isPlayer) {
      const packMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 });
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.78, 0.42), packMat);
      pack.position.set(0, 1.18, -0.56);
      pack.castShadow = true;
      bodyGroup.add(pack);

      const capCrown = new THREE.Mesh(
        new THREE.SphereGeometry(0.73, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.48),
        packMat
      );
      capCrown.position.y = 0.12;
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.1, 0.52), packMat);
      visor.position.set(0, 0.3, 0.48);
      headGroup.add(capCrown, visor);

      carriedDocMesh = new THREE.Group();
      const trayBase = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.62, 0.12, 20), this.materials.woodLight);
      const docStack = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.22, 0.65), whiteMat);
      docStack.position.y = 0.14;
      const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.25, 0.18), this.materials.planaltoAccent);
      ribbon.position.y = 0.15;
      const seal = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), this.materials.gold);
      seal.position.set(0, 0.3, 0);

      carriedDocMesh.add(trayBase, docStack, ribbon, seal);
      carriedDocMesh.position.set(0, 1.18, 0.92);
      carriedDocMesh.visible = false;
      bodyGroup.add(carriedDocMesh);
    }

    return {
      root,
      bodyGroup,
      headGroup,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      leftEye,
      rightEye,
      carriedDocMesh,
      questIconGroup
    };
  }

  // =========================================================================
  // ÁRVORES DE IPÊ FLORIDAS DE BRASÍLIA, BANCOS E NUVENS
  // =========================================================================
  buildTreesAndCozyProps() {
    const ipeTrees = [
      { x: -34, z: 18, mat: this.materials.ipeYellow },
      { x: 34, z: 18, mat: this.materials.ipePink },
      { x: -36, z: -22, mat: this.materials.ipePurple },
      { x: 36, z: -22, mat: this.materials.ipeYellow },
      { x: -20, z: 25, mat: this.materials.ipePink },
      { x: 20, z: 25, mat: this.materials.ipeYellow },
      { x: -43, z: -12, mat: this.materials.ipeYellow },
      { x: 43, z: -12, mat: this.materials.ipePurple }
    ];

    ipeTrees.forEach(({ x, z, mat }) => {
      const tree = new THREE.Group();
      tree.position.set(x, 0, z);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 3.8, 10), this.materials.woodTrunk);
      trunk.position.y = 1.9;
      trunk.castShadow = true;
      tree.add(trunk);

      const puffs = [
        [0, 4.6, 0, 1.9],
        [-1.2, 4.0, 0.6, 1.4],
        [1.2, 4.1, 0.5, 1.45],
        [0.2, 4.1, -1.1, 1.5],
        [-0.6, 5.2, -0.4, 1.35]
      ];
      puffs.forEach(([px, py, pz, r]) => {
        const foliage = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), mat);
        foliage.position.set(px, py, pz);
        foliage.castShadow = true;
        tree.add(foliage);
      });

      const petals = new THREE.Mesh(new THREE.CircleGeometry(2.2, 16), mat);
      petals.rotation.x = -Math.PI / 2;
      petals.position.y = 0.05;
      tree.add(petals);

      this.scene.add(tree);
      this.colliders.push({ x, z, radius: 1.2 });
    });

    const benches = [
      { x: -8, z: 12, rot: 0.4 },
      { x: 8, z: 12, rot: -0.4 },
      { x: -16, z: -14, rot: 0.9 },
      { x: 16, z: -14, rot: -0.9 }
    ];

    benches.forEach(({ x, z, rot }) => {
      const bench = new THREE.Group();
      bench.position.set(x, 0, z);
      bench.rotation.y = rot;

      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.75), this.materials.woodLight);
      seat.position.y = 0.55;
      seat.castShadow = true;
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 0.14), this.materials.woodLight);
      back.position.set(0, 0.88, -0.32);
      back.castShadow = true;
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.55, 0.7), this.materials.bronze);
      legL.position.set(-0.95, 0.27, 0);
      const legR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.55, 0.7), this.materials.bronze);
      legR.position.set(0.95, 0.27, 0);

      bench.add(seat, back, legL, legR);
      this.scene.add(bench);
    });

    for (let i = 0; i < 12; i++) {
      const cloud = new THREE.Group();
      const puffs = 3 + Math.floor(Math.random() * 3);
      for (let p = 0; p < puffs; p++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(2.3 + Math.random() * 1.5, 12, 12),
          this.materials.cloud
        );
        puff.position.set(p * 2.1 - 2.0, Math.random() * 0.8, (Math.random() - 0.5) * 1.5);
        puff.scale.y = 0.68;
        cloud.add(puff);
      }
      cloud.position.set(
        (Math.random() - 0.5) * 150,
        28 + Math.random() * 12,
        -55 + (Math.random() - 0.5) * 70
      );
      this.scene.add(cloud);
      this.clouds.push({ mesh: cloud, speed: 0.65 + Math.random() * 0.85 });
    }
  }

  // =========================================================================
  // CIDADÃOS INTERATIVOS PASSEANDO PELA PRAÇA
  // =========================================================================
  buildWanderingCitizens() {
    const citizenConfigs = [
      {
        suitColor: 0xec4899,
        skinColor: 0xe0ac69,
        hairColor: 0x451a03,
        hairBun: true,
        waypoints: [
          { x: -16, z: 12 },
          { x: -6, z: 4 },
          { x: -16, z: 2 }
        ]
      },
      {
        suitColor: 0x14b8a6,
        skinColor: 0x8d5524,
        hairColor: 0x09090b,
        hasGlasses: true,
        waypoints: [
          { x: 16, z: 12 },
          { x: 6, z: 4 },
          { x: 16, z: 2 }
        ]
      },
      {
        suitColor: 0xf97316,
        skinColor: 0xf1c27d,
        hairColor: 0x78350f,
        waypoints: [
          { x: -7, z: -11 },
          { x: 7, z: -11 },
          { x: 0, z: -6 }
        ]
      }
    ];

    citizenConfigs.forEach((cfg, idx) => {
      const cit = this.createCharacterMesh({
        suitColor: cfg.suitColor,
        skinColor: cfg.skinColor,
        hairColor: cfg.hairColor,
        hairBun: cfg.hairBun,
        hasGlasses: cfg.hasGlasses,
        isPlayer: false,
        hasCitizenQuestIcon: true
      });

      const start = cfg.waypoints[0];
      cit.root.position.set(start.x, 0, start.z);
      cit.root.scale.set(0.86, 0.86, 0.86);
      this.scene.add(cit.root);

      this.wanderingCitizens.push({
        ...cit,
        waypoints: cfg.waypoints,
        currentWp: 1,
        walkCycle: idx * 2.0,
        pauseTimer: 0
      });
    });
  }

  spawnFootstepDust(x, z, count = 1, scaleBase = 0.26, colorHex = null) {
    for (let i = 0; i < count; i++) {
      const geo = new THREE.SphereGeometry(scaleBase * (0.8 + Math.random() * 0.4), 8, 8);
      const mat = colorHex
        ? new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85 })
        : this.materials.dust.clone();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        x + (Math.random() - 0.5) * 0.55,
        0.22 + Math.random() * 0.15,
        z + (Math.random() - 0.5) * 0.55
      );
      this.scene.add(mesh);
      this.dustPuffs.push({
        mesh,
        vy: 0.9 + Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.9,
        vz: (Math.random() - 0.5) * 0.9,
        life: 0.48,
        maxLife: 0.48
      });
    }
  }

  spawnCelebrationParticles(x, y, z) {
    const colors = [0x10b981, 0xfacc15, 0x3b82f6, 0xa855f7, 0xf43f5e, 0xffffff];
    for (let i = 0; i < 45; i++) {
      const geo = new THREE.SphereGeometry(0.22, 8, 8);
      const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length] });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y + 1.5, z);

      const angle = Math.random() * Math.PI * 2;
      const speed = 3.5 + Math.random() * 7;
      const vy = 5.5 + Math.random() * 7;

      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vx: Math.cos(angle) * speed,
        vy,
        vz: Math.sin(angle) * speed,
        life: 1.4
      });
    }
  }

  // =========================================================================
  // ATUALIZAÇÃO NO LOOP DE ANIMAÇÃO (60 FPS)
  // =========================================================================
  update(dt, elapsed, showQuestIndicators, playerPos = null, isCarryingDemand = false) {
    // 1. Bandeira do Brasil tremulando no mastro
    if (this.flagMesh && this.flagGeoOrig) {
      const posAttr = this.flagMesh.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const ox = this.flagGeoOrig[i * 3];
        const oy = this.flagGeoOrig[i * 3 + 1];
        const factor = (ox + 3.5) / 7.0;
        posAttr.setZ(i, Math.sin(ox * 1.2 - elapsed * 5.2 + oy * 0.5) * 0.45 * factor);
      }
      posAttr.needsUpdate = true;
    }

    // 2. Prancheta de Demanda no Pombal
    if (this.demandOrbGroup) {
      this.demandOrbGroup.visible = showQuestIndicators;
      if (showQuestIndicators) {
        this.demandOrbGroup.position.y = 1.95 + Math.sin(elapsed * 3.8) * 0.3;
        this.demandOrbGroup.rotation.y = elapsed * 2.0;
      }
    }

    // 3. Quiosques de Café / Água de Coco (Turbo Cidadão)
    this.boostPads.forEach((bp) => {
      if (bp.cooldown > 0) {
        bp.cooldown = Math.max(0, bp.cooldown - dt);
      }
      const isReady = bp.cooldown <= 0;
      bp.iconOrb.visible = isReady;
      bp.ring.visible = isReady;
      if (isReady) {
        bp.iconOrb.position.y = 1.25 + Math.sin(elapsed * 4.5) * 0.18;
        bp.iconOrb.rotation.y = elapsed * 2.5;
        const s = 1 + Math.sin(elapsed * 5) * 0.08;
        bp.ring.scale.set(s, s, 1);
      }
    });

    // 4. Anéis das estações pulsando
    Object.values(this.stations).forEach((st) => {
      if (st.ringMesh) {
        const pulse = 1 + Math.sin(elapsed * 3.6) * 0.06;
        st.ringMesh.scale.set(pulse, pulse, 1);
      }
    });

    // 5. NPCs Representantes Políticos + Carimbo da Bancada
    this.npcs.forEach((npc) => {
      const t = elapsed * 2.8 + npc.phase;

      if (npc.reactionTimer > 0) {
        npc.reactionTimer -= dt;

        // Animação do carimbo gigante batendo na bancada!
        if (npc.stampGroup) {
          const slam = Math.sin(npc.reactionTimer * 18) * 0.25;
          npc.stampGroup.position.y = 1.25 + Math.abs(slam);
        }

        if (npc.reactionType === 'celebrate') {
          npc.bodyGroup.position.y = Math.abs(Math.sin(elapsed * 14)) * 0.85;
          npc.root.rotation.y += dt * 10;
          npc.leftArm.rotation.z = 2.4;
          npc.rightArm.rotation.z = -2.4;
        } else {
          npc.headGroup.rotation.y = Math.sin(elapsed * 22) * 0.55;
          npc.bodyGroup.position.y = 0;
        }
      } else {
        if (npc.stampGroup) npc.stampGroup.position.y = 1.25;
        npc.headGroup.rotation.y *= 0.85;
        npc.leftArm.rotation.z = 0.26;
        npc.rightArm.rotation.z = -0.26;

        let distToPlayer = 999;
        if (playerPos) {
          distToPlayer = Math.hypot(playerPos.x - npc.worldX, playerPos.z - npc.worldZ);
        }

        if (isCarryingDemand && distToPlayer < 8.5 && playerPos) {
          const targetRot = Math.atan2(playerPos.x - npc.worldX, playerPos.z - npc.worldZ);
          let diff = targetRot - npc.root.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          npc.root.rotation.y += diff * Math.min(1, dt * 8);

          npc.bodyGroup.position.y = Math.abs(Math.sin(elapsed * 7.5)) * 0.22;
          npc.rightArm.rotation.z = -2.2 + Math.sin(elapsed * 12) * 0.35;
          npc.leftArm.rotation.x = Math.sin(elapsed * 7.5) * 0.25;
        } else {
          let diff = npc.defaultAngle - npc.root.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          npc.root.rotation.y += diff * Math.min(1, dt * 5);

          npc.bodyGroup.position.y = Math.abs(Math.sin(t)) * 0.09;
          npc.headGroup.rotation.z = Math.sin(t * 0.7) * 0.06;
          npc.rightArm.rotation.x = Math.sin(t * 1.2) * 0.2;
        }
      }

      const blink = Math.sin(elapsed * 1.6 + npc.phase) > 0.97 ? 0.12 : 1.0;
      npc.leftEye.scale.y = blink;
      npc.rightEye.scale.y = blink;
    });

    // 6. Cidadãos caminhando pela Praça dos Três Poderes
    this.wanderingCitizens.forEach((cit, idx) => {
      if (cit.questIconGroup) {
        cit.questIconGroup.visible = showQuestIndicators;
        cit.questIconGroup.position.y = 3.6 + Math.sin(elapsed * 5 + idx) * 0.2;
        cit.questIconGroup.rotation.y = elapsed * 2.5;
      }

      if (cit.pauseTimer > 0) {
        cit.pauseTimer -= dt;
        cit.leftLeg.rotation.x *= 0.85;
        cit.rightLeg.rotation.x *= 0.85;
        cit.bodyGroup.position.y = Math.abs(Math.sin(elapsed * 3)) * 0.05;
        return;
      }

      const wp = cit.waypoints[cit.currentWp];
      const dx = wp.x - cit.root.position.x;
      const dz = wp.z - cit.root.position.z;
      const dist = Math.hypot(dx, dz);

      if (dist < 0.4) {
        cit.currentWp = (cit.currentWp + 1) % cit.waypoints.length;
        cit.pauseTimer = 1.4 + Math.random() * 1.6;
      } else {
        const speed = 3.2;
        cit.root.position.x += (dx / dist) * speed * dt;
        cit.root.position.z += (dz / dist) * speed * dt;

        const targetAngle = Math.atan2(dx, dz);
        let diff = targetAngle - cit.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        cit.root.rotation.y += diff * Math.min(1, dt * 8);

        cit.walkCycle += dt * 9;
        const sw = Math.sin(cit.walkCycle);
        cit.leftLeg.rotation.x = sw * 0.5;
        cit.rightLeg.rotation.x = -sw * 0.5;
        cit.leftArm.rotation.x = -sw * 0.45;
        cit.rightArm.rotation.x = sw * 0.45;
        cit.bodyGroup.position.y = Math.abs(Math.sin(cit.walkCycle * 2)) * 0.12;
      }
    });

    // 7. Pombos no Pombal
    this.pigeons.forEach((pig) => {
      pig.mesh.position.y = pig.baseY + Math.abs(Math.sin(elapsed * 4.2 + pig.phase)) * 0.09;
      pig.mesh.rotation.x = Math.sin(elapsed * 5 + pig.phase) * 0.14;
    });

    // 8. Nuvens no céu
    this.clouds.forEach((c) => {
      c.mesh.position.x += c.speed * dt;
      if (c.mesh.position.x > 85) c.mesh.position.x = -85;
    });

    // 9. Nuvens de poeira nos pés
    for (let i = this.dustPuffs.length - 1; i >= 0; i--) {
      const d = this.dustPuffs[i];
      d.life -= dt;
      if (d.life <= 0) {
        this.scene.remove(d.mesh);
        d.mesh.geometry.dispose();
        d.mesh.material.dispose();
        this.dustPuffs.splice(i, 1);
      } else {
        const progress = 1 - d.life / d.maxLife;
        d.mesh.position.x += d.vx * dt;
        d.mesh.position.y += d.vy * dt;
        d.mesh.position.z += d.vz * dt;
        const scale = 1 + progress * 1.1;
        d.mesh.scale.setScalar(scale);
        d.mesh.material.opacity = (1 - progress) * 0.75;
      }
    }

    // 10. Partículas de celebração
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
      } else {
        p.vy -= 14 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.scale.setScalar(Math.max(0.01, p.life));
      }
    }
  }
}

window.BrasiliaWorld = BrasiliaWorld;
