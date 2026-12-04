(function (Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('DOTLY Math must be run unsandboxed.');
  }

  const Cast = Scratch.Cast;

  // Helper to extract the numeric value from either a dot string or a standard number
  const parseDotValue = (input) => {
    const str = Cast.toString(input).trim();
    if (str === '') return 0;

    // If the input consists only of dots (• or .) and spaces/newlines, count the dots
    if (/^[•.\s]+$/.test(str)) {
      const matches = str.match(/[•.]/g);
      return matches ? matches.length : 0;
    }

    // Fallback to standard number parsing if someone passes a regular digit
    return Cast.toNumber(input);
  };

  // Helper to generate a clean string of dots
  const makeDots = (count, char = '•') => {
    const safeCount = Math.max(0, Math.floor(count));
    return char.repeat(safeCount);
  };

  class DotlyMath {
    getInfo() {
      return {
        id: 'dotlymath',
        name: 'DOTLY Math',
        color1: '#4C97FF',
        color2: '#3373CC',
        color3: '#2E62AD',
        blocks: [
          {
            opcode: 'toDots',
            blockType: Scratch.BlockType.REPORTER,
            text: '[NUM] as dots',
            arguments: {
              NUM: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 5
              }
            }
          },
          {
            opcode: 'fromDots',
            blockType: Scratch.BlockType.REPORTER,
            text: 'count dots in [DOTS]',
            arguments: {
              DOTS: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '•••••'
              }
            }
          },
          '---',
          {
            opcode: 'dotMath',
            blockType: Scratch.BlockType.REPORTER,
            text: '[A] [OP] [B] as dots',
            arguments: {
              A: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '•••'
              },
              OP: {
                type: Scratch.ArgumentType.STRING,
                menu: 'operations'
              },
              B: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '••'
              }
            }
          },
          {
            opcode: 'dotCompare',
            blockType: Scratch.BlockType.BOOLEAN,
            text: '[A] [COMP] [B] (by dots)',
            arguments: {
              A: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '••••'
              },
              COMP: {
                type: Scratch.ArgumentType.STRING,
                menu: 'comparisons'
              },
              B: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '••'
              }
            }
          },
          '---',
          {
            opcode: 'dotGrid',
            blockType: Scratch.BlockType.REPORTER,
            text: 'dot grid [ROWS] rows by [COLS] columns',
            arguments: {
              ROWS: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 3
              },
              COLS: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 4
              }
            }
          }
        ],
        menus: {
          operations: {
            acceptReporters: true,
            items: ['+', '-', '*', '/', '%', '^']
          },
          comparisons: {
            acceptReporters: true,
            items: ['=', '>', '<', '>=', '<=']
          }
        }
      };
    }

    toDots(args) {
      const num = Cast.toNumber(args.NUM);
      return makeDots(num);
    }

    fromDots(args) {
      return parseDotValue(args.DOTS);
    }

    dotMath(args) {
      const a = parseDotValue(args.A);
      const b = parseDotValue(args.B);
      const op = Cast.toString(args.OP);
      let result = 0;

      switch (op) {
        case '+':
          result = a + b;
          break;
        case '-':
          result = a - b;
          break;
        case '*':
          result = a * b;
          break;
        case '/':
          result = b === 0 ? 0 : a / b;
          break;
        case '%':
          result = b === 0 ? 0 : a % b;
          break;
        case '^':
          result = Math.pow(a, b);
          break;
        default:
          result = a + b;
      }

      return makeDots(result);
    }

    dotCompare(args) {
      const a = parseDotValue(args.A);
      const b = parseDotValue(args.B);
      const comp = Cast.toString(args.COMP);

      switch (comp) {
        case '=':
          return a === b;
        case '>':
          return a > b;
        case '<':
          return a < b;
        case '>=':
          return a >= b;
        case '<=':
          return a <= b;
        default:
          return false;
      }
    }

    dotGrid(args) {
      const rows = Math.max(0, Math.floor(Cast.toNumber(args.ROWS)));
      const cols = Math.max(0, Math.floor(Cast.toNumber(args.COLS)));
      if (rows === 0 || cols === 0) return '';

      const rowString = makeDots(cols);
      return Array(rows).fill(rowString).join('\n');
    }
  }

  Scratch.extensions.register(new DotlyMath());
})(Scratch);
