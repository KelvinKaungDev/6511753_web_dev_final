import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Customer from "@/models/Customer";

// DB connect helper (avoid multiple connections)
async function connectDB() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI);
  }
}

// GET all customers
export async function GET() {
  await connectDB();
  const customers = await Customer.find();
  return NextResponse.json(customers);
}

// CREATE new customer
export async function POST(request) {
  await connectDB();
  const body = await request.json();
  try {
    const newCustomer = await Customer.create(body);
    return NextResponse.json(newCustomer, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
