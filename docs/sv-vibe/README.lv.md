# true-cvat

[English](./README.md) · [Русский](./README.ru.md) · **Latviešu**

## Pirmā instalēšana

Pārbaudiet klastera un reģistra prasības. Palaidiet šīs komandas repozitorija saknes mapē, aizstājot reģistra piemēru ar savu adresi.

```bash
tag="v2.82.0-fork-$(git rev-parse --short=8 HEAD)"
IMAGE="registry.example.com/cvat/server:$tag" ./build-server.sh
IMAGE="registry.example.com/cvat/ui:$tag" ./build-ui.sh
```

Augšupielādējiet abus attēlus reģistrā. Norādiet tos Helm konfigurācijā, nomainiet noklusējuma paroles un pārbaudiet krātuvi. Izpildiet [instalēšanas norādījumus (angliski)](../scenarios/closed-network-install.md).

## Piekļuve

Organizācijas var izveidot tikai administratori. Pirms uzdevuma atvēršanas izvēlieties organizāciju. Dalībnieki ar globālo lomu worker vai augstāku var pārvaldīt visas organizācijas problēmas un komentārus arī citiem piešķirtajos uzdevumos.

## Team Analytics

Piesakieties kā administrators un augšējā izvēlnē atveriet Team Analytics, lai skatītu darba laiku un darbības. Ja saites nav vai parādās paziņojums «Страница Team Analytics недоступна», pārbaudiet tālāk norādīto.

- `403` — pārbaudiet administratora tiesības.
- `404` — pārbaudiet Helm iestatījumu `analytics.enabled: true`.
- Nav kopsavilkuma? Pārbaudiet Team Analytics darba procesu un ClickHouse notikumus.

[Piekļuve (angliski)](../access.md) · [Team Analytics (EN)](../team-analytics.md) · [Problēmu novēršana (angliski)](../troubleshooting.md)
