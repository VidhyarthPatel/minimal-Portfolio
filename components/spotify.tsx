"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipBack, SkipForward, Music, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { FadeIn } from "@/components/ui/motion-wrapper";

interface SpotifyData {
    isPlaying: boolean;
    title: string;
    artist: string;
    album: string;
    albumImageUrl: string;
    songUrl: string;
    previewUrl: string | null;
    uri?: string; // Need URI for SDK playback
}

declare global {
    interface Window {
        onSpotifyWebPlaybackSDKReady: () => void;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Spotify: any;
    }
}

export default function SpotifySection() {
    const [data, setData] = useState<SpotifyData | null>(null);
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [isPlayingLocal, setIsPlayingLocal] = useState(false);
    const [isSdkReady, setIsSdkReady] = useState(false);
    const [deviceId, setDeviceId] = useState<string | null>(null);
    const [sdkError, setSdkError] = useState<string | null>(null);

    const [playbackError, setPlaybackError] = useState<string | null>(null);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const playerRef = useRef<any>(null);

    // Fetch Now Playing Data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("/api/spotify");
                const json = await res.json();
                setData(json);
            } catch (error) {
                console.error("Error fetching Spotify data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    // Initialize Spotify Web Playback SDK
    useEffect(() => {
        const initializePlayer = () => {
            const player = new window.Spotify.Player({
                name: 'Portfolio Web Player',
                getOAuthToken: async (cb: (token: string) => void) => {
                    try {
                        const res = await fetch("/api/spotify/token");
                        const json = await res.json();
                        cb(json.access_token);
                    } catch (e) {
                        console.error("Failed to get token", e);
                    }
                },
                volume: 0.5
            });

            player.addListener('ready', ({ device_id }: { device_id: string }) => {
                console.log('Ready with Device ID', device_id);
                setDeviceId(device_id);
                setIsSdkReady(true);
            });

            player.addListener('not_ready', ({ device_id }: { device_id: string }) => {
                console.log('Device ID has gone offline', device_id);
                setIsSdkReady(false);
            });

            player.addListener('initialization_error', ({ message }: { message: string }) => {
                console.error("Init Error:", message);
                setSdkError(message);
            });

            player.addListener('authentication_error', ({ message }: { message: string }) => {
                console.error("Auth Error:", message);
                setSdkError(message);
            });

            player.addListener('account_error', ({ message }: { message: string }) => {
                console.error("Account Error:", message);
                setSdkError(message);
            });

            player.connect();
            playerRef.current = player;
        };

        if (window.Spotify) {
            initializePlayer();
        } else {
            window.onSpotifyWebPlaybackSDKReady = initializePlayer;
            if (!document.getElementById('spotify-player-script')) {
                const script = document.createElement("script");
                script.id = 'spotify-player-script';
                script.src = "https://sdk.scdn.co/spotify-player.js";
                script.async = true;
                document.body.appendChild(script);
            }
        }

        return () => {
            if (playerRef.current) playerRef.current.disconnect();
        };
    }, []);

    // Handle Audio Preview (Fallback)
    const playPreview = () => {
        if (!data?.previewUrl) return;

        if (!audioRef.current) {
            audioRef.current = new Audio(data.previewUrl);
            audioRef.current.volume = 0.5;
        } else if (audioRef.current.src !== data.previewUrl) {
            audioRef.current.pause();
            audioRef.current = new Audio(data.previewUrl);
        }

        audioRef.current.play()
            .then(() => setIsPlayingLocal(true))
            .catch(e => console.error("Preview playback failed:", e));

        audioRef.current.onended = () => {
            setIsPlayingLocal(false);
            setProgress(0);
        };

        audioRef.current.ontimeupdate = () => {
            if (audioRef.current) {
                const duration = audioRef.current.duration || 30;
                setProgress((audioRef.current.currentTime / duration) * 100);
            }
        };
    };

    const pausePreview = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            setIsPlayingLocal(false);
        }
    };

    // Main Toggle Play Function
    const togglePlay = async () => {
        setPlaybackError(null); // Clear previous errors

        if (isPlayingLocal) {
            if (audioRef.current && !audioRef.current.paused) {
                pausePreview();
                return;
            }
            if (playerRef.current) {
                playerRef.current.pause();
                setIsPlayingLocal(false);
                return;
            }
        }

        // Try SDK Playback first
        if (isSdkReady && deviceId && data?.uri && !sdkError) {
            try {
                const res = await fetch("/api/spotify/play", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        device_id: deviceId,
                        uris: [data.uri]
                    })
                });

                if (res.ok) {
                    setIsPlayingLocal(true);
                    return;
                } else {
                    console.warn("SDK Playback failed, falling back to preview");
                }
            } catch (e) {
                console.error("SDK Playback error", e);
            }
        }

        // Fallback to Preview
        if (data?.previewUrl) {
            console.log("Playing preview...");
            playPreview();
        } else {
            // Final fallback: Show error instead of redirecting
            console.log("No preview available, playback unavailable.");
            setPlaybackError("Playback unavailable");
            setTimeout(() => setPlaybackError(null), 3000);
        }
    };

    // Update progress for SDK (simulated or event based)
    // For simplicity, we'll stick to the preview progress or existing fake progress for now
    // A full implementation would listen to 'player_state_changed' from SDK

    if (loading) return null;

    const showEqualizer = isPlayingLocal || (data?.isPlaying && !data?.previewUrl);

    return (
        <section id="spotify" className="py-12">
            <div className="flex items-end justify-between mb-8">
                <h2 className="text-2xl font-bold tracking-wide">NOW PLAYING</h2>
                <span className="text-xs font-mono text-muted-foreground mb-1">{"/// SECTION: 08"}</span>
            </div>

            <FadeIn className="w-full">
                <div className="flex flex-col md:flex-row gap-6 items-center w-full">
                    {/* Album Art */}
                    <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-muted flex items-center justify-center border border-border rounded-sm overflow-hidden group">
                        {data?.albumImageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={data.albumImageUrl}
                                alt={data.album}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
                                <Music className="w-8 h-8 text-muted-foreground" />
                            </>
                        )}

                        {/* Equalizer Overlay */}
                        {showEqualizer && (
                            <div className="absolute bottom-0 left-0 right-0 h-full flex items-end justify-center gap-1 p-2 bg-black/30">
                                {[...Array(5)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="w-1 bg-primary"
                                        animate={{
                                            height: ["20%", "80%", "40%"],
                                        }}
                                        transition={{
                                            duration: 0.5 + Math.random() * 0.5,
                                            repeat: Infinity,
                                            repeatType: "reverse",
                                            delay: i * 0.1,
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Song Info & Controls */}
                    <div className="flex-grow w-full space-y-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-semibold text-primary line-clamp-1">
                                    {data?.title || "Not Playing"}
                                </h3>
                                <p className="text-sm text-foreground mt-1 line-clamp-1">
                                    {data?.artist || "Spotify"}
                                </p>
                                <p className="text-xs text-muted-foreground mt-0.5 font-mono line-clamp-1">
                                    {data?.album || "—"}
                                </p>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <div className="flex items-center gap-2">
                                    <span className="relative flex h-2 w-2">
                                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${data?.isPlaying ? 'bg-green-500' : 'bg-gray-500'} opacity-75`}></span>
                                        <span className={`relative inline-flex rounded-full h-2 w-2 ${data?.isPlaying ? 'bg-green-500' : 'bg-gray-500'}`}></span>
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {data?.isPlaying ? "Online" : (data?.title ? "Last Played" : "Offline")}
                                    </span>
                                </div>
                                {isSdkReady && !sdkError && (
                                    <span className="text-[10px] text-green-500 font-mono">Web Player Ready</span>
                                )}
                                {playbackError && (
                                    <span className="text-[10px] text-red-500 font-mono animate-pulse">{playbackError}</span>
                                )}
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-1 w-full">
                            <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary"
                                    style={{ width: `${progress}%` }}
                                    transition={{ ease: "linear", duration: 0.1 }}
                                />
                            </div>
                        </div>

                        {/* Controls / Link */}
                        <div className="flex items-center gap-4">
                            <button className="text-muted-foreground hover:text-primary transition-colors disabled:opacity-50" disabled>
                                <SkipBack className="w-5 h-5" />
                            </button>

                            <button
                                onClick={togglePlay}
                                className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition-transform"
                            >
                                {isPlayingLocal ? (
                                    <Pause className="w-4 h-4 fill-current" />
                                ) : (
                                    <Play className="w-4 h-4 fill-current ml-0.5" />
                                )}
                            </button>

                            <button className="text-muted-foreground hover:text-primary transition-colors disabled:opacity-50" disabled>
                                <SkipForward className="w-5 h-5" />
                            </button>

                            {data?.songUrl && (
                                <a
                                    href={data.songUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-auto text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
                                >
                                    Open in Spotify <ExternalLink className="w-3 h-3" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}
