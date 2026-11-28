import {useEffect, useMemo, useState} from "react";
import {getRating, type Rates} from "../../services/ratingService.ts";


type Currency = 'usd' | 'eur';

export function useRating() {

    const [rates, setRates] = useState<Rates>();
    const [cur, setCur] = useState<Currency>('usd')

    const value = useMemo(() => {
        // pasasria primer, despres del segon
        return rates && rates[cur];
    }, [rates, cur]);

    function switchCurrency() {
        setCur(cur === 'usd' ? 'eur' : 'usd')
    }

    useEffect(() => {
        // passa primer
        getRating()
            .then(setRates)
    }, []);

    return {value, switchCurrency, currency: cur};
}