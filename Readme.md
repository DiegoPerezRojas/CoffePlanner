# CoffeePlanner

Proyecto CoffeePlanner. Aplicación compuesta por un backend (API) y un frontend, gestionados desde un único repositorio Git.

## Estructura del proyecto

```text
CoffeePlanner/
├── api/          # Backend - Fastify + TypeScript + Prisma
├── front/        # Frontend
├── compose.yaml  # Configuración de Docker
├── .gitignore
└── README.md
```

## Configuración inicial

Clonar el repositorio:

```bash
git clone git@github.com:TU_USUARIO/CoffeePlanner.git
cd CoffeePlanner
```

## Subir cambios a GitHub

Todos los comandos deben ejecutarse desde la carpeta raíz `CoffeePlanner/`.

### 1. Subir cambios de API

Para subir únicamente los cambios realizados en el backend:

```bash
git add api/
git commit -m "Update API"
git push
```

### 2. Subir cambios de Frontend

Para subir únicamente los cambios realizados en el frontend:

```bash
git add front/
git commit -m "Update frontend"
git push
```

### 3. Subir cambios de API y Frontend

Si se han realizado modificaciones en ambas partes:

```bash
git add .
git commit -m "Update API and frontend"
git push
```

### 4. Subir cambios de otros archivos

Por ejemplo, si modificamos `compose.yaml`, `.gitignore` o `README.md`:

```bash
git add compose.yaml
git commit -m "Update Docker configuration"
git push
```

## Actualizar el proyecto local

Para descargar los últimos cambios de GitHub:

```bash
git pull
```

## Consultar el estado de Git

Comprobar qué archivos han cambiado:

```bash
git status
```

Consultar el historial de commits:

```bash
git log --oneline
```

Consultar los repositorios remotos:

```bash
git remote -v
```

## Convención de commits

Se recomienda utilizar mensajes breves que indiquen qué se ha modificado.

Ejemplos:

- `Add API endpoints`
- `Create Prisma models`
- `Update frontend dashboard`
- `Fix login validation`
- `Configure PostgreSQL`
- `Integrate API with frontend`

---

**Importante:** API y Frontend comparten el mismo repositorio Git. No ejecutar `git init` dentro de `api/` ni `front/`. Todas las operaciones Git se realizan desde la raíz de CoffeePlanner.