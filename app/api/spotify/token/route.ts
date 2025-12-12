import { getAccessToken } from "@/lib/spotify";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const { access_token } = await getAccessToken();

        if (!access_token) {
            return NextResponse.json({ error: "Failed to retrieve access token" }, { status: 500 });
        }

        return NextResponse.json({ access_token });
    } catch (error) {
        console.error("Error getting access token:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
