// components/SearchBar.tsx
export default function SearchBar() {
  return (
    <section className="bg-gray-100 p-6 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold mb-4">Find a Barber Shop</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <input type="text" placeholder="Where" className="border p-2 rounded-lg" />
        <input type="date" className="border p-2 rounded-lg" />
        <select className="border p-2 rounded-lg">
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </select>
        <select className="border p-2 rounded-lg">
          <option>Haircut</option>
          <option>Beard Trim</option>
          <option>Shave</option>
        </select>
        <button className="bg-black text-white rounded-lg p-2">Search</button>
      </div>
    </section>
  );
}
