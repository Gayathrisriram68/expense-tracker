import { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import Cards from "./components/Cards";
import Add from "./components/Add";
import DonutChart from "./components/DonutChart";
import type { Transaction, ChartData } from "./components/Transaction";
import Breakdown from "./components/Breakdown";
import DisplayTransaction from "./components/DisplayTransaction";

function App() {
  const [transaction, setTransaction] = useState<Transaction[]>(() => {
    const data = localStorage.getItem("transaction");
    return data ? (JSON.parse(data) as Transaction[]) : [];
  });

  useEffect(() => {
    localStorage.setItem("transaction", JSON.stringify(transaction));
  }, [transaction]);

  const addTransaction = (data: Transaction) => {
    setTransaction((prev) => [...prev, data]);
  };

  // Dropdown state
  const [showFilter, setShowFilter] = useState(false);

  const [openFilterSection, setOpenFilterSection] = useState< "type" | "category" | "amount" | null >(null);

  const [showSort, setShowSort] = useState(false);

  // Filter state
  const [filters, setFilters] = useState({
    type: "all",
    category: "all",
    minAmount: "",
    maxAmount: "",
  });

  // Sort state
  const [sortOrder, setSortOrder] = useState<"high" | "low" | "">("");

  // Click outside
  const filterRef = useRef<HTMLDivElement | null>(null);
  const sortRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (filterRef.current && !filterRef.current.contains(target)) {
        setShowFilter(false);
        setOpenFilterSection(null);
      }

      if (sortRef.current && !sortRef.current.contains(target)) {
        setShowSort(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset
  const resetSort = () => {
    setSortOrder("");
    setShowSort(false);
  };

  const resetFilters = () => {
    setFilters({
      type: "all",
      category: "all",
      minAmount: "",
      maxAmount: "",
    });

    setShowFilter(false);
    setOpenFilterSection(null);
  };

  // Filter and sort data
  const filteredData = transaction.filter((t) => {
    if (filters.type !== "all" && t.type !== filters.type) return false;

    if (filters.category !== "all" && t.category !== filters.category)
      return false;

    if (filters.minAmount && t.amount < Number(filters.minAmount))
      return false;

    if (filters.maxAmount && t.amount > Number(filters.maxAmount))
      return false;

    return true;
  });

  const finalData = [...filteredData].sort((a, b) => {
    if (sortOrder === "high") return b.amount - a.amount;
    if (sortOrder === "low") return a.amount - b.amount;
    return 0;
  });

  // delete
  const deleteTransaction = (id: string) => {
    setTransaction((prev) => prev.filter((t) => t.id !== id));
  };

  // chart
  const expenseCategoryData: ChartData[] = Object.values(
    transaction.filter((t) => t.type === "expense").reduce((acc: Record<string, ChartData>, curr) => {
        if (!acc[curr.category]) {
          acc[curr.category] = { name: curr.category, value: 0 };
        }
        acc[curr.category].value += curr.amount;
        return acc;
      }, {})
  );

  const incomeCategoryData: ChartData[] = Object.values(
    transaction.filter((t) => t.type === "income").reduce((acc: Record<string, ChartData>, curr) => {
        if (!acc[curr.category]) {
          acc[curr.category] = { name: curr.category, value: 0 };
        }
        acc[curr.category].value += curr.amount;
        return acc;
      }, {})
  );

  // card values
  const income = transaction
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transaction
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  const categories = [...new Set(transaction.map((t) => t.category))];

  return (
    <>
      <Header />

      <div className="grid grid-cols-4 gap-1 p-1">
        <div className="col-span-2 bg-gray-200 p-4 rounded-lg shadow-lg">

          <Cards income={income} expense={expense} balance={balance} />

          {/* Navigation part */}
          <nav className="flex items-center gap-6 bg-white p-3 shadow rounded-md mt-4">

            {/* sort */}
            <div className="relative" ref={sortRef}>
              <button onClick={() => { setShowSort((prev) => !prev); setShowFilter(false); setOpenFilterSection(null);}}className="bg-cyan-700 text-white px-4 py-1 rounded-md"> Sort {sortOrder && "✔"}
              </button>

              {showSort && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md border z-10">

                  <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => { setSortOrder("high"); setShowSort(false);}}>
                    Highest to Lowest
                  </p>

                  <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => { setSortOrder("low"); setShowSort(false);}}>
                    Lowest to Highest
                  </p>

                  <p className="px-4 py-2 text-red-600 border-t cursor-pointer" onClick={resetSort}>
                    Reset Sort
                  </p>
                </div>
              )}
            </div>

            {/* filter */}
            <div className="relative" ref={filterRef}>
              <button onClick={() => { setShowFilter((prev) => !prev); setShowSort(false);}} className="bg-cyan-700 text-white px-4 py-1 rounded-md">
                Filter {(filters.type !== "all" || filters.category !== "all" || filters.minAmount || filters.maxAmount) && "✔"}
              </button>

              {showFilter && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md border z-10">

                  {/* filter title */}
                  <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onMouseEnter={() => setOpenFilterSection("type")}>
                    Type ▶
                  </p>

                  <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onMouseEnter={() => setOpenFilterSection("category")} >
                    Category ▶
                  </p>

                  <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onMouseEnter={() => setOpenFilterSection("amount")}>
                    Amount ▶
                  </p>

                  <p className="px-4 py-2 text-red-600 border-t cursor-pointer" onClick={resetFilters} >
                    Reset Filters
                  </p>

                  {/* sub title */}
                  {openFilterSection && (
                    <div className="absolute left-full top-0 ml-2 w-52 bg-white shadow-lg rounded-md border">

                      {/* type */}
                      {openFilterSection === "type" && (
                        <>
                          <p className="px-4 py-2 font-semibold text-gray-500">Type</p>

                          {["all", "income", "expense"].map((type) => (
                            <p key={type} className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => { setFilters({ type, category: "all", minAmount: "", maxAmount: "", }); setShowFilter(false); setOpenFilterSection(null);}}>
                              {type}
                            </p>
                          ))}
                        </>
                      )}

                      {/* category */}
                      {openFilterSection === "category" && (
                        <>
                          <p className="px-4 py-2 font-semibold text-gray-500">
                            Category
                          </p>

                          <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => { setFilters({ type: "all", category: "all", minAmount: "", maxAmount: "", }); setShowFilter(false); setOpenFilterSection(null); }}>
                            All
                          </p>

                          {categories.map((cat) => (
                            <p key={cat} className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => { setFilters({ type: "all", category: cat, minAmount: "", maxAmount: "", }); setShowFilter(false); setOpenFilterSection(null); }} >
                              {cat}
                            </p>
                          ))}
                        </>
                      )}

                      {/* amount */}
                      {openFilterSection === "amount" && (
                        <>
                          <p className="px-4 py-2 font-semibold text-gray-500">
                            Amount
                          </p>

                          <div className="px-4 py-2">
                            <input placeholder="Min" className="border w-full my-1 px-2 py-1 rounded" value={filters.minAmount} onChange={(e) => setFilters((prev) => ({ ...prev, minAmount: e.target.value, type: "all", category: "all", })) } />

                            <input placeholder="Max" className="border w-full my-1 px-2 py-1 rounded" value={filters.maxAmount} onChange={(e) => setFilters((prev) => ({...prev, maxAmount: e.target.value, type: "all", category: "all",})) } />

                            <button className="mt-2 w-full bg-green-600 text-white py-1 rounded" onClick={() => { setShowFilter(false); setOpenFilterSection(null); }}>
                              Apply
                            </button>
                          </div>
                        </>
                      )}

                    </div>
                  )}
                </div>
              )}
            </div>
          </nav>

          <Add onAdd={addTransaction} />

          <DisplayTransaction transaction={finalData} deleteTransaction={deleteTransaction}
          />
        </div>

        {/* Donut Chart */}
        <div className="col-span-2 bg-gray-200 p-4 rounded-lg shadow-lg">

          {expenseCategoryData.length === 0 && incomeCategoryData.length === 0 ? ( <p>No data</p>  ) : 
            (
            <div className="grid grid-cols-2 gap-2  bg-white rounded-xl p-3 shadow">

              <div>
                <h3 className="font-semibold mb-2">Expense Breakdown</h3>
                <DonutChart data={expenseCategoryData} />
                <Breakdown breakdn={expenseCategoryData} />
              </div>

              <div>
                <h3 className="font-semibold mb-2">Income Breakdown</h3>
                <DonutChart data={incomeCategoryData} />
                <Breakdown breakdn={incomeCategoryData} />
              </div>

            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;