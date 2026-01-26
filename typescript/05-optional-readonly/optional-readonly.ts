interface Profile {
  readonly id: number;
  nickname: string;
  bio?: string; // string | undefined
}

const profile: Profile = { id: 1, nickname: 'mone' };
// profile.id = 2; // 에러: 읽기 전용

// 옵셔널은 사용 전에 체크
const bioLength = profile.bio?.length ?? 0;

// Readonly 유틸리티로 전체를 읽기 전용으로
type FrozenProfile = Readonly<Profile>;
const frozen: FrozenProfile = { ...profile };
// frozen.nickname = 'x'; // 에러

console.log(bioLength, frozen);
