export type Transaction = {
  id: string;
  date: Date;
  category: string;
  type: "income" | "expense";
  amount: number;
  notes?: string;
};

export type ChartData = {
  name: string;
  value: number;
};

export type FormProps = {
  onAdd: (data: Transaction) => void;
  onClose: () => void;
};

export type Breakdownprops ={
    breakdn: ChartData[];
}

export type AddProps = {
  onAdd: (data: Transaction) => void;
};

export type DisplayTransactionProps = {
transaction: Transaction[];
deleteTransaction: (id: string) => void;
};