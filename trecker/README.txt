Трекер звичок: окрема версія для телефона

Що всередині:
- index.html, app.js, engine.js: сам застосунок
- preact.min.js: невелика бібліотека для інтерфейсу (ліцензія MIT, файл preact-LICENSE.txt)
- manifest.webmanifest, sw.js, icons/: щоб застосунок встановлювався на телефон і працював без інтернету

Ваші цілі й прогрес зберігаються лише на телефоні, у цьому браузері.
Якщо очистити дані сайту в Chrome або видалити застосунок, вони зникнуть.

Як викласти на GitHub Pages:
1. Створіть репозиторій на github.com, наприклад habit-tracker, тип Public.
2. Add file > Upload files: перетягніть усі файли з цього архіву (разом із папкою icons), Commit changes.
3. Settings > Pages: Source "Deploy from a branch", гілка main, папка / (root), Save.
4. Через хвилину-дві сайт буде за адресою https://ВАШ-ЛОГІН.github.io/habit-tracker/
5. Відкрийте її в Chrome на Android, меню ⋮ > "Установити застосунок" або "Додати на головний екран".
