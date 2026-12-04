(function(Scratch) {
  'use strict';
  class Extension {
    getInfo() {
        return {
            id: "yess",
            name: "shapes",
            docsURI: "https://docs.penguinmod.com/development/extensions/api/blocks/blockshape/",
            blocks: [
                {
                    opcode: 'round',
                    text: 'round',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.ROUND,
                    disableMonitor: true,
                },
                {
                    opcode: 'hexagonal',
                    text: 'hexagonal',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.HEXAGONAL,
                    disableMonitor: true,
                },
                {
                    opcode: 'square',
                    text: 'square',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.SQUARE,
                    disableMonitor: true,
                },
                {
                    opcode: 'leaf',
                    text: 'leaf',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.LEAF,
                    disableMonitor: true
                },
                {
                    opcode: 'plus',
                    text: 'plus',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.PLUS,
                    disableMonitor: true
                },
                {
                    opcode: 'octagonal',
                    text: 'octagonal',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.OCTAGONAL,
                    disableMonitor: true
                },
                {
                    opcode: 'bumped',
                    text: 'bumped',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.BUMPED,
                    disableMonitor: true
                },
                {
                    opcode: 'indented',
                    text: 'indented',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.INDENTED,
                    disableMonitor: true
                },
                {
                    opcode: 'scrapped',
                    text: 'scrapped',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.SCRAPPED,
                    disableMonitor: true
                },
                {
                    opcode: 'arrow',
                    text: 'arrow',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.ARROW,
                    disableMonitor: true
                },
                {
                    opcode: 'ticket',
                    text: 'ticket',
                    blockType: Scratch.BlockType.REPORTER,
                    blockShape: Scratch.BlockShape.TICKET,
                    disableMonitor: true
                },
            ],
        };
    };
  }
  Scratch.extensions.register(new Extension());
})(Scratch);
