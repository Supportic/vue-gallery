# Vue Gallery

Das Projekt besteht aus einem NodeJS Backend Server und einem VueJS Frontend.  
Der Server stellt Bilder über eine /images Route zur verfügung, die in der Gallery später angezeigt werden. Durch API Abfragen an den Server können sich JSON Objekte geholt werden, welche die Bilderpfade beinhalten.
Zusätzlich stellt der Server einen Upload Route bereit, wo Bilder landen, die aus dem Frontend hochgeladen wurden.

Das Frontend umfasst eine Vue Applikation zur Darstellung von Bildern in einer Gallerie. Der Funktionsumfang beschränkt sich auf die Änderung der Darstellungsart (Tiles/List), das Sortieren, das Anwenden von farblichen Filtern, das Hochladen von neuen Bildern.

## Projekt Installation

Kopiere die .env.sample Datei und benenne sie um nach .env und passe das Passwort an.

```shell
make install
make start
```

frontend: http://localhost:3000  
backend: http://localhost:3005

## Make Befehle

in container gehen: `make terminal` oder `make terminal-server`

Logs ausgaben für:

- dev `make dev-logs`
- server `make server-logs`

container neustarten: `make restart`  
container runterfahren: `make down`  
images, volumes und container entfernen: `make erase`

## BE Image API Server

```shell
curl http://localhost:3005/api/v1/images
```

## FE Vue Gallery

Component framework: https://vuetifyjs.com/en/

### Use Icons

```vue
<!-- Fontawesome -->
<v-icon icon="fas fa-home" />
<!-- use mdi: prefix for Material Design Icons -->
<v-icon icon="mdi:mdi-home" />
```
