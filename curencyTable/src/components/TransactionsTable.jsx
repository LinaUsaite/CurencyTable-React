import transactions from "../data/transactions.json"

export default function TransactionsTable(){
    
return(
    <table className="w-180 border-collapse">
        <thead className="bg-gray-100">
            <tr>
                <th className="border p-3 text-center">Type</th>
                <th className="border p-3 text-center">Amount</th>
                <th className="border p-3 text-center">Currency</th>
            </tr>
        </thead>
        <tbody>
            {transactions.map(({id, type, amount, currency})=> (
            <tr key={id}
                className="even:bg-green-100 odd:bg-green-200 transition-colors">
                <td className="border p-3">{type}</td>
                <td className="border p-3">{amount}</td>
                <td className="border p-3">{currency}</td>
            </tr>
            ))}
        </tbody>
    </table>
)
}