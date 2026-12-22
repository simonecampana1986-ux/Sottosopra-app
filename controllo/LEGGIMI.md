# Controllo automatico dell'app

Usato dal controllo programmato quotidiano.

    git clone https://github.com/simonecampana1986-ux/sottosopra-app
    cd sottosopra-app
    pip install playwright --break-system-packages && python3 -m playwright install chromium
    python3 controllo/test_completo.py

Risultato atteso: le quattro righe ERRORI JS, INCEPPATO, SENZA DOMANDA FINALE, NON CAPITE tutte con [].
