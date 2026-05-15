```mermaid
sequenceDiagram
    participant selain
    participant palvelin

    Note over selain: Käyttäjä siirtyy selaimella osoitteeseen

    selain->>palvelin: GET https://studies.cs.helsinki.fi/exampleapp/spa

    palvelin-->>selain: HTML-sivu, jossa on sivun sisältö ja tyhjä säiliö muistiinpanoille

    selain->>palvelin: GET https://studies.cs.helsinki.fi/exampleapp/main.css

    palvelin-->>selain: CSS-tyylit aiemmin ladatun sivun ulkoasua varten

    selain->>palvelin: GET https://studies.cs.helsinki.fi/exampleapp/spa.js

    palvelin-->>selain: JavaScript-koodi,joka hakee muistiinpanot osoitteesta /exampleapp/data.json, renderöi ne sivulle ja käsittelee uuden muistiinpannon lähetyksen lomakkeelta  

    selain->>palvelin: GET https://studies.cs.helsinki.fi/exampleapp/data.json aiemmin ladatun JavaScriptin suorittamana

    palvelin-->>selain: Muistiinpanot JSON-muodossa
```