import type { ToolPageContent } from './types'

export const invoiceGeneratorContent: ToolPageContent = {
  slug: 'shopify-invoice-generator',
  href: '/shopify-invoice-generator/',
  title: 'Shopify Invoice Generator',
  description:
    'Generate clean invoices for Shopify orders: clear line items, taxes, shipping, discounts, and a printable layout.',
  primaryKeyword: 'shopify invoice generator',
  intro: [
    'Shopify order confirmations are great for customers, but they often don’t meet invoice requirements for B2B buyers, reimbursements, international paperwork, or internal finance processes.',
    'This tool generates a professional invoice layout with the fields buyers expect, so you can export a PDF and keep invoice data consistent across orders.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The Shopify Invoice Generator creates a printable invoice from structured order details: seller info, buyer info, line items, taxes, shipping, discounts, and totals.',
        'It’s intended for operational use: wholesale/B2B invoices, manual orders, reimbursements, and documentation you can attach to shipments or email to customers.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You enter seller details (business name, address, contact), buyer details, and the invoice metadata (invoice number, date, optional PO and terms). Then you enter line items with quantity and unit price, plus shipping, taxes, and discounts.',
        'The tool computes subtotal, tax totals, and a grand total. The output is formatted for print so you can “Save as PDF” from the browser.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: [
        'Invoices are mostly arithmetic plus consistency rules. The important part is choosing a rounding strategy and sticking to it.',
      ],
      bullets: [
        'Line total: quantity × unit price',
        'Subtotal: sum of line totals',
        'Discount: fixed amount or percent applied consistently (document the approach)',
        'Tax: computed based on your display choice (tax-inclusive vs tax-exclusive)',
        'Total: subtotal − discounts + shipping + taxes',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (wholesale invoice): Add payment terms (Net 30), a PO number, and bank transfer instructions. Keep line items explicit: SKU or variant name if your buyer needs it.',
        'Example 2 (reimbursement): Keep the invoice short and clear, include the business address and invoice number, and ensure currency is labeled.',
        'Example 3 (international): Include tax IDs when required (VAT/GST). Make sure totals are consistent with the declared value.',
      ],
    },
    {
      heading: 'Common mistakes',
      bullets: [
        'Omitting seller address/contact details (corporate buyers often reject these).',
        'Leaving currency implicit or mixing currencies.',
        'Inconsistent rounding (line totals don’t sum to the displayed total).',
        'Missing terms/due dates for B2B invoices.',
        'Using an order confirmation as if it were an invoice (fields often differ).',
      ],
      paragraphs: [],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'If you operate in jurisdictions with strict invoicing rules (sequential numbering, specific tax labels), confirm requirements and adapt the template accordingly.',
        'For high-volume B2B, keep invoice data structured (JSON export) so you can regenerate a PDF later without re-entering details.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is an invoice the same as a receipt?',
      answer:
        'No. A receipt proves payment; an invoice is a billing document that itemizes what was sold, taxes, shipping, and terms. They can overlap, but B2B workflows often require an invoice.',
    },
    {
      question: 'Do I need an invoice number?',
      answer:
        'For professional and B2B use, yes. An invoice number helps buyers reconcile documents and helps you track invoice history. Some jurisdictions also require sequential invoice numbering.',
    },
    {
      question: 'Should I show taxes as a separate line?',
      answer:
        'If you collect sales tax or VAT/GST, showing tax clearly reduces buyer questions and improves documentation. Whether prices are tax-inclusive or tax-exclusive depends on your region and pricing model.',
    },
  ],
  relatedTools: [
    { href: '/shopify-profit-calculator/', name: 'Shopify Profit Calculator' },
    { href: '/shopify-fees-calculator/', name: 'Shopify Fees Calculator' },
    { href: '/shopify-store-name-generator/', name: 'Store Name Generator' },
  ],
}



