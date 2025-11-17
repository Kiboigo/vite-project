import { useState, useEffect } from 'react';

interface Item {
  id: number;
  name: string;
  description: string;
}

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    // Simulate fetching data
    const initialItems: Item[] = [
      { id: 1, name: 'React', description: 'A JavaScript library for building user interfaces' },
      { id: 2, name: 'TypeScript', description: 'JavaScript with syntax for types' },
      { id: 3, name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
      { id: 4, name: 'Vite', description: 'Next generation frontend tooling' },
    ];
    setItems(initialItems);
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Welcome Home</h1>
      <p className="text-xl text-gray-700 dark:text-gray-300">
        Explore our featured technologies
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              {item.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
