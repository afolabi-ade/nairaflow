type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  status: string;
   type: "income" | "expense";
  accountType: "personal" | "business";
};

type Payment = {
  id: number;
  name: string;
  amount: number;
  date: string;
  method: string;
  type: "income" | "expense";
  status: "completed" | "pending" | "failed";
  accountType: "personal" | "business";
};



type TransactionTableProps = {
  transactions: Transaction[];
  onSelectTransaction: (transaction: Transaction) => void;
  onEditTransaction?: (transaction: Transaction) => void;
  onDeleteTransaction?: (transaction: Transaction) => void;
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function TransactionTable({
  transactions,
  onSelectTransaction,
  onEditTransaction,
  onDeleteTransaction,
}: TransactionTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-6 py-4 font-semibold">Transaction</th>
            <th className="px-6 py-4 font-semibold">Date</th>
            <th className="px-6 py-4 font-semibold">Status</th>
            <th className="px-6 py-4 text-right font-semibold">
              Amount
            </th>
            <th className="px-6 py-4 text-right font-semibold">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-16 text-center">
                <div className="flex flex-col items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-2xl">
                    ⌕
                  </span>

                  <p className="font-semibold text-slate-900">
                    No transactions found
                  </p>

                  <p className="max-w-sm text-sm text-slate-500">
                    Try another search term or change your filters.
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            transactions.map((transaction) => (
              <tr
                key={transaction.id}
                onClick={() => onSelectTransaction(transaction)}
                className="cursor-pointer hover:bg-emerald-50/50"
              >
                <td className="px-6 py-5">
                  <div className="font-semibold">
                    {transaction.name}
                  </div>

                  <div className="mt-1 text-xs text-slate-500">
                    {transaction.category}
                  </div>
                </td>

                <td className="px-6 py-5 text-slate-500">
                  {transaction.date}
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      transaction.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {transaction.status}
                  </span>
                </td>

                <td
                  className={`px-6 py-5 text-right font-bold ${
                    transaction.type === "income"
                      ? "text-emerald-700"
                      : "text-slate-900"
                  }`}
                >
                  {transaction.amount > 0 ? "+" : "-"}
                  {formatCurrency(
                    Math.abs(transaction.amount)
                  )}
                </td>
                <td className="px-6 py-5 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditTransaction?.(transaction);
                    }}
                    className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTransaction?.(transaction);
                    }}
                    className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    Delete
                  </button>
                </div>
              </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}