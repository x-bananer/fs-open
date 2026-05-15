```mermaid
sequenceDiagram
    participant selain
    participant palvelin

    Note over selain: Käyttäjä lähettää lomakkeen

    selain->>selain: Päivittää muistiinpanot käyttöliittymään

    selain->>palvelin: GET https://studies.cs.helsinki.fi/exampleapp/data.json

    palvelin-->>selain: JSON, jossa on päivitetty muistiinpanolista

```