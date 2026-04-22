import { useState } from "react";
import Form from "./Form";
import type { AddProps } from "./Transaction";


function Add({ onAdd }: AddProps) {
  const [showForm, setShowForm] = useState<boolean>(false);

  return (
    <div className="flex justify-end">
      
      <button type="button" onClick={() => setShowForm(true)} className="bg-cyan-700 text-white rounded-md px-4 py-1 mt-4"> Add </button>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowForm(false)} >
          <div className="bg-white p-5 rounded-2xl shadow-xl w-[80%] max-w-sm" onClick={(e) => e.stopPropagation()} >
            <Form onAdd={onAdd}  onClose={() => setShowForm(false)} />
          </div>
        </div>
      )}
        
    </div>
  );
}

export default Add;