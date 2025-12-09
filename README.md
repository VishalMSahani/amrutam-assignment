# Product Management Dashboard

An Ayurvedic product management system built with Next.js Latest, TypeScript, and Tailwind CSS.

## Features

- Multi-step product creation (5 steps)
- LocalStorage persistence for products and drafts
- Dynamic dropdowns with custom options
- Edit existing products
- Image upload with carousel
- Custom icons and emoji pickers
- Responsive mobile and desktop views

## Tech Stack

- Next.js Latest (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI Components
- LocalStorage for data persistence

## Project Structure

```
app/
├── product/
│   ├── add-product/          # Multi-step form
│   └── product-list/         # Products table
components/
├── add-product/
│   ├── step1-general-information.tsx
│   ├── step2-benefits.tsx
│   ├── step3-properties.tsx
│   ├── step4-faq.tsx
│   └── step5-overview.tsx
├── product-list/
│   ├── products-table.tsx
│   └── product-details-card.tsx
└── ui/                       # Shadcn components
```


## Product Creation Steps

1. **General Information** - Name, subtitle, quantities, images
2. **Benefits** - Primary & secondary benefits with icons
3. **Properties** - Dosage, usage, ingredients, duration
4. **FAQ** - Questions, answers, related products
5. **Overview** - Mobile & desktop preview

## Assignment Submission

This project demonstrates a complete product management system, form handling, and responsive design.
