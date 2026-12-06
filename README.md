# DevOps Final

Итоговый проект по дисциплине DevOps: Node.js API, контейнеризация, CI/CD, мониторинг Prometheus/Grafana и развёртывание Ansible.

## Маршруты

- `GET /` — `DevOps Final Project`
- `GET /health` — `{ "status": "ok" }`
- `GET /metrics` — метрики Prometheus, включая `http_requests_total`

## Локальный запуск

```bash
npm ci
npm start
```

Проверка:

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/metrics
```

## Docker Compose

```bash
docker compose up -d --build
docker compose ps
```

После запуска доступны:

- приложение — <http://localhost:3000>
- Prometheus — <http://localhost:9090/targets>
- Grafana — <http://localhost:3001> (стандартный вход `admin` / `admin`)

Источник данных Prometheus автоматически добавляется в Grafana через provisioning.

## CI/CD

Workflow `.github/workflows/ci-cd.yml` выполняет:

1. `lint` на Node.js 20;
2. `test` после lint с сервисом PostgreSQL 16;
3. `build-and-push` после тестов только для push в `main`.

Образ публикуется в GHCR с тегами `latest` и полным SHA коммита.

## Ansible

На Linux-хосте с установленным Ansible:

```bash
ansible-playbook --ask-become-pass deploy.yml
```

Плейбук устанавливает Docker, копирует проект в `/opt/devops-final` и запускает стек. Повторный запуск не изменяет неизменённые файлы и не пересоздаёт работающие контейнеры.

## Branch protection

Для `main` следует включить защиту ветки и обязательные проверки `lint` и `test`. Рабочий процесс: изменения отправляются в `develop`, затем через pull request в `main`.
