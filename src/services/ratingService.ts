const URL = 'https://api.coingecko.com/api/v3/' +
    'simple/price?ids=bitcoin&vs_currencies=usd,eur';

type RatesResponse = {
    bitcoin: Rates
}

export type Rates = {
    usd: number;
    eur: number;
}

export async function getRating(): Promise<Rates> {

    const res = await fetch(URL);
    const data: RatesResponse = await res.json() as unknown as RatesResponse;
    return data.bitcoin;
}

