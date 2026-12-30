const aides = [
  { name: 'Maria G.', experience: '8 years', specialties: 'Mobility, Dementia', rate: '$22/hr', location: 'Miami, FL' },
  { name: 'James T.', experience: '5 years', specialties: 'Personal care, Meals', rate: '$20/hr', location: 'Tampa, FL' },
  { name: 'Linda P.', experience: '12 years', specialties: 'Companionship, Meds', rate: '$25/hr', location: 'Orlando, FL' },
];

export default function AideList() {
  return (
    <div className="space-y-4">
      {aides.map((aide, i) => (
        <div key={i} className="bg-white p-4 rounded shadow border">
          <h4 className="font-semibold">{aide.name}</h4>
          <p className="text-sm text-gray-600">{aide.experience} • {aide.specialties}</p>
          <p className="text-sm">{aide.rate} • {aide.location}</p>
        </div>
      ))}
    </div>
  );
}
