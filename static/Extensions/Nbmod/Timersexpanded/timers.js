(function (Scratch) {
  'use strict';

  class TimersExpansion {
    constructor() {
      this.timers = new Map();
      this._lastTick = performance.now();

      // Main Scratch built-in timer state
      this._mainPaused = false;
      this._mainElapsedMs = 0;
      this._mainSpeed = 1;
      this._hookedClock = false;

      this._hookBuiltInTimer();
      this._startLoop();

      if (Scratch.vm && Scratch.vm.runtime) {
        Scratch.vm.runtime.on('PROJECT_START', () => {
          this._hookBuiltInTimer();
          this._mainPaused = false;
          this._mainElapsedMs = 0;
          this._mainSpeed = 1;
        });

        Scratch.vm.runtime.on('PROJECT_STOP_ALL', () => {
          for (const timer of this.timers.values()) {
            timer.running = false;
          }
        });
      }
    }

    _hookBuiltInTimer() {
      if (this._hookedClock) return;
      const clock = Scratch.vm && Scratch.vm.runtime && Scratch.vm.runtime.ioDevices && Scratch.vm.runtime.ioDevices.clock;
      if (!clock) return;

      this._hookedClock = true;
      this._mainElapsedMs = clock.projectTimer() * 1000;

      // Override built-in "timer" reporter
      clock.projectTimer = () => {
        return Math.max(0, this._mainElapsedMs / 1000);
      };

      // Override built-in "reset timer" stack block
      clock.resetProjectTimer = () => {
        this._mainElapsedMs = 0;
      };
    }

    _startLoop() {
      const tick = (now) => {
        const dtMs = Math.max(0, now - this._lastTick);
        this._lastTick = now;

        this._hookBuiltInTimer();

        // Advance built-in Scratch timer
        if (!this._mainPaused) {
          this._mainElapsedMs = Math.max(0, this._mainElapsedMs + dtMs * this._mainSpeed);
        }

        // Advance custom named timers
        for (const timer of this.timers.values()) {
          if (!timer.running) continue;

          if (timer.mode === 'stopwatch') {
            timer.elapsedMs += dtMs * this._mainSpeed;
          } else {
            timer.remainingMs = Math.max(0, timer.remainingMs - dtMs * this._mainSpeed);
            if (timer.remainingMs <= 0) {
              timer.running = false;
              timer.finished = true;
            }
          }
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    _getOrCreate(name) {
      const key = String(name ?? 'default').trim() || 'default';
      if (!this.timers.has(key)) {
        this.timers.set(key, {
          name: key,
          mode: 'stopwatch',
          elapsedMs: 0,
          durationMs: 0,
          remainingMs: 0,
          running: false,
          finished: false
        });
      }
      return this.timers.get(key);
    }

    _formatTime(ms) {
      const totalSeconds = Math.max(0, Math.floor(ms / 1000));
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const pad = (n) => String(n).padStart(2, '0');
      return hours > 0
        ? `${hours}:${pad(minutes)}:${pad(seconds)}`
        : `${pad(minutes)}:${pad(seconds)}`;
    }

    getInfo() {
      return {
        id: 'timersExpansion',
        name: 'Timers Expansion',
        color1: '#5CB1D6',
        color2: '#47A8D1',
        color3: '#2E8EB8',
        blocks: [
          {
            blockType: Scratch.BlockType.LABEL,
            text: 'Built-in Timer Controls'
          },
          {
            opcode: 'pauseMainTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'pause main timer'
          },
          {
            opcode: 'resumeMainTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'resume main timer'
          },
          {
            opcode: 'setMainTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set main timer to [SEC] sec',
            arguments: {
              SEC: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 10
              }
            }
          },
          {
            opcode: 'changeMainTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'change main timer by [SEC] sec',
            arguments: {
              SEC: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 5
              }
            }
          },
          {
            opcode: 'setTimerSpeed',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set timer speed to [MULT]x',
            arguments: {
              MULT: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 1
              }
            }
          },
          {
            opcode: 'mainTimerFormatted',
            blockType: Scratch.BlockType.REPORTER,
            text: 'main timer formatted'
          },
          {
            opcode: 'timerSpeed',
            blockType: Scratch.BlockType.REPORTER,
            text: 'timer speed'
          },
          {
            opcode: 'isMainTimerPaused',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'main timer paused?'
          },
          {
            opcode: 'whenMainTimerGreater',
            blockType: Scratch.BlockType.HAT,
            text: 'when timer > [SEC]',
            arguments: {
              SEC: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 10
              }
            }
          },

          '---',
          {
            blockType: Scratch.BlockType.LABEL,
            text: 'Custom Named Timers'
          },
          {
            opcode: 'createStopwatch',
            blockType: Scratch.BlockType.COMMAND,
            text: 'create stopwatch [NAME]',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'createCountdown',
            blockType: Scratch.BlockType.COMMAND,
            text: 'create countdown [NAME] for [SEC] sec',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'round'
              },
              SEC: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 30
              }
            }
          },
          {
            opcode: 'startTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'start timer [NAME]',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'pauseTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'pause timer [NAME]',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'resetTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'reset timer [NAME]',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'adjustTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'add [SEC] sec to timer [NAME]',
            arguments: {
              SEC: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 5
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'round'
              }
            }
          },
          {
            opcode: 'deleteTimer',
            blockType: Scratch.BlockType.COMMAND,
            text: 'delete timer [NAME]',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'clearAllTimers',
            blockType: Scratch.BlockType.COMMAND,
            text: 'delete all timers'
          },
          {
            opcode: 'getSeconds',
            blockType: Scratch.BlockType.REPORTER,
            text: 'timer [NAME] seconds',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'getFormatted',
            blockType: Scratch.BlockType.REPORTER,
            text: 'timer [NAME] formatted',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'getAllTimersJson',
            blockType: Scratch.BlockType.REPORTER,
            text: 'all timers JSON'
          },
          {
            opcode: 'isRunning',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'timer [NAME] running?',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'lap1'
              }
            }
          },
          {
            opcode: 'isFinished',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'countdown [NAME] finished?',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'round'
              }
            }
          },
          {
            opcode: 'whenFinished',
            blockType: Scratch.BlockType.HAT,
            text: 'when countdown [NAME] finishes',
            arguments: {
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'round'
              }
            }
          }
        ]
      };
    }

    // --- Built-in Timer Methods ---
    pauseMainTimer() {
      this._hookBuiltInTimer();
      this._mainPaused = true;
    }

    resumeMainTimer() {
      this._hookBuiltInTimer();
      this._mainPaused = false;
    }

    setMainTimer(args) {
      this._hookBuiltInTimer();
      this._mainElapsedMs = Math.max(0, (Number(args.SEC) || 0) * 1000);
    }

    changeMainTimer(args) {
      this._hookBuiltInTimer();
      this._mainElapsedMs = Math.max(0, this._mainElapsedMs + (Number(args.SEC) || 0) * 1000);
    }

    setTimerSpeed(args) {
      this._mainSpeed = Math.max(0, Number(args.MULT) || 0);
    }

    mainTimerFormatted() {
      this._hookBuiltInTimer();
      return this._formatTime(this._mainElapsedMs);
    }

    timerSpeed() {
      return this._mainSpeed;
    }

    isMainTimerPaused() {
      return this._mainPaused;
    }

    whenMainTimerGreater(args) {
      this._hookBuiltInTimer();
      return (this._mainElapsedMs / 1000) > (Number(args.SEC) || 0);
    }

    // --- Custom Named Timers Methods ---
    createStopwatch(args) {
      const t = this._getOrCreate(args.NAME);
      t.mode = 'stopwatch';
      t.elapsedMs = 0;
      t.durationMs = 0;
      t.remainingMs = 0;
      t.running = false;
      t.finished = false;
    }

    createCountdown(args) {
      const t = this._getOrCreate(args.NAME);
      const ms = Math.max(0, Number(args.SEC) * 1000 || 0);
      t.mode = 'countdown';
      t.elapsedMs = 0;
      t.durationMs = ms;
      t.remainingMs = ms;
      t.running = false;
      t.finished = false;
    }

    startTimer(args) {
      const t = this._getOrCreate(args.NAME);
      if (t.mode === 'countdown' && t.remainingMs <= 0 && t.durationMs > 0) {
        t.remainingMs = t.durationMs;
      }
      t.finished = false;
      t.running = true;
    }

    pauseTimer(args) {
      const t = this._getOrCreate(args.NAME);
      t.running = false;
    }

    resetTimer(args) {
      const t = this._getOrCreate(args.NAME);
      t.running = false;
      t.finished = false;
      if (t.mode === 'stopwatch') {
        t.elapsedMs = 0;
      } else {
        t.remainingMs = t.durationMs;
      }
    }

    adjustTimer(args) {
      const t = this._getOrCreate(args.NAME);
      const deltaMs = (Number(args.SEC) || 0) * 1000;
      if (t.mode === 'stopwatch') {
        t.elapsedMs = Math.max(0, t.elapsedMs + deltaMs);
      } else {
        t.remainingMs = Math.max(0, t.remainingMs + deltaMs);
        if (t.remainingMs > 0) t.finished = false;
      }
    }

    deleteTimer(args) {
      const key = String(args.NAME ?? '').trim();
      this.timers.delete(key);
    }

    clearAllTimers() {
      this.timers.clear();
    }

    getSeconds(args) {
      const t = this._getOrCreate(args.NAME);
      const ms = t.mode === 'stopwatch' ? t.elapsedMs : t.remainingMs;
      return Number((ms / 1000).toFixed(2));
    }

    getFormatted(args) {
      const t = this._getOrCreate(args.NAME);
      const ms = t.mode === 'stopwatch' ? t.elapsedMs : t.remainingMs;
      return this._formatTime(ms);
    }

    getAllTimersJson() {
      const list = [];
      for (const t of this.timers.values()) {
        list.push({
          name: t.name,
          mode: t.mode,
          seconds: Number(((t.mode === 'stopwatch' ? t.elapsedMs : t.remainingMs) / 1000).toFixed(2)),
          running: t.running,
          finished: t.finished
        });
      }
      return JSON.stringify(list);
    }

    isRunning(args) {
      const t = this._getOrCreate(args.NAME);
      return t.running;
    }

    isFinished(args) {
      const t = this._getOrCreate(args.NAME);
      return t.mode === 'countdown' && t.finished;
    }

    whenFinished(args) {
      const t = this._getOrCreate(args.NAME);
      return t.mode === 'countdown' && t.finished;
    }
  }

  Scratch.extensions.register(new TimersExpansion());
})(Scratch);
