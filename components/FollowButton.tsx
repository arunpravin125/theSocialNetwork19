"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Loader2Icon } from "lucide-react"
import toast from "react-hot-toast"
import { toggleFollow } from "@/actions/user.actions"
// import { revalidatePath } from "next/cache"

const FollowButton = ({ userId }: { userId: string }) => {
    const [isLoading, setIsLoading] = useState(false)

    const handleToFollow = async () => {
        setIsLoading(true)
        try {
            const follow = await toggleFollow(userId)
            if (follow.success) {
                toast.success("Follow updated")
            } else {
                toast.error(follow.error || "Unable to update follow")
            }
            console.log(follow)
            // revalidatePath("/");
        } catch (error) {
            console.log("Error in handleToFollow", error)
            toast.error("error in handleToFollow")
        } finally {
            setIsLoading(false)
        }

    }
    return (
        <Button size={"sm"} variant={"secondary"} onClick={handleToFollow} disabled={isLoading} className={'w-20'}>
            {isLoading ? <Loader2Icon className="animate-spin size-4 " /> : "Follow"}
        </Button>
    )
}

export default FollowButton