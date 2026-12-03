import type { Client } from "pg";

/** Uma linha do orçamento como o cliente vê: o quê e quantos, nunca o preço. */
export type PublicQuoteItem = { id: string; description: string; quantity: number };

/** O orçamento que o cliente vê antes de aprovar. O preço unitário fica dentro da empresa. */
export async function publicQuote(db: Client): Promise<PublicQuoteItem[]> {
  const { rows } = await db.query<PublicQuoteItem>(
    "SELECT id, description, quantity FROM quote_item ORDER BY description",
  );
  return rows;
}
