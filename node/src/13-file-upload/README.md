# 파일 업로드

## multipart/form-data
파일은 JSON이 아니라 form-data로 보낸다. 프론트에서는 `FormData`에 append해서 전송.

## 제한
파일 크기와 타입을 서버에서 반드시 제한한다.

## 실무에서는
서버를 거치지 않고 S3 presigned URL로 브라우저에서 바로 업로드하는 방식을 더 많이 쓴다. 서버 부하가 줄어든다.
