(function (Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('10 Million Color Palettes must run unsandboxed.');
  }

  const TOTAL_PALETTES = 10000000;
  let currentPaletteId = '1';
  let cachedId = null;
  let cachedColors = ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'];

  // Stores user-imported palettes mapped by custom string/number IDs
  const customPalettes = new Map();

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;

    if (h < 60) { r = c; g = x; b = 0; }
    else if (h < 120) { r = x; g = c; b = 0; }
    else if (h < 180) { r = 0; g = c; b = x; }
    else if (h < 240) { r = 0; g = x; b = c; }
    else if (h < 300) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }

    const toHex = (n) => Math.round((n + m) * 255).toString(16).padStart(2, '0').toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function normalizeHex(color) {
    if (typeof color !== 'string') return null;
    let hex = color.trim();
    if (!hex.startsWith('#')) hex = '#' + hex;
    if (/^#[0-9A-Fa-f]{3}$/.test(hex)) {
      hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    return /^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(hex) ? hex.toUpperCase() : null;
  }

  function parseColorArray(jsonInput) {
    try {
      const parsed = typeof jsonInput === 'string' ? JSON.parse(jsonInput) : jsonInput;
      if (!Array.isArray(parsed)) return null;
      const validColors = parsed.map(normalizeHex).filter(Boolean);
      return validColors.length > 0 ? validColors : null;
    } catch (e) {
      return null;
    }
  }

  function getPaletteById(rawId) {
    const key = String(rawId ?? '1').trim();

    // 1. Check user-imported custom palettes first (allows overriding 1-10M or using custom IDs)
    if (customPalettes.has(key)) {
      return customPalettes.get(key);
    }

    // 2. Fall back to procedural 1 - 10,000,000 generator
    const num = Math.floor(Number(key)) || 1;
    const id = Math.max(1, Math.min(TOTAL_PALETTES, num));
    if (id === cachedId) return cachedColors;

    const rand = mulberry32(id * 2654435761);
    const baseHue = rand() * 360;
    const mode = id % 6;
    const colors = [];

    for (let i = 0; i < 5; i++) {
      let h = baseHue;
      let s = 55 + rand() * 35;
      let l = 30 + i * 11 + (rand() * 8 - 4);

      switch (mode) {
        case 0: // Analogous
          h = baseHue + (i - 2) * (15 + rand() * 10);
          break;
        case 1: // Monochromatic
          h = baseHue + (rand() * 6 - 3);
          s = 30 + i * 14;
          l = 20 + i * 15;
          break;
        case 2: // Complementary
          h = i < 3 ? baseHue + i * 10 : baseHue + 180 + (i - 3) * 15;
          break;
        case 3: // Triadic
          h = baseHue + (i % 3) * 120 + (rand() * 12 - 6);
          break;
        case 4: // Split-Complementary
          if (i < 2) h = baseHue + i * 12;
          else if (i < 4) h = baseHue + 150 + (i - 2) * 10;
          else h = baseHue + 210;
          break;
        case 5: // Pastel / Vibrant Blend
          h = baseHue + i * (35 + rand() * 25);
          s = 65 + rand() * 25;
          l = 65 + rand() * 18;
          break;
      }

      colors.push(hslToHex(h, s, l));
    }

    cachedId = id;
    cachedColors = colors;
    return colors;
  }

  class TenMillionPalettes {
    getInfo() {
      return {
        id: 'tenMillionPalettes',
        name: '10M Color Palettes',
        color1: '#8E44AD',
        color2: '#732D91',
        color3: '#5B2C6F',
        blocks: [
          {
            opcode: 'selectPalette',
            blockType: Scratch.BlockType.COMMAND,
            text: 'select palette # [ID]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1'
              }
            }
          },
          {
            opcode: 'pickRandomPalette',
            blockType: Scratch.BlockType.COMMAND,
            text: 'select random palette from 10M'
          },
          '---',
          {
            opcode: 'importPalette',
            blockType: Scratch.BlockType.COMMAND,
            text: 'import palette with ID [ID] from JSON [JSON]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'my-palette'
              },
              JSON: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '["#FF595E","#FFCA3A","#8AC926","#1982C4","#6A4C93"]'
              }
            }
          },
          {
            opcode: 'importBulkPalettes',
            blockType: Scratch.BlockType.COMMAND,
            text: 'import multiple palettes from JSON object [JSON]',
            arguments: {
              JSON: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '{"fire":["#FF0000","#FF7F00","#FFFF00"],"ice":["#00FFFF","#0080FF","#0000FF"]}'
              }
            }
          },
          {
            opcode: 'deleteCustomPalette',
            blockType: Scratch.BlockType.COMMAND,
            text: 'delete custom palette ID [ID]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'my-palette'
              }
            }
          },
          {
            opcode: 'clearCustomPalettes',
            blockType: Scratch.BlockType.COMMAND,
            text: 'clear all custom palettes'
          },
          '---',
          {
            opcode: 'getCurrentPaletteId',
            blockType: Scratch.BlockType.REPORTER,
            text: 'current palette ID'
          },
          {
            opcode: 'getColorFromCurrent',
            blockType: Scratch.BlockType.REPORTER,
            text: 'color [SLOT] of current palette',
            arguments: {
              SLOT: {
                type: Scratch.ArgumentType.NUMBER,
                menu: 'slots',
                defaultValue: 1
              }
            }
          },
          {
            opcode: 'getColorFromPalette',
            blockType: Scratch.BlockType.REPORTER,
            text: 'color [SLOT] of palette ID [ID]',
            arguments: {
              SLOT: {
                type: Scratch.ArgumentType.NUMBER,
                menu: 'slots',
                defaultValue: 1
              },
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1'
              }
            }
          },
          {
            opcode: 'getPaletteLength',
            blockType: Scratch.BlockType.REPORTER,
            text: 'color count of palette ID [ID]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1'
              }
            }
          },
          {
            opcode: 'getPaletteAsJson',
            blockType: Scratch.BlockType.REPORTER,
            text: 'palette ID [ID] as JSON array',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1'
              }
            }
          },
          {
            opcode: 'exportAllCustomAsJson',
            blockType: Scratch.BlockType.REPORTER,
            text: 'all custom palettes as JSON'
          },
          {
            opcode: 'isCustomPalette',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is palette ID [ID] custom?',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'my-palette'
              }
            }
          },
          {
            opcode: 'getPaletteStyle',
            blockType: Scratch.BlockType.REPORTER,
            text: 'harmony style of palette ID [ID]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1'
              }
            }
          }
        ],
        menus: {
          slots: {
            acceptReporters: true,
            items: ['1', '2', '3', '4', '5']
          }
        }
      };
    }

    selectPalette(args) {
      currentPaletteId = String(args.ID ?? '1').trim() || '1';
      getPaletteById(currentPaletteId);
    }

    pickRandomPalette() {
      currentPaletteId = String(Math.floor(Math.random() * TOTAL_PALETTES) + 1);
      getPaletteById(currentPaletteId);
    }

    importPalette(args) {
      const id = String(args.ID ?? '').trim();
      if (!id) return;
      const colors = parseColorArray(args.JSON);
      if (colors) {
        customPalettes.set(id, colors);
      }
    }

    importBulkPalettes(args) {
      try {
        const obj = typeof args.JSON === 'string' ? JSON.parse(args.JSON) : args.JSON;
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
        for (const [rawKey, val] of Object.entries(obj)) {
          const id = String(rawKey).trim();
          const colors = parseColorArray(val);
          if (id && colors) {
            customPalettes.set(id, colors);
          }
        }
      } catch (e) {
        // Ignore invalid JSON input
      }
    }

    deleteCustomPalette(args) {
      const id = String(args.ID ?? '').trim();
      customPalettes.delete(id);
    }

    clearCustomPalettes() {
      customPalettes.clear();
    }

    getCurrentPaletteId() {
      return currentPaletteId;
    }

    getColorFromCurrent(args) {
      const colors = getPaletteById(currentPaletteId);
      const slot = Math.max(1, Math.min(colors.length, Math.floor(Number(args.SLOT)) || 1));
      return colors[slot - 1];
    }

    getColorFromPalette(args) {
      const colors = getPaletteById(args.ID);
      const slot = Math.max(1, Math.min(colors.length, Math.floor(Number(args.SLOT)) || 1));
      return colors[slot - 1];
    }

    getPaletteLength(args) {
      return getPaletteById(args.ID).length;
    }

    getPaletteAsJson(args) {
      return JSON.stringify(getPaletteById(args.ID));
    }

    exportAllCustomAsJson() {
      const out = {};
      for (const [id, colors] of customPalettes.entries()) {
        out[id] = colors;
      }
      return JSON.stringify(out);
    }

    isCustomPalette(args) {
      const id = String(args.ID ?? '').trim();
      return customPalettes.has(id);
    }

    getPaletteStyle(args) {
      const id = String(args.ID ?? '1').trim();
      if (customPalettes.has(id)) return 'Custom Imported';
      const num = Math.max(1, Math.min(TOTAL_PALETTES, Math.floor(Number(id)) || 1));
      const styles = [
        'Analogous',
        'Monochromatic',
        'Complementary',
        'Triadic',
        'Split-Complementary',
        'Pastel & Vibrant'
      ];
      return styles[num % 6];
    }
  }

  Scratch.extensions.register(new TenMillionPalettes());
})(Scratch);
