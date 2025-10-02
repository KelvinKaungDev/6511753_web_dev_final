"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function CustomerDetailPage() {
  const params = useParams(); // read dynamic route params
  const { id } = params;
  const router = useRouter();


  const API_BASE = process.env.NEXT_PUBLIC_API_URL;
  const [customer, setCustomer] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCustomer() {
    try {
      const res = await fetch(`${API_BASE}/customer/${id}`);
      if (!res.ok) throw new Error("Failed to load customer");
      const data = await res.json();
      setCustomer(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) fetchCustomer();
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (!customer) return <p className="p-4">Customer not found</p>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Customer Detail</h1>
      <div className="border p-4 rounded-lg shadow">
        <p><strong>Name:</strong> {customer.name}</p>
        <p><strong>Date of Birth:</strong> {new Date(customer.dateOfBirth).toLocaleDateString()}</p>
        <p><strong>Member #:</strong> {customer.memberNumber}</p>
        <p><strong>Interests:</strong> {customer.interests}</p>
      </div>
      <button
        onClick={() => router.back()}
        className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
      >
        ← Back
      </button>
    </main>
  );
}
