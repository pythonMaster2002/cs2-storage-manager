## Caskit 1.1.3 — trades and trade protection on long sessions, smarter “Select all”

**Download:** `Caskit-Setup-1.1.3.exe` (Windows, recommended), `Caskit-1.1.3-portable.exe` (no install), `.dmg` for macOS (arm64 = Apple Silicon, x64 = Intel), `.AppImage` / `.deb` for Linux.

**Fixed**
- **Trades stopped being accepted after the app had been open for a while.** Steam's web sign-in expires after a day or so, and Caskit never renewed it, so accepting trades, the market and the trade-protection check started failing. Caskit now renews it automatically when Steam rejects a request (and every 6 hours anyway), then repeats the request.
- **Trade-protected items were offered for storing.** Items that just arrived in a trade weren't in the cached trade-protection list, and if Steam didn't answer the check, everything was treated as movable. New items are now re-checked for a few minutes after they appear, and if Steam doesn't answer, Caskit keeps the last known list.
- **“Select all” ignored the free space.** It now stops when the storage unit (or, when taking out, the inventory) is full; the per-item “all” button respects the free space too.

**Improved**
- Gifts are accepted one by one with a short pause: Steam rejects dozens of accepts in a row. When Steam refuses, you now see why (for example, a full inventory) instead of just a count.

**First launch:** the builds are not code-signed yet. Windows may show “Windows protected your PC” → **More info → Run anyway**. macOS: right-click the app → **Open**.

---

### По-русски

- **Трейды переставали приниматься, если приложение долго открыто.** Веб-вход Steam протухает примерно через сутки, а Caskit его не обновлял, поэтому отваливались приём трейдов, маркет и проверка защиты трейда. Теперь Caskit сам обновляет вход, когда Steam отказывает (и раз в 6 часов на всякий случай), и повторяет запрос.
- **Кейсы под защитой трейда показывались как «можно положить».** Только что пришедшие по трейду предметы не попадали в кэш, а если Steam не отвечал, защищёнными не считалось ничего. Теперь новые предметы перепроверяются несколько минут, а при сбое используется прошлый список.
- **«Выбрать все» не учитывал место.** Теперь выбор останавливается, когда ящик (или инвентарь при «вынуть») заполнен; кнопка «все» у предмета — тоже.
- Подарки принимаются по одному с паузой (Steam режет десятки принятий подряд), а при отказе видно, почему — например, «инвентарь полон».
