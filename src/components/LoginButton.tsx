'use client'

import { signIn, signOut, useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"

export function LoginButton() {
    const { data: session, status} = useSession()

    if(status === "loading"){
        return <Button disabled>Loading...</Button>
    }
    if(session) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Welcome, {session.user?.name}</span>
                <Button variant="outline" onClick={() => signOut()}>Sign Out</Button>
            </div>
        )
    }
    return (
        <div>
            {/* <Button onClick={() => signIn("google")}>Sign In with google</Button> */}
            <Button onClick={() => signIn("github")}>Sign In with GitHub</Button>
        </div>
        
    )
}