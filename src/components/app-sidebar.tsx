import * as React from "react"
import {SidebarOptInForm} from "@/components/sidebar-opt-in-form"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar"
import {chatTime} from "@/lib/utils.ts";
import {useSession} from "@/SessionProvider.tsx";
import {Avatar, AvatarImage} from "@/components/ui/avatar.tsx";
import {useMemo} from "react";
import dayjs from "dayjs";

export function AppSidebar({...props}: React.ComponentProps<typeof Sidebar>) {
    const  {user, users} = useSession()

    const activeUsers = useMemo(() => users.filter(u => {
        return dayjs(u.lastActivity).isAfter(dayjs().subtract(15, 'seconds'))
    }), [users])

    return (
        <Sidebar {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <a href="#">
                                <div
                                    className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                                    <img data-slot="avatar-image" className="aspect-square size-full" src={user.avatar}
                                         alt={user.name}/>
                                </div>
                                <div className="flex flex-col gap-0.5 leading-none">
                                    <span className="font-medium">{user.name}</span>
                                </div>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>

                <div className="p-2">
                    <div
                        className="text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&amp;&gt;svg]:size-4 [&amp;&gt;svg]:shrink-0 group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0">
                        Users
                    </div>
                    {activeUsers.map(user => (
                        <button key={user.id}
                                className="group hover:bg-muted/50 relative flex min-w-0 cursor-pointer items-center gap-3 p-2 w-full">
                            <Avatar className="relative flex size-8 shrink-0 overflow-hidden rounded-full">
                              <AvatarImage className="aspect-square size-full" src={user?.avatar}/>
                            </Avatar>
                            <div className="min-w-0 grow">
                                <div className="flex justify-between">
                                    <span className="text-sm font-medium">{user.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span
                                        className="text-muted-foreground truncate text-start text-sm max-w-40">{chatTime(user.lastActivity)}</span>
                                </div>
                            </div>
                        </button>
                    ))}

                </div>
            </SidebarContent>
            <SidebarFooter>
                <div className="p-1">
                    <SidebarOptInForm/>
                </div>
            </SidebarFooter>
            <SidebarRail/>
        </Sidebar>
    )
}
