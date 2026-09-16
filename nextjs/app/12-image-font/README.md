# next/image·next/font 최적화

## next/image
- 크기를 지정해서 레이아웃 이동(CLS)을 막는다
- 화면에 보일 때 로드 (첫 화면 이미지는 `priority`)
- 외부 이미지는 `next.config`의 `images.remotePatterns`에 등록

## next/font
빌드 시 폰트를 셀프 호스팅하고 `size-adjust`로 폰트 교체 시 레이아웃 흔들림을 줄인다.
