import React from "react";

const Footer: React.FC = () => {
    return (
        <footer className="bg-background text-foreground border-t border-border">
            <div className="border-t border-border mt-12 pt-6">
                <h3 className="font-bold text-center text-lg mb-4 tracking-wide uppercase text-[#0f429f]">
                    Developed by Tiego Mokwena
                </h3>
            </div>
            <div className="border-t border-border mt-12 mb-5 pt-6">
                <p className="text-muted-foreground text-xs text-center">
                    © {new Date().getFullYear()} Tiego Mokwena | Software Engineer . All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer;