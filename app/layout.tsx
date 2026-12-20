import type {Metadata} from "next";
import "./globals.css";
import {DashboardProvider} from "@/components/provider";
import {Shell} from "@/components/shell";
export const metadata:Metadata={title:"Gridvelis — Enterprise Dashboard",description:"Gridvelis is a modern, reusable enterprise admin dashboard template."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><DashboardProvider><Shell>{children}</Shell></DashboardProvider></body></html>}
