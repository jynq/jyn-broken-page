# Break this page

[English](README.md) | **Polski**

Mały sklep z ceramiką, który odwiedzający sami psują przełącznikami. Błędy są celowe, a opóźnienia symulowane. Interfejs po polsku i po angielsku, motyw jasny i ciemny.

**Na żywo:** https://broken-page.jyn.com.pl

## Instalacja

Wymaga Node.js 22.12 lub nowszego.

```bash
git clone https://github.com/jynq/jyn-broken-page.git
cd jyn-broken-page
npm install
npm run dev
```

## Testy i build

```bash
npm run lint
npm test
npm run build
```

Przycisk kontaktu otwiera adres z `VITE_CONTACT_URL` w `.env.production`. Każdy push na `main` publikuje stronę.

## Jak dodać błąd

1. Utwórz w `src/faults` folder, który eksportuje `defineFault({ id, shopClassName, ShopEffect })`.
2. Dopisz go w `src/faults/registry.ts`.
3. Dodaj jego teksty pod `faults` w każdym pliku w `src/locales`.
