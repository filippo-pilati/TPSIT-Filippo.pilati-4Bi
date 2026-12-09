# Angular 22 nel workspace

Nuovo progetto (Angular CLI 22, Node 24):

    cd ~/project && marconi-ng nuovo mia-app

Progetto esistente: dalla sua cartella `npm install` e poi `marconi-ng configura`.

Avvio, in due terminali separati:

    npm run server        # server Node su 127.0.0.1:3000 (server/index.mjs)
    npm run start:coder   # ng serve su 127.0.0.1:4200

Aprire **Angular** dalla pagina del workspace Coder. Le chiamate HTTP a `api/...`
(percorso relativo, senza barra iniziale) arrivano al server Node sulla porta 3000;
l'app **Server Node** apre direttamente la porta 3000.

Usare `npm run start:coder`, non `ng serve`: il semplice `ng serve` serve l'app su `/`
e dietro Coder la pagina resta bianca.
