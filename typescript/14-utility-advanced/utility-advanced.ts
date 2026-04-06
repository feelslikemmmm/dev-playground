async function getProfile(id: number) {
  return { id, nickname: 'mone', followers: 120 };
}

// 함수에서 타입 뽑기
type Profile = Awaited<ReturnType<typeof getProfile>>;
type GetProfileArgs = Parameters<typeof getProfile>; // [id: number]

// NonNullable / Extract / Exclude
type MaybeId = number | string | null | undefined;
type Id = NonNullable<MaybeId>; // number | string

type Event = 'click' | 'focus' | 'scroll' | 'resize';
type WindowEvent = Extract<Event, 'scroll' | 'resize'>;
type ElementEvent = Exclude<Event, WindowEvent>;

const profile: Profile = { id: 1, nickname: 'mone', followers: 0 };
const args: GetProfileArgs = [1];
const id: Id = 'abc';
const we: WindowEvent = 'scroll';
const ee: ElementEvent = 'click';
console.log(profile, args, id, we, ee);
