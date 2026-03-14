export default function AdminTestPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Admin Test Page</h1>
      <p>This is a test page to verify admin routes are working.</p>
      <p>Current time: {new Date().toLocaleString()}</p>
      <a href="/admin/dashboard" className="text-blue-500 hover:underline">
        Go to Dashboard
      </a>
    </div>
  );
}
