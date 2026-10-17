## Caskit 1.1.2 — trade-ups and storage unit renaming fixed after the CS2 update

**Download:** `Caskit-Setup-1.1.2.exe` (Windows, recommended), `Caskit-1.1.2-portable.exe` (no install), `.dmg` for macOS (arm64 = Apple Silicon, x64 = Intel), `.AppImage` / `.deb` for Linux.

**Fixed**
- **Trade-up contracts and renaming storage units work again.** Since the CS2 update on October 8 the Game Coordinator ignores the old message format these actions used, so they silently did nothing; Caskit now sends them in the new format.
- **Store purchases of 2+ items.** The CS2 store no longer accepts one order for several items, so each item is now bought as its own order. You confirm once per item (with the full total); if Steam's price changes along the way, Caskit stops and asks again.
- **“A game is running on this account”.** Steam lets an account play in only one place (any game, not only CS2). Caskit now says so clearly, and for saved sign-ins offers **Sign in anyway**, which closes the other game session after a warning.

**New**
- Remove an item from the cart with the × on its card (or from the checkout before its turn).
- A progress bar when accepting a trade and when accepting all gifts (N of M).
- Clearer Russian/Ukrainian titles after a transfer.

**First launch:** the builds are not code-signed yet. Windows may show “Windows protected your PC” → **More info → Run anyway**. macOS: right-click the app → **Open**.

---

### По-русски

- **Снова работают контракты и переименование ящиков.** После обновления CS2 от 8 октября игровой координатор перестал принимать старый формат этих команд, и они просто ничего не делали. Теперь Caskit отправляет их в новом формате.
- **Покупка в магазине по 2+ штуки.** Магазин CS2 больше не принимает один заказ на несколько штук, поэтому каждая штука оформляется отдельным заказом. Подтверждение одно на позицию; если цена изменится — Caskit остановится и спросит снова.
- **«На аккаунте запущена игра».** Steam разрешает играть только в одном месте (в любую игру, не только CS2). Теперь это понятно написано, а для сохранённых аккаунтов есть кнопка «Войти всё равно» (с предупреждением: та игра закроется).
- Крестик «убрать из корзины», полоса загрузки при принятии трейдов и подарков, новые заголовки после перекладки.
