# sapin-noel

Une carte Home Assistant pour allumer et éteindre le sapin de Noël : on touche le sapin ou le bouton, et ses lumières scintillent.

*A Christmas tree card for Home Assistant. Card type: `custom:sapin-noel`.*

![Aperçu de la carte](apercu.gif)

## Installation avec HACS

1. HACS → menu ⋮ → Dépôts personnalisés
2. Coller l'adresse de ce dépôt, type **Tableau de bord**
3. Installer, puis recharger la page

## Installation à la main

1. Copier `sapin-noel.js` dans `/config/www/`
2. Paramètres → Tableaux de bord → Ressources → ajouter `/local/sapin-noel.js` (module JavaScript)

## Utilisation

```yaml
type: custom:sapin-noel
entity: switch.ma_guirlande
name: Sapin de Noël
```

| Option | Rôle |
| --- | --- |
| `entity` | Obligatoire. La prise ou la lumière de la guirlande. |
| `name` | Titre de la carte. |
| `image_eteint`, `image_allume` | Facultatif. Deux images de votre sapin (ex. `/local/sapin_eteint.png`), avec un fondu entre les deux. |

## Licence

MIT
