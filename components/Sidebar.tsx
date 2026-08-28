"use client"

import { getUserByClerkId } from "@/actions/user.actions"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { useAuth, useUser } from "@clerk/nextjs"
import Link from "next/link"
import AuthSignInButton from "./AuthSignInButton"
import { useEffect, useState } from "react"
import { IoLocationOutline } from "react-icons/io5";
import { PiPaperclipLight } from "react-icons/pi";


type SidebarUser = Awaited<ReturnType<typeof getUserByClerkId>>

const Sidebar = () => {
    const { isLoaded, isSignedIn } = useAuth()
    const { user: authUser } = useUser()
    const [user, setUser] = useState<SidebarUser>(null)

    useEffect(() => {
        if (!isSignedIn || !authUser) return

        let active = true
        getUserByClerkId(authUser.id).then((userData) => {
            if (active) setUser(userData)
        })

        return () => {
            active = false
        }
    }, [authUser, isSignedIn])

    if (!isLoaded) return null
    if (!isSignedIn || !authUser) return <UnAuthenticatedSidebar />
    if (!user) return null

    return (

        <div className="sticky top-0"  >

            <Card className="w-full">

                <CardContent className="pt-6">
                    <div className="flex flex-col gap-3 items-center justify-center" >
                        <Link className="flex flex-col items-center" href={`/profile/${authUser.username ?? authUser.emailAddresses[0].emailAddress.split("@")[0]}`}>
                            <Avatar className="w-20 h-20 border-2">
                                <AvatarImage className='' src={user.image || "/avatar.png"} />
                            </Avatar>
                            <div className="mt-4 space-y-1 text-center"><h3 className="font-semibold">{user.name}</h3>
                                <p className="text-sm text-muted-foreground">{user.username}</p>
                                <h2 className="text-sm text-muted-foreground">{user.bio}</h2>
                            </div>
                        </Link>
                        <p className="border outline-none  w-full border-slate-500"></p>
                        <div className="flex justify-between text-center  gap-6">
                            <div>
                                <p className="text-sm text-muted-foreground">{user._count.followers}</p>
                                <p className="text-sm text-muted-foreground" >Followers</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">{user._count.following}</p>
                                <p className="text-sm text-muted-foreground">Following</p>
                            </div>
                        </div>
                        <p className="border outline-none  w-full border-slate-500"></p>
                        <div className="flex flex-col gap-3 w-full  ">
                            <div className="flex items-center gap-3">
                                <IoLocationOutline />
                                <p className="text-sm text-muted-foreground">{user.location ? user.location : "No location"}</p>
                            </div>
                            <div className="flex items-center gap-3">

                                <PiPaperclipLight />
                                <p className="text-sm text-muted-foreground">{user.website ? user.website : "No Website"}</p>
                            </div>

                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default Sidebar


export function UnAuthenticatedSidebar() {
    return (
        <div className="sticky top-20"  >
            <Card className="w-full">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                    <CardAction>
                        <AuthSignInButton>
                            <Button variant="link">Sign Up</Button>
                        </AuthSignInButton>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    <a
                                        href="#"
                                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                    >
                                        Forgot your password?
                                    </a>
                                </div>
                                <Input id="password" type="password" required />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <AuthSignInButton>
                        <Button variant="default" className="w-full">
                            Login with Google
                        </Button>
                    </AuthSignInButton>
                </CardFooter>
            </Card>

        </div >
    )
}
