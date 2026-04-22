import type { DisplayTransactionProps } from "./Transaction";

function DisplayTransaction({ transaction, deleteTransaction }: DisplayTransactionProps) {

  // Group by date
  const groupedByDate = transaction.reduce((acc, t) => {
    const date = new Date(t.date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    if (!acc[date]) 
        {
            acc[date] = [];
        }
    acc[date].push(t);

    return acc;
  }, {} as Record<string, typeof transaction>);

  return (
    <div className="flex flex-col bg-white p-3 rounded-xl shadow mt-4 w-full">

      {Object.entries(groupedByDate).map(([date, items]) => (
        <div key={date} className="mb-4">

          {/* Date Header */}
          <div className="flex justify-start items-start">
            <h3 className="text-left font-semibold text-gray-600 mb-2 border-l-4 border-blue-500 pl-2">
              {date}
            </h3>
          </div>

          {/* Transactions */}
          {items.map((t) => (
            <div key={t.id} className="grid grid-cols-[1fr_2fr_1fr_auto] items-center gap-3 p-2 mb-2 rounded shadow bg-gray-50">
              
              <p className="font-semibold truncate">{t.category}</p>

              <p className="text-sm text-black truncate">{t.notes}</p>

              <p className={`font-bold text-right ${t.type === "income" ? "text-green-600" : "text-red-600"}`}> ₹{t.amount.toLocaleString()} </p>

              {/* Delete */}
              <button onClick={() => deleteTransaction(t.id)} className="text-red-500 hover:text-red-700 font-bold" > ✕ </button>
            </div>
          ))}
        </div>
      ))}

    </div>
  );
}

export default DisplayTransaction;