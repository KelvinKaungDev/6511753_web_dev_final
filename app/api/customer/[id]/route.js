import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Customer from "@/models/Customer";

// DB connect helper
async function connectDB() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI);
  }
}

// GET one customer by ID
export async function GET(req, { params }) {
  await connectDB();
  try {
    const customer = await Customer.findById(params.id);
    if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(customer);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

// UPDATE customer
export async function PUT(req, { params }) {
  await connectDB();
  const body = await req.json();
  try {
    const updated = await Customer.findByIdAndUpdate(params.id, body, { new: true });
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

// DELETE customer
export async function DELETE(req, { params }) {
  await connectDB();
  try {
    const deleted = await Customer.findByIdAndDelete(params.id);
    if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ message: "Customer deleted" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
