import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";
import destinations from "@/data/destinations";

const destinationByName = new Map(destinations.map((item) => [item.name, item]));
const allowedCountryCodes = ["+91", "+1", "+44", "+61", "+971"];

export async function POST(request) {
  try {
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Request body must be valid JSON." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Request body must be a JSON object." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      destination,
      destinationCategory,
      travelDate,
      numberOfPeople,
      hotelCategory,
      numberOfChildren,
      message,
    } = body;

    if ([name, email, phone, destination, destinationCategory, travelDate, numberOfPeople, hotelCategory].some((value) =>
      typeof value !== "string" || !value.trim()
    )) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPhone = phone.trim();
    const normalizedDestination = destination.trim();
    const normalizedTravelDate = travelDate.trim();
    const normalizedHotelCategory = hotelCategory.trim();
    const parsedNumberOfPeople = Number(numberOfPeople);
    const parsedNumberOfChildren = numberOfChildren === undefined || numberOfChildren === "" ? 0 : Number(numberOfChildren);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const hasValidPhone = allowedCountryCodes.some(
      (countryCode) =>
        normalizedPhone.startsWith(countryCode) &&
        /^\d{10}$/.test(normalizedPhone.slice(countryCode.length))
    );

    if (!hasValidPhone) {
      return NextResponse.json(
        { success: false, message: "Phone number must contain exactly 10 digits plus a valid country code." },
        { status: 400 }
      );
    }

    if (!/^\d+$/.test(numberOfPeople.trim()) || !Number.isInteger(parsedNumberOfPeople) || parsedNumberOfPeople < 1) {
      return NextResponse.json(
        { success: false, message: "Number of people must be a whole number of at least 1." },
        { status: 400 }
      );
    }

    if (!["Standard", "Deluxe", "Luxury"].includes(normalizedHotelCategory)) {
      return NextResponse.json(
        { success: false, message: "Please select a valid hotel category." },
        { status: 400 }
      );
    }

    if (!/^\d+$/.test(String(numberOfChildren ?? "0").trim()) || !Number.isInteger(parsedNumberOfChildren) || parsedNumberOfChildren < 0) {
      return NextResponse.json(
        { success: false, message: "Number of children must be a whole number of zero or more." },
        { status: 400 }
      );
    }

    if (normalizedDestination.length > 150) {
      return NextResponse.json(
        { success: false, message: "Destination is too long." },
        { status: 400 }
      );
    }

    const selectedDestination = destinationByName.get(normalizedDestination);

    if (!selectedDestination) {
      return NextResponse.json(
        { success: false, message: "Please select a valid destination." },
        { status: 400 }
      );
    }

    const normalizedCategory = destinationCategory.trim();

    if (!["India", "International"].includes(normalizedCategory)) {
      return NextResponse.json(
        { success: false, message: "Please select a valid destination category." },
        { status: 400 }
      );
    }

    if (selectedDestination.category !== normalizedCategory) {
      return NextResponse.json(
        { success: false, message: "Destination category does not match the selected destination." },
        { status: 400 }
      );
    }

    const selectedDate = new Date(`${normalizedTravelDate}T00:00:00`);
    const [year, month, day] = normalizedTravelDate.split("-").map(Number);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(normalizedTravelDate) ||
      isNaN(selectedDate.getTime()) ||
      selectedDate.getFullYear() !== year ||
      selectedDate.getMonth() !== month - 1 ||
      selectedDate.getDate() !== day
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid travel date.",
        },
        { status: 400 }
      );
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return NextResponse.json(
        {
          success: false,
          message: "Travel date cannot be in the past.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const enquiry = await Enquiry.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      destination: normalizedDestination,
      destinationCategory: normalizedCategory,
      travelDate: selectedDate,
      numberOfPeople: parsedNumberOfPeople,
      hotelCategory: normalizedHotelCategory,
      numberOfChildren: parsedNumberOfChildren,
      message: typeof message === "string" ? message.trim() : "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        enquiryId: enquiry._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting your enquiry.",
      },
      { status: 500 }
    );
  }
}