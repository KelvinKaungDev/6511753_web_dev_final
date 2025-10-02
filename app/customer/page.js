"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { DataGrid } from "@mui/x-data-grid";
import Link from "next/link";

export default function Customers() {
  const columns = [
    { field: "name", headerName: "Name", width: 150 },
    { field: "dateOfBirth", headerName: "Date of Birth", width: 150 },
    { field: "memberNumber", headerName: "Member #", width: 120 },
    { field: "interests", headerName: "Interests", width: 180 },
    {
        field: "Action",
        headerName: "Action",
        width: 200,
        renderCell: (params) => {
          return (
            <div className="flex gap-2">
              <Link
                href={`/customer/${params.row._id}`}
                className="text-blue-600 underline"
              >
                View
              </Link>
              <button onClick={() => startEditMode(params.row)}>📝</button>
              <button onClick={() => deleteCustomer(params.row)}>🗑️</button>
            </div>
          );
        },
      },
      
  ];

  const API_BASE = process.env.NEXT_PUBLIC_API_URL;
  const [customerList, setCustomerList] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  async function fetchCustomers() {
    const res = await fetch(`${API_BASE}/customer`);
    const data = await res.json();
    const mapped = data.map((customer) => ({
      ...customer,
      id: customer._id,
    }));
    setCustomerList(mapped);
  }

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Add or Update customer
  async function handleCustomerFormSubmit(data) {
    if (editMode) {
      await fetch(`${API_BASE}/customer/${data._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      stopEditMode();
      fetchCustomers();
      return;
    }

    await fetch(`${API_BASE}/customer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    fetchCustomers();
  }

  function startEditMode(customer) {
    reset(customer);
    setEditMode(true);
  }

  function stopEditMode() {
    reset({
      name: "",
      dateOfBirth: "",
      memberNumber: "",
      interests: "",
    });
    setEditMode(false);
  }

  async function deleteCustomer(customer) {
    if (!confirm(`Delete customer [${customer.name}]?`)) return;
    await fetch(`${API_BASE}/customer/${customer._id}`, { method: "DELETE" });
    fetchCustomers();
  }

  return (
    <main>
      {/* Customer Form */}
      <form onSubmit={handleSubmit(handleCustomerFormSubmit)}>
        <div className="grid grid-cols-2 gap-4 w-fit m-4 border border-gray-800 p-2">
          <div>Name:</div>
          <div>
            <input
              type="text"
              {...register("name", { required: true })}
              className="border border-gray-600 text-sm rounded-lg p-2.5"
            />
          </div>

          <div>Date of Birth:</div>
          <div>
            <input
              type="date"
              {...register("dateOfBirth", { required: true })}
              className="border border-gray-600 text-sm rounded-lg p-2.5"
            />
          </div>

          <div>Member #:</div>
          <div>
            <input
              type="number"
              {...register("memberNumber", { required: true })}
              className="border border-gray-600 text-sm rounded-lg p-2.5"
            />
          </div>

          <div>Interests:</div>
          <div>
            <input
              type="text"
              {...register("interests")}
              className="border border-gray-600 text-sm rounded-lg p-2.5"
            />
          </div>

          <div className="col-span-2 text-right">
            {editMode ? (
              <>
                <input
                  type="submit"
                  className="bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
                  value="Update"
                />
                {" "}
                <button
                  onClick={() => stopEditMode()}
                  type="button"
                  className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-full"
                >
                  Cancel
                </button>
              </>
            ) : (
              <input
                type="submit"
                value="Add"
                className="bg-green-800 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full"
              />
            )}
          </div>
        </div>
      </form>

      {/* Customers DataGrid */}
      <div className="mx-4">
        <DataGrid
          rows={customerList}
          columns={columns}
          autoHeight
          pageSizeOptions={[5, 10]}
        />
      </div>
    </main>
  );
}
