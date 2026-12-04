(function (Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('Color+ must be run unsandboxed for full compatibility');
  }

  class ColorPlus {
    getInfo() {
      return {
        id: 'jwklongColorPlus',
        name: 'Color+',
        color1: '#FF4D88',
        color2: '#E63973',
        color3: '#CC2960',
        blocks: [
          {
            blockType: Scratch.BlockType.LABEL,
            text: 'Conversions & Creation'
          },
          {
            opcode: 'fromHex',
            blockType: Scratch.BlockType.REPORTER,
            text: 'color [HEX]',
            arguments: {
              HEX: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          },
          {
            opcode: 'fromRGB',
            blockType: Scratch.BlockType.REPORTER,
            text: 'rgb r: [R] g: [G] b: [B]',
            arguments: {
              R: { type: Scratch.ArgumentType.NUMBER, defaultValue: 255 },
              G: { type: Scratch.ArgumentType.NUMBER, defaultValue: 77 },
              B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 136 }
            }
          },
          {
            opcode: 'fromRGBA',
            blockType: Scratch.BlockType.REPORTER,
            text: 'rgba r: [R] g: [G] b: [B] a: [A]',
            arguments: {
              R: { type: Scratch.ArgumentType.NUMBER, defaultValue: 255 },
              G: { type: Scratch.ArgumentType.NUMBER, defaultValue: 77 },
              B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 136 },
              A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 255 }
            }
          },
          {
            opcode: 'fromHSV',
            blockType: Scratch.BlockType.REPORTER,
            text: 'hsv h: [H] s: [S] v: [V]',
            arguments: {
              H: { type: Scratch.ArgumentType.NUMBER, defaultValue: 340 },
              S: { type: Scratch.ArgumentType.NUMBER, defaultValue: 70 },
              V: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }
            }
          },
          {
            opcode: 'fromCMYK',
            blockType: Scratch.BlockType.REPORTER,
            text: 'cmyk c: [C] m: [M] y: [Y] k: [K]',
            arguments: {
              C: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              M: { type: Scratch.ArgumentType.NUMBER, defaultValue: 70 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 47 },
              K: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }
            }
          },
          {
            opcode: 'randomColor',
            blockType: Scratch.BlockType.REPORTER,
            text: 'random [TYPE] color',
            arguments: {
              TYPE: {
                type: Scratch.ArgumentType.STRING,
                menu: 'randomTypes',
                defaultValue: 'any'
              }
            }
          },

          {
            blockType: Scratch.BlockType.LABEL,
            text: 'Extraction & Analysis'
          },
          {
            opcode: 'getComponent',
            blockType: Scratch.BlockType.REPORTER,
            text: '[COMPONENT] of [COLOR]',
            arguments: {
              COMPONENT: {
                type: Scratch.ArgumentType.STRING,
                menu: 'components',
                defaultValue: 'red'
              },
              COLOR: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          },
          {
            opcode: 'getLuminance',
            blockType: Scratch.BlockType.REPORTER,
            text: 'perceived brightness of [COLOR]',
            arguments: {
              COLOR: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          },
          {
            opcode: 'getContrast',
            blockType: Scratch.BlockType.REPORTER,
            text: 'contrast ratio between [COLOR1] and [COLOR2]',
            arguments: {
              COLOR1: { type: Scratch.ArgumentType.COLOR, defaultValue: '#FFFFFF' },
              COLOR2: { type: Scratch.ArgumentType.COLOR, defaultValue: '#FF4D88' }
            }
          },
          {
            opcode: 'isDark',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is [COLOR] a dark color?',
            arguments: {
              COLOR: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          },
          {
            opcode: 'colorDistance',
            blockType: Scratch.BlockType.REPORTER,
            text: 'visual difference between [COLOR1] and [COLOR2]',
            arguments: {
              COLOR1: { type: Scratch.ArgumentType.COLOR, defaultValue: '#FF4D88' },
              COLOR2: { type: Scratch.ArgumentType.COLOR, defaultValue: '#4D88FF' }
            }
          },

          {
            blockType: Scratch.BlockType.LABEL,
            text: 'Manipulation & Harmonies'
          },
          {
            opcode: 'mixColors',
            blockType: Scratch.BlockType.REPORTER,
            text: 'mix [COLOR1] and [COLOR2] by [AMOUNT]%',
            arguments: {
              COLOR1: { type: Scratch.ArgumentType.COLOR, defaultValue: '#FF4D88' },
              COLOR2: { type: Scratch.ArgumentType.COLOR, defaultValue: '#4D88FF' },
              AMOUNT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 50 }
            }
          },
          {
            opcode: 'shiftColor',
            blockType: Scratch.BlockType.REPORTER,
            text: 'adjust [PROPERTY] of [COLOR] by [AMOUNT]',
            arguments: {
              PROPERTY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'shiftProperties',
                defaultValue: 'hue'
              },
              COLOR: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              },
              AMOUNT: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 20
              }
            }
          },
          {
            opcode: 'invertColor',
            blockType: Scratch.BlockType.REPORTER,
            text: 'invert [COLOR]',
            arguments: {
              COLOR: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          },
          {
            opcode: 'grayscaleColor',
            blockType: Scratch.BlockType.REPORTER,
            text: 'grayscale of [COLOR]',
            arguments: {
              COLOR: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          },
          {
            opcode: 'harmonyColor',
            blockType: Scratch.BlockType.REPORTER,
            text: '[HARMONY] harmony of [COLOR]',
            arguments: {
              HARMONY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'harmonies',
                defaultValue: 'complementary'
              },
              COLOR: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          },
          {
            opcode: 'readableTextColor',
            blockType: Scratch.BlockType.REPORTER,
            text: 'best text color on [BG]',
            arguments: {
              BG: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: '#FF4D88'
              }
            }
          }
        ],
        menus: {
          components: {
            acceptReporters: true,
            items: ['red', 'green', 'blue', 'alpha', 'hue', 'saturation', 'brightness', 'hex']
          },
          randomTypes: {
            acceptReporters: true,
            items: ['any', 'pastel', 'neon', 'dark', 'warm', 'cool']
          },
          shiftProperties: {
            acceptReporters: true,
            items: ['hue', 'saturation', 'brightness']
          },
          harmonies: {
            acceptReporters: true,
            items: [
              'complementary',
              'analogous left',
              'analogous right',
              'triadic 1',
              'triadic 2',
              'split complementary 1',
              'split complementary 2'
            ]
          }
        }
      };
    }

    _parseColor(input) {
      let str = String(input).trim();
      if (str.startsWith('#')) str = str.slice(1);
      if (str.length === 3) {
        str = str.split('').map(c => c + c).join('');
      }
      if (str.length === 6 || str.length === 8) {
        const r = parseInt(str.slice(0, 2), 16) || 0;
        const g = parseInt(str.slice(2, 4), 16) || 0;
        const b = parseInt(str.slice(4, 6), 16) || 0;
        const a = str.length === 8 ? (parseInt(str.slice(6, 8), 16) || 255) : 255;
        return { r, g, b, a };
      }
      const num = Number(input);
      if (!isNaN(num)) {
        return {
          r: (num >> 16) & 255,
          g: (num >> 8) & 255,
          b: num & 255,
          a: 255
        };
      }
      return { r: 0, g: 0, b: 0, a: 255 };
    }

    _toHex({ r, g, b, a = 255 }, includeAlpha = false) {
      const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
      const hex = n => clamp(n).toString(16).padStart(2, '0').toUpperCase();
      return `#${hex(r)}${hex(g)}${hex(b)}${includeAlpha && a < 255 ? hex(a) : ''}`;
    }

    _rgbToHsv(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      const d = max - min;
      let h = 0;
      const s = max === 0 ? 0 : d / max;
      const v = max;

      if (max !== min) {
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
      return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        v: Math.round(v * 100)
      };
    }

    _hsvToRgb(h, s, v) {
      h = ((h % 360) + 360) % 360;
      s = Math.max(0, Math.min(100, s)) / 100;
      v = Math.max(0, Math.min(100, v)) / 100;

      const c = v * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = v - c;
      let r = 0, g = 0, b = 0;

      if (h < 60) { r = c; g = x; b = 0; }
      else if (h < 120) { r = x; g = c; b = 0; }
      else if (h < 180) { r = 0; g = c; b = x; }
      else if (h < 240) { r = 0; g = x; b = c; }
      else if (h < 300) { r = x; g = 0; b = c; }
      else { r = c; g = 0; b = x; }

      return {
        r: Math.round((r + m) * 255),
        g: Math.round((g + m) * 255),
        b: Math.round((b + m) * 255)
      };
    }

    _relativeLuminance({ r, g, b }) {
      const srgb = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
    }

    fromHex({ HEX }) {
      return this._toHex(this._parseColor(HEX), true);
    }

    fromRGB({ R, G, B }) {
      return this._toHex({ r: Number(R), g: Number(G), b: Number(B) });
    }

    fromRGBA({ R, G, B, A }) {
      return this._toHex({ r: Number(R), g: Number(G), b: Number(B), a: Number(A) }, true);
    }

    fromHSV({ H, S, V }) {
      return this._toHex(this._hsvToRgb(Number(H), Number(S), Number(V)));
    }

    fromCMYK({ C, M, Y, K }) {
      const c = Math.max(0, Math.min(100, Number(C))) / 100;
      const m = Math.max(0, Math.min(100, Number(M))) / 100;
      const y = Math.max(0, Math.min(100, Number(Y))) / 100;
      const k = Math.max(0, Math.min(100, Number(K))) / 100;

      const r = 255 * (1 - c) * (1 - k);
      const g = 255 * (1 - m) * (1 - k);
      const b = 255 * (1 - y) * (1 - k);
      return this._toHex({ r, g, b });
    }

    randomColor({ TYPE }) {
      let h = Math.random() * 360;
      let s = Math.random() * 100;
      let v = Math.random() * 100;

      switch (TYPE) {
        case 'pastel':
          s = 25 + Math.random() * 25;
          v = 85 + Math.random() * 15;
          break;
        case 'neon':
          s = 90 + Math.random() * 10;
          v = 95 + Math.random() * 5;
          break;
        case 'dark':
          s = 40 + Math.random() * 60;
          v = 10 + Math.random() * 25;
          break;
        case 'warm':
          h = (Math.random() * 90 - 30 + 360) % 360;
          s = 65 + Math.random() * 35;
          v = 75 + Math.random() * 25;
          break;
        case 'cool':
          h = 150 + Math.random() * 130;
          s = 60 + Math.random() * 40;
          v = 70 + Math.random() * 30;
          break;
      }
      return this._toHex(this._hsvToRgb(h, s, v));
    }

    getComponent({ COMPONENT, COLOR }) {
      const rgb = this._parseColor(COLOR);
      const hsv = this._rgbToHsv(rgb.r, rgb.g, rgb.b);
      switch (COMPONENT) {
        case 'red': return rgb.r;
        case 'green': return rgb.g;
        case 'blue': return rgb.b;
        case 'alpha': return rgb.a;
        case 'hue': return hsv.h;
        case 'saturation': return hsv.s;
        case 'brightness': return hsv.v;
        case 'hex': return this._toHex(rgb, true);
        default: return 0;
      }
    }

    getLuminance({ COLOR }) {
      const lum = this._relativeLuminance(this._parseColor(COLOR));
      return Math.round(lum * 1000) / 10;
    }

    getContrast({ COLOR1, COLOR2 }) {
      const l1 = this._relativeLuminance(this._parseColor(COLOR1));
      const l2 = this._relativeLuminance(this._parseColor(COLOR2));
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      return Math.round(ratio * 100) / 100;
    }

    isDark({ COLOR }) {
      return this._relativeLuminance(this._parseColor(COLOR)) < 0.179;
    }

    colorDistance({ COLOR1, COLOR2 }) {
      const c1 = this._parseColor(COLOR1);
      const c2 = this._parseColor(COLOR2);
      const dist = Math.sqrt(
        Math.pow(c1.r - c2.r, 2) +
        Math.pow(c1.g - c2.g, 2) +
        Math.pow(c1.b - c2.b, 2)
      );
      return Math.round((dist / 441.67) * 1000) / 10;
    }

    mixColors({ COLOR1, COLOR2, AMOUNT }) {
      const c1 = this._parseColor(COLOR1);
      const c2 = this._parseColor(COLOR2);
      const t = Math.max(0, Math.min(1, Number(AMOUNT) / 100));
      return this._toHex({
        r: c1.r + (c2.r - c1.r) * t,
        g: c1.g + (c2.g - c1.g) * t,
        b: c1.b + (c2.b - c1.b) * t,
        a: c1.a + (c2.a - c1.a) * t
      }, true);
    }

    shiftColor({ PROPERTY, COLOR, AMOUNT }) {
      const rgb = this._parseColor(COLOR);
      const hsv = this._rgbToHsv(rgb.r, rgb.g, rgb.b);
      const delta = Number(AMOUNT);

      if (PROPERTY === 'hue') hsv.h += delta;
      if (PROPERTY === 'saturation') hsv.s += delta;
      if (PROPERTY === 'brightness') hsv.v += delta;

      return this._toHex(this._hsvToRgb(hsv.h, hsv.s, hsv.v));
    }

    invertColor({ COLOR }) {
      const { r, g, b, a } = this._parseColor(COLOR);
      return this._toHex({ r: 255 - r, g: 255 - g, b: 255 - b, a }, true);
    }

    grayscaleColor({ COLOR }) {
      const { r, g, b, a } = this._parseColor(COLOR);
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;
      return this._toHex({ r: gray, g: gray, b: gray, a }, true);
    }

    harmonyColor({ HARMONY, COLOR }) {
      const rgb = this._parseColor(COLOR);
      const hsv = this._rgbToHsv(rgb.r, rgb.g, rgb.b);
      const offsets = {
        'complementary': 180,
        'analogous left': -30,
        'analogous right': 30,
        'triadic 1': 120,
        'triadic 2': 240,
        'split complementary 1': 150,
        'split complementary 2': 210
      };
      const shift = offsets[HARMONY] || 0;
      return this._toHex(this._hsvToRgb(hsv.h + shift, hsv.s, hsv.v));
    }

    readableTextColor({ BG }) {
      return this._relativeLuminance(this._parseColor(BG)) > 0.179 ? '#000000' : '#FFFFFF';
    }
  }

  Scratch.extensions.register(new ColorPlus());
})(Scratch);
