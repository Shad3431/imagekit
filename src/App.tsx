import { useState } from "react";
import { authenticator } from "./utils/authenticator";
import "./App.css";

const PUBLIC_KEY = import.meta.env.VITE_IK_PUBLIC_KEY as string;

type UploadResponse = {
    url: string;
    thumbnailUrl?: string;
    fileId?: string;
    name?: string;
    size?: number;

};

export default function App() {
    const [file, setFile] = useState<File | null>(null);
    const [url, setUrl] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState(false);

    const handleChoose: React.ChangeEventHandler<HTMLInputElement> = (e) => {
        setFile(e.target.files?.[0] ?? null);
        setUrl("");
        setError("");
    };

    const handleUpload = async () => {
        if (!file) return;
        try {
            setLoading(true);
            setError("");


            const { token, expire, signature } = await authenticator();


            const form = new FormData();
            form.append("file", file);                // сам файл (Blob/File)
            form.append("fileName", file.name);       // имя
            form.append("folder", "/uploads");        // по желанию
            form.append("token", token);
            form.append("expire", String(expire));
            form.append("signature", signature);
            form.append("publicKey", PUBLIC_KEY);     // безопасно: это public


            const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
                method: "POST",
                body: form,
            });

            if (!res.ok) {
                const txt = await res.text();
                throw new Error(`Upload failed: ${res.status} ${txt}`);
            }

            const data: UploadResponse = await res.json();
            setUrl(data.url);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : "Upload error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container">
            <h1>ImageKit Upload (TS, React)</h1>

            <input type="file" accept="image/*" onChange={handleChoose} />

            <button
                onClick={handleUpload}
                disabled={!file || loading}
                className="button"
            >
                {loading ? "Uploading..." : "Upload"}
            </button>

            {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

            {url && (
                <div className="preview">
                    <h3>Preview</h3>
                    <img src={url} alt="uploaded" />
                    <p>{url}</p>
                </div>
            )}
        </main>

    );
}
