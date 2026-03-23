// Symbol.iterator를 구현하면 for...of, 스프레드를 쓸 수 있다
class Playlist {
  constructor(songs) {
    this.songs = songs;
  }

  *[Symbol.iterator]() {
    for (const song of this.songs) yield song.title;
  }
}

const playlist = new Playlist([{ title: 'Song A' }, { title: 'Song B' }]);

for (const title of playlist) console.log(title);
console.log([...playlist]);

// 직접 이터레이터 객체 만들기
const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let current = this.from;
    return {
      next: () => (current > 0 ? { value: current--, done: false } : { value: undefined, done: true }),
    };
  },
};
console.log([...countdown]); // [3, 2, 1]
