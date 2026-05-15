```mermaid
sequenceDiagram
    participant selain
    participant palvelin

    Note over selain: Käyttäjä lähettää lomakkeen

    selain->>selain: Päivittää muistiinpanot käyttöliittymään

    selain->>palvelin: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa, mukana JSON jossa on muistiinpanon sisältö ja luontiaika

    palvelin-->>selain: JSON, jossa on viesti 'note created'

```