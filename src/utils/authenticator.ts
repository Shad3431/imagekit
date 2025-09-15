export type IKAuth = {
    token: string
    expire: number
    signature: string
}

export async function authenticator(): Promise<IKAuth> {
    const res = await fetch("/auth")
    if (!res.ok) {
        throw new Error(`Auth failed: ${res.status} ${res.statusText}`)
    }
    return res.json()
}
