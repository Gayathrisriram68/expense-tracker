type CardsProps = {
  income: number;
  expense: number;
  balance: number;
};

function Cards({ income, expense, balance }: CardsProps) {
  return (
    <div className="flex space-x-2 items-start">
      
      <div className="bg-white p-4 rounded-xl shadow-md w-2/6">
        <p className="font-normal text-gray-600">Income</p>
        <p className="font-bold text-blue-500">₹{income.toLocaleString()}</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-md w-2/6">
        <p className="font-normal text-gray-600">Expense</p>
        <p className="font-bold text-red-500">₹{expense.toLocaleString()}</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-md w-2/6">
        <p className="font-normal text-gray-600">Total Balance</p>
        <p className="font-bold text-green-500">₹{balance.toLocaleString()}</p>
      </div>

    </div>
  );
}

export default Cards;