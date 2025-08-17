"use client";
import { useState } from "react";

export default function BarberRegisterPage() {
  const [shopName, setShopName] = useState("");
  const [services, setServices] = useState([{ name: "", price: "" }]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ shopName, services });
    // later: send to backend
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6">
      <input
        type="text"
        placeholder="Shop Name"
        value={shopName}
        onChange={(e) => setShopName(e.target.value)}
        className="border p-2 w-full"
        required
      />

      <h3>Services</h3>
      {services.map((s, i) => (
        <div key={i} className="flex gap-2">
          <input
            type="text"
            placeholder="Service name"
            value={s.name}
            onChange={(e) => {
              const newServices = [...services];
              newServices[i].name = e.target.value;
              setServices(newServices);
            }}
            className="border p-2"
          />
          <input
            type="number"
            placeholder="Price"
            value={s.price}
            onChange={(e) => {
              const newServices = [...services];
              newServices[i].price = e.target.value;
              setServices(newServices);
            }}
            className="border p-2"
          />
        </div>
      ))}

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Register
      </button>
    </form>
  );
}
