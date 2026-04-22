import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type { Transaction, FormProps } from "./Transaction";

function Form({ onAdd, onClose }: FormProps) {

  const [category, setCategory] = useState<string>("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState<string>("");
  const [notes, setNotes] = useState<string>("");


  const handleTransaction = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data: Transaction = {
      id: uuidv4(),
      date: new Date(),
      category,
      type,
      amount: Number(amount),
      notes,
    };
    onAdd(data);
    onClose();

    setCategory("");
    setType("expense");
    setAmount("");
    setNotes("");
  };

  return (
    <div>
      <form onSubmit={handleTransaction}>
        <h2>Add Transaction</h2>

        <div className="flex gap-4 justify-center mt-4">
          <label>
            <input type="radio" value="expense" checked={type === "expense"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setType(e.target.value as "income" | "expense") }/>{" "}Expense
          </label>

          <label>
            <input type="radio" value="income" checked={type === "income"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setType(e.target.value as "income" | "expense") }/>{" "}Income
          </label>
        </div>

        {type === "expense" && (
          <div className="flex gap-4 justify-center">
            <select value={category} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value)} className="border p-2 rounded mt-4 w-52">
              <option value="">Select Category</option>
              <option value="food">Food</option>
              <option value="travel">Travel</option>
              <option value="eb">EB</option>
              <option value="rent">Rent</option>
              <option value="grocery">Grocery</option>
              <option value="vegetable">Vegetable</option>
              <option value="maid">Maid</option>
              <option value="beauty">Beauty</option>
              <option value="education">Education</option>
              <option value="sports">Sports</option>
              <option value="others">Others</option>
            </select>
          </div>
        )}

        {type === "income" && (
          <div className="flex gap-4 justify-center">
            <select value={category} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value) } className="border p-2 rounded mt-4 w-52">
              <option value="">Select Category</option>
              <option value="salary">Salary</option>
              <option value="refund">Refund</option>
              <option value="bonus">Bonus</option>
              <option value="investment">Investment</option>
              <option value="others">Others</option>
            </select>
          </div>
        )}

        
        <input type="number" placeholder="Amount" value={amount} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { const value = e.target.value; if (/^\d*\.?\d*$/.test(value)) { setAmount(value); } }} className="border p-2 rounded mt-4 w-52"/>

        <textarea placeholder="Add notes (Optional)" value={notes} onChange={(e) => setNotes(e.target.value)} className="border p-2 rounded mt-4 w-52" />
        
        <div className="flex justify-end gap-4">
          <button type="submit" className="bg-cyan-700 text-white rounded-md px-4 py-1 mt-6">Add</button>

          <button type="button" onClick={onClose} className="bg-cyan-700 text-white rounded-md px-4 py-1 mt-6">Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default Form;