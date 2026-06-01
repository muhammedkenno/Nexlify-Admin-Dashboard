"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/components/theme/ThemeProvider";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <Card className="glass">
        <CardHeader>
          <CardTitle id="profile-info-heading">Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <form aria-labelledby="profile-info-heading" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" autoComplete="name" defaultValue="Muhammed Kenno" />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" autoComplete="email" defaultValue="ahmed@nexlify.com" />
              </div>
            </div>
            <CardFooter className="justify-end p-0 pt-2">
              <Button type="submit" className="w-full md:w-auto">
                Save Changes
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Application Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <fieldset className="space-y-6 border-none p-0">
            <legend className="sr-only">Application preference toggles</legend>
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-muted-foreground">
                  {isDarkMode ? "Dark mode is enabled" : "Light mode is enabled"}
                </p>
              </div>
              <Switch
                aria-label="Toggle dark mode"
                checked={isDarkMode}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive updates about orders</p>
              </div>
              <Switch aria-label="Enable email notifications" defaultChecked />
            </div>
          </fieldset>
        </CardContent>
      </Card>
    </div>
  );
}