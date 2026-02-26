const StatCard = ({ title, value }) => {
  return (
    <div className="bg-card rounded-2xl shadow-sm p-6 hover:shadow-md">
      <p className="text-sm text-body">{title}</p>
      <h2 className="text-3xl font-bold text-heading">{value}</h2>
    </div>
  );
};

export default StatCard;
