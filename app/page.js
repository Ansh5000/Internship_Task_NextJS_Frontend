import CommoditiesChart from "./components/CommoditiesChart";
import { BellIcon } from "@heroicons/react/24/outline";

// I had to hard code the broker and company name table data because the company names and broker were not present in the given api data
const brokers = [
  {
    name: "Zerodha",
    code: "DU000004",
    activePositions: 1,
    availableCapital: "₹ 1.54 Cr",
    totalStrategies: 3,
    activeStrategies: 1,
    status: "Active",
    statusColor: "text-[#1DB446]",
    currentPL: "₹ 50.02 K",
    requiredCapital: "₹ 50.02 K",
  },
  {
    name: "Angel One",
    code: "MNBN1026",
    activePositions: 2,
    availableCapital: "₹ 2.50 K",
    totalStrategies: 2,
    activeStrategies: 2,
    status: "Active",
    statusColor: "text-[#1DB446]",
    currentPL: "₹ 60.02 K",
    requiredCapital: "₹ 60.02 K",
    highlighted: true,
  },
  {
    name: "Finvasia",
    code: "FA189009",
    activePositions: 0,
    availableCapital: "₹ 50.02 K",
    totalStrategies: 0,
    activeStrategies: 0,
    status: "Pending",
    statusColor: "text-[#F5A623]",
    currentPL: "₹ 0.00",
    requiredCapital: "₹ 0.00",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <header className="w-full bg-[#F5F7FB] border-b">
        <div className="w-full h-12 px-6 flex items-center justify-between">
          <div className="text-sm font-semibold">Logo</div>

          <nav className="absolute left-1/2 transform -translate-x-1/2 flex space-x-8 text-sm text-gray-600">
            <button className="font-semibold text-black">Dashboard</button>
            <button className="hover:text-black">Products</button>
            <button className="hover:text-black">Services</button>
            <button className="hover:text-black">Contact Us</button>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <BellIcon className="h-5 w-5 text-gray-700" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            </div>

            <div className="w-6 h-6 rounded-full bg-linear-to-b from-yellow-200 via-yellow-400 to-amber-500" />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-base font-semibold">Dashboard</h1>
          <button className="bg-[#0F8CF2] hover:bg-[#0D7AD4] text-white text-sm px-5 py-2 rounded-xl shadow-sm font-light">
            Contact Us
          </button>
        </div>

        <section className="bg-white rounded-lg shadow-sm px-4 py-3">
          <CommoditiesChart />
        </section>

        <section className="mt-6">
          <h2 className="text-sm font-semibold mb-1">Description</h2>
          <p className="text-sm text-gray-900 max-w-3xl">
            The above chart is the global price index of all commodities in
            monthly, quarterly, and annual temporal dimensions.
          </p>
        </section>

        <section className="mt-6 mb-4">
          <h2 className="text-sm font-semibold mb-2">Users</h2>

          <div className="bg-[#F7FAFF] rounded-xl shadow-sm">
            <div className="px-4 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-[12px] text-black">
                    <th className="py-3 pl-6 pr-3 text-left">Broker</th>
                    <th className="px-3 text-left">No. of active positions</th>
                    <th className="px-3 text-left">Available Capital</th>
                    <th className="px-3 text-left">
                      Total Deployed Strategies
                    </th>
                    <th className="px-3 text-left">Active Strategies</th>
                    <th className="px-3 text-left">Status</th>
                    <th className="px-3 text-left">Current P&amp;L</th>
                    <th className="px-3 text-left">Required Capital</th>
                  </tr>
                </thead>

                <tbody>
                  {brokers.map((b, idx) => (
                    <tr
                      key={b.code}
                      className={
                        b.highlighted ? "bg-[#E3EDFF]" : "bg-[#F7FAFF]"
                      }
                    >
                      <td
                        className={
                          "py-3 pl-6 pr-3 text-[#111827] whitespace-nowrap" +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.name} ({b.code})
                      </td>
                      <td
                        className={
                          "px-3 text-[#111827]" +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.activePositions}
                      </td>
                      <td
                        className={
                          "px-3 text-[#111827]" +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.availableCapital}
                      </td>
                      <td
                        className={
                          "px-3 text-[#111827]" +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.totalStrategies}
                      </td>
                      <td
                        className={
                          "px-3 text-[#111827]" +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.activeStrategies}
                      </td>
                      <td
                        className={
                          "px-3 font-medium " +
                          b.statusColor +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.status}
                      </td>
                      <td
                        className={
                          "px-3 font-medium text-[#1DB446]" +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.currentPL}
                      </td>
                      <td
                        className={
                          "px-3 text-[#111827]" +
                          (idx === 0 ? " border-t border-[#D9DFEE]" : "")
                        }
                      >
                        {b.requiredCapital}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
