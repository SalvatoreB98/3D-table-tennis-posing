import * as THREE from 'three';
import { getTableTennisPresetAnimation } from '../animation/TableTennisPresets.js';
import { InputManager } from './InputManager.js';

const RALLY_STROKES = [
  { key: '1', gp: 'A/✕', id: 'anim_top', label: 'Top Dritto', hitFrame: 6, speed: 5.2, arcY: 1.5, spin: 'top' },
  { key: '2', gp: 'X/□', id: 'anim_top_bh', label: 'Top Rovescio', hitFrame: 6, speed: 5.0, arcY: 1.55, spin: 'top' },
  { key: '3', gp: 'B/○', id: 'anim_push', label: 'Push Dritto', hitFrame: 7, speed: 3.1, arcY: 1.9, spin: 'back' },
  { key: '4', gp: 'Y/△', id: 'anim_push_bh', label: 'Push Rovescio', hitFrame: 7, speed: 3.1, arcY: 1.9, spin: 'back' },
  { key: '5', gp: 'R1', id: 'anim_apertura', label: 'Apertura Taglio', hitFrame: 6, speed: 4.8, arcY: 2.1, spin: 'top' },
  { key: '6', gp: 'R2', id: 'anim_smash_jump', label: 'Smash Salto', hitFrame: 8, speed: 7.4, arcY: 0.7, spin: 'smash' },
  { key: '7', gp: 'L1', id: 'anim_block_bh', label: 'Block Rovescio', hitFrame: 5, speed: 4.0, arcY: 1.4, spin: 'flat' },
];

const SERVE_TYPES = [
  { key: '1', gp: 'A/✕', animId: 'anim_push', label: 'Corto Tagliato', vz: 2.65, vyInit: -1.45, bounceVy: 2.25, spin: 'back' },
  { key: '2', gp: 'X/□', animId: 'anim_top_bh', label: 'Lungo Liscio', vz: 3.95, vyInit: -1.9, bounceVy: 2.15, spin: 'flat' },
  { key: '3', gp: 'B/○', animId: 'anim_push_bh', label: 'Corto Liscio', vz: 2.75, vyInit: -1.5, bounceVy: 2.2, spin: 'flat' },
  { key: '4', gp: 'Y/△', animId: 'anim_taglio', label: 'Lungo Tagliato', vz: 3.65, vyInit: -1.7, bounceVy: 2.35, spin: 'back' },
  { key: '5', gp: 'R1', animId: 'anim_top', label: 'Pendolo (Top)', vz: 3.55, vyInit: -1.8, bounceVy: 2.45, spin: 'top' },
  { key: '6', gp: 'R2', animId: 'anim_smash_jump', label: 'Veloce / Ace', vz: 4.45, vyInit: -2.2, bounceVy: 2.1, spin: 'top' },
  { key: '7', gp: 'L1', animId: 'anim_block_bh', label: 'Servizio Alto', vz: 2.9, vyInit: -1.2, bounceVy: 2.95, spin: 'flat' },
];

const TABLE_Y = 0.76;
const TABLE_Z_MIN = 0.65;
const TABLE_Z_MAX = 3.39;
const TABLE_NET_Z = (TABLE_Z_MIN + TABLE_Z_MAX) * 0.5; // 2.02
const TABLE_HALF_W = 0.7625;
const BALL_R = 0.022;
const GRAVITY = -9.8;

const PLAYER_BOUNDS = { minX: -1.05, maxX: 1.05, minZ: -0.45, maxZ: 0.35 };

/**
 * 3D Table Tennis Minigame with Lateral Sidestep Footwork, Gamepad API,
 * Serve Precision Meter, Realistic Two-Bounce Serves, and 11-point ITTF Rules.
 */
export class MiniGame {
  constructor(scene, camera, orbit, ikSolver, timeline, callbacks) {
    this.scene = scene;
    this.camera = camera;
    this.orbit = orbit;
    this.ik = ikSolver;
    this.timeline = timeline;
    this.cb = callbacks; // { onExit }

    this.active = false;
    this.group = new THREE.Group();
    this.group.name = 'MiniGameGroup';
    this.group.visible = false;
    this.scene.add(this.group);

    // Match State Machine: 'SERVE_PLAYER' | 'SERVE_AI' | 'RALLY' | 'POINT_SCORED' | 'SET_OVER'
    this.state = 'SERVE_PLAYER';
    this.playerScore = 0;
    this.aiScore = 0;
    this.firstServer = 'player';
    this.stateTimer = 0;

    // Serve precision cursor (0..1 oscillating, 0.5 = center sweet spot)
    this.serveMeterPhase = 0;
    this.serveMeterPos = 0.5;

    // Footwork & positioning
    this.playerPos = { x: 0, z: 0 };
    this.playerVel = { x: 0, z: 0 };
    this.shufflePhase = 0;
    this.idlePose = null;

    // Ball state
    this.ballPos = new THREE.Vector3(0, 1.2, 2.9);
    this.ballVel = new THREE.Vector3(0, 0, 0);
    // 'serveBouncePlayer' | 'serveBounceAI' | 'toPlayer' | 'toOpponent' | 'waiting'
    this.ballPhase = 'waiting';
    this.ballType = 'normal';
    this.playerHasBounced = false;
    this.opponentHasBounced = false;

    // Stroke animation state
    this.playingStroke = null;
    this.strokeAnim = null;
    this.strokeFrame = 0;
    this.hitChecked = false;
    this.gamepadConnected = false;

    this._buildTableAndBall();
    this._buildHUD();

    this.input = new InputManager((connected) => {
      this.gamepadConnected = connected;
      this._onGamepadChange(connected);
    });
  }

