"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  CircularProgress,
} from "@mui/material";

import {
  Dashboard,
  People,
  ReceiptLong,
  Logout,
  Menu as MenuIcon,
} from "@mui/icons-material";

import { useLogout } from "@/features/auth/hooks/useLogout";

const drawerWidth = 240;

const navigationItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: <Dashboard />,
  },
  {
    title: "Customers",
    path: "/customers",
    icon: <People />,
  },
  {
    title: "Invoices",
    path: "/invoices",
    icon: <ReceiptLong />,
  },
];

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);

  const logoutMutation = useLogout();

  const handleNavigation = (path: string) => {
    router.push(path);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const drawerContent = (
    <Box className="flex h-full flex-col">
      {/* Sidebar heading */}
      <Box className="px-5 py-5">
        <Typography
          variant="h6"
          component="h1"
          sx={{
            fontWeight: 700,
            color: "primary.main",
          }}
        >
        Billing App
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Billing Management System
        </Typography>
      </Box>

      <Divider />

      {/* Navigation */}
      <List className="flex-1 px-3 py-4">
        {navigationItems.map((item) => {
          const isActive = pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              selected={isActive}
              onClick={() => handleNavigation(item.path)}
              sx={{
                borderRadius: 2,
                mb: 1,
                color: isActive ? "primary.main" : "text.secondary",
                "&.Mui-selected": {
                  backgroundColor: "#eef2ff",
                  color: "#4f46e5",
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "#e0e7ff",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isActive ? "primary.main" : "inherit",
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.title}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 14,
                      fontWeight: isActive ? 600 : 500,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Divider />

      {/* Logout */}
      <Box className="p-3">
        <ListItemButton
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
          sx={{
            borderRadius: 2,
            color: "error.main",
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: "error.main" }}>
            {logoutMutation.isPending ? (
              <CircularProgress size={20} color="error" />
            ) : (
              <Logout />
            )}
          </ListItemIcon>

          <ListItemText
            primary="Logout"
            slotProps={{
              primary: {
                sx: {
                  fontSize: 14,
                  fontWeight: 600,
                },
              },
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box className="flex min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "1px solid #e2e8f0",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile menu button and sidebar */}
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          top: 12,
          left: 12,
          zIndex: 1200,
        }}
      >
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm"
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </button>
      </Box>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Main page content */}
      <Box className="min-w-0 flex-1">{children}</Box>
    </Box>
  );
}
