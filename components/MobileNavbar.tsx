"use client";

import {
    BellIcon,
    HomeIcon,
    LogOutIcon,
    MenuIcon,
    MoonIcon,
    SunIcon,
    UserIcon,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { SignOutButton, useAuth, useUser } from "@clerk/nextjs";
import { useTheme } from "next-themes";
import Link from "next/link";
import AuthSignInButton from "./AuthSignInButton";

function MobileNavbar() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const { isLoaded, isSignedIn } = useAuth();
    const { user } = useUser();
    const { theme, setTheme } = useTheme();

    return (
        <div className="flex md:hidden items-center space-x-2">
            <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="mr-2"
            >
                <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
            </Button>

            <Sheet open={showMobileMenu} onOpenChange={setShowMobileMenu}>
                <SheetTrigger render={
                    <Button variant="ghost" size="icon" aria-label="Open menu" />
                }>
                    <MenuIcon className="h-5 w-5" />
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px]">
                    <SheetHeader>
                        <SheetTitle>Menu</SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col space-y-4 mt-6">
                        <Link onClick={() => setShowMobileMenu(false)} className={buttonVariants({ variant: "ghost", className: "flex items-center gap-3 justify-start" })} href="/">
                            <HomeIcon className="w-4 h-4" />
                            Home
                        </Link>

                        {!isLoaded ? null : isSignedIn ? (
                            <>
                                <Link onClick={() => setShowMobileMenu(false)} className={buttonVariants({ variant: "ghost", className: "flex items-center gap-3 justify-start" })} href="/notifications">
                                    <BellIcon className="w-4 h-4" />
                                    Notifications
                                </Link>
                                <Link onClick={() => setShowMobileMenu(false)} className={buttonVariants({ variant: "ghost", className: "flex items-center gap-3 justify-start" })} href={`/profile/${user?.username ?? user?.emailAddresses[0].emailAddress.split("@")[0]}`}>
                                    <UserIcon className="w-4 h-4" />
                                    Profile
                                </Link>
                                <SignOutButton>
                                    <Button variant="ghost" className="flex items-center gap-3 justify-start w-full">
                                        <LogOutIcon className="w-4 h-4" />
                                        Logout
                                    </Button>
                                </SignOutButton>
                            </>
                        ) : (
                            <AuthSignInButton>
                                <Button variant="default" className="w-full">
                                    Sign In
                                </Button>
                            </AuthSignInButton>
                        )}
                    </nav>
                </SheetContent>
            </Sheet>
        </div>
    );
}

export default MobileNavbar;