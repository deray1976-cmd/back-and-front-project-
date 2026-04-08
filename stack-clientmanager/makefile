# ============================
# CONFIGURACIÓ
# ============================

# Ruta del teu Java 17
JAVA17_HOME := /usr/lib/jvm/java-17-openjdk-amd64

# Export temporal de JAVA_HOME
export JAVA_HOME := $(JAVA17_HOME)

# Comanda docker compose
DC := docker compose

# Serveis disponibles
SERVICES := backend frontend

# ============================
# TARGETS GENERALS
# ============================

# Atura tota la stack
down:
	$(DC) down

# Arrenca tota la stack
up:
	$(DC) up

# Arrenca en mode detached
upd:
	$(DC) up -d

# Reconstrueix tota la stack
build:
	$(DC) build

# Reconstrueix i arrenca
rebuild: down build up

# Restart ràpid (sense rebuild)
restart:
	$(DC) down
	$(DC) up

# Rebuild ràpid (sense down)
rebuild-fast:
	$(DC) build
	$(DC) up

# ============================
# TARGETS PER SERVEI (dinàmics)
# ============================

# Arrenca un servei concret: make up-s s=backend
up-s:
	$(DC) up $(s)

# Arrenca un servei concret en mode detached
upd-s:
	$(DC) up -d $(s)

# Para un servei concret
down-s:
	$(DC) stop $(s)

# Reconstrueix un servei concret
build-s:
	$(DC) build $(s)

# Reconstrueix i arrenca un servei concret
rebuild-s: down-s build-s up-s

# Restart d’un servei concret
restart-s:
	$(DC) stop $(s)
	$(DC) up $(s)

# ============================
# LOGS
# ============================

logs:
	$(DC) logs -f

logs-s:
	$(DC) logs -f $(s)

logs-backend:
	$(DC) logs -f backend

logs-frontend:
	$(DC) logs -f frontend

# ============================
# ESTAT I INSPECCIÓ
# ============================

ps:
	$(DC) ps

inspect-s:
	$(DC) inspect $(s)

# ============================
# SHELL DINS CONTENIDORS
# ============================

shell-backend:
	docker exec -it clientmanager-backend sh

shell-frontend:
	docker exec -it clientmanager-frontend sh

# ============================
# HEALTHCHECK BÀSIC
# ============================

health-backend:
	curl -I http://localhost:8080 || true

health-frontend:
	curl -I http://localhost:3000 || true

# ============================
# NETEJA DOCKER
# ============================

# Elimina contenidors aturats, xarxes no usades, imatges dangling
clean-docker:
	docker system prune -f

# Elimina TOT el que no s’estigui usant (perillós)
prune:
	docker system prune -a -f

# Elimina només imatges dangling
clean-images:
	docker image prune -f

# Elimina només xarxes no usades
clean-networks:
	docker network prune -f

# Elimina només volums no usats
clean-volumes:
	docker volume prune -f

# ============================
# TESTS I LINT
# ============================

# Tests backend (Maven)
test-backend:
	cd ../backend/clientmanager && mvn test

# Tests frontend (npm)
test-frontend:
	cd ../frontend/node-auth && npm test

# Lint frontend
lint-frontend:
	cd ../frontend/node-auth && npm run lint

# Lint backend (si tens checkstyle)
lint-backend:
	cd ../backend/clientmanager && mvn checkstyle:check || true
