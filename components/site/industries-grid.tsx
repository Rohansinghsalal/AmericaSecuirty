// import { Building2, Factory, Store, Hotel, Hospital, School, HardHat, Landmark } from "lucide-react"

// const industries = [
//   { icon: Building2, label: "Commercial" },
//   { icon: Store, label: "Retail & Distribution" },
//   { icon: Factory, label: "Manufacturing" },
//   { icon: Hotel, label: "Hotels" },
//   { icon: Hospital, label: "Hospitals" },
//   { icon: School, label: "Schools" },
//   { icon: HardHat, label: "Construction" },
//   { icon: Landmark, label: "Govt. Buildings" },
//   { icon: Building2, label: "Residential" },
//   { icon: Factory, label: "Industrial" },
//   { icon: Store, label: "Logistics" },
//   { icon: Landmark, label: "Public Sector" },
// ]

// export function IndustriesGrid() {
//   return (
//     <div id="industries">
//       <h3 className="text-center text-2xl md:text-3xl font-bold">Industries We Serve</h3>
//       <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
//         {industries.map(({ icon: Icon, label }) => (
//           <div
//             key={label}
//             className="border rounded-md py-6 px-4 flex flex-col items-center justify-center gap-3 bg-card"
//           >
//             <div className="h-12 w-12 rounded-full grid place-items-center border">
//               <Icon className="size-6" />
//             </div>
//             <p className="text-sm font-medium text-center">{label}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }
import { Building2, Factory, Store, Hotel, Hospital, School, HardHat, Landmark } from "lucide-react"

const industries = [
  { icon: Building2, label: "Commercial" },
  { icon: Store, label: "Retail & Distribution" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Hotel, label: "Hotels" },
  { icon: Hospital, label: "Hospitals" },
  { icon: School, label: "Schools" },
  { icon: HardHat, label: "Construction" },
  { icon: Landmark, label: "Govt. Buildings" },
  { icon: Building2, label: "Residential" },
  { icon: Factory, label: "Industrial" },
  { icon: Store, label: "Logistics" },
  { icon: Landmark, label: "Public Sector" },
]

export function IndustriesGrid() {
  return (
    <div id="industries">
      <h3 className="text-center text-2xl md:text-3xl font-bold">Industries We Serve</h3>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {industries.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="group border rounded-lg py-6 px-4 flex flex-col items-center justify-center gap-3 bg-card hover:border-orange-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <div className="h-16 w-16 rounded-full grid place-items-center border-2 border-gray-300 bg-gray-50 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-red-600 group-hover:border-orange-500 transition-all duration-300 group-hover:scale-110">
              <Icon className="size-7 text-gray-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <p className="text-sm font-medium text-center text-gray-700 group-hover:text-orange-600 transition-colors duration-300">
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}