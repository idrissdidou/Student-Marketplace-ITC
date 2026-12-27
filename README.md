# Component Market (Student Marketplace / Thrift)

ITC Frontend Team, Squad 3. A second-hand marketplace where students sell, find and negotiate items on campus.
Frontend only: data comes from JSON files and changes are kept in the browser (`localStorage`).

- **Live site:** _add link_
- **Design:** _add Stitch or Figma link_
- **Inspiration board:** _add link_

## Screenshots
_Add screenshots of the landing page, listings, posting and admin pages (phone and laptop)._

## How to run
1. Open the project folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

Double-clicking the files will not work, because `fetch()` needs a server.

## Demo accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@demo.dz | admin123 |
| Student | student@demo.dz | student123 |

These are a simulation. Never use a real password.

## Folders
| Folder | Content |
|---|---|
| `index.html` | Landing page |
| `marketplace/` | Listings with search, filters and sort |
| `posting/` | Sell an item |
| `messages/` | Conversations |
| `login/` | Log in |
| `user verification/` | Email check (simulated) |
| `flags/` | Admin: flagged items queue |
| `categories/` | Admin: category manager |
| `data/` | JSON demo data |
| `assets/` | Logos, icons, images, shared `nav.js` |

## Changes to the starting rules
- The posting form requires a price of at least 500 DA.

## Not done yet
- Item detail page, register, offers (accept / decline) and report button
- Admin user verification screen
- "Page not found" screen
- Marketplace cards, filters and posting form do not use the JSON data yet
- New items are not saved
- Admin changes to items do not show in the Marketplace
- Messages page does not require login

## Members
| Member | Responsibilities |
|---|---|
| @Abdelaziz | Listings feed, search, filters, item detail, pages |
| @idrissdidou | Landing, login/register, category manager, deployment, post listing, messages/offers, flagged items queue, user verification, page logic |
| @IBK | Web design, README |
