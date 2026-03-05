# 옵셔널·readonly 프로퍼티

## ? 와 | undefined
`bio?: string`은 프로퍼티 자체가 없어도 되고, `bio: string | undefined`는 키는 반드시시 있어야 한다.

## readonly
컴파일 타임에만 막는다. 런타임 불변성이 필요하면 `Object.freeze`.
