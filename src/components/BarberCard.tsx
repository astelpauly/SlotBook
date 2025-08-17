// components/BarberCard.tsx
type BarberCardProps = {
  image: string;
  name: string;
  distance: string;
  rating: string;
  place: string;
};

export default function BarberCard({ image, name, distance, rating, place }: BarberCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img src={image} alt={name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-gray-500">{distance} · ⭐ {rating} · {place}</p>
      </div>
    </div>
  );
}
