export default function Income(){
    const transactionsData = [
        { amount: 497, date: "Jan 14, '23", id: "4" },
        { amount: 720, date: "Jan 3, '23", id: "3" },
        { amount: 560, date: "Dec 12, '22", id: "2" },
        { amount: 980, date: "Dec 3, '22", id: "1" },
    ]
    const transactionTotal = transactionsData.reduce((accumulator, transaction) =>{
        return accumulator + transaction.amount
    }, 0)

    function numberWithCommas(x) {
    return x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
    }

    return (
        <main className="host-income-container">
            <h1>Income</h1>
            <p> Last <span>30 days</span></p>
            <h2>{`$${numberWithCommas(transactionTotal)}`}</h2>
            <div className="info-header">
                <h3>Your transactions ({transactionsData.length})</h3>
                <p>
                    Last <span>30 days</span>
                </p>
            </div>
            <div className="transactions">
                {transactionsData.map((item) => (
                    <div key={item.id} className="transaction">
                        <h3>${numberWithCommas(item.amount)}</h3>
                        <p>{item.date}</p>
                    </div>
                ))}
            </div>
        </main>
    )
}