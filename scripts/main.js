console.log('📱 Mobile Companion | Inizializzazione...');

Hooks.once('ready', () => {
    // 1. Controlla se siamo su un dispositivo mobile o se l'utente ha forzato la modalità
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const forceMobile = new URLSearchParams(window.location.search).get('mobile') === 'true';

    const isGM = game.user.isGM;

    if ((isMobile || forceMobile) && (!isGM || forceMobile)) {
        console.log('📱 Mobile Companion | Modalità Mobile Attivata!');
        
        // Nasconde subito gli elementi per non farli "lampeggiare" a schermo
        document.body.classList.add('mobile-companion-active');
        
        if (game.canvas && game.canvas.ready) {
            game.canvas.app.ticker.stop();
        }

        // Rendiamo l'app immediatamente, con un loop di tentativi se il personaggio non è pronto
        tryRenderAppWithRetries();
    }
});

function tryRenderAppWithRetries(attempts = 0) {
    const actor = game.user.character; 

    // Se troviamo l'attore, o se abbiamo superato i 10 tentativi (circa 5 secondi), renderizza.
    if (actor || attempts > 10) {
        if (!actor) {
            console.warn(`📱 Mobile Companion | Nessun attore trovato dopo ${attempts} tentativi.`);
        } else {
            console.log(`📱 Mobile Companion | Attore trovato: ${actor.name}`);
        }
        
        renderMobileApp(actor).catch(err => {
            console.error("📱 Mobile Companion | Errore critico durante il render:", err);
        });
    } else {
        // Riprova tra 500ms
        console.log(`📱 Mobile Companion | Attesa caricamento utente... (tentativo ${attempts + 1})`);
        setTimeout(() => tryRenderAppWithRetries(attempts + 1), 500);
    }
}

async function renderMobileApp(actor) {
    if (actor) {
        // L'utente ha un personaggio, eliminiamo la finestra di selezione (se presente)
        $('#mobile-companion-app').remove();
        
        // Invoca la scheda NATIVA di Foundry VTT
        console.log("📱 Mobile Companion | Rendering nativo della scheda...");
        actor.sheet.render(true);
    } else {
        // Se l'utente non ha un personaggio assegnato "principale", prepariamo una lista
        const availableActors = game.actors.filter(a => a.testUserPermission(game.user, "OBSERVER") && a.type === 'character');
        const templateData = { userActors: availableActors.map(a => ({ id: a.id, name: a.name })) };

        const templatePath = 'modules/foundry-mobile-companion/templates/mobile-app.hbs';
        
        let html;
        try {
            html = await renderTemplate(templatePath, templateData);
        } catch (e) {
            console.error("📱 Errore caricamento template:", e);
            html = `<div id="mobile-companion-app" style="color:white; padding:20px; z-index:99999; position:absolute; background:#111; width:100%; height:100%;"><h1>Errore caricamento UI.</h1></div>`;
        }
        
        $('#mobile-companion-app').remove();
        $('body').append(html);
        
        // Listener per il dropdown di selezione
        $('#mc-actor-select').on('change', async (event) => {
            const actorId = $(event.currentTarget).val();
            if (actorId) {
                const selectedActor = game.actors.get(actorId);
                if (selectedActor) {
                    console.log(`📱 Selezionato manualmente: ${selectedActor.name}`);
                    // Rimuove la UI di fallback e lancia la scheda nativa
                    $('#mobile-companion-app').hide();
                    selectedActor.sheet.render(true);
                }
            }
        });
    }
}