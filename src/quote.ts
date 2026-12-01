import type { Client } from "pg";

/** One line of a quote as the customer sees it: what and how many, never the price. */
export type PublicQuoteItem = { id: string; description: string; quantity: number };

/** The quote the customer sees before approving it. The unit price stays inside the company. */
export async function publicQuote(db: Client): Promise<PublicQuoteItem[]> {
  const { rows } = await db.query<PublicQuoteItem>(
    "SELECT id, description, quantity FROM quote_item ORDER BY description",
  );
  return rows;
}
