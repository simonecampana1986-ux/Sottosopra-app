import asyncio, random, re, sys, os
URL=sys.argv[1] if len(sys.argv)>1 else 'file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
from playwright.async_api import async_playwright
QS=["quando viene campisi?","quando viene dania?","afro disastro","chi è lorena?","dj lino","serata drag queen","come faccio a scaricare la app?","come installo l'app?","come salvo l'app sul telefono?","dove scarico l app?","come funziona la mappa dell avventuriero?","a che ora inizia il karaoke?","a che ora è l ultimo giro degli arrosticini?","posso portare il cane?","c è il wifi?","fate feste di compleanno per bambini?","compleanno di mio figlio di 8 anni","si può prenotare tutto il locale in esclusiva?","il menù cambia durante l anno?","dove posso fumare?","avete tavoli fuori?","è accessibile in carrozzina?","come lascio una recensione?","fate la festa di halloween?","ho avuto un problema con la serata","avete il seggiolone?","i bambini devono fare gli arrosticini?","c è la birra omaggio?","il menù festa vale per tutti?","per la festa ci sono opzioni vegetariane?","facciamo una festa, una mia amica è celiaca","alla festa possiamo prendere menù diversi?","ciao","giovedì 31","capodanno?","prenota stasera","cosa c è stasera?","posso ricevere le notifiche?","posso venire a vedere il locale prima della festa?","si può fare un sopralluogo?","organizzate cene aziendali?","menù grill 35 €","facciamo team building con i colleghi","cosa c'è stasera?","cosa c'è domani?","che serate fate?","info sugli arrosticini","il coperto è compreso?","e le bevande?","cotoletta day","a che ora parte la promo?","come funziona il cervellone?","menù cervellone","possiamo venire solo per il quiz?","venerdì karaoke","posso venire solo dopo cena venerdì?","cosa c'è sabato?","sabato 19","siamo in 6","cosa c'è domenica?","fate la game night?","siete aperti il lunedì?","orari","siete aperti a pranzo?","a che ora chiude la cucina?","siete aperti a natale?","capodanno?","siete aperti a gennaio?","serve prenotare?","con quanto anticipo prenoto?","c'è posto stasera?","riceverò una conferma?","come disdico?","quanto è la caparra?","quando serve la caparra?","arriviamo in ritardo","tavolo vicino al palco","cosa si mangia?","cosa mi consigli?","avete antipasti?","avete primi?","avete la pizza?","avete pesce?","i burger","la carne","che carne usate?","posso togliere la cipolla?","fate asporto?","consegnate a casa?","sono vegano","sono vegetariano","sono celiaco","intollerante al lattosio","sono allergico alla frutta secca","carne halal?","avete gin?","birre alla spina?","vino al calice?","posso portare il mio vino?","fate aperitivo?","quanto si spende?","pagate con satispay?","buoni pasto?","conti separati?","fattura?","buoni regalo?","sconti studenti?","organizzo un compleanno per 15 persone","posso portare la torta?","il prosecco è compreso?","possiamo mangiare alla carta?","palloncini?","dedica sui monitor","quante persone ci state?","entro quando confermo il numero?","sala privata?","menù bambini","seggiolone?","dove siete?","parcheggio","accessibile in carrozzina?","posso portare il cane?","tavoli fuori?","come funziona la card?","quali premi?","lavora con noi","numero di telefono","instagram","è una discoteca?","d'estate?","grazie","no","asdkjh qwe"]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL)
        await pg.wait_for_timeout(500)
        if await pg.locator('#ss-ck .no').count(): await pg.click('#ss-ck .no')
        await pg.wait_for_timeout(500)
        await pg.click('#cb-open');await pg.wait_for_timeout(900)
        bad=[];noq=[];fallback=[]
        async def last_bot():
            ms=await pg.query_selector_all('#cb-log .m.b')
            return await ms[-1].inner_text()
        for q in QS:
            await pg.fill('#cb-q',q);await pg.press('#cb-q','Enter');await pg.wait_for_timeout(950)
            t=await last_bot()
            if 'sta scrivendo' in t: await pg.wait_for_timeout(800); t=await last_bot()
            if not t.strip().endswith('?'): noq.append(q)
            if 'inceppato' in t: bad.append(q)
            if 'non sono sicuro' in t.lower() or 'mi è sfuggita' in t: fallback.append(q)
        # click random chips 40 times
        for k in range(40):
            chips=await pg.query_selector_all('#cb-sugg button')
            if not chips: bad.append('no chips');break
            c=random.choice(chips); lab=await c.inner_text(); await c.click(); await pg.wait_for_timeout(950)
            t=await last_bot()
            if 'inceppato' in t: bad.append('chip:'+lab)
            if not t.strip().endswith('?'): noq.append('chip:'+lab)
        print('ERRORI JS:',errs);print('INCEPPATO:',bad);print('SENZA DOMANDA FINALE:',noq);print('NON CAPITE:',fallback)
        await b.close()
asyncio.run(main())
