import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-[var(--border)] py-12 mt-20 bg-[var(--background)]">
            <div className="w-full flex justify-center items-center">
                <span className="text-lg font-medium text-[var(--foreground)]">
                    &copy; 2025 Aswin Krishna K <span className="mx-2">|</span> Built with passion
                </span>
            </div>
        </footer>
    );
}
