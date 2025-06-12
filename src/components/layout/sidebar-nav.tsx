"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { TerminalSquare, GitFork, MessagesSquare, Store, NotebookText, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Console", icon: TerminalSquare },
  { href: "/network-map", label: "Network Map", icon: GitFork },
  { href: "/forums", label: "Forums", icon: MessagesSquare },
  { href: "/black-market", label: "Black Market", icon: Store },
  { href: "/notes", label: "Notes", icon: NotebookText },
];

const bottomNavItems = [
    { href: "/settings", label: "Settings", icon: Settings },
]

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full">
        <SidebarMenu className="flex-1">
        {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
            <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
                className={cn(
                    pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
                )}
                >
                <>
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                </>
                </SidebarMenuButton>
            </Link>
            </SidebarMenuItem>
        ))}
        </SidebarMenu>
        <SidebarMenu>
            {bottomNavItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                <Link href={item.href} legacyBehavior passHref>
                    <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className={cn(
                        pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
                    )}
                    >
                    <>
                        <item.icon className="h-5 w-5" />
                        <span>{item.label}</span>
                    </>
                    </SidebarMenuButton>
                </Link>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    </div>
  );
}
