# Deploy checklist (когда будет доступ к её GitHub + Vercel)

## Identity проверка перед пушем

Пересмотреть на свежую голову, вставить реальные данные если placeholder-ы не подходят.

- [ ] `lib/profile.ts` email `griniuktatiana@gmail.com` - заменить если у неё другой
- [ ] `lib/profile.ts` phone `+48 577 750 803` - оставить или поменять на её личный
- [ ] `lib/profile.ts` linkedin URL - поставить реальный если есть, иначе удалить пункт из `app/page.tsx` contacts
- [ ] `lib/profile.ts` github URL - поставить её реальный handle
- [ ] В `app/page.tsx` contacts list поправить `linkedin.com/in/tatiana-griniuk` и `github.com/tatiana-griniuk` на реальные
- [ ] `public/cv/tatiana-griniuk-qa-manual.pdf` - положить её CV (manual трек)
- [ ] `public/cv/tatiana-griniuk-qa-automation.pdf` - положить её CV (automation трек)
- [ ] Фото/avatar если используется в компонентах (проверить `components/Header.tsx`, если есть)

## GitHub

1. Создать публичный репо `github.com/<её-handle>/qa-portfolio`
2. Локально
   ```
   cd tatiana-qa-portfolio
   git init
   git branch -M main
   git add .
   git -c user.name="Tatiana Griniuk" -c user.email="<её email>" commit -m "initial commit"
   git remote add origin https://github.com/<её-handle>/qa-portfolio.git
   git push -u origin main
   ```

## Vercel

1. Войти в Vercel под её GitHub
2. Import Project → выбрать qa-portfolio репо
3. В Settings → Environment Variables добавить
   - `NEXT_PUBLIC_WEB3FORMS_KEY` - получить на web3forms.com под её email
4. Deploy
5. В Settings → Domains - добавить `tatiana-griniuk.vercel.app` (или свой custom domain)

## Проверка после деплоя

- [ ] Открыть tatiana-griniuk.vercel.app - проверить главная, /manual, /automation
- [ ] Отправить тестовое сообщение через контактную форму, убедиться что пришло на её email
- [ ] CV скачки работают
- [ ] Open Graph превью проверить через opengraph.xyz или twitter card validator
- [ ] Lighthouse score 90+ по всем метрикам
