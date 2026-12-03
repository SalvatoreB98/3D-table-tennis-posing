/**
 * Decoupled Input Manager for Keyboard + Gamepad API.
 * Handles movement axes, edge-triggered stroke actions, and gamepad hot-plugging.
 */
export class InputManager {
  constructor(onGamepadChange = null) {
    this.onGamepadChange = onGamepadChange;
    this.keysDown = new Set();
    this.keysJustPressed = new Set();

    this.gamepadIndex = null;
    this.prevButtons = [];
    this.deadzone = 0.18;

    this._onKeyDown = (e) => {
      if (!this.keysDown.has(e.code)) {
        this.keysJustPressed.add(e.code);
      }
      this.keysDown.add(e.code);
    };

    this._onKeyUp = (e) => {
      this.keysDown.delete(e.code);
    };

    this._onGamepadConnected = (e) => {
      this.gamepadIndex = e.gamepad.index;
      this.prevButtons = [];
      if (this.onGamepadChange) this.onGamepadChange(true, e.gamepad.id);
    };

    this._onGamepadDisconnected = (e) => {
      if (this.gamepadIndex === e.gamepad.index) {
        this.gamepadIndex = null;
        this.prevButtons = [];
        if (this.onGamepadChange) this.onGamepadChange(false, '');
      }
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('gamepadconnected', this._onGamepadConnected);
    window.addEventListener('gamepaddisconnected', this._onGamepadDisconnected);
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('gamepadconnected', this._onGamepadConnected);
    window.removeEventListener('gamepaddisconnected', this._onGamepadDisconnected);
  }

  _getActiveGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    if (this.gamepadIndex !== null && pads[this.gamepadIndex]) {
      return pads[this.gamepadIndex];
    }
    for (const p of pads) {
      if (p && p.connected) {
        this.gamepadIndex = p.index;
        if (this.onGamepadChange) this.onGamepadChange(true, p.id);
        return p;
      }
    }
    return null;
  }

  _applyDeadzone(val) {
    if (Math.abs(val) < this.deadzone) return 0;
    const sign = Math.sign(val);
    return (sign * (Math.abs(val) - this.deadzone)) / (1 - this.deadzone);
  }

  /**
   * Poll keyboard + gamepad state once per frame.
   * Returns { moveX, moveZ, strokeIndex, confirmPressed, exitPressed }
   */
  poll() {
    let moveX = 0;
    let moveZ = 0;

    // Keyboard movement (A/D or Left/Right for X, W/S or Up/Down for Z)
    // Note: Camera is behind player looking toward +Z, so +X is to the left on screen!
    // Wait: let's match screen-space left/right intuitively:
    // Player faces +Z, camera is at -Z looking at +Z -> Screen Right is -X, Screen Left is +X!
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) moveX += 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) moveX -= 1;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) moveZ += 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) moveZ -= 1;

    let strokeIndex = -1;
    for (let i = 1; i <= 7; i++) {
      if (this.keysJustPressed.has(`Digit${i}`) || this.keysJustPressed.has(`Numpad${i}`)) {
        strokeIndex = i - 1;
        break;
      }
    }

    let confirmPressed =
      this.keysJustPressed.has('Space') || this.keysJustPressed.has('Enter');
    const exitPressed = this.keysJustPressed.has('Escape');

    // Clear keyboard edge triggers
    this.keysJustPressed.clear();

    // Gamepad polling
    let lookX = 0;
    let lookY = 0;
    const gp = this._getActiveGamepad();
    if (gp) {
      const axX = this._applyDeadzone(gp.axes[0] || 0);
      const axY = this._applyDeadzone(gp.axes[1] || 0);
      lookX = this._applyDeadzone(gp.axes[2] || 0);
      lookY = this._applyDeadzone(gp.axes[3] || 0);

      // Left stick & D-pad (D-pad: 14=Left, 15=Right, 12=Up, 13=Down)
      const dLeft = gp.buttons[14]?.pressed ? 1 : 0;
      const dRight = gp.buttons[15]?.pressed ? 1 : 0;
      const dUp = gp.buttons[12]?.pressed ? 1 : 0;
      const dDown = gp.buttons[13]?.pressed ? 1 : 0;

      // Screen-space mapping: Left (+X), Right (-X), Up (+Z), Down (-Z)
      moveX += -axX + (dLeft - dRight);
      moveZ += -axY + (dUp - dDown);

      const isPressed = (idx) => {
        const b = gp.buttons[idx];
        return b ? b.pressed || b.value > 0.45 : false;
      };
      const justPressed = (idx) => isPressed(idx) && !this.prevButtons[idx];

      // Standard Xbox/PS layout mapping:
      // 0 (A/Cross): Top Dritto (idx 0)
      // 2 (X/Square): Top Rovescio (idx 1)
      // 1 (B/Circle): Push Dritto (idx 2)
      // 3 (Y/Triangle): Push Rovescio (idx 3)
      // 5 (R1/RB): Apertura Taglio (idx 4)
      // 7 (R2/RT): Smash Salto (idx 5)
      // 4 (L1/LB): Block Rovescio (idx 6)
      const btnMap = [
        [0, 0],
        [2, 1],
        [1, 2],
        [3, 3],
        [5, 4],
        [7, 5],
        [4, 6],
      ];

      for (const [gpBtn, sIdx] of btnMap) {
        if (justPressed(gpBtn)) {
          strokeIndex = sIdx;
          break;
        }
      }

      if (justPressed(0) || justPressed(7)) {
        confirmPressed = true;
      }

      // Save button states for next frame
      this.prevButtons = gp.buttons.map((_, i) => isPressed(i));
    }

    // Clamp combined movement vector
    const len = Math.hypot(moveX, moveZ);
    if (len > 1) {
      moveX /= len;
      moveZ /= len;
    }

    return { moveX, moveZ, lookX, lookY, strokeIndex, confirmPressed, exitPressed };
  }
}
