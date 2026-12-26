# Student Marketplace ITC

A front-end marketplace where students buy and sell items. Built with HTML, CSS and JavaScript. Data comes from JSON files and browser `localStorage`.

## Features
- Landing page, login and light/dark theme
- Listings with search and filters
- Post a listing
- Messages and offers
- Student verification
- Admin: flagged items queue and category manager

## Run locally
```bash
git clone https://github.com/idrissdidou/Student-Marketplace-ITC.git
```
Open the folder in VS Code, install **Live Server**, right-click `index.html` and choose **Open with Live Server**.

## Demo accounts
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@demo.dz | admin123 |
| Student | student@demo.dz | student123 |

## Structure
| Folder | Content |
|--------|---------|
| `index.html` | Landing page |
| `login/` | Login |
| `marketplace/` | Listings, search, filters |
| `posting/` | Post a listing |
| `messages/` | Messages and offers |
| `flags/` | Flagged items |
| `categories/` | Category manager |
| `user verification/` | User verification |
| `data/` | JSON data |
| `assets/` | Logos, icons, shared navigation script |

## Deployment (GitHub Pages)
1. Open **Settings → Pages** in the repository.
2. Source: **Deploy from a branch**.
3. Select `main` and `/ (root)`, then **Save**.

## Team
| Member | Responsibilities |
|--------|------------------|
| @Adel_dibs | Navigation, footer, theme, 404, access denied, JSON data, browser storage, roles |
| @Abdelaziz | Listings feed, search, filters, item detail |
| @idrissdidou | Landing, login/register, category manager, README, deployment, post listing, messages/offers, flagged items queue, user verification |
| @IBK | Web design |

Demo project: authentication is front-end only and not secure. 
we can use fire base for the back-end but you told us no back-end
