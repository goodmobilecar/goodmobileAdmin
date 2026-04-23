# Goodmobilcar Admin

굿모빌카 어드민 프론트엔드 프로젝트.

## Run

```bash
npm install
npm run dev
```

기본 개발 서버 포트는 `4174`다.

## Env

`.env.example`를 참고해서 `.env`를 만든다.

```bash
VITE_API_URL=http://localhost:8080
```

## API Mapping

문서 기준 엔드포인트:

- `POST /api/admin/auth/login`
- `POST /api/admin/auth/refresh`
- `POST /api/admin/auth/logout`
- `GET /api/admin/leads`
- `GET /api/admin/leads/:id`
- `PATCH /api/admin/leads/:id`
- `DELETE /api/admin/leads/:id`
- `GET /api/admin/leads/export`
- `GET /api/admin/members`
- `POST /api/admin/members`
- `PATCH /api/admin/members/:id`
- `PATCH /api/admin/members/:id/live`
- `PATCH /api/admin/members/:id/priority`
- `DELETE /api/admin/members/:id`
- `GET /api/admin/capital-partners`
- `POST /api/admin/capital-partners`
- `PATCH /api/admin/capital-partners/:id`
- `DELETE /api/admin/capital-partners/:id`
- `GET /api/admin/stats/today`
- `GET /api/admin/stats/daily`
- `GET /api/admin/stats/channel`
