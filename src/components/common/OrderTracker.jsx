import { FaClock, FaUtensils, FaBoxOpen, FaMotorcycle, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const steps = [
  { key: 'En attente', label: 'Commande reçue', icon: FaClock },
  { key: 'En préparation', label: 'En préparation', icon: FaUtensils },
  { key: 'Prête', label: 'Prête', icon: FaBoxOpen },
  { key: 'En livraison', label: 'En livraison', icon: FaMotorcycle },
  { key: 'Livrée', label: 'Livrée', icon: FaCheckCircle },
];

function OrderTracker({ status }) {
  if (status === 'Annulée' || status === 'Refusée') {
    return (
      <div className="flex items-center gap-3 bg-red-50 text-red-600 px-4 py-3 rounded-lg">
        <FaTimesCircle className="text-xl" />
        <span className="font-medium">Cette commande a été {status.toLowerCase()}.</span>
      </div>
    );
  }

  const currentIndex = steps.findIndex((s) => s.key === status);

  return (
    <div className="py-4">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 mx-4">
          <div
            className="h-1 bg-orange-500 transition-all duration-500"
            style={{
              width: currentIndex > 0 ? `${(currentIndex / (steps.length - 1)) * 100}%` : '0%',
            }}
          />
        </div>

        {steps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const Icon = step.icon;

          return (
            <div key={step.key} className="relative z-10 flex flex-col items-center flex-1">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                  isCompleted
                    ? 'bg-orange-500 border-orange-500 text-white'
                    : 'bg-white border-gray-300 text-gray-300'
                } ${isCurrent ? 'ring-4 ring-orange-100' : ''}`}
              >
                <Icon className="text-sm" />
              </div>
              <span
                className={`text-xs mt-2 text-center max-w-[70px] ${
                  isCompleted ? 'text-gray-800 font-medium' : 'text-gray-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default OrderTracker;