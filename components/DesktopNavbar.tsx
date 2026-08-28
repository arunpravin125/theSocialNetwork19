// "use client"
"use server"

import { currentUser } from "@clerk/nextjs/server"
import { ModeToggle } from "./ModeToggle"
// import { Button } from "@base-ui/react"
import Link from "next/link"
import { BellIcon, HomeIcon, UserIcon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Show, UserButton } from "@clerk/nextjs"
import AuthSignInButton from "./AuthSignInButton"
// import { Button } from "./ui/button"

const DesktopNavbar = async () => {
    const user = await currentUser()
    console.log("user", user)
    return (
        <div className="hidden md:flex items-center space-x-4" >
            <ModeToggle />
            <Link href="/" className={buttonVariants({ variant: "ghost", className: "flex items-center gap-2" })}>
                <HomeIcon className="w-4 h-4" /> <span className="hidden md:inline">Home</span>
            </Link>
            {user ? (<>
                <Link href="/notifications" className={buttonVariants({ variant: "ghost", className: "flex items-center gap-2" })}>
                    <BellIcon className="w-4 h-4" /> <span className="hidden md:inline">Notifications</span>
                </Link>
                <Link
                    href={`/profile/${user?.username ?? user.emailAddresses[0].emailAddress.split("@")[0]}`}
                    className={buttonVariants({ variant: "ghost", className: "flex items-center gap-2" })}
                >
                    <UserIcon className="w-4 h-4" /> <span className="hidden md:inline">Profile</span>
                </Link>
            </>

            ) : (
                <AuthSignInButton>
                    <Button variant={"default"} >Sign In</Button>
                </AuthSignInButton>
            )}
            <Show when="signed-in">
                <UserButton />
            </Show>
        </div>
    )
}

export default DesktopNavbar