  dispose() {
    this.input.dispose();
  }

  _buildTableAndBall() {
    const length = TABLE_Z_MAX - TABLE_Z_MIN;
    const width = TABLE_HALF_W * 2;

    const topGeo = new THREE.BoxGeometry(width, 0.04, length);
    const topMat = new THREE.MeshStandardMaterial({ color: '#1b4d89', roughness: 0.45, metalness: 0.05 });
    const top = new THREE.Mesh(topGeo, topMat);
    top.position.set(0, TABLE_Y - 0.02, TABLE_NET_Z);
    top.receiveShadow = true;
    top.castShadow = true;
    this.group.add(top);

    const lineMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const addLine = (w, l, x, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, TABLE_Y + 0.001, z);
      this.group.add(m);
    };
    addLine(width, 0.02, 0, TABLE_Z_MIN + 0.01);
    addLine(width, 0.02, 0, TABLE_Z_MAX - 0.01);
    addLine(0.02, length, -TABLE_HALF_W + 0.01, TABLE_NET_Z);
    addLine(0.02, length, TABLE_HALF_W - 0.01, TABLE_NET_Z);
    addLine(0.008, length, 0, TABLE_NET_Z);

    const legGeo = new THREE.BoxGeometry(0.05, TABLE_Y - 0.04, 0.05);
    const legMat = new THREE.MeshStandardMaterial({ color: '#1e222b', roughness: 0.7 });
    for (const lx of [-TABLE_HALF_W + 0.12, TABLE_HALF_W - 0.12]) {
      for (const lz of [TABLE_Z_MIN + 0.25, TABLE_Z_MAX - 0.25]) {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(lx, (TABLE_Y - 0.04) / 2, lz);
        leg.castShadow = true;
        this.group.add(leg);
      }
    }

