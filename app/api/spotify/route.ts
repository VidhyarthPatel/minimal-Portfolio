import { getNowPlaying, getRecentlyPlayed } from "@/lib/spotify";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const response = await getNowPlaying();

        if (response.status === 204 || response.status > 400) {
            // Fallback to recently played
            const recentResponse = await getRecentlyPlayed();
            const recentData = await recentResponse.json();

            if (!recentData.items || recentData.items.length === 0) {
                return NextResponse.json({ isPlaying: false });
            }

            const track = recentData.items[0].track;
            const title = track.name;
            const artist = track.artists.map((_artist: { name: string }) => _artist.name).join(", ");
            const album = track.album.name;
            const albumImageUrl = track.album.images[0].url;
            const songUrl = track.external_urls.spotify;
            const previewUrl = track.preview_url;
            const uri = track.uri;

            return NextResponse.json(
                {
                    album,
                    albumImageUrl,
                    artist,
                    isPlaying: false,
                    songUrl,
                    title,
                    previewUrl,
                    uri,
                },
                {
                    headers: {
                        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
                    },
                }
            );
        }

        const song = await response.json();

        if (song.item === null) {
            // Fallback to recently played (duplicate logic, could be refactored but keeping it simple for now)
            const recentResponse = await getRecentlyPlayed();
            const recentData = await recentResponse.json();

            if (!recentData.items || recentData.items.length === 0) {
                return NextResponse.json({ isPlaying: false });
            }

            const track = recentData.items[0].track;
            const title = track.name;
            const artist = track.artists.map((_artist: { name: string }) => _artist.name).join(", ");
            const album = track.album.name;
            const albumImageUrl = track.album.images[0].url;
            const songUrl = track.external_urls.spotify;
            const previewUrl = track.preview_url;
            const uri = track.uri;

            return NextResponse.json(
                {
                    album,
                    albumImageUrl,
                    artist,
                    isPlaying: false,
                    songUrl,
                    title,
                    previewUrl,
                    uri,
                },
                {
                    headers: {
                        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
                    },
                }
            );
        }

        const isPlaying = song.is_playing;
        const title = song.item.name;
        const artist = song.item.artists.map((_artist: { name: string }) => _artist.name).join(", ");
        const album = song.item.album.name;
        const albumImageUrl = song.item.album.images[0].url;
        const songUrl = song.item.external_urls.spotify;
        const previewUrl = song.item.preview_url;
        const uri = song.item.uri;

        return NextResponse.json(
            {
                album,
                albumImageUrl,
                artist,
                isPlaying,
                songUrl,
                title,
                previewUrl,
                uri,
            },
            {
                headers: {
                    "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
                },
            }
        );
    } catch (error) {
        console.error("Error fetching Spotify data:", error);
        return NextResponse.json({ isPlaying: false }, { status: 500 });
    }
}
