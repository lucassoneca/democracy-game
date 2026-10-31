/**
 * DESPACHA, BRASÍLIA! - Motor Principal do Jogo (Versão Completa Estilo "Overcooked!")
 * Inclui:
 * 1. Demandas de Tramitação Multi-Etapas (Câmara -> Senado -> Planalto, etc.)
 * 2. Fila de 3 Comandas Simultâneas no Topo com Barra de Paciência (Teclas 1, 2, 3)
 * 3. Feedback Educativo em Tempo Real (Live Toast Não-Bloqueante) + Popups Flutuantes 3D
 * 4. Placas 3D Compactas à Distância e Expandidas de Perto
 * 5. Trilha Sonora Dinâmica Procedural (Acelera nos últimos 30s)
 * 6. Quiosques de Café Expresso / Água de Coco (Turbo de Velocidade) + Coleta com Cidadãos na Praça
 */

class DespachaBrasiliaGame {
  constructor() {
    this.container = document.getElementById('game-canvas-container');
    this.labelsContainer = document.getElementById('world-labels-container');
    this.popupsContainer = document.getElementById('floating-popups-container');
    this.ordersQueueBar = document.getElementById('orders-queue-bar');

    // Estado da Partida
    this.state = 'MENU'; // 'MENU' | 'PLAYING' | 'PAUSED_MODAL' | 'GAMEOVER'
    this.gameMode = 'career';
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.democraticBalance = 85;
    this.timeRemaining = 180;
    this.protocolCounter = 1;
    this.correctCount = 0;
    this.wrongCount = 0;

    // Fila de Comandas Estilo Overcooked (Até 3 simultâneas)
    this.demandDeck = [];
    this.activeOrders = [];
    this.maxOrders = 3;
    this.carriedOrderId = null;
    this.hintUsedForCurrent = false;

    // Toast de Feedback em Tempo Real (Não-Bloqueante)
    this.toastTimer = 0;
    this.toastMaxTimer = 7.0;

    // Controles, Dash, Turbo e Poeira
    this.keys = {};
    this.moveTarget = null;
    this.nearbyStationId = null;
    this.nearbyCitizen = null;
    this.cameraZoomMode = 0;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.speedBoostTimer = 0;
    this.dustSpawnAccum = 0;

    this.initThree();
    this.world = new window.BrasiliaWorld(this.scene);
    this.initPlayer();
    this.initWorldLabels();
    this.initControls();
    this.initUI();

    this.clock = new THREE.Clock();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  // =========================================================================
  // CONFIGURAÇÃO DO THREE.JS
  // =========================================================================
  initThree() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x60a5fa);
    this.scene.fog = new THREE.FogExp2(0xbae6fd, 0.005);

    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.5,
      260
    );
    this.camera.position.set(0, 22, 30);
    this.cameraLookTarget = new THREE.Vector3(0, 1.5, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);

    this.raycaster = new THREE.Raycaster();
    this.mouseNDC = new THREE.Vector2();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    window.addEventListener('resize', () => this.onWindowResize());
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // =========================================================================
  // JOGADOR CHIBI E BÚSSOLA 3D
  // =========================================================================
  initPlayer() {
    this.player = this.world.createCharacterMesh({
      suitColor: 0x059669,
      skinColor: 0xf1c27d,
      hairColor: 0x1e293b,
      isPlayer: true
    });
    this.player.root.position.set(0, 0, 7.5);
    this.player.root.rotation.y = Math.PI;
    this.scene.add(this.player.root);

    this.playerWalkCycle = 0;

    this.compassGroup = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(0.95, 1.18, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.08;
    this.compassGroup.add(ringMesh);

    const arrowGeo = new THREE.ConeGeometry(0.36, 0.85, 4);
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    this.compassArrow = new THREE.Mesh(arrowGeo, arrowMat);
    this.compassArrow.rotation.x = Math.PI / 2;
    this.compassArrow.position.set(0, 0.16, 1.55);
    this.compassGroup.add(this.compassArrow);

    this.scene.add(this.compassGroup);

    const clickRingGeo = new THREE.RingGeometry(0.45, 0.72, 24);
    const clickRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88
    });
    this.clickMarker = new THREE.Mesh(clickRingGeo, clickRingMat);
    this.clickMarker.rotation.x = -Math.PI / 2;
    this.clickMarker.position.y = 0.09;
    this.clickMarker.visible = false;
    this.scene.add(this.clickMarker);
  }

  // =========================================================================
  // PLACAS FLUTUANTES 3D INTELIGENTES (COMPACTAS À DISTÂNCIA)
  // =========================================================================
  initWorldLabels() {
    this.labelElements = {};

    const configs = [
      {
        id: 'pombal',
        icon: '🕊️',
        title: 'Pombal',
        sub: 'Balcão Central de Comandas',
        action: '✋ [ESPAÇO / E] Pegar Comanda!',
        borderColor: '#f59e0b'
      },
      {
        id: 'planalto',
        icon: '🎖️',
        title: 'Palácio do Planalto',
        sub: 'Presidente e Ministros (Executivo)',
        action: '🔔 [ESPAÇO / E] Despachar Aqui!',
        borderColor: '#10b981'
      },
      {
        id: 'senado',
        icon: '⚖️',
        title: 'Senado Federal',
        sub: 'Senador (Casa dos Estados)',
        action: '🔔 [ESPAÇO / E] Despachar Aqui!',
        borderColor: '#6366f1'
      },
      {
        id: 'camara',
        icon: '🏛️',
        title: 'Câmara dos Deputados',
        sub: 'Deputado Federal (Casa do Povo)',
        action: '🔔 [ESPAÇO / E] Despachar Aqui!',
        borderColor: '#3b82f6'
      },
      {
        id: 'stf',
        icon: '📜',
        title: 'STF (Supremo)',
        sub: 'Ministro do STF (Judiciário)',
        action: '🔔 [ESPAÇO / E] Despachar Aqui!',
        borderColor: '#a855f7'
      },
      {
        id: 'local',
        icon: '📮',
        title: 'Correio Local',
        sub: 'Prefeito, Vereador e Governador',
        action: '🔔 [ESPAÇO / E] Enviar p/ Cidade!',
        borderColor: '#eab308'
      }
    ];

    configs.forEach((cfg) => {
      const el = document.createElement('div');
      el.className = 'world-label compact';
      el.style.borderColor = cfg.borderColor;
      el.innerHTML = `
        <div>
          <span class="label-icon">${cfg.icon}</span>
          <span class="label-title">${cfg.title}</span>
        </div>
        <span class="label-sub">${cfg.sub}</span>
        <span class="label-action">${cfg.action}</span>
      `;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.state !== 'PLAYING') return;
        window.soundFX.playClick();
        const st = this.world.stations[cfg.id];
        if (st) {
          if (this.nearbyStationId === cfg.id) {
            this.triggerInteraction();
          } else {
            this.moveTarget = { x: st.x, z: st.z, autoInteractStation: cfg.id };
            this.clickMarker.position.set(st.x, 0.09, st.z);
            this.clickMarker.visible = true;
          }
        }
      });

      this.labelsContainer.appendChild(el);
      this.labelElements[cfg.id] = el;
    });
  }

  updateWorldLabels() {
    const widthHalf = window.innerWidth / 2;
    const heightHalf = window.innerHeight / 2;
    const carriedOrder = this.getCarriedOrder();

    Object.keys(this.labelElements).forEach((id) => {
      const st = this.world.stations[id];
      const el = this.labelElements[id];
      if (!st || !el) return;

      const pos = st.labelPos.clone();
      pos.project(this.camera);

      if (pos.z > 1) {
        el.style.display = 'none';
        return;
      }

      const x = pos.x * widthHalf + widthHalf;
      const y = -(pos.y * heightHalf) + heightHalf;

      el.style.display = 'block';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;

      const distToPlayer = Math.hypot(
        this.player.root.position.x - st.x,
        this.player.root.position.z - st.z
      );

      const canUse =
        this.nearbyStationId === id &&
        ((id === 'pombal' && !carriedOrder && this.activeOrders.length > 0) ||
          (id !== 'pombal' && carriedOrder));

      // Modo compacto quando distante (> 11.5m) para não poluir a tela nem sobrepor o Congresso!
      el.classList.toggle('compact', distToPlayer > 11.5 && !canUse);
      el.classList.toggle('in-range', Boolean(canUse));
    });
  }

  // =========================================================================
  // POPUPS FLUTUANTES DE PONTOS / TURBO SOBRE O JOGADOR
  // =========================================================================
  spawnFloatingPopup(text, worldPos, bgColor = '#fef08a', textColor = '#0f172a') {
    const pos = worldPos.clone();
    pos.y += 3.2;
    pos.project(this.camera);

    const x = (pos.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-(pos.y * 0.5) + 0.5) * window.innerHeight;

    const div = document.createElement('div');
    div.className = 'floating-popup';
    div.style.left = `${x}px`;
    div.style.top = `${y}px`;
    div.style.background = bgColor;
    div.style.color = textColor;
    div.textContent = text;

    this.popupsContainer.appendChild(div);
    setTimeout(() => {
      if (div.parentNode) div.parentNode.removeChild(div);
    }, 1500);
  }

  // =========================================================================
  // CONTROLES (WASD/SETAS + DASH + ATALHOS 1, 2, 3 DE COMANDAS + CLIQUE)
  // =========================================================================
  initControls() {
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      const wasDown = this.keys[code];
      this.keys[code] = true;

      if ((code === 'ShiftLeft' || code === 'ShiftRight') && !wasDown && this.state === 'PLAYING') {
        this.triggerDash();
      }

      if (code === 'Space' || code === 'KeyE') {
        if (this.state === 'PLAYING') {
          e.preventDefault();
          this.triggerInteraction();
        }
      } else if (code === 'Digit1' && this.state === 'PLAYING') {
        this.selectOrderByIndex(0);
      } else if (code === 'Digit2' && this.state === 'PLAYING') {
        this.selectOrderByIndex(1);
      } else if (code === 'Digit3' && this.state === 'PLAYING') {
        this.selectOrderByIndex(2);
      } else if (code === 'KeyH' && this.state === 'PLAYING') {
        this.toggleHint();
      } else if (code === 'KeyG') {
        if (this.state === 'PLAYING' || this.state === 'PAUSED_MODAL') {
          this.toggleGuideModal();
        }
      } else if (code === 'KeyC' && this.state === 'PLAYING') {
        this.toggleCameraMode();
      } else if (code === 'KeyM') {
        this.toggleMute();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    this.renderer.domElement.addEventListener('pointerdown', (e) => {
      if (this.state !== 'PLAYING') return;

      this.mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;

      this.raycaster.setFromCamera(this.mouseNDC, this.camera);
      const hitPoint = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.groundPlane, hitPoint)) {
        const targetX = Math.max(-42, Math.min(42, hitPoint.x));
        const targetZ = Math.max(-28, Math.min(27, hitPoint.z));

        let clickedStation = null;
        Object.values(this.world.stations).forEach((st) => {
          if (Math.hypot(targetX - st.x, targetZ - st.z) <= st.radius) {
            clickedStation = st.id;
          }
        });

        this.moveTarget = {
          x: clickedStation ? this.world.stations[clickedStation].x : targetX,
          z: clickedStation ? this.world.stations[clickedStation].z : targetZ,
          autoInteractStation: clickedStation
        };

        this.clickMarker.position.set(this.moveTarget.x, 0.09, this.moveTarget.z);
        this.clickMarker.visible = true;
      }
    });
  }

  triggerDash() {
    if (this.dashCooldown > 0) return;
    this.dashTimer = 0.24;
    this.dashCooldown = 0.55;
    window.soundFX.playDash();
    this.world.spawnFootstepDust(
      this.player.root.position.x,
      this.player.root.position.z,
      6,
      0.38
    );
  }

  // =========================================================================
  // INTERFACE E MODAIS
  // =========================================================================
  initUI() {
    this.populateEncyclopedia();

    document.querySelectorAll('.mode-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        window.soundFX.playClick();
        document.querySelectorAll('.mode-option').forEach((o) => o.classList.remove('active'));
        opt.classList.add('active');
        this.gameMode = opt.dataset.mode;
      });
    });

    document.getElementById('btn-start-game').addEventListener('click', () => {
      window.soundFX.playClick();
      this.startNewGame();
    });

    document.getElementById('btn-open-guide-start').addEventListener('click', () => {
      window.soundFX.playClick();
      this.openGuideModal();
    });
    document.getElementById('btn-hud-guide').addEventListener('click', () => {
      window.soundFX.playClick();
      this.toggleGuideModal();
    });
    document.getElementById('btn-close-guide').addEventListener('click', () => {
      window.soundFX.playClick();
      this.closeGuideModal();
    });

    document.getElementById('btn-hud-camera').addEventListener('click', () => {
      window.soundFX.playClick();
      this.toggleCameraMode();
    });
    document.getElementById('btn-hud-sound').addEventListener('click', () => {
      this.toggleMute();
    });

    document.getElementById('btn-demand-hint').addEventListener('click', () => {
      this.toggleHint();
    });
    document.getElementById('btn-demand-interact').addEventListener('click', () => {
      this.triggerInteraction();
    });

    document.getElementById('btn-close-toast').addEventListener('click', () => {
      this.hideLiveFeedbackToast();
    });

    document.getElementById('btn-restart-game').addEventListener('click', () => {
      window.soundFX.playClick();
      document.getElementById('gameover-modal').classList.add('hidden');
      this.startNewGame();
    });
    document.getElementById('btn-gameover-guide').addEventListener('click', () => {
      window.soundFX.playClick();
      this.openGuideModal();
    });
  }

  populateEncyclopedia() {
    const grid = document.getElementById('roles-cards-grid');
    grid.innerHTML = '';

    Object.values(window.GAME_DATA.roles).forEach((role) => {
      const card = document.createElement('div');
      card.className = 'role-card';
      card.style.borderTop = `5px solid ${role.color}`;

      const respItems = role.responsibilities.map((r) => `<li>${r}</li>`).join('');

      card.innerHTML = `
        <div class="role-card-top">
          <div class="role-card-icon" style="background: ${role.color}25; border: 2px solid ${role.color}">
            ${role.icon}
          </div>
          <div>
            <div class="role-card-power">${role.power}</div>
            <div class="role-card-title">${role.name}</div>
            <div class="role-card-building">📍 ${role.building}</div>
          </div>
        </div>
        <p class="role-card-summary">${role.summary}</p>
        <ul class="role-card-list">${respItems}</ul>
        <div class="role-card-not">
          <strong>⚠️ O que NÃO faz:</strong> ${role.notResponsible}
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // =========================================================================
  // SISTEMA DE FILA DE COMANDAS E TRAMITAÇÃO MULTI-ETAPAS
  // =========================================================================
  startNewGame() {
    document.getElementById('start-modal').classList.add('hidden');
    document.getElementById('guide-modal').classList.add('hidden');
    document.getElementById('gameover-modal').classList.add('hidden');
    this.hideLiveFeedbackToast();

    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.democraticBalance = 85;
    this.timeRemaining = 180;
    this.protocolCounter = 1;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.activeOrders = [];
    this.carriedOrderId = null;
    this.hintUsedForCurrent = false;
    this.speedBoostTimer = 0;
    this.moveTarget = null;
    this.clickMarker.visible = false;

    this.player.root.position.set(0, 0, 7.0);
    this.player.root.rotation.y = Math.PI;
    this.player.carriedDocMesh.visible = false;

    this.refillDemandDeck();
    for (let i = 0; i < this.maxOrders; i++) {
      this.spawnOrderIntoQueue();
    }

    window.soundFX.startMusic();
    this.state = 'PLAYING';
    this.updateHUD();
    this.renderOrdersQueue();
    this.updateDemandCardUI();
  }

  refillDemandDeck() {
    const copy = [...window.GAME_DATA.demands];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    this.demandDeck = copy;
  }

  drawNextDemand() {
    if (this.demandDeck.length === 0) {
      this.refillDemandDeck();
    }
    return this.demandDeck.pop();
  }

  spawnOrderIntoQueue() {
    if (this.activeOrders.length >= this.maxOrders) return;
    const demand = this.drawNextDemand();
    const totalSteps = demand.isMultiStep && demand.steps ? demand.steps.length : 1;
    const maxPatience = totalSteps > 1 ? 115 : 85;

    const newOrder = {
      orderId: `ord_${this.protocolCounter++}`,
      number: this.protocolCounter - 1,
      demand,
      stepIndex: 0,
      totalSteps,
      patience: maxPatience,
      maxPatience
    };
    this.activeOrders.push(newOrder);
  }

  getCarriedOrder() {
    if (!this.carriedOrderId) return null;
    return this.activeOrders.find((o) => o.orderId === this.carriedOrderId) || null;
  }

  getOrderCurrentTarget(order) {
    if (!order) return null;
    if (order.demand.isMultiStep && order.demand.steps) {
      return order.demand.steps[order.stepIndex].target;
    }
    return order.demand.target;
  }

  getOrderCurrentTitle(order) {
    if (!order) return '';
    if (order.demand.isMultiStep && order.demand.steps) {
      return `${order.demand.title} — ${order.demand.steps[order.stepIndex].stepTitle}`;
    }
    return order.demand.title;
  }

  getOrderCurrentDesc(order) {
    if (!order) return '';
    if (order.demand.isMultiStep && order.demand.steps) {
      return order.demand.steps[order.stepIndex].stepDesc;
    }
    return order.demand.description;
  }

  getOrderCurrentHint(order) {
    if (!order) return '';
    if (order.demand.isMultiStep && order.demand.steps) {
      return order.demand.steps[order.stepIndex].hint;
    }
    return order.demand.hint;
  }

  selectOrderByIndex(idx) {
    if (idx < 0 || idx >= this.activeOrders.length) return;
    const targetOrder = this.activeOrders[idx];
    if (this.carriedOrderId === targetOrder.orderId) return;

    this.carriedOrderId = targetOrder.orderId;
    this.hintUsedForCurrent = false;
    this.player.carriedDocMesh.visible = true;
    window.soundFX.playPickup();
    this.world.spawnFootstepDust(this.player.root.position.x, this.player.root.position.z, 4, 0.28);
    this.renderOrdersQueue();
    this.updateDemandCardUI();
  }

  pickupFirstAvailableOrder() {
    if (this.activeOrders.length === 0) {
      this.spawnOrderIntoQueue();
    }
    this.selectOrderByIndex(0);
  }

  renderOrdersQueue() {
    this.ordersQueueBar.innerHTML = '';

    this.activeOrders.forEach((order, idx) => {
      const isSelected = order.orderId === this.carriedOrderId;
      const pct = Math.max(0, Math.min(100, (order.patience / order.maxPatience) * 100));
      let barColor = '#10b981';
      if (pct < 30) barColor = '#ef4444';
      else if (pct < 60) barColor = '#f59e0b';

      const stepBadgeText =
        order.totalSteps > 1
          ? `🔥 Etapa ${order.stepIndex + 1}/${order.totalSteps}`
          : '⚡ Direta (1/1)';

      const ticket = document.createElement('div');
      ticket.className = `order-ticket ${isSelected ? 'selected' : ''}`;
      ticket.innerHTML = `
        <div class="ticket-top-row">
          <span class="ticket-key">[${idx + 1}] #${String(order.number).padStart(2, '0')}</span>
          <span class="ticket-step-badge ${order.totalSteps > 1 ? 'multi' : ''}">${stepBadgeText}</span>
        </div>
        <div class="ticket-title">${order.demand.title}</div>
        <div class="ticket-patience-bg">
          <div class="ticket-patience-fill" style="width:${pct}%; background:${barColor};"></div>
        </div>
      `;

      ticket.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.state !== 'PLAYING') return;
        this.selectOrderByIndex(idx);
      });

      this.ordersQueueBar.appendChild(ticket);
    });
  }

  updateOrdersPatience(dt) {
    if (this.gameMode !== 'career') return;

    let queueChanged = false;
    for (let i = this.activeOrders.length - 1; i >= 0; i--) {
      const ord = this.activeOrders[i];
      ord.patience -= dt;
      if (ord.patience <= 0) {
        // Comanda expirou!
        const wasCarried = this.carriedOrderId === ord.orderId;
        this.activeOrders.splice(i, 1);
        if (wasCarried) {
          this.carriedOrderId = null;
          this.player.carriedDocMesh.visible = false;
        }
        this.democraticBalance = Math.max(0, this.democraticBalance - 8);
        this.streak = 0;
        this.spawnOrderIntoQueue();
        queueChanged = true;

        this.showLiveFeedbackToast({
          type: 'error',
          icon: '⏰',
          stampText: 'PRAZO EXPIRADO ⌛',
          npcTitle: 'População Aguardando Solução',
          message: `A comanda <strong>"${ord.demand.title}"</strong> demorou demais para ser protocolada! Use as teclas <strong>[1] [2] [3]</strong> para alternar comandas prioritárias!`,
          rewardsHtml: `<span class="reward-chip" style="color:#fca5a5">⚖️ -8% Equilíbrio Democrático</span>`
        });
      }
    }

    if (queueChanged) {
      this.updateDemandCardUI();
    }
    this.renderOrdersQueue();
  }

  // =========================================================================
  // INTERAÇÃO E DESPACHO DE COMANDAS (COM SUPORTE A MULTI-ETAPAS!)
  // =========================================================================
  triggerInteraction() {
    if (this.state !== 'PLAYING') return;

    const carriedOrder = this.getCarriedOrder();

    // Caso 1: Sem comanda nas mãos -> pegar no Pombal ou com um Cidadão próximo
    if (!carriedOrder && this.activeOrders.length > 0) {
      if (this.nearbyStationId === 'pombal' || this.nearbyCitizen) {
        this.pickupFirstAvailableOrder();
        return;
      }
    }

    // Caso 2: Carregando comanda em uma das 5 bancadas políticas
    if (carriedOrder && this.nearbyStationId && this.nearbyStationId !== 'pombal') {
      this.deliverDemandToStation(this.nearbyStationId);
    }
  }

  deliverDemandToStation(stationId) {
    const order = this.getCarriedOrder();
    if (!order) return;

    const demand = order.demand;
    const expectedTarget = this.getOrderCurrentTarget(order);
    const station = this.world.stations[stationId];
    const roleInfo = window.GAME_DATA.roles[stationId];
    const isCorrect = expectedTarget === stationId;

    this.moveTarget = null;
    this.clickMarker.visible = false;

    this.world.triggerNpcReaction(stationId, isCorrect);
    window.soundFX.playVoiceMurmur(stationId);

    if (isCorrect) {
      // Verifica se é uma Etapa Intermediária de uma Tramitação Multi-Etapas!
      if (order.stepIndex + 1 < order.totalSteps) {
        const completedStepObj = demand.steps[order.stepIndex];
        order.stepIndex += 1;
        order.patience = Math.min(order.maxPatience, order.patience + 30);
        this.hintUsedForCurrent = false;

        const stepPoints = 85;
        this.score += stepPoints;
        window.soundFX.playStepComplete();
        this.world.spawnCelebrationParticles(station.x, 1.5, station.z);

        this.spawnFloatingPopup(
          `+${stepPoints} PTS! (ETAPA ${order.stepIndex}/${order.totalSteps}) ⏩`,
          this.player.root.position,
          '#60a5fa',
          '#0f172a'
        );

        this.showLiveFeedbackToast({
          type: 'step',
          icon: roleInfo.icon,
          stampText: `ETAPA ${order.stepIndex}/${order.totalSteps} CARIMBADA ⏩`,
          npcTitle: `${roleInfo.name} (${roleInfo.power})`,
          message: `<strong>"${completedStepObj.stepSuccess}"</strong><br/><span style="color:#fde047;">📋 Próxima etapa já está ativa na sua prancheta!</span>`,
          rewardsHtml: `
            <span class="reward-chip" style="color:#fde047">⭐ +${stepPoints} pts</span>
            <span class="reward-chip" style="color:#93c5fd">⏱️ +30s Paciência na Comanda</span>
          `
        });

        this.updateHUD();
        this.renderOrdersQueue();
        this.updateDemandCardUI();
        return;
      }

      // CONCLUIU A COMANDA INTEIRA!
      window.soundFX.playSuccess();
      this.world.spawnCelebrationParticles(station.x, 1.6, station.z);

      this.streak += 1;
      if (this.streak > this.bestStreak) this.bestStreak = this.streak;
      this.correctCount += 1;

      const basePoints = order.totalSteps > 1 ? 180 : 100;
      const streakBonus = (this.streak - 1) * 25;
      const gainedPoints = basePoints + streakBonus;
      this.score += gainedPoints;
      this.democraticBalance = Math.min(100, this.democraticBalance + 8);

      let timeBonusText = '';
      if (this.gameMode === 'career') {
        this.timeRemaining = Math.min(240, this.timeRemaining + 8);
        timeBonusText = `<span class="reward-chip" style="color:#60a5fa">⏱️ +8s Expediente</span>`;
      }

      this.spawnFloatingPopup(
        `+${gainedPoints} PTS! ⭐`,
        this.player.root.position,
        '#34d399',
        '#064e3b'
      );

      const finalMsg =
        order.totalSteps > 1 && demand.steps
          ? demand.steps[order.stepIndex].stepSuccess
          : demand.successSummary;

      this.showLiveFeedbackToast({
        type: 'success',
        icon: roleInfo.icon,
        stampText: 'PROTOCOLADO COM SUCESSO ✅',
        npcTitle: `${roleInfo.name} • ${roleInfo.power}`,
        message: `<strong>"${finalMsg}"</strong><br/><span style="font-size:0.82rem; color:#cbd5e1;">Comanda concluída: <em>${demand.title}</em></span>`,
        rewardsHtml: `
          <span class="reward-chip" style="color:#fde047">⭐ +${gainedPoints} pts</span>
          <span class="reward-chip" style="color:#34d399">⚖️ +8% Equilíbrio</span>
          ${this.streak > 1 ? `<span class="reward-chip" style="color:#fb923c">🔥 Combo x${this.streak}!</span>` : ''}
          ${timeBonusText}
        `
      });

      // Remover comanda concluída e repor fila
      const idx = this.activeOrders.findIndex((o) => o.orderId === order.orderId);
      if (idx !== -1) this.activeOrders.splice(idx, 1);
      this.carriedOrderId = null;
      this.player.carriedDocMesh.visible = false;
      this.spawnOrderIntoQueue();
    } else {
      // ERRO DIDÁTICO SEM SPOILER DA RESPOSTA!
      window.soundFX.playError();
      this.streak = 0;
      this.wrongCount += 1;
      this.democraticBalance = Math.max(0, this.democraticBalance - 12);

      const specificExplanation =
        (demand.wrongFeedback && demand.wrongFeedback[stationId]) ||
        roleInfo.wrongDeliveryGeneric;

      this.spawnFloatingPopup(
        'BALCÃO ERRADO! ↩️',
        this.player.root.position,
        '#fb923c',
        '#431407'
      );

      this.showLiveFeedbackToast({
        type: 'error',
        icon: roleInfo.icon,
        stampText: 'COMPETÊNCIA INCORRETA ↩️',
        npcTitle: `${roleInfo.name} • ${roleInfo.power}`,
        message: `<strong>"${specificExplanation}"</strong><br/><span style="font-size:0.82rem; color:#fde047;">🙌 A comanda segue nas suas mãos! Analise o que este cargo faz e tente outro balcão!</span>`,
        rewardsHtml: `
          <span class="reward-chip" style="color:#fca5a5">⚖️ -12% Equilíbrio Democrático</span>
          <span class="reward-chip" style="color:#cbd5e1">Combo reiniciado</span>
        `
      });

      if (this.democraticBalance <= 0) {
        this.endGame('Caos na Esplanada! O Equilíbrio Democrático chegou a 0%.');
        return;
      }
    }

    this.updateHUD();
    this.renderOrdersQueue();
    this.updateDemandCardUI();
  }

  // =========================================================================
  // BANNER DE FEEDBACK EM TEMPO REAL (LIVE TOAST NÃO-BLOQUEANTE)
  // =========================================================================
  showLiveFeedbackToast({ type, icon, stampText, npcTitle, message, rewardsHtml }) {
    const toast = document.getElementById('live-feedback-toast');
    const avatar = document.getElementById('live-toast-avatar');
    const stamp = document.getElementById('live-toast-stamp');
    const nameEl = document.getElementById('live-toast-npc-name');
    const msgEl = document.getElementById('live-toast-message');
    const rewardsEl = document.getElementById('live-toast-rewards');

    toast.className = `live-feedback-toast ${type === 'error' ? 'error' : type === 'step' ? 'step' : ''}`;
    avatar.textContent = icon;
    stamp.className = `stamp-badge ${type === 'error' ? 'stamp-err' : type === 'step' ? 'stamp-step' : 'stamp-ok'}`;
    stamp.textContent = stampText;
    nameEl.textContent = npcTitle;
    msgEl.innerHTML = message;
    rewardsEl.innerHTML = rewardsHtml || '';

    this.toastTimer = this.toastMaxTimer;
    toast.classList.remove('hidden');
  }

  hideLiveFeedbackToast() {
    this.toastTimer = 0;
    document.getElementById('live-feedback-toast').classList.add('hidden');
  }

  // =========================================================================
  // ATUALIZAÇÃO DO HUD E DA COMANDA ATUAL
  // =========================================================================
  updateHUD() {
    document.getElementById('hud-score').textContent = this.score;

    const streakEl = document.getElementById('hud-streak');
    if (this.streak > 1) {
      streakEl.style.display = 'inline-block';
      streakEl.textContent = `🔥 x${this.streak}`;
    } else {
      streakEl.style.display = 'none';
    }

    const timerEl = document.getElementById('hud-timer');
    if (this.gameMode === 'free') {
      timerEl.textContent = 'Livre ∞';
      timerEl.classList.remove('timer-warning');
    } else {
      const mins = Math.floor(Math.max(0, this.timeRemaining) / 60);
      const secs = Math.floor(Math.max(0, this.timeRemaining) % 60);
      timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      const isUrgent = this.timeRemaining <= 30;
      timerEl.classList.toggle('timer-warning', isUrgent);
      window.soundFX.setMusicFastMode(isUrgent);
    }

    const balFill = document.getElementById('hud-balance-fill');
    const balText = document.getElementById('hud-balance-text');
    balFill.style.width = `${this.democraticBalance}%`;
    balText.textContent = `${Math.round(this.democraticBalance)}%`;

    if (this.democraticBalance >= 65) {
      balFill.style.background = 'linear-gradient(90deg, #10b981, #34d399)';
    } else if (this.democraticBalance >= 35) {
      balFill.style.background = 'linear-gradient(90deg, #f59e0b, #facc15)';
    } else {
      balFill.style.background = 'linear-gradient(90deg, #ef4444, #f87171)';
    }

    // Pill de Turbo Cidadão
    const boostPill = document.getElementById('hud-boost-pill');
    if (this.speedBoostTimer > 0) {
      boostPill.style.display = 'flex';
      document.getElementById('hud-boost-timer').textContent = `${this.speedBoostTimer.toFixed(1)}s`;
    } else {
      boostPill.style.display = 'none';
    }
  }

  updateDemandCardUI() {
    const card = document.getElementById('demand-card');
    const emptyView = document.getElementById('demand-empty-view');
    const activeView = document.getElementById('demand-active-view');
    const hintBox = document.getElementById('demand-hint-box');
    const stepsContainer = document.getElementById('demand-steps-pills');

    const order = this.getCarriedOrder();

    if (!order) {
      card.classList.add('empty-state');
      emptyView.style.display = 'block';
      activeView.style.display = 'none';
    } else {
      card.classList.remove('empty-state');
      emptyView.style.display = 'none';
      activeView.style.display = 'block';

      document.getElementById('demand-protocol-num').textContent =
        `COMANDA #${String(order.number).padStart(2, '0')}`;
      document.getElementById('demand-category').textContent = order.demand.category;
      document.getElementById('demand-title').textContent = this.getOrderCurrentTitle(order);
      document.getElementById('demand-desc').textContent = this.getOrderCurrentDesc(order);

      // Pílulas de etapas para demandas de tramitação
      stepsContainer.innerHTML = '';
      if (order.totalSteps > 1) {
        for (let s = 0; s < order.totalSteps; s++) {
          const pill = document.createElement('span');
          if (s < order.stepIndex) {
            pill.className = 'step-pill done';
            pill.textContent = `✓ Etapa ${s + 1}`;
          } else if (s === order.stepIndex) {
            pill.className = 'step-pill active';
            pill.textContent = `● Etapa ${s + 1}`;
          } else {
            pill.className = 'step-pill';
            pill.textContent = `Etapa ${s + 1}`;
          }
          stepsContainer.appendChild(pill);
        }
      }

      hintBox.textContent = `💡 Dica Constitucional: ${this.getOrderCurrentHint(order)}`;
      hintBox.classList.toggle('visible', this.hintUsedForCurrent);
    }
  }

  toggleHint() {
    const order = this.getCarriedOrder();
    if (!order) return;
    window.soundFX.playHint();
    this.hintUsedForCurrent = !this.hintUsedForCurrent;
    document.getElementById('demand-hint-box').classList.toggle('visible', this.hintUsedForCurrent);
  }

  openGuideModal() {
    this.previousStateBeforeGuide = this.state;
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED_MODAL';
    }
    document.getElementById('guide-modal').classList.remove('hidden');
  }

  closeGuideModal() {
    document.getElementById('guide-modal').classList.add('hidden');
    if (this.previousStateBeforeGuide === 'PLAYING') {
      this.state = 'PLAYING';
    }
  }

  toggleGuideModal() {
    const guideModal = document.getElementById('guide-modal');
    if (guideModal.classList.contains('hidden')) {
      this.openGuideModal();
    } else {
      this.closeGuideModal();
    }
  }

  toggleCameraMode() {
    this.cameraZoomMode = (this.cameraZoomMode + 1) % 2;
  }

  toggleMute() {
    const isMuted = window.soundFX.toggleMute();
    const btn = document.getElementById('btn-hud-sound');
    btn.innerHTML = isMuted ? '🔇 Som' : '🔊 Som';
  }

  endGame(reasonTitle) {
    this.state = 'GAMEOVER';
    window.soundFX.playGameOver();

    const totalAttempts = this.correctCount + this.wrongCount;
    const accuracy = totalAttempts > 0 ? Math.round((this.correctCount / totalAttempts) * 100) : 0;

    let rank = 'Estagiário da Esplanada 🌱';
    if (this.score >= 900 && accuracy >= 80) {
      rank = 'Chef Supremo da Democracia ⭐⭐⭐';
    } else if (this.score >= 500) {
      rank = 'Mestre dos Três Poderes ⭐⭐';
    } else if (this.score >= 250) {
      rank = 'Despachante Cidadão ⭐';
    }

    document.getElementById('gameover-reason').textContent = reasonTitle;
    document.getElementById('gameover-rank').textContent = rank;
    document.getElementById('stat-final-score').textContent = this.score;
    document.getElementById('stat-final-correct').textContent = this.correctCount;
    document.getElementById('stat-final-accuracy').textContent = `${accuracy}%`;
    document.getElementById('stat-final-streak').textContent = `x${this.bestStreak}`;

    document.getElementById('gameover-modal').classList.remove('hidden');
  }

  // =========================================================================
  // MOVIMENTAÇÃO, QUIOSQUES DE TURBO E LOOP DE RENDERIZAÇÃO (60 FPS)
  // =========================================================================
  updatePlayerMovement(dt, elapsed) {
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.dashTimer > 0) this.dashTimer -= dt;
    if (this.speedBoostTimer > 0) this.speedBoostTimer = Math.max(0, this.speedBoostTimer - dt);

    let moveX = 0;
    let moveZ = 0;

    if (this.keys['KeyW'] || this.keys['ArrowUp']) moveZ -= 1;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) moveZ += 1;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveX -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) moveX += 1;

    if (moveX !== 0 || moveZ !== 0) {
      this.moveTarget = null;
      this.clickMarker.visible = false;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.player.root.position.x;
      const dz = this.moveTarget.z - this.player.root.position.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 0.45) {
        moveX = dx / dist;
        moveZ = dz / dist;
      } else {
        const autoStation = this.moveTarget.autoInteractStation;
        this.moveTarget = null;
        this.clickMarker.visible = false;
        if (autoStation) {
          this.nearbyStationId = autoStation;
          this.triggerInteraction();
        }
      }
    }

    const isSprinting = Boolean(this.keys['ShiftLeft'] || this.keys['ShiftRight']);
    const isDashing = this.dashTimer > 0;
    const hasBoost = this.speedBoostTimer > 0;
    const boostMult = hasBoost ? 1.35 : 1.0;
    const baseSpeed = (isDashing ? 25.0 : isSprinting ? 18.0 : 13.0) * boostMult;
    const len = Math.hypot(moveX, moveZ);
    const carriedOrder = this.getCarriedOrder();
    const isCarrying = Boolean(carriedOrder);

    if (len > 0.01) {
      const nx = moveX / len;
      const nz = moveZ / len;

      let nextX = this.player.root.position.x + nx * baseSpeed * dt;
      let nextZ = this.player.root.position.z + nz * baseSpeed * dt;

      nextX = Math.max(-42, Math.min(42, nextX));
      nextZ = Math.max(-27.5, Math.min(27, nextZ));

      this.world.colliders.forEach((col) => {
        const cdx = nextX - col.x;
        const cdz = nextZ - col.z;
        const cdist = Math.hypot(cdx, cdz);
        const minDist = col.radius + 0.75;
        if (cdist < minDist && cdist > 0.001) {
          nextX = col.x + (cdx / cdist) * minDist;
          nextZ = col.z + (cdz / cdist) * minDist;
        }
      });

      this.player.root.position.x = nextX;
      this.player.root.position.z = nextZ;

      const targetAngle = Math.atan2(nx, nz);
      let angleDiff = targetAngle - this.player.root.rotation.y;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      this.player.root.rotation.y += angleDiff * Math.min(1, dt * 16);

      this.playerWalkCycle += dt * (isSprinting || hasBoost ? 21 : 14);
      const swing = Math.sin(this.playerWalkCycle);
      this.player.leftLeg.rotation.x = swing * 0.72;
      this.player.rightLeg.rotation.x = -swing * 0.72;

      if (isCarrying) {
        this.player.leftArm.rotation.x = -1.28 + swing * 0.12;
        this.player.rightArm.rotation.x = -1.28 - swing * 0.12;
        this.player.leftArm.rotation.z = -0.18;
        this.player.rightArm.rotation.z = 0.18;
      } else {
        this.player.leftArm.rotation.x = -swing * 0.65;
        this.player.rightArm.rotation.x = swing * 0.65;
        this.player.leftArm.rotation.z = 0.28;
        this.player.rightArm.rotation.z = -0.28;
      }

      this.player.bodyGroup.position.y = Math.abs(Math.sin(this.playerWalkCycle * 2)) * 0.2;
      this.player.bodyGroup.rotation.z = swing * 0.09;
      this.player.bodyGroup.rotation.x = isDashing ? 0.28 : isSprinting || hasBoost ? 0.18 : 0.1;

      this.dustSpawnAccum += dt * (isSprinting || hasBoost ? 15 : 8);
      if (this.dustSpawnAccum >= 1) {
        this.dustSpawnAccum = 0;
        this.world.spawnFootstepDust(
          this.player.root.position.x,
          this.player.root.position.z,
          1,
          isSprinting || hasBoost ? 0.29 : 0.2,
          hasBoost ? 0xfde047 : null
        );
      }

      window.soundFX.playStep(isSprinting || hasBoost);
    } else {
      this.player.leftLeg.rotation.x *= 0.82;
      this.player.rightLeg.rotation.x *= 0.82;
      this.player.bodyGroup.rotation.z *= 0.82;
      this.player.bodyGroup.rotation.x *= 0.82;
      this.player.bodyGroup.position.y = Math.abs(Math.sin(elapsed * 2.8)) * 0.07;

      if (isCarrying) {
        this.player.leftArm.rotation.x = -1.25;
        this.player.rightArm.rotation.x = -1.25;
        this.player.leftArm.rotation.z = -0.18;
        this.player.rightArm.rotation.z = 0.18;
      } else {
        this.player.leftArm.rotation.x *= 0.82;
        this.player.rightArm.rotation.x *= 0.82;
        this.player.leftArm.rotation.z = 0.26;
        this.player.rightArm.rotation.z = -0.26;
      }
    }

    const playerBlink = Math.sin(elapsed * 1.8) > 0.97 ? 0.12 : 1.0;
    this.player.leftEye.scale.y = playerBlink;
    this.player.rightEye.scale.y = playerBlink;

    // Verificar Quiosques de Café Expresso / Água de Coco (Turbo de Velocidade!)
    this.world.boostPads.forEach((bp) => {
      if (bp.cooldown <= 0) {
        const d = Math.hypot(
          this.player.root.position.x - bp.x,
          this.player.root.position.z - bp.z
        );
        if (d <= bp.radius) {
          bp.cooldown = 12.0;
          this.speedBoostTimer = 6.0;
          window.soundFX.playBoost();
          this.world.spawnFootstepDust(bp.x, bp.z, 8, 0.35, 0x34d399);
          this.spawnFloatingPopup(
            `⚡ TURBO: ${bp.title}!`,
            this.player.root.position,
            '#34d399',
            '#064e3b'
          );
        }
      }
    });

    // Atualizar bússola nos pés do jogador
    this.compassGroup.position.set(
      this.player.root.position.x,
      0.02,
      this.player.root.position.z
    );

    if (!isCarrying && this.activeOrders.length > 0) {
      const pombal = this.world.stations.pombal;
      const dx = pombal.x - this.player.root.position.x;
      const dz = pombal.z - this.player.root.position.z;
      const dist = Math.hypot(dx, dz);
      this.compassArrow.visible = dist > 3.5;
      this.compassGroup.rotation.y = Math.atan2(dx, dz);
    } else {
      this.compassArrow.visible = false;
    }

    // Verificar proximidade com as estações
    this.nearbyStationId = null;
    let closestDist = Infinity;

    Object.values(this.world.stations).forEach((st) => {
      const dist = Math.hypot(
        this.player.root.position.x - st.x,
        this.player.root.position.z - st.z
      );
      if (dist <= st.radius && dist < closestDist) {
        closestDist = dist;
        this.nearbyStationId = st.id;
      }
    });

    // Verificar proximidade com Cidadãos na praça (para coletar demanda sem precisar voltar ao Pombal!)
    this.nearbyCitizen = null;
    this.world.wanderingCitizens.forEach((cit) => {
      const d = Math.hypot(
        this.player.root.position.x - cit.root.position.x,
        this.player.root.position.z - cit.root.position.z
      );
      if (d <= 3.0) {
        this.nearbyCitizen = cit;
      }
    });

    // Coleta automática rápida ao pisar no tapete do Pombal ou encostar em Cidadão quando está de mãos vazias
    if (!isCarrying && this.activeOrders.length > 0) {
      if (
        (this.nearbyStationId === 'pombal' && closestDist < 2.35) ||
        this.nearbyCitizen
      ) {
        this.pickupFirstAvailableOrder();
      }
    }

    const interactBtn = document.getElementById('btn-demand-interact');
    if (this.nearbyStationId === 'pombal' && !isCarrying && this.activeOrders.length > 0) {
      interactBtn.style.display = 'inline-block';
      interactBtn.textContent = '🕊️ Pegar Comanda [Espaço / E]';
    } else if (this.nearbyStationId && this.nearbyStationId !== 'pombal' && isCarrying) {
      const role = window.GAME_DATA.roles[this.nearbyStationId];
      interactBtn.style.display = 'inline-block';
      interactBtn.textContent = `🔔 Despachar p/ ${role.name} [Espaço / E]`;
    } else {
      interactBtn.style.display = 'none';
    }
  }

  updateCamera(dt) {
    const px = this.player.root.position.x;
    const pz = this.player.root.position.z;

    const targetCamPos =
      this.cameraZoomMode === 0
        ? new THREE.Vector3(px * 0.72, 20.5, pz + 24.5)
        : new THREE.Vector3(px * 0.45, 34.0, pz + 36.0);

    this.camera.position.lerp(targetCamPos, Math.min(1, dt * 5.8));

    const desiredLook = new THREE.Vector3(px * 0.8, 1.8, pz - 3.5);
    this.cameraLookTarget.lerp(desiredLook, Math.min(1, dt * 7.5));
    this.camera.lookAt(this.cameraLookTarget);
  }

  animate() {
    requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.1);
    const elapsed = this.clock.getElapsedTime();

    if (this.state === 'PLAYING') {
      this.updatePlayerMovement(dt, elapsed);
      this.updateOrdersPatience(dt);

      if (this.toastTimer > 0) {
        this.toastTimer = Math.max(0, this.toastTimer - dt);
        const fillEl = document.getElementById('live-toast-timer-fill');
        if (fillEl) {
          fillEl.style.width = `${(this.toastTimer / this.toastMaxTimer) * 100}%`;
        }
        if (this.toastTimer <= 0) {
          this.hideLiveFeedbackToast();
        }
      }

      if (this.gameMode === 'career') {
        this.timeRemaining -= dt;
        if (this.timeRemaining <= 0) {
          this.timeRemaining = 0;
          this.updateHUD();
          this.endGame('Fim do Expediente em Brasília! Confira suas estrelas de cidadania:');
        } else {
          this.updateHUD();
        }
      } else {
        this.updateHUD();
      }
    }

    const carriedOrder = this.getCarriedOrder();
    this.updateCamera(dt);
    this.world.update(
      dt,
      elapsed,
      !carriedOrder && this.activeOrders.length > 0,
      this.player.root.position,
      Boolean(carriedOrder)
    );
    this.updateWorldLabels();
    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.gameInstance = new DespachaBrasiliaGame();
});
