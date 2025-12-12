import { getAccessToken } from "@/lib/spotify";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
    try {
        const { device_id, uris } = await req.json();
        const { access_token } = await getAccessToken();

        if (!device_id || !uris) {
            return NextResponse.json({ error: "Missing device_id or uris" }, { status: 400 });
        }

        const response = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${device_id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${access_token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ uris }),
        });

        if (response.status === 204) {
            return NextResponse.json({ success: true });
        }

        // If not 204, something might be wrong (e.g. 403 Premium required)
        const errorData = await response.json().catch(() => ({}));
        return NextResponse.json(errorData, { status: response.status });

    } catch (error) {
        console.error("Error controlling playback:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
