# 간단한 게시판 (Express + SQLite)

여러 명이 동시에 사용할 수 있는 **간단한 게시판**입니다.  
Node.js(Express) 백엔드와 SQLite 데이터베이스, 순수 HTML/JS 프론트엔드로 구성되어 있습니다.

## 로컬 실행

```bash
cd board-app
npm install
npm start
```
실행 후 브라우저에서 `http://localhost:3000` 접속.

## 무료 배포 (Render 예시)

1. GitHub에 이 폴더(프로젝트) 전체를 새 저장소로 올립니다.
2. [Render](https://render.com) 가입 후 **New + → Web Service** 선택, GitHub 저장소 연결
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. 배포 완료 후 발급된 URL로 접속

> 참고: 무료 웹서비스의 파일시스템은 재배포 시 초기화될 수 있어, **SQLite 데이터는 영구적이지 않을 수 있습니다.**
영구 저장이 필요하면 Render의 **Persistent Disk**(유료) 또는 별도 DB (PostgreSQL, MySQL 등) 사용을 권장합니다.

## 기능
- 글 목록 조회 (검색: 제목/작성자/내용)
- 글 작성
- 정적 페이지 제공 (index.html, write.html)

## 파일 구조
```
board-app/
 ├─ server.js
 ├─ package.json
 ├─ public/
 │   ├─ index.html
 │   ├─ write.html
 │   └─ script.js
 └─ database.sqlite (실행 후 자동 생성)
```
