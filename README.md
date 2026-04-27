# back-and-front-project-
🟩 README.md — Projecte Full Stack amb Docker, Spring Boot, Node.js i PostgreSQL
📌 Descripció del Projecte

Aquest projecte és una aplicació full stack composta per:

    Backend: Spring Boot (Java 17), API REST, JPA, validació, seguretat JWT

    Frontend: Node.js + HTML/JS estàtic amb i18n

    Base de dades: PostgreSQL (abans H2)

    Infraestructura: Docker + Docker Compose

    Automatització: Makefiles per Git i Docker

Durant els darrers dies s’ha realitzat una transformació completa del projecte per portar-lo a un entorn professional, modular i contenidoritzat.
🟦 Arquitectura del Sistema
Codi

stack-clientmanager/
│
├── backend/
│   ├── clientmanager/
│   │   ├── Dockerfile
│   │   ├── src/main/java/... (API REST)
│   │   ├── src/main/resources/application.properties
│   │   └── pom.xml
│
├── frontend/
│   ├── node-auth/
│   │   ├── Dockerfile
│   │   └── public/ (HTML, JS, i18n)
│
├── docker-compose.yml
├── Makefile
└── README.md

🟩 Principals Millores Realitzades 
🔹 1. Contenidorització completa amb Docker

    Creació de Dockerfile per al backend Spring Boot

    Creació de Dockerfile per al frontend Node.js

    Creació d’un docker-compose.yml per orquestrar:

        backend

        frontend

        PostgreSQL

    Definició de volums persistents per a la base de dades

    Xarxa interna Docker per comunicar serveis

🔹 2. Migració de H2 → PostgreSQL

    Eliminació completa de H2 del projecte

    Afegida dependència PostgreSQL al POM

    Configuració de Spring Boot per connectar-se al contenidor postgres

    Creació automàtica d’esquema amb Hibernate

    Integració amb DBeaver per administració visual de la base de dades

🔹 3. Makefiles professionals
✔️ Makefile Git

Automatitza:

    git add

    git commit

    git push

    creació de branques

    canvi de branques

    logs i diffs

✔️ Makefile Docker

Automatitza:

    docker compose up

    docker compose down

    docker compose stop

    docker compose logs

    docker compose build

🔹 4. Millores al Backend

    Refactorització de controladors i serveis

    Integració de JWT i Spring Security

    Tests d’integració actualitzats

    Eliminació de dependències duplicades

    Correcció del POM i neteja del .m2

🔹 5. Millores al Frontend

    Sistema d’i18n completament refactoritzat

    Claus nested i accés segur a missatges

    Eliminació de literals en HTML i JS

    Integració amb backend via API REST

    Popup d’adreces amb localStorage

    Taules dinàmiques i edició inline

🔹 6. Estructura de carpetes neta i escalable

    Separació clara entre backend, frontend i stack

    .dockerignore per optimitzar imatges

    .gitignore per evitar pujar la base de dades

    Eliminació de fitxers temporals i residus

🟦 Com executar la stack
🔹 Requisits

    Docker

    Docker Compose

    Java 17 (només si vols executar backend fora de Docker)

    Node.js (només si vols executar frontend fora de Docker)

🔹 Arrencar tota la plataforma
Codi

make up

🔹 Parar contenidors
Codi

make stop

🔹 Eliminar contenidors i xarxes
Codi

make down

🔹 Veure logs
Codi

make logs

🟩 Connexió a PostgreSQL (via DBeaver)
Paràmetre	Valor
Host	localhost
Port	5432
Usuari	postgres
Password	postgres
Base de dades	clientdb
🟦 Endpoints principals del Backend
Mètode	Endpoint	Descripció
GET	/clients	Llista clients
GET	/clients/{id}	Obté un client
POST	/clients	Crea client
PUT	/clients/{id}	Actualitza client
DELETE	/clients/{id}	Elimina client
🟩 Pendents / Properes millores

    Afegir tests d’integració per a PostgreSQL

    Afegir Swagger/OpenAPI

    Afegir CI/CD amb GitHub Actions

    Afegir reverse proxy Nginx per servir frontend + backend

🟦 Autor
Judith Aragones
deray1976@gmail.com