    const net = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.16, 0.1525, 0.01),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', transparent: true, opacity: 0.55, roughness: 0.8 })
    );
    net.position.set(0, TABLE_Y + 0.1525 / 2, TABLE_NET_Z);
    this.group.add(net);

    const tape = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.16, 0.015, 0.014),
      new THREE.MeshBasicMaterial({ color: '#ffffff' })
    );
    tape.position.set(0, TABLE_Y + 0.1525, TABLE_NET_Z);
    this.group.add(tape);

    this.ballMesh = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_R, 18, 18),
      new THREE.MeshStandardMaterial({ color: '#ff9f1c', emissive: '#ff6b00', emissiveIntensity: 0.25, roughness: 0.3 })
    );
    this.ballMesh.castShadow = true;
    this.group.add(this.ballMesh);

    const oppGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.014, 24);
    oppGeo.rotateX(Math.PI / 2);
    this.oppPaddle = new THREE.Mesh(
      oppGeo,
      new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.4 })
    );
    this.oppPaddle.position.set(0, TABLE_Y + 0.28, TABLE_Z_MAX + 0.25);
    this.group.add(this.oppPaddle);

    const ringGeo = new THREE.RingGeometry(0.32, 0.36, 32);
    ringGeo.rotateX(-Math.PI / 2);
    this.footRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: '#4c8bf5', transparent: true, opacity: 0.35 })
    );
    this.footRing.position.set(0, 0.004, 0.05);
    this.group.add(this.footRing);
  }

  _buildHUD() {
    this.hud = document.createElement('div');
    this.hud.id = 'minigame-hud';
    this.hud.className = 'hidden';
    this.hud.innerHTML = `
      <div class="mg-topbar">
        <div class="mg-scoreboard">
          <div class="mg-team" id="mg-team-player">
            <span class="mg-serve-icon" id="mg-serve-player">🏓</span>
            <span>GIOCATORE</span>
            <strong class="mg-pts" id="mg-score-player">0</strong>
          </div>
          <span class="mg-vs">-</span>
          <div class="mg-team" id="mg-team-ai">
            <strong class="mg-pts" id="mg-score-ai">0</strong>
            <span>AVVERSARIO</span>
            <span class="mg-serve-icon" id="mg-serve-ai">🏓</span>
          </div>
          <div class="mg-serve-meta" id="mg-serve-meta">Servizi: ●●</div>
        </div>

        <div id="mg-ball-type" class="mg-pill">Pronto</div>

        <div class="mg-right-actions">
          <span id="mg-gp-badge" class="mg-gp-badge hidden">🎮 Gamepad</span>
          <button id="mg-exit-btn" class="btn btn-danger btn-sm">✕ Esci</button>
        </div>
      </div>

      <div id="mg-feedback" class="mg-feedback"></div>

      <div id="mg-set-modal" class="mg-modal hidden">
        <div class="mg-modal-card">
          <h2 id="mg-modal-title">SET TERMINATO</h2>
          <p id="mg-modal-score">11 - 7</p>
          <button id="mg-play-again" class="btn btn-primary">🔄 Gioca ancora</button>
        </div>
      </div>

      <div class="mg-bottom-wrap">
        <div id="mg-serve-meter-wrap" class="mg-serve-meter hidden">
          <span class="mg-meter-label">🎯 Precisione Battuta</span>
          <div class="mg-meter-track">
            <div class="mg-meter-sweet"></div>
            <div class="mg-meter-cursor" id="mg-meter-cursor"></div>
          </div>
        </div>
        <div class="mg-move-hint">Muoviti: <kbd>A/D/W/S</kbd> · Visuale: Stick DX · Scelta colpo/battuta: <kbd>1-7</kbd></div>
        <div id="mg-controls" class="mg-controls"></div>
      </div>
    `;
    document.getElementById('viewport-container').appendChild(this.hud);

    this.hud.querySelector('#mg-exit-btn').addEventListener('click', () => this.stop());
    this.hud.querySelector('#mg-play-again').addEventListener('click', () => this.resetMatch());
    this._renderActionBar('rally');
  }

  /**
   * Switches bottom action buttons between Serve Types and Rally Strokes.
   */
  _renderActionBar(mode) {
    const container = document.getElementById('mg-controls');
    if (!container) return;
    const items = mode === 'serve' ? SERVE_TYPES : RALLY_STROKES;
    container.innerHTML = items
      .map(
        (item, idx) =>
          `<button class="mg-stroke-btn ${mode === 'serve' ? 'is-serve' : ''}" data-idx="${idx}">
            <kbd class="kb-badge">${item.key}</kbd>
            <kbd class="gp-badge ${this.gamepadConnected ? '' : 'hidden'}">${item.gp}</kbd>
            <span>${item.label}</span>
          </button>`
      )
      .join('');

    container.querySelectorAll('.mg-stroke-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        this._handleActionIndex(idx);
      });
    });

    const meterWrap = document.getElementById('mg-serve-meter-wrap');
    if (meterWrap) meterWrap.classList.toggle('hidden', mode !== 'serve');
  }

  _onGamepadChange(connected) {
    const badge = document.getElementById('mg-gp-badge');
    if (badge) badge.classList.toggle('hidden', !connected);
    this.hud.querySelectorAll('.gp-badge').forEach((el) => el.classList.toggle('hidden', !connected));
  }

  start() {
    this.active = true;
    this.group.visible = true;
    this.hud.classList.remove('hidden');

    this._savedCamPos = this.camera.position.clone();
    this._savedOrbitTarget = this.orbit.target.clone();
    this.camera.position.set(-2.35, 2.55, -2.65);
    this.orbit.target.set(0, 0.85, 1.65);

    const baseAnim = getTableTennisPresetAnimation('anim_top');
    if (baseAnim) {
      this.timeline.fromJSON(baseAnim);
      this.idlePose = this.timeline.evaluatePose(baseAnim.totalFrames);
    }

    this.resetMatch();
  }

  stop() {
    if (!this.active) return;
    this.active = false;
    this.group.visible = false;
    this.hud.classList.add('hidden');

    if (this.ik.rig.modelRoot) {
      this.ik.rig.modelRoot.position.set(0, 0, 0);
      this.ik.rig.modelRoot.rotation.set(0, 0, 0);
    }

    if (this._savedCamPos) this.camera.position.copy(this._savedCamPos);
    if (this._savedOrbitTarget) this.orbit.target.copy(this._savedOrbitTarget);

    this.cb.onExit();
  }

  resetMatch() {
    this.playerScore = 0;
    this.aiScore = 0;
    this.firstServer = 'player';
    this.playerPos = { x: 0, z: 0 };
    this.playerVel = { x: 0, z: 0 };
    this.playingStroke = null;
    document.getElementById('mg-set-modal').classList.add('hidden');

    this._applyPoseWithOffset(this.idlePose, 0, 0, 0);
    this._prepareNextServe();
  }

  _getCurrentServerInfo() {
    const total = this.playerScore + this.aiScore;
    const isDeuce = this.playerScore >= 10 && this.aiScore >= 10;
    if (isDeuce) {
      const server = total % 2 === 0 ? this.firstServer : this.firstServer === 'player' ? 'ai' : 'player';
      return { server, remaining: 1, isDeuce: true };
    }
    const block = Math.floor(total / 2);
    const server = block % 2 === 0 ? this.firstServer : this.firstServer === 'player' ? 'ai' : 'player';
    const remaining = 2 - (total % 2);
    return { server, remaining, isDeuce: false };
  }

  _prepareNextServe() {
    const { server, remaining, isDeuce } = this._getCurrentServerInfo();
    this._updateScoreboard(server, remaining, isDeuce);

    this.playingStroke = null;
    this.hitChecked = false;
    this.playerHasBounced = false;
    this.opponentHasBounced = false;
    this.ballMesh.visible = true;

    const pill = document.getElementById('mg-ball-type');
    if (server === 'player') {
      this.state = 'SERVE_PLAYER';
      this.ballPhase = 'waiting';
      this.serveMeterPhase = 0;
      this._renderActionBar('serve');
      pill.textContent = '🏓 Tocca a te battere! Centra il cursore e scegli il servizio';
      pill.style.color = '#fde047';
      this.ballPos.set(this.playerPos.x - 0.15, TABLE_Y + 0.25, this.playerPos.z + 0.45);
      this.ballMesh.position.copy(this.ballPos);
    } else {
      this.state = 'SERVE_AI';
      this.stateTimer = 1.4;
      this.ballPhase = 'waiting';
      this._renderActionBar('rally');
      pill.textContent = '🤖 Servizio Avversario...';
      pill.style.color = '#93c5fd';
      this.ballPos.set(0, TABLE_Y + 0.25, TABLE_Z_MAX - 0.1);
      this.ballMesh.position.copy(this.ballPos);
    }
  }

  _handleActionIndex(idx) {
    if (!this.active) return;
    if (this.state === 'SERVE_PLAYER') {
      const serve = SERVE_TYPES[idx] || SERVE_TYPES[0];
      this._executePlayerServe(serve);
    } else if (this.state === 'RALLY') {
      const stroke = RALLY_STROKES[idx];
      if (stroke) this.triggerStroke(stroke, idx);
    }
  }

  _executePlayerServe(serve) {
    // Evaluate precision cursor (0.5 is dead center)
    const offset = Math.abs(this.serveMeterPos - 0.5);
    let precisionMult = 1.0;
    let spread = 0.2;
    let feedback = `SERVIZIO: ${serve.label}`;
    let color = '#86efac';

    if (offset <= 0.12) {
      precisionMult = 1.06;
      spread = 0.08;
      feedback = `SERVIZIO PERFETTO! 🎯`;
      color = '#fde047';
    } else if (offset >= 0.28) {
      precisionMult = 0.85;
      spread = 0.95; // Risk of error/out!
      feedback = `SERVIZIO IMPRECISO ⚠️`;
      color = '#f5a623';
    }

    this._showFeedback(feedback, color);
    this._renderActionBar('rally');

    const anim = getTableTennisPresetAnimation(serve.animId);
    if (anim) {
      this.playingStroke = { hitFrame: 6, spin: serve.spin, id: serve.animId };
      this.strokeAnim = anim;
      this.strokeFrame = 0;
      this.timeline.fromJSON(anim);
    }

    this.hitChecked = true;
    this.state = 'RALLY';
    this.ballPhase = 'serveBouncePlayer';
    this.playerHasBounced = false;
    this.opponentHasBounced = false;

    // Start ball above player's side and bounce downward on player's court first
    const startZ = THREE.MathUtils.clamp(this.playerPos.z + 0.65, TABLE_Z_MIN + 0.08, TABLE_NET_Z - 0.65);
    this.ballPos.set(this.playerPos.x - 0.12, TABLE_Y + 0.26, startZ);

    const aimX = (Math.random() - 0.5) * (0.55 + spread);
    const vz = serve.vz * precisionMult;
    const tTotal = (TABLE_Z_MAX - 0.55 - startZ) / vz;
    const vx = (aimX - this.ballPos.x) / Math.max(tTotal, 0.35);

    this.pendingServeBounceVy = serve.bounceVy;
    this.ballVel.set(vx, serve.vyInit, vz);

    const pill = document.getElementById('mg-ball-type');
    pill.textContent = `🏓 Servizio: ${serve.label}`;
    pill.style.color = color;
  }

  triggerStroke(stroke, btnIdx = -1) {
    const anim = getTableTennisPresetAnimation(stroke.id);
    if (!anim) return;

    this.playingStroke = stroke;
    this.strokeAnim = anim;
    this.strokeFrame = 0;
    this.hitChecked = false;
    this.timeline.fromJSON(anim);

    this.hud.querySelectorAll('.mg-stroke-btn').forEach((b, i) => {
      b.classList.toggle('active', i === btnIdx);
    });
  }

  /**
   * Computes exact initial velocity to reach `targetPos` from `startPos` in `flightTime` seconds.
   */
  _computeBallisticVelocity(startPos, targetPos, gravity, flightTime) {
    const t = Math.max(flightTime, 0.2);
    return new THREE.Vector3(
      (targetPos.x - startPos.x) / t,
      (targetPos.y - startPos.y - 0.5 * gravity * t * t) / t,
      (targetPos.z - startPos.z) / t
    );
  }

  _pickIncomingType() {
    const types = ['normal', 'backspin', 'lob', 'short'];
    this.ballType = types[Math.floor(Math.random() * types.length)];

    const pill = document.getElementById('mg-ball-type');
    const labels = {
      normal: { text: '⚪ Palla Liscia (Top / Block)', color: '#93c5fd' },
      backspin: { text: '🟣 Palla Tagliata (Apertura / Push)', color: '#c4b5fd' },
      lob: { text: '🟡 Palla Alta! (Smash con Salto!)', color: '#fde047' },
      short: { text: '🟢 Palla Corta (Push / Passo Avanti!)', color: '#86efac' },
    };
    pill.textContent = labels[this.ballType].text;
    pill.style.color = labels[this.ballType].color;
  }

  _serveFromAI() {
    this._pickIncomingType();

    // AI serve ALWAYS bounces on AI's own side first, then over net to player's side!
    const startX = (Math.random() - 0.5) * 0.45;
    const startZ = TABLE_Z_MAX - 0.12;
    this.ballPos.set(startX, TABLE_Y + 0.28, startZ);
    this.oppPaddle.position.set(startX, TABLE_Y + 0.28, TABLE_Z_MAX + 0.15);

    const bounceAI = new THREE.Vector3(startX * 0.85, TABLE_Y + BALL_R, 2.78);
    this.ballVel.copy(this._computeBallisticVelocity(this.ballPos, bounceAI, GRAVITY, 0.24));

    // Destination on player's side after the AI-side bounce
    const destZ = this.ballType === 'short' ? 1.55 + Math.random() * 0.22 : 0.92 + Math.random() * 0.45;
    const destX = (Math.random() - 0.5) * 0.95;
    this.pendingAITarget = new THREE.Vector3(destX, TABLE_Y + BALL_R, destZ);

    this.state = 'RALLY';
    this.ballPhase = 'serveBounceAI';
    this.playerHasBounced = false;
    this.opponentHasBounced = false;
  }

  _aiReturnBall() {
    this._pickIncomingType();

    const hitX = THREE.MathUtils.clamp(this.ballPos.x, -TABLE_HALF_W, TABLE_HALF_W);
    const hitY = Math.max(this.ballPos.y, TABLE_Y + 0.20);
    const hitZ = TABLE_Z_MAX + 0.05;
    this.ballPos.set(hitX, hitY, hitZ);
    this.oppPaddle.position.set(hitX, hitY, hitZ + 0.12);

    // Smart placement: aim slightly away from player's current X to test footwork, always inside table
    const sideBias = this.playerPos.x >= 0 ? -1 : 1;
    const destX = THREE.MathUtils.clamp(
      sideBias * (0.18 + Math.random() * 0.38) + (Math.random() - 0.5) * 0.18,
      -TABLE_HALF_W + 0.16,
      TABLE_HALF_W - 0.16
    );
    const destZ = this.ballType === 'short' ? 1.48 + Math.random() * 0.25 : 0.88 + Math.random() * 0.48;

    let g = GRAVITY;
    if (this.ballType === 'backspin') g *= 0.82;

    let flightTime = 0.72;
    if (this.ballType === 'lob') flightTime = 1.05;
    else if (this.ballType === 'short') flightTime = 0.82;
    else if (this.ballType === 'normal') flightTime = 0.64;

    const target = new THREE.Vector3(destX, TABLE_Y + BALL_R, destZ);
    this.ballVel.copy(this._computeBallisticVelocity(this.ballPos, target, g, flightTime));

    this.ballPhase = 'toPlayer';
    this.playerHasBounced = false;
    this.opponentHasBounced = false;
  }

  _checkHit() {
    if (!this.playingStroke || this.hitChecked) return;
    if (this.ballPhase !== 'toPlayer') return;

    const dzToPlayer = Math.abs(this.ballPos.z - (this.playerPos.z + 0.45));
    const inZ = dzToPlayer <= 0.78;
    const inY = this.ballPos.y >= TABLE_Y - 0.12 && this.ballPos.y <= 1.7;

    if (inZ && inY && this.playerHasBounced) {
      this.hitChecked = true;
      const s = this.playingStroke;

      const distXZ = Math.hypot(this.ballPos.x - this.playerPos.x, dzToPlayer * 0.65);

      let speedMult = 1.0;
      let spread = 0.25;
      let qualityMsg = 'COLPO!';
      let color = '#4cc38a';

      if (distXZ < 0.48) {
        speedMult = 1.08;
        spread = 0.1;
        qualityMsg = 'SWEET SPOT! ⚡';
        color = '#fde047';
      } else if (distXZ >= 0.88) {
        speedMult = 0.72;
        spread = 1.25;
        qualityMsg = 'SBILANCIATO! ⚠️';
        color = '#f5a623';
      }

      if (this.ballType === 'lob' && s.id === 'anim_smash_jump' && distXZ < 0.75) {
        qualityMsg = 'SMASH PERFETTO! 💥';
        color = '#fde047';
      } else if (this.ballType === 'backspin' && (s.id === 'anim_apertura' || s.id.includes('push')) && distXZ < 0.75) {
        qualityMsg = 'OTTIMA LETTURA! ✨';
        color = '#a78bfa';
      }

      this._showFeedback(qualityMsg, color);

      // Compute ballistic return onto opponent's side of the table
      let destZ = 2.65 + Math.random() * 0.52; // deep inside opponent court (2.02..3.39)
      if (s.spin === 'back') destZ = 2.25 + Math.random() * 0.35; // push lands shorter
      else if (s.spin === 'smash') destZ = 2.75 + Math.random() * 0.42; // smash slams deep

      const maxSide = TABLE_HALF_W - 0.16;
      let destX = (Math.random() - 0.5) * (maxSide * 1.4);
      if (distXZ >= 0.88) {
        // Unbalanced shot risks going wide or long
        destX += Math.sign(destX || 1) * 0.35;
        destZ += 0.35;
      }

      let gReturn = GRAVITY;
      if (s.spin === 'top') gReturn *= 1.25;
      else if (s.spin === 'smash') gReturn *= 1.35;

      let flightTime = 0.58;
      if (s.spin === 'smash') flightTime = 0.34 / speedMult;
      else if (s.spin === 'top') flightTime = 0.50 / speedMult;
      else if (s.spin === 'back') flightTime = 0.72 / speedMult;

      const target = new THREE.Vector3(destX, TABLE_Y + BALL_R, destZ);
      this.ballVel.copy(this._computeBallisticVelocity(this.ballPos, target, gReturn, flightTime));
      this.ballPhase = 'toOpponent';
      this.opponentHasBounced = false;
    }
  }

  _awardPoint(winner, reasonText) {
    if (this.state === 'POINT_SCORED' || this.state === 'SET_OVER') return;

    if (winner === 'player') {
      this.playerScore += 1;
      this._showFeedback(`PUNTO GIOCATORE! (${reasonText})`, '#4cc38a');
    } else {
      this.aiScore += 1;
      this._showFeedback(`PUNTO AVVERSARIO (${reasonText})`, '#e05a5a');
    }

    const { server, remaining, isDeuce } = this._getCurrentServerInfo();
    this._updateScoreboard(server, remaining, isDeuce);

    const hasWinner =
      (this.playerScore >= 11 || this.aiScore >= 11) &&
      Math.abs(this.playerScore - this.aiScore) >= 2;

    if (hasWinner) {
      this.state = 'SET_OVER';
      const modal = document.getElementById('mg-set-modal');
      const title = document.getElementById('mg-modal-title');
      const scoreEl = document.getElementById('mg-modal-score');
      title.textContent = this.playerScore > this.aiScore ? '🏆 HAI VINTO IL SET!' : '😔 SET AVVERSARIO';
      scoreEl.textContent = `${this.playerScore} - ${this.aiScore}`;
      modal.classList.remove('hidden');
    } else {
      this.state = 'POINT_SCORED';
      this.stateTimer = 1.35;
    }
  }

  /**
   * Applies IK pose shifted by playerPos (keeping modelRoot at X=0,Z=0 so IKSolver
   * world-space targets never double-offset), plus athletic crab-walk sidestepping.
   */
  _applyPoseWithOffset(pose, bobY, leanX, leanZ) {
    if (!pose) return;
    const shifted = {};
    for (const [id, vals] of Object.entries(pose)) {
      shifted[id] = {
        ...vals,
        px: vals.px + this.playerPos.x,
        pz: vals.pz + this.playerPos.z,
      };
    }

    // Crab-walk (passo a granchio) animation when moving laterally
    const latSpeed = Math.abs(this.playerVel.x);
    if (latSpeed > 0.15 && !this.playingStroke) {
      const intensity = Math.min(1, (latSpeed - 0.15) / 1.2);
      const s = Math.sin(this.shufflePhase);
      const openClose = 0.5 + 0.5 * Math.cos(this.shufflePhase); // 0..1 stance widen/close
      const dir = Math.sign(this.playerVel.x); // +1 = left (+X), -1 = right (-X)

      const liftL = Math.max(0, s) * 0.08 * intensity;
      const liftR = Math.max(0, -s) * 0.08 * intensity;

      // Lead foot reaches out, trailing foot catches up (crab sidestep, no crossover)
      const leadOffset = 0.14 * openClose * dir * intensity;
      const trailOffset = -0.05 * (1 - openClose) * dir * intensity;

      if (shifted.footL && shifted.footR) {
        if (dir > 0) {
          shifted.footL.px += leadOffset;
          shifted.footR.px += trailOffset;
        } else {
          shifted.footR.px += leadOffset;
          shifted.footL.px += trailOffset;
        }
        shifted.footL.py += liftL;
        shifted.footR.py += liftR;
      }

      // Keep knees wide and athletic
      if (shifted.poleKneeL) shifted.poleKneeL.px += (0.09 * openClose + 0.04) * intensity;
      if (shifted.poleKneeR) shifted.poleKneeR.px -= (0.09 * openClose + 0.04) * intensity;

      // Drop hips slightly into crab stance + subtle lean
      if (shifted.hips) {
        shifted.hips.py -= 0.035 * intensity;
        shifted.hips.rz += leanZ;
        shifted.hips.rx += leanX;
      }
    }

    if (this.ik.rig.modelRoot) {
      this.ik.rig.modelRoot.position.set(0, bobY, 0);
      this.ik.rig.modelRoot.rotation.set(0, 0, 0);
    }
    this.ik.applyPose(shifted);
  }

  update(dt) {
    if (!this.active) return;

    const inp = this.input.poll();
    if (inp.exitPressed) {
      this.stop();
      return;
    }

    // Right stick camera orbit
    if (Math.abs(inp.lookX) > 0 || Math.abs(inp.lookY) > 0) {
      const offset = this.camera.position.clone().sub(this.orbit.target);
      const spherical = new THREE.Spherical().setFromVector3(offset);
      spherical.theta -= inp.lookX * dt * 2.2;
      spherical.phi = THREE.MathUtils.clamp(spherical.phi + inp.lookY * dt * 1.6, 0.25, Math.PI * 0.48);
      offset.setFromSpherical(spherical);
      this.camera.position.copy(this.orbit.target).add(offset);
    }

    if (this.state === 'SET_OVER') {
      if (inp.confirmPressed) this.resetMatch();
      return;
    }

    // Footwork & Positioning (camera-relative movement on XZ plane)
    if (this.state === 'SERVE_PLAYER' || this.state === 'SERVE_AI' || this.state === 'RALLY') {
      const camForward = new THREE.Vector3();
      this.camera.getWorldDirection(camForward);
      camForward.y = 0;
      if (camForward.lengthSq() < 1e-5) camForward.set(0, 0, 1);
      camForward.normalize();
      const camRight = new THREE.Vector3().crossVectors(camForward, new THREE.Vector3(0, 1, 0)).normalize();

      const worldMoveX = camRight.x * inp.moveX + camForward.x * inp.moveZ;
      const worldMoveZ = camRight.z * inp.moveX + camForward.z * inp.moveZ;

      const targetVx = worldMoveX * 2.4;
      const targetVz = worldMoveZ * 1.6;
      this.playerVel.x = THREE.MathUtils.lerp(this.playerVel.x, targetVx, Math.min(1, dt * 14));
      this.playerVel.z = THREE.MathUtils.lerp(this.playerVel.z, targetVz, Math.min(1, dt * 14));

      this.playerPos.x = THREE.MathUtils.clamp(
        this.playerPos.x + this.playerVel.x * dt,
        PLAYER_BOUNDS.minX,
        PLAYER_BOUNDS.maxX
      );
      this.playerPos.z = THREE.MathUtils.clamp(
        this.playerPos.z + this.playerVel.z * dt,
        PLAYER_BOUNDS.minZ,
        PLAYER_BOUNDS.maxZ
      );

      this.footRing.position.set(this.playerPos.x, 0.004, this.playerPos.z + 0.05);
    }

    const speedMag = Math.hypot(this.playerVel.x, this.playerVel.z);
    if (speedMag > 0.08) {
      this.shufflePhase += dt * 16;
    }
    const bobY = speedMag > 0.08 ? Math.abs(Math.sin(this.shufflePhase)) * 0.024 : 0;
    const leanZ = -this.playerVel.x * 0.038;
    const leanX = this.playerVel.z * 0.03;

    // Serve precision cursor oscillation
    if (this.state === 'SERVE_PLAYER') {
      this.serveMeterPhase += dt * 3.6;
      this.serveMeterPos = 0.5 + 0.5 * Math.sin(this.serveMeterPhase);
      const cursorEl = document.getElementById('mg-meter-cursor');
      if (cursorEl) cursorEl.style.left = `${this.serveMeterPos * 100}%`;
    }

    // Handle Stroke / Serve Inputs
    if (inp.strokeIndex >= 0) {
      this._handleActionIndex(inp.strokeIndex);
    } else if (this.state === 'SERVE_PLAYER' && inp.confirmPressed) {
      this._handleActionIndex(0);
    }

    // Advance Stroke Animation
    if (this.playingStroke && this.strokeAnim) {
      this.strokeFrame += dt * this.strokeAnim.fps;
      if (
        !this.hitChecked &&
        this.strokeFrame >= this.playingStroke.hitFrame - 2 &&
        this.strokeFrame <= this.playingStroke.hitFrame + 4
      ) {
        this._checkHit();
      }
      if (this.strokeFrame >= this.strokeAnim.totalFrames) {
        const pose = this.timeline.evaluatePose(this.strokeAnim.totalFrames);
        this._applyPoseWithOffset(pose, bobY, leanX, leanZ);
        this.playingStroke = null;
        this.hud.querySelectorAll('.mg-stroke-btn').forEach((b) => b.classList.remove('active'));
      } else {
        const pose = this.timeline.evaluatePose(this.strokeFrame);
        this._applyPoseWithOffset(pose, bobY, leanX, leanZ);
      }
    } else if (this.idlePose) {
      this._applyPoseWithOffset(this.idlePose, bobY, leanX, leanZ);
    }

    if (this.state === 'SERVE_PLAYER') {
      this.ballPos.set(this.playerPos.x - 0.15, TABLE_Y + 0.25, this.playerPos.z + 0.45);
      this.ballMesh.position.copy(this.ballPos);
      return;
    }

    if (this.state === 'SERVE_AI') {
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) this._serveFromAI();
      return;
    }

    if (this.state === 'POINT_SCORED') {
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) this._prepareNextServe();
      return;
    }

    if (this.state !== 'RALLY') return;

    let g = GRAVITY;
    if (this.ballPhase === 'toPlayer' && this.ballType === 'backspin') g *= 0.82;
    if (this.ballPhase === 'toOpponent' && this.playingStroke?.spin === 'top') g *= 1.25;
    if (this.ballPhase === 'toOpponent' && this.playingStroke?.spin === 'smash') g *= 1.35;

    this.ballVel.y += g * dt;
    const prevZ = this.ballPos.z;
    this.ballPos.addScaledVector(this.ballVel, dt);

    // Net collision
    if (
      (prevZ < TABLE_NET_Z && this.ballPos.z >= TABLE_NET_Z) ||
      (prevZ > TABLE_NET_Z && this.ballPos.z <= TABLE_NET_Z)
    ) {
      if (
        Math.abs(this.ballPos.x) <= TABLE_HALF_W + 0.08 &&
        this.ballPos.y <= TABLE_Y + 0.1525 + BALL_R
      ) {
        if (this.ballPhase === 'toOpponent' || this.ballPhase === 'serveBouncePlayer') {
          this._awardPoint('ai', 'Rete!');
        } else {
          this._awardPoint('player', 'Rete Avversario!');
        }
        return;
      }
    }

    // Table bounce
    const onTableXZ =
      Math.abs(this.ballPos.x) <= TABLE_HALF_W &&
      this.ballPos.z >= TABLE_Z_MIN &&
      this.ballPos.z <= TABLE_Z_MAX;

    if (onTableXZ && this.ballPos.y <= TABLE_Y + BALL_R && this.ballVel.y < 0) {
      this.ballPos.y = TABLE_Y + BALL_R;
      this.ballVel.y = -this.ballVel.y * 0.82;

      if (this.ballPhase === 'serveBouncePlayer' && this.ballPos.z < TABLE_NET_Z) {
        // Player serve bounced on player's side -> now flies over net to opponent
        this.ballVel.y = this.pendingServeBounceVy || 2.3;
        this.ballPhase = 'toOpponent';
      } else if (this.ballPhase === 'serveBounceAI' && this.ballPos.z > TABLE_NET_Z) {
        // AI serve bounced on AI's side -> compute exact ballistic arc to player's court
        let gServe = GRAVITY;
        if (this.ballType === 'backspin') gServe *= 0.82;
        const tFlight = this.ballType === 'lob' ? 1.0 : this.ballType === 'short' ? 0.78 : 0.68;
        const dest = this.pendingAITarget || new THREE.Vector3(0, TABLE_Y + BALL_R, 1.15);
        this.ballVel.copy(this._computeBallisticVelocity(this.ballPos, dest, gServe, tFlight));
        this.ballPhase = 'toPlayer';
      } else if (this.ballPhase === 'toPlayer' && this.ballPos.z < TABLE_NET_Z) {
        this.playerHasBounced = true;
      } else if (this.ballPhase === 'toOpponent' && this.ballPos.z > TABLE_NET_Z) {
        this.opponentHasBounced = true;
      }
    }

    // Track opponent paddle smoothly toward incoming ball
    if (this.ballPhase === 'toOpponent') {
      this.oppPaddle.position.x = THREE.MathUtils.lerp(
        this.oppPaddle.position.x,
        THREE.MathUtils.clamp(this.ballPos.x, -TABLE_HALF_W, TABLE_HALF_W),
        Math.min(1, dt * 10)
      );
      this.oppPaddle.position.y = THREE.MathUtils.lerp(
        this.oppPaddle.position.y,
        Math.max(this.ballPos.y, TABLE_Y + 0.16),
        Math.min(1, dt * 10)
      );
    }

    // Out-of-bounds / Point resolution
    if (this.ballPhase === 'toPlayer' && (this.ballPos.z < -0.55 || this.ballPos.y < 0.05)) {
      this._awardPoint(this.playerHasBounced ? 'ai' : 'player', this.playerHasBounced ? 'Mancata!' : 'Palla fuori!');
    } else if (
      this.ballPhase === 'toOpponent' &&
      (this.ballPos.z > TABLE_Z_MAX + 0.12 || this.ballPos.y < 0.05)
    ) {
      if (this.opponentHasBounced) {
        // Smart AI returns almost everything except occasional Smashes
        const aiMiss = this.playingStroke?.id === 'anim_smash_jump' && Math.random() < 0.25;
        if (aiMiss) {
          this._awardPoint('player', 'Smash Vincente!');
        } else {
          this._aiReturnBall();
        }
      } else {
        this._awardPoint('ai', 'Palla fuori!');
      }
    } else if (this.ballPhase === 'serveBouncePlayer' && this.ballPos.y < 0.05) {
      this._awardPoint('ai', 'Servizio sbagliato!');
    } else if (this.ballPhase === 'serveBounceAI' && this.ballPos.y < 0.05) {
      this._awardPoint('player', 'Servizio sbagliato Avversario!');
    }

    this.ballMesh.position.copy(this.ballPos);
  }

  _updateScoreboard(server, remaining, isDeuce) {
    document.getElementById('mg-score-player').textContent = String(this.playerScore);
    document.getElementById('mg-score-ai').textContent = String(this.aiScore);
    document.getElementById('mg-serve-player').style.visibility = server === 'player' ? 'visible' : 'hidden';
    document.getElementById('mg-serve-ai').style.visibility = server === 'ai' ? 'visible' : 'hidden';
    const dots = '●'.repeat(remaining);
    document.getElementById('mg-serve-meta').textContent = isDeuce
      ? `VANTAGGI · Servizio: ${dots}`
      : `Servizi: ${dots}`;
  }

  _showFeedback(text, color) {
    const el = document.getElementById('mg-feedback');
    el.textContent = text;
    el.style.color = color;
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }
}
