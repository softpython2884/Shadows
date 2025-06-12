"use client";

import type { ReactNode } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SidebarNav } from "./sidebar-nav";
import { Logo } from "@/components/icons/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogOut } from 'lucide-react';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <SidebarProvider defaultOpen={true} collapsible="icon" variant="sidebar">
      <Sidebar className="border-r border-sidebar-border">
        <SidebarHeader className="p-4 flex items-center gap-3">
          <Logo className="w-8 h-8" />
          <h1 className="font-headline text-xl font-semibold text-primary truncate group-data-[collapsible=icon]:hidden">
            Shadows of the Grid
          </h1>
        </SidebarHeader>
        <SidebarContent className="p-0">
          <SidebarNav />
        </SidebarContent>
        <SidebarFooter className="p-4 border-t border-sidebar-border group-data-[collapsible=icon]:p-2">
          <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="hacker avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="text-sm font-medium text-sidebar-foreground">PlayerOne</span>
              <span className="text-xs text-muted-foreground">Online</span>
            </div>
            <Button variant="ghost" size="icon" className="ml-auto group-data-[collapsible=icon]:hidden">
                <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="bg-background flex flex-col">
        <header className="p-4 border-b border-border flex items-center justify-between md:hidden">
            <div className="flex items-center gap-2">
                <Logo className="w-6 h-6" />
                <h1 className="font-headline text-lg font-semibold text-primary">SotG</h1>
            </div>
            <SidebarTrigger />
        </header>
        <main className="flex-1 overflow-auto p-0 md:p-6">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
