(function (Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('Scratch Hub must be run unsandboxed');
  }

  const icon = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSI2Ni41NjYwMyIgaGVpZ2h0PSI1OS4yOTAzMyIgdmlld0JveD0iMCwwLDY2LjU2NjAzLDU5LjI5MDMzIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjExLjEzMzk3LC0xMzAuNTAwNzcpIj48ZyBkYXRhLXBhcGVyLWRhdGE9InsmcXVvdDtpc1BhaW50aW5nTGF5ZXImcXVvdDs6dHJ1ZX0iIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBub3JtYWwiPjxwYXRoIGQ9Ik0yNTMuNywxMzFjMC4zLC0wLjIgMC44LC0wLjEgMC45LDAuM2wyLjYsMTAuN2MwLDAgNi40LDQuNyA4LjMsOGMzLjIsNS41IDMuMywxMCAzLjMsMTBjMCwwIDcuMSwyLjEgOC4zLDcuOGMxLjIsNS43IC0zLjIsMTYuNSAtMjIsMjAuMmMtMTguOCwzLjcgLTMzLjksLTEuNCAtNDEsLTEyLjhjLTcuMSwtMTEuNCA0LjEsLTI1IDMuNSwtMjQuMmwtMi4xLC0xNy45Yy0wLjEsLTAuNCAwLjQsLTAuNyAwLjgsLTAuNWwxMi4xLDcuOWMwLDAgNC41LC0xLjcgOS4yLC0xLjljMi44LC0wLjIgNS4yLDAgNy41LDAuNHoiIGZpbGw9IiNmZmFiMTkiIHN0cm9rZT0iIzAwMTAyNiIgc3Ryb2tlLXdpZHRoPSIxLjIiLz48cGF0aCBkPSJNMjY4LjUsMTYwLjRjMCwwIDYuOSwxLjggOC4xLDcuNWMxLjIsNS43IC0zLjYsMTYgLTIyLjIsMTkuNmMtMjQuMiw1IC0zNS43LC05LjQgLTI5LC0yMGM2LjcsLTEwLjcgMTguMiwtMS42IDI2LjYsLTIuMmM3LjIsLTAuNSA4LC02LjggMTYuNSwtNC45eiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9nPjwvc3ZnPg==";

  Scratch.translate.setup({
    'zh-cn': {
      'sh.extensionName': 'Scratch Hub',
      'sh.getUser': 'è·å [USER] json',
      'sh.getProject': 'è·åé¡¹ç®[ID] json',
      'sh.userLabel': 'ç¨æ·å®ç¨ç¨åº',
      'sh.getUserInfo': 'è·å[USER]ç[KEY]',
      'sh.getUserRanks': 'è·å [USER] ç [KEY] æå',
      'sh.getUserRanksByCountry': 'æå½å®¶/å°åºè·å [USER] ç [KEY] æå',
      'sh.projectLabel': 'é¡¹ç®å®ç¨ç¨åº',
      'sh.getProjectInfo': 'è·åé¡¹ç® [ID] ç [KEY]',
      'sh.getProjectRank': 'è·åé¡¹ç® [ID] ç [KEY] æå',
      'sh.isProject': 'é¡¹ç®æ¯[ID] [KEY]åï¼',
      'sh.isRemix': 'é¡¹ç® [ID] æ¯ [KEY] åï¼',
      'sh.whenProject': 'å½é¡¹ç®[ID]ä¸º[KEY]æ¶',
      'sh.getMetadata': 'è·åé¡¹ç® [ID] çåæ°æ® [KEY]',
    },
    en: {
      'sh.extensionName': 'Scratch Hub',
      'sh.getUser': 'Get [USER] json',
      'sh.getProject': 'Get project [ID] json',
      'sh.userLabel': 'User utils',
      'sh.getUserInfo': 'Get [KEY] of [USER]',
      'sh.getUserRanks': 'Get [KEY] rank of [USER]',
      'sh.getUserRanksByCountry': 'Get [KEY] rank of [USER] by country',
      'sh.projectLabel': 'Project utils',
      'sh.getProjectInfo': 'Get [KEY] of project [ID]',
      'sh.getProjectRank': 'Get [KEY] rank of project [ID]',
      'sh.isProject': 'Is project [ID] [KEY]?',
      'sh.isRemix': 'Is project [ID] a [KEY]?',
      'sh.whenProject': 'When project [ID] is [KEY]',
      'sh.getMetadata': 'Get metadata [KEY] of project [ID]',
    },
  });

  const formatMessage = (id) => Scratch.translate({ id, default: id });

  class ScratchHub {
    getInfo() {
      return {
        id: 'scratchhub',
        name: formatMessage('sh.extensionName'),
        color1: '#ffbe00',
        color2: '#f6ab3c',
        color3: '#635c65',
        blockIconURI: icon,
        menuIconURI: icon,
        blocks: [
          {
            opcode: 'getUser',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getUser'),
            arguments: {
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'ScratchCat',
              },
            },
          },
          {
            opcode: 'getProject',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getProject'),
            arguments: {
              ID: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 867429996,
              },
            },
          },
          '---' + formatMessage('sh.userLabel'),
          {
            opcode: 'getUserInfo',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getUserInfo'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'INFO_LIST',
              },
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'ScratchCat',
              },
            },
          },
          {
            opcode: 'getUserRanks',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getUserRanks'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'STATS_LIST',
              },
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'ScratchCat',
              },
            },
          },
          {
            opcode: 'getUserRanksByCountry',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getUserRanksByCountry'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'STATS_LIST',
              },
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'ScratchCat',
              },
            },
          },
          '---' + formatMessage('sh.projectLabel'),
          {
            opcode: 'getProjectInfo',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getProjectInfo'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'PROJECT_INFO_LIST',
              },
              ID: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 867429996,
              },
            },
          },
          {
            opcode: 'getProjectRank',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getProjectRank'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'PROJECT_RANK_LIST',
              },
              ID: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 867429996,
              },
            },
          },
          {
            opcode: 'isProject',
            blockType: Scratch.BlockType.BOOLEAN,
            text: formatMessage('sh.isProject'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'IS_LIST',
              },
              ID: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 867429996,
              },
            },
          },
          {
            opcode: 'isRemix',
            blockType: Scratch.BlockType.BOOLEAN,
            text: formatMessage('sh.isRemix'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'REMIX_LIST',
              },
              ID: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 867429996,
              },
            },
          },
          {
            opcode: 'whenProject',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.whenProject'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'WHEN_LIST',
              },
              ID: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 867429996,
              },
            },
          },
          {
            opcode: 'getMetadata',
            blockType: Scratch.BlockType.REPORTER,
            text: formatMessage('sh.getMetadata'),
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'METADATA_LIST',
              },
              ID: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 867429996,
              },
            },
          },
        ],
        menus: {
          INFO_LIST: {
            acceptReporters: true,
            items: [
              'username',
              'id',
              'joined',
              'country',
              'bio',
              'work',
              'status',
              'school',
              'loves',
              'favorites',
              'comments',
              'views',
              'followers',
              'following',
            ],
          },
          STATS_LIST: {
            acceptReporters: true,
            items: ['loves', 'favorites', 'comments', 'views', 'followers', 'following'],
          },
          PROJECT_INFO_LIST: {
            acceptReporters: true,
            items: [
              'id',
              { text: 'creator', value: 'username' },
              'title',
              'description',
              'instructions',
              'original project',
              'parent',
              'views',
              'loves',
              'favorites',
              'comments',
            ],
          },
          PROJECT_RANK_LIST: {
            acceptReporters: true,
            items: ['views', 'loves', 'favorites'],
          },
          IS_LIST: {
            acceptReporters: true,
            items: ['public', 'comments_allowed'],
          },
          WHEN_LIST: {
            acceptReporters: true,
            items: ['created', 'modified', 'shared'],
          },
          REMIX_LIST: {
            acceptReporters: true,
            items: ['remix', 'parent'],
          },
          METADATA_LIST: {
            acceptReporters: true,
            items: ['version', 'costumes', 'blocks', 'variables', 'assets', 'hash', 'user_agents'],
          },
        },
      };
    }

    async _fetchJson(url) {
      try {
        const response = await Scratch.fetch(url);
        if (!response.ok) return null;
        return await response.json();
      } catch (e) {
        console.error('ScratchHub Error:', e);
        return null;
      }
    }

    async getUser(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/user/info/${encodeURIComponent(args.USER)}`);
      return data ? JSON.stringify(data) : '';
    }

    async getProject(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/project/info/${encodeURIComponent(args.ID)}`);
      return data ? JSON.stringify(data) : '';
    }

    async getUserInfo(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/user/info/${encodeURIComponent(args.USER)}`);
      if (!data) return '';
      const key = String(args.KEY);
      if (['loves', 'favorites', 'comments', 'views', 'followers', 'following'].includes(key)) {
        return data.statistics?.[key] ?? '';
      }
      return data[key] ?? '';
    }

    async getUserRanks(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/user/info/${encodeURIComponent(args.USER)}`);
      return data?.statistics?.ranks?.[args.KEY] ?? '';
    }

    async getUserRanksByCountry(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/user/info/${encodeURIComponent(args.USER)}`);
      return data?.statistics?.ranks?.country?.[args.KEY] ?? '';
    }

    async getProjectInfo(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/project/info/${encodeURIComponent(args.ID)}`);
      if (!data) return '';
      const key = String(args.KEY);
      switch (key) {
        case 'original project':
          return data.remix?.root ?? '';
        case 'parent':
          return data.remix?.parent ?? '';
        case 'views':
        case 'loves':
        case 'favorites':
        case 'comments':
          return data.statistics?.[key] ?? '';
        default:
          return data[key] ?? '';
      }
    }

    async getProjectRank(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/project/info/${encodeURIComponent(args.ID)}`);
      return data?.statistics?.ranks?.[args.KEY] ?? '';
    }

    async isProject(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/project/info/${encodeURIComponent(args.ID)}`);
      return Boolean(data?.[args.KEY]);
    }

    async isRemix(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/project/info/${encodeURIComponent(args.ID)}`);
      if (!data?.remix) return false;
      return args.KEY === 'parent' ? data.remix.parent !== null : data.remix.root !== null;
    }

    async whenProject(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/project/info/${encodeURIComponent(args.ID)}`);
      return data?.times?.[args.KEY] ?? '';
    }

    async getMetadata(args) {
      const data = await this._fetchJson(`https://scratchdb.lefty.one/v3/project/info/${encodeURIComponent(args.ID)}`);
      const val = data?.metadata?.[args.KEY];
      return typeof val === 'object' && val !== null ? JSON.stringify(val) : (val ?? '');
    }
  }

  Scratch.extensions.register(new ScratchHub());
})(Scratch);
