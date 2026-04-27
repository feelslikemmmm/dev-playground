# localStorage·sessionStorage·쿠키

## 비교
| | localStorage | sessionStorage | 쿠키 |
| --- | --- | --- | --- |
| 유지 | 영구 | 탭 닫으면 삭제 | 만료일까지 |
| 용량 | 약 5MB | 약 5MB | 4KB |
| 서버 전송 | X | X | 요청마다 자동 전송 |

## 보안
토큰을 localStorage에 두면 XSS에 노출된다. 인증 토큰은 `HttpOnly`, `Secure`, `SameSite` 쿠키가 안전하다.
