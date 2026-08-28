"use client"

import { SignInButton, useAuth } from "@clerk/nextjs"
import type { ReactNode } from "react"

type AuthSignInButtonProps = {
    children: ReactNode
}

export default function AuthSignInButton({ children }: AuthSignInButtonProps) {
    const { isLoaded, isSignedIn } = useAuth()

    if (!isLoaded || isSignedIn) return null

    return <SignInButton mode="modal">{children}</SignInButton>
}
