(function (Scratch) {
  'use strict';

  class MusicExtension {
    constructor() {
      this.audioElement = null;
      this.api = 'https://163.sipc-api.top';
    }

    getInfo() {
      return {
        id: 'sipc.ink.CloudMusic',
        name: 'CloudMusic',
        color1: '#4d4d4f',
        color2: '#3d3d3f',
        color3: '#68686b',
        blocks: [
          {
            opcode: 'SearchMusic',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Search music [name]',
            arguments: {
              name: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Let's live"
              }
            }
          },
          {
            opcode: 'Getmusic',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Get music URL [id]',
            arguments: {
              id: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1952657896'
              }
            }
          },
          {
            opcode: 'Getlyrics',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Get lyrics of [id]',
            arguments: {
              id: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1952657896'
              }
            }
          },
          {
            opcode: 'Gettranslatedlyrics',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Get translated lyrics [id]',
            arguments: {
              id: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1952657896'
              }
            }
          },
          {
            opcode: 'getCover',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Get cover of [id]',
            arguments: {
              id: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '1952657896'
              }
            }
          },
          {
            opcode: 'playMusic',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Play music from [url]',
            arguments: {
              url: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'https://example.com/music.mp3'
              }
            }
          },
          {
            opcode: 'Getradiotracks',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Get radio programs [id]',
            arguments: {
              id: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '350080224'
              }
            }
          },
          {
            opcode: 'WebIDtomusicID',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Radio music ID to music ID [id]',
            arguments: {
              id: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '2521984465'
              }
            }
          },
          {
            opcode: 'resumeMusic',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Play music'
          },
          {
            opcode: 'pauseMusic',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Pause music'
          },
          {
            opcode: 'stopMusic',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Stop music'
          },
          {
            opcode: 'jumpTotime',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Jump to [time] seconds',
            arguments: {
              time: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0
              }
            }
          },
          {
            opcode: 'adjustthevolume',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Set volume to [volume]%',
            arguments: {
              volume: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100
              }
            }
          },
          {
            opcode: 'Ismusicplaying',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is music playing?'
          },
          {
            opcode: 'Getplaytime',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Music play time (seconds)'
          },
          {
            opcode: 'Getthetotaldurationofmusic',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Music total duration (seconds)'
          },
          {
            opcode: 'Getcurrenttimelyrics',
            blockType: Scratch.BlockType.REPORTER,
            text: '[lyricsText] at [currentTime] seconds',
            arguments: {
              lyricsText: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '[00:01.00]Hello'
              },
              currentTime: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0
              }
            }
          },
          {
            opcode: 'Getthelineoflyricsatthecurrenttime',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Line of [lyricsText] at [currentTime] seconds',
            arguments: {
              lyricsText: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '[00:01.00]Hello'
              },
              currentTime: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0
              }
            }
          },
          {
            opcode: 'Getthelyricstimeofthefirstfewlines',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Timestamp of line [linenumber] in [lyricsText]',
            arguments: {
              linenumber: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 1
              },
              lyricsText: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '[00:01.00]Hello'
              }
            }
          }
        ]
      };
    }

    async request(endpoint) {
      try {
        const response = await fetch(this.api + endpoint);
        if (!response.ok) {
          throw new Error('API request failed: ' + response.status);
        }
        return await response.json();
      } catch (error) {
        console.error('[CloudMusic]', error);
        return null;
      }
    }

    async SearchMusic(args) {
      const data = await this.request(
        '/search?keywords=' + encodeURIComponent(args.name)
      );

      if (!data || !data.result || !data.result.songs) return '[]';

      return JSON.stringify(data.result.songs.map(song => ({
        id: song.id,
        name: song.name,
        artists: (song.artists || []).map(a => a.name).join(', ')
      })));
    }

    async Getmusic(args) {
      const data = await this.request(
        '/song/url?id=' + encodeURIComponent(args.id)
      );

      const url = data && data.data && data.data[0] &&
        data.data[0].url;

      return url ? url.replace(/^http:/, 'https:') : '';
    }

    async Getlyrics(args) {
      const data = await this.request(
        '/lyric?id=' + encodeURIComponent(args.id)
      );

      return data && data.lrc ? data.lrc.lyric || '' : '';
    }

    async Gettranslatedlyrics(args) {
      const data = await this.request(
        '/lyric?id=' + encodeURIComponent(args.id)
      );

      return data && data.tlyric ? data.tlyric.lyric || '' : '';
    }

    async getCover(args) {
      const data = await this.request(
        '/song/detail?ids=' + encodeURIComponent(args.id)
      );

      return data && data.songs && data.songs[0] &&
        data.songs[0].al ? data.songs[0].al.picUrl || '' : '';
    }

    playMusic(args) {
      const url = String(args.url || '').trim();

      if (!url) return;

      try {
        const parsed = new URL(url);
        if (!['http:', 'https:'].includes(parsed.protocol)) return;

        if (this.audioElement) {
          this.audioElement.pause();
          this.audioElement.src = '';
        }

        this.audioElement = new Audio(url);
        this.audioElement.play().catch(error => {
          console.warn('[CloudMusic] Playback failed:', error);
        });
      } catch (error) {
        console.error('[CloudMusic]', error);
      }
    }

    async Getradiotracks(args) {
      const data = await this.request(
        '/dj/program?rid=' + encodeURIComponent(args.id)
      );

      if (!data || !data.programs) return '[]';

      return JSON.stringify(data.programs.map(program => ({
        name: program.mainSong ? program.mainSong.name : '',
        id: program.mainSong ? program.mainSong.id : ''
      })));
    }

    async WebIDtomusicID(args) {
      const data = await this.request(
        '/dj/program/detail?id=' + encodeURIComponent(args.id)
      );

      return data && data.program && data.program.mainSong
        ? String(data.program.mainSong.id)
        : '';
    }

    resumeMusic() {
      if (this.audioElement) {
        this.audioElement.play().catch(error => {
          console.warn('[CloudMusic]', error);
        });
      }
    }

    pauseMusic() {
      if (this.audioElement) {
        this.audioElement.pause();
      }
    }

    stopMusic() {
      if (this.audioElement) {
        this.audioElement.pause();
        this.audioElement.currentTime = 0;
      }
    }

    jumpTotime(args) {
      if (this.audioElement && Number.isFinite(Number(args.time))) {
        const time = Math.max(0, Number(args.time));

        if (Number.isFinite(this.audioElement.duration)) {
          this.audioElement.currentTime = Math.min(
            time,
            this.audioElement.duration
          );
        } else {
          this.audioElement.currentTime = time;
        }
      }
    }

    adjustthevolume(args) {
      if (!this.audioElement) return;

      const volume = Number(args.volume);

      if (Number.isFinite(volume)) {
        this.audioElement.volume = Math.max(
          0,
          Math.min(100, volume)
        ) / 100;
      }
    }

    Ismusicplaying() {
      if (!this.audioElement) return false;

      return !this.audioElement.paused &&
        !this.audioElement.ended;
    }

    Getplaytime() {
      return this.audioElement
        ? this.audioElement.currentTime || 0
        : 0;
    }

    Getthetotaldurationofmusic() {
      if (!this.audioElement ||
          !Number.isFinite(this.audioElement.duration)) {
        return 0;
      }

      return this.audioElement.duration;
    }

    parseLyrics(text) {
      const lines = String(text || '').split(/\r?\n/);
      const lyrics = [];

      for (const line of lines) {
        const matches = [...line.matchAll(
          /\[(\d{1,2}):(\d{2}(?:\.\d+)?)\]/g
        )];

        for (const match of matches) {
          lyrics.push({
            time: Number(match[1]) * 60 + Number(match[2]),
            text: line.replace(/\[\d{1,2}:\d{2}(?:\.\d+)?\]/g, '').trim()
          });
        }
      }

      return lyrics.sort((a, b) => a.time - b.time);
    }

    Getcurrenttimelyrics(args) {
      const lyrics = this.parseLyrics(args.lyricsText);

      for (let i = lyrics.length - 1; i >= 0; i--) {
        if (lyrics[i].time <= Number(args.currentTime)) {
          return lyrics[i].text;
        }
      }

      return '';
    }

    Getthelineoflyricsatthecurrenttime(args) {
      const lyrics = this.parseLyrics(args.lyricsText);

      for (let i = lyrics.length - 1; i >= 0; i--) {
        if (lyrics[i].time <= Number(args.currentTime)) {
          return i + 1;
        }
      }

      return 0;
    }

    Getthelyricstimeofthefirstfewlines(args) {
      const lyrics = this.parseLyrics(args.lyricsText);
      const index = Math.floor(Number(args.linenumber)) - 1;

      if (!Number.isFinite(index) ||
          index < 0 ||
          index >= lyrics.length) {
        return 0;
      }

      return lyrics[index].time;
    }
  }

  Scratch.extensions.register(new MusicExtension());
})(Scratch);
