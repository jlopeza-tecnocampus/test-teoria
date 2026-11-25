import {useRating} from "./useRating.ts";


export default function Home() {
    const {value, switchCurrency, currency} = useRating();

    if (!value) return <p>Loading...</p>
    // passara despres del segon
    return (
        <>
            <p>
                Current {currency} rate is: <span data-testid="currency-value">{value}</span>
                <button onClick={switchCurrency}>
                    Switch currency
                </button>
            </p>
        </>
    )
}
