"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"

export function ModeToggle() {
    const { setTheme, theme } = useTheme()
    // const mounted = React.useSyncExternalStore(
    //     () => () => undefined,
    //     () => true,
    //     () => false,
    // )

    const handleChangeMode = () => {
        setTheme(theme === "dark" ? "light" : "dark")
    }

    return (
        <Button onClick={handleChangeMode} variant="outline" size="icon" >
            {theme !== "dark" ? <Sun className="h-[1.2rem] w-[1.2rem]" /> :
                <Moon className="h-[1.2rem] w-[1.2rem]" />
            }
        </Button>
    )
}
