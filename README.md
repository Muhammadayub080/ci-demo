# ci-demo

GitHub Actions CI mashqi: matrix, npm cache va GitHub Secrets.

- Repo: https://github.com/Muhammadayub080/ci-demo
- Workflow: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

## Nima qilingan

1. **Matrix**: Node 22 va 24, ikkita parallel job (`strategy.matrix.node-version: [22, 24]`).
2. **Cache**: `actions/setup-node@v4` ichida `cache: npm`, o'rnatish `npm ci` orqali.
3. **Secret**: `JWT_SECRET` GitHub Secrets'da saqlanadi va testga `${{ secrets.JWT_SECRET }}` orqali uzatiladi. Kalit `ci.yml`da ochiq yozilmagan, jurnalda esa `JWT_SECRET = ***` bo'lib ko'rinadi.

## Runlar

| Run | Havola | Cache | Natija |
|-----|--------|-------|--------|
| 1-run (push) | https://github.com/Muhammadayub080/ci-demo/actions/runs/51840075923 | Node 22: `npm cache is not found`, so'ng cache saqlandi | ✅ 2 ta job yashil |
| 2-run (qayta) | https://github.com/Muhammadayub080/ci-demo/actions/runs/51840131686 | ikkala job: `Cache restored successfully` | ✅ 2 ta job yashil |

## Vaqtlar (`npm ci`, jurnaldan)

| Job | 1-run (cache yo'q) | 2-run (cache bor) |
|-----|-------------------|-------------------|
| Node 22 | 747 ms | 627 ms |
| Node 24 | 2 s | 823 ms |

Ikkinchi runda dependency o'rnatish tezroq o'tdi: Node 24'da taxminan 2 s dan 0.8 s gacha, Node 22'da 747 ms dan 627 ms gacha.

Izoh: 1-runda Node 24 job cache'ni qisman topdi, chunki Node 22 job uni bir soniya oldin saqlab ulgurgan edi. Runlarning umumiy vaqti (14 s va 16 s) bir-biriga yaqin chiqdi, chunki u runnerni kutish va ishga tushirishni ham o'z ichiga oladi. Loyiha kichik (79 ta paket), shuning uchun cache'ning ta'siri asosan `npm ci` qadamida ko'rinadi.

## Lokal ishga tushirish

```bash
npm ci
JWT_SECRET=istalgan-qiymat npm test
```
