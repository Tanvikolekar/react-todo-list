import React from "react";
import Logo from "../assets/Logo.png"
function Header(){
    return (
        <>
        <header className="flex items-center justify-center gap-4 bg-red-300 py-6">
            <h1 className="text-4xl font-bold underline">
        TO DO LIST
        </h1>
        <img
        src={Logo}
        alt="logo"
        className="h-20 w-20 rounded-full object-contain"
        />
    </header>
        </>
    );
}
export default Header