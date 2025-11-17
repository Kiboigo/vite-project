import { useState } from 'react';

interface Message {
  id: number;
  email: string;
  subject: string;
  body: string;
  date: string;
}

export default function Contact() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      email: 'john@example.com',
      subject: 'Great project!',
      body: 'Love the work you are doing here',
      date: '2025-11-12',
    },
    {
      id: 2,
      email: 'jane@example.com',
      subject: 'Question about routing',
      body: 'How does the routing work in this app?',
      date: '2025-11-11',
    },
    {
      id: 3,
      email: 'bob@example.com',
      subject: 'Theme switching',
      body: 'The dark mode feature is awesome!',
      date: '2025-11-10',
    },
  ]);

  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    body: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.email && formData.subject && formData.body) {
      const newMessage: Message = {
        id: messages.length + 1,
        email: formData.email,
        subject: formData.subject,
        body: formData.body,
        date: new Date().toISOString().split('T')[0],
      };
      setMessages([newMessage, ...messages]);
      setFormData({ email: '', subject: '', body: '' });
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Contact Us</h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Send a Message
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Subject"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Message
            </label>
            <textarea
              name="body"
              value={formData.body}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Your message here..."
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Recent Messages ({messages.length})
        </h2>
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {message.subject}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{message.email}</p>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{message.date}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300">{message.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
