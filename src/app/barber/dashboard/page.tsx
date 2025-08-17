export default function BarberDashboardPage() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-1/4 bg-gray-100 p-4">
        <h2 className="font-bold">Profile</h2>
        <button>Edit Shop Details</button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 space-y-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-white shadow rounded">Today’s Bookings</div>
          <div className="p-4 bg-white shadow rounded">Remaining Slots</div>
          <div className="p-4 bg-white shadow rounded">Earnings</div>
        </div>

        <div className="p-4 bg-white shadow rounded">
          <h2>Upcoming Appointments</h2>
          {/* later: list bookings */}
        </div>

        <button className="bg-red-500 text-white px-4 py-2 rounded">
          Toggle Break
        </button>
      </main>
    </div>
  );
}
