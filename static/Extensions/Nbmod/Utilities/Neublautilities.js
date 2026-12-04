(function (Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        throw new Error('NebulaMod Utilities must be loaded unsandboxed.');
    }

    class NebulaModUtilities {
        getInfo() {
            return {
                id: 'nebulamodutilities',
                name: 'NebulaMod Utilities',
                color1: '#7652D6',
                color2: '#6040B5',
                color3: '#49318C',

                blocks: [
                    {
                        opcode: 'loadExtension',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'Load an extension from [TEXT]',
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "https://extensions.turbowarp.org/utilities.js"
                            }
                        }
                    },
                    {
                        opcode: 'isGaiaModFork',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: 'is NebulaMod a fork of GaiaMod?'
                    },
                    {
                        opcode: 'normalizeURL',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'normalize URL [URL]',
                        arguments: {
                            URL: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'example.com'
                            }
                        }
                    },
                    {
                        opcode: 'getDomain',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'domain of URL [URL]',
                        arguments: {
                            URL: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'https://example.com/page'
                            }
                        }
                    },
                    {
                        opcode: 'containsText',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '[TEXT] contains [SEARCH]',
                        arguments: {
                            TEXT: { type: Scratch.ArgumentType.STRING },
                            SEARCH: { type: Scratch.ArgumentType.STRING }
                        }
                    },
                    {
                        opcode: 'startsWith',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '[TEXT] starts with [START]',
                        arguments: {
                            TEXT: { type: Scratch.ArgumentType.STRING },
                            START: { type: Scratch.ArgumentType.STRING }
                        }
                    },
                    {
                        opcode: 'replaceText',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'replace [OLD] with [NEW] in [TEXT]',
                        arguments: {
                            OLD: { type: Scratch.ArgumentType.STRING },
                            NEW: { type: Scratch.ArgumentType.STRING },
                            TEXT: { type: Scratch.ArgumentType.STRING }
                        }
                    },
                    {
                        opcode: 'reverseText',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'reverse text [TEXT]',
                        arguments: {
                            TEXT: { type: Scratch.ArgumentType.STRING }
                        }
                    },
                    {
                        opcode: 'randomItem',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'random item from [LIST]',
                        arguments: {
                            LIST: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'apple,banana,orange'
                            }
                        }
                    },
                    {
                        opcode: 'clamp',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'clamp [VALUE] between [MIN] and [MAX]',
                        arguments: {
                            VALUE: { type: Scratch.ArgumentType.NUMBER },
                            MIN: { type: Scratch.ArgumentType.NUMBER },
                            MAX: { type: Scratch.ArgumentType.NUMBER }
                        }
                    },
                    {
                        opcode: 'roundDecimals',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'round [NUMBER] to [DECIMALS] decimals',
                        arguments: {
                            NUMBER: { type: Scratch.ArgumentType.NUMBER },
                            DECIMALS: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 2
                            }
                        }
                    },
                    {
                        opcode: 'absolute',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'absolute value of [NUMBER]',
                        arguments: {
                            NUMBER: { type: Scratch.ArgumentType.NUMBER }
                        }
                    },
                    {
                        opcode: 'isNumber',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: 'is [VALUE] a number?',
                        arguments: {
                            VALUE: { type: Scratch.ArgumentType.STRING }
                        }
                    },
                    {
                        opcode: 'isValidURL',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: 'is [URL] a valid URL?',
                        arguments: {
                            URL: { type: Scratch.ArgumentType.STRING }
                        }
                    },
                    {
                        opcode: 'wordCount',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'word count of [TEXT]',
                        arguments: {
                            TEXT: { type: Scratch.ArgumentType.STRING }
                        }
                    }
                ]
            };
        }

        async loadExtension(args) {
            const url = String(args.TEXT).trim();

            if (!/^https:\/\//i.test(url)) {
                throw new Error('Only HTTPS URLs are supported.');
            }

            const parsed = new URL(url);

            if (!parsed.pathname.endsWith('.js')) {
                throw new Error('URL must point to a JavaScript file.');
            }

            await Scratch.vm.extensionManager.loadExtensionURL(url);
        }

        isGaiaModFork() {
            return true;
        }

        normalizeURL(args) {
            let url = String(args.URL).trim();

            if (!url) return '';

            if (!/^https?:\/\//i.test(url)) {
                url = 'https://' + url;
            }

            try {
                return new URL(url).href;
            } catch {
                return '';
            }
        }

        getDomain(args) {
            try {
                let url = String(args.URL).trim();

                if (!/^https?:\/\//i.test(url)) {
                    url = 'https://' + url;
                }

                return new URL(url).hostname;
            } catch {
                return '';
            }
        }

        containsText(args) {
            return String(args.TEXT).includes(String(args.SEARCH));
        }

        startsWith(args) {
            return String(args.TEXT).startsWith(String(args.START));
        }

        replaceText(args) {
            return String(args.TEXT).split(String(args.OLD))
                .join(String(args.NEW));
        }

        reverseText(args) {
            return Array.from(String(args.TEXT)).reverse().join('');
        }

        randomItem(args) {
            const items = String(args.LIST)
                .split(',')
                .map(x => x.trim())
                .filter(x => x.length > 0);

            if (items.length === 0) return '';

            return items[Math.floor(Math.random() * items.length)];
        }

        clamp(args) {
            const min = Math.min(Number(args.MIN), Number(args.MAX));
            const max = Math.max(Number(args.MIN), Number(args.MAX));

            return Math.min(max, Math.max(min, Number(args.VALUE)));
        }

        roundDecimals(args) {
            const number = Number(args.NUMBER);
            const decimals = Math.max(
                0,
                Math.min(100, Math.floor(Number(args.DECIMALS)))
            );

            return Number.isFinite(number)
                ? Number(number.toFixed(decimals))
                : 0;
        }

        absolute(args) {
            return Math.abs(Number(args.NUMBER));
        }

        isNumber(args) {
            const value = String(args.VALUE).trim();
            return value !== '' && Number.isFinite(Number(value));
        }

        isValidURL(args) {
            try {
                const url = new URL(String(args.URL));
                return url.protocol === 'https:' || url.protocol === 'http:';
            } catch {
                return false;
            }
        }

        wordCount(args) {
            const text = String(args.TEXT).trim();
            return text ? text.split(/\s+/).length : 0;
        }
    }

    Scratch.extensions.register(new NebulaModUtilities());
})(Scratch);
