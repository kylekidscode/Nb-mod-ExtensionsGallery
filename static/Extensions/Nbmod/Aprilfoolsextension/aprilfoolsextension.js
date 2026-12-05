(function (Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) {
    throw new Error("April Fools 15-Block Extension must be run unsandboxed.");
  }

  class AprilFoolsExtension {
    constructor() {
      this.chaos = 42;
      this.flipped = false;
      this.originalTitle = document.title;
    }

    getInfo() {
      return {
        id: "aprilFools15",
        name: "April Fools Chaos",
        color1: "#ff6b35",
        color2: "#e8531e",
        blocks: [
          // 1. Fake crash overlay
          {
            opcode: "fakeCrash",
            blockType: Scratch.BlockType.COMMAND,
            text: "trigger fake crash screen"
          },
          // 2. Flip stage
          {
            opcode: "flipStage",
            blockType: Scratch.BlockType.COMMAND,
            text: "toggle upside-down stage"
          },
          // 3. Wiggle canvas
          {
            opcode: "wiggleCanvas",
            blockType: Scratch.BlockType.COMMAND,
            text: "wiggle stage for [SECS] seconds",
            arguments: {
              SECS: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 1
              }
            }
          },
          // 4. Fake lag
          {
            opcode: "fakeLag",
            blockType: Scratch.BlockType.COMMAND,
            text: "fake lag for [MS] ms",
            arguments: {
              MS: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 500
              }
            }
          },
          // 5. Randomize stage hue
          {
            opcode: "randomHue",
            blockType: Scratch.BlockType.COMMAND,
            text: "randomize stage colors"
          },
          // 6. Play silly beep
          {
            opcode: "sillyTone",
            blockType: Scratch.BlockType.COMMAND,
            text: "play silly april fools beep"
          },
          // 7. Change browser tab title
          {
            opcode: "setTabTitle",
            blockType: Scratch.BlockType.COMMAND,
            text: "set tab title to [TITLE]",
            arguments: {
              TITLE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "404: Blocks Not Found"
              }
            }
          },
          // 8. Restore browser tab title
          {
            opcode: "resetTabTitle",
            blockType: Scratch.BlockType.COMMAND,
            text: "restore original tab title"
          },
          // 9. Spawn floating badge
          {
            opcode: "spawnBadge",
            blockType: Scratch.BlockType.COMMAND,
            text: "pop up april fools notice"
          },
          // 10. Increase chaos meter
          {
            opcode: "boostChaos",
            blockType: Scratch.BlockType.COMMAND,
            text: "boost chaos by [AMT]",
            arguments: {
              AMT: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 15
              }
            }
          },
          // 11. Chaos meter reporter
          {
            opcode: "getChaos",
            blockType: Scratch.BlockType.REPORTER,
            text: "chaos meter %"
          },
          // 12. Fake battery reporter
          {
            opcode: "fakeBattery",
            blockType: Scratch.BlockType.REPORTER,
            text: "fake battery %"
          },
          // 13. Coding excuse reporter
          {
            opcode: "codingExcuse",
            blockType: Scratch.BlockType.REPORTER,
            text: "random coding excuse"
          },
          // 14. Mocking case reporter
          {
            opcode: "mockingCase",
            blockType: Scratch.BlockType.REPORTER,
            text: "mOcKiNg case [TEXT]",
            arguments: {
              TEXT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "april fools"
              }
            }
          },
          // 15. Is today April Fools boolean
          {
            opcode: "isAprilFools",
            blockType: Scratch.BlockType.BOOLEAN,
            text: "is today april fools?"
          }
        ]
      };
    }

    _getStageElement() {
      return document.querySelector("[class*='stage-wrapper_stage-wrapper']") || Scratch.vm.renderer.canvas;
    }

    fakeCrash() {
      const overlay = document.createElement("div");
      overlay.textContent = "CRITICAL ERROR: Too many cat blocks detected! (April Fools)";
      Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        background: "rgba(20, 20, 30, 0.92)",
        color: "#ff6b35",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "monospace",
        fontSize: "20px",
        padding: "24px",
        textAlign: "center",
        zIndex: "99999",
        transition: "opacity 0.5s ease"
      });
      document.body.appendChild(overlay);
      setTimeout(() => {
        overlay.style.opacity = "0";
        setTimeout(() => overlay.remove(), 500);
      }, 1500);
    }

    flipStage() {
      const el = this._getStageElement();
      if (!el) return;
      this.flipped = !this.flipped;
      el.style.transition = "transform 0.3s ease";
      el.style.transform = this.flipped ? "rotate(180deg)" : "";
    }

    wiggleCanvas(args) {
      const el = this._getStageElement();
      if (!el) return;
      const secs = Math.max(0.1, Number(args.SECS) || 1);
      const start = performance.now();
      const orig = el.style.transform || "";
      const step = (now) => {
        const elapsed = (now - start) / 1000;
        if (elapsed >= secs) {
          el.style.transform = orig;
          return;
        }
        const dx = Math.sin(now * 0.05) * 6;
        const dy = Math.cos(now * 0.07) * 4;
        el.style.transform = `${orig} translate(${dx}px, ${dy}px)`.trim();
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    fakeLag(args) {
      const ms = Math.min(3000, Math.max(0, Number(args.MS) || 0));
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    randomHue() {
      const el = this._getStageElement();
      if (!el) return;
      const deg = Math.floor(Math.random() * 360);
      el.style.filter = `hue-rotate(${deg}deg)`;
    }

    sillyTone() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    }

    setTabTitle(args) {
      document.title = String(args.TITLE);
    }

    resetTabTitle() {
      document.title = this.originalTitle;
    }

    spawnBadge() {
      const badge = document.createElement("div");
      badge.textContent = "April Fools!";
      Object.assign(badge.style, {
        position: "fixed",
        top: `${15 + Math.random() * 65}%`,
        left: `${15 + Math.random() * 65}%`,
        background: "#ff6b35",
        color: "#ffffff",
        padding: "8px 14px",
        borderRadius: "999px",
        fontWeight: "bold",
        fontFamily: "sans-serif",
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        zIndex: "99998",
        pointerEvents: "none"
      });
      document.body.appendChild(badge);
      setTimeout(() => badge.remove(), 1800);
    }

    boostChaos(args) {
      this.chaos += Number(args.AMT) || 0;
    }

    getChaos() {
      return this.chaos;
    }

    fakeBattery() {
      return Math.floor(Math.random() * 101);
    }

    codingExcuse() {
      const excuses = [
        "It worked on my imaginary sprite.",
        "The semicolon went on vacation.",
        "A rogue broadcast swallowed the variable.",
        "Off-by-one frame error."
      ];
      return excuses[Math.floor(Math.random() * excuses.length)];
    }

    mockingCase(args) {
      const str = String(args.TEXT);
      let out = "";
      for (let i = 0; i < str.length; i++) {
        out += i % 2 === 0 ? str[i].toLowerCase() : str[i].toUpperCase();
      }
      return out;
    }

    isAprilFools() {
      const now = new Date();
      return now.getMonth() === 3 && now.getDate() === 1;
    }
  }

  Scratch.extensions.register(new AprilFoolsExtension());
})(Scratch);
