const StatCard = ({ icon, title, value, gradient, percentage }) => {
  return (
    <div className={`bg-gradient-to-br ${gradient} rounded-2xl p-6 card-shadow text-white transform hover:scale-105 transition-all duration-300`}>
      <div className="flex items-center justify-between mb-4">
        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-3xl">
          {icon}
        </div>
        {percentage && (
          <span className={`text-sm font-medium ${percentage >= 0 ? 'text-green-200' : 'text-red-200'}`}>
            {percentage >= 0 ? '↑' : '↓'} {Math.abs(percentage)}%
          </span>
        )}
      </div>
      
      <h3 className="text-4xl font-bold mb-2">{value}</h3>
      <p className="text-white/90 font-medium">{title}</p>
    </div>
  );
};

export default StatCard;
