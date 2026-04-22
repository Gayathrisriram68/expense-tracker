import type { Breakdownprops } from "./Transaction";

function Breakdown({breakdn} : Breakdownprops) {
  return (
    <div>{breakdn.map((item, index) => (
          <div key={item.name} className="flex justify-between items-center py-2 border-b last:border-b-0">
            {/* Category */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: ["#ff8fab", "#ffd97d", "#deaaff", "#7bf1a8", "#ff9770", "#a9def9", "#d5bdaf", "#7371fc", "#f9dcc4", "#f4eea9"][index % 10],
                }}
              ></span>

              <p className="capitalize">{item.name}</p>
            </div>

            {/* Amount */}
            <p className={"font-semibold"}>
              ₹{item.value.toLocaleString()}
            </p>
          </div>
        ))}
    </div>
  )
}

export default Breakdown