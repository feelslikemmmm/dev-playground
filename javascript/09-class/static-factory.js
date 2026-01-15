class User {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  // 정적 팩토리 메서드: 생성 의도를 이름으로 드러낸다
  static admin(name) {
    return new User(name, 'admin');
  }

  static fromJSON(json) {
    const { name, role } = JSON.parse(json);
    return new User(name, role);
  }
}

console.log(User.admin('mone'));
console.log(User.fromJSON('{"name":"nakwon","role":"member"}'));
