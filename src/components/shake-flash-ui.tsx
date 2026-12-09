"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Flashlight,
  FlashlightOff,
  Zap,
  ZapOff,
  SmartphoneNfc,
  Vibrate,
  Power,
} from "lucide-react";

export function ShakeFlashUI() {
  const [isServiceEnabled, setIsServiceEnabled] = useState(true);
  const [isFlashlightOn, setIsFlashlightOn] = useState(false);
  const [sensitivity, setSensitivity] = useState([50]);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [autoStartEnabled, setAutoStartEnabled] = useState(true);

  const handleSimulateShake = () => {
    if (isServiceEnabled) {
      setIsFlashlightOn((prev) => !prev);
    }
  };

  return (
    <Card className="w-full max-w-md shadow-2xl">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4">
          {isFlashlightOn ? (
            <Flashlight
              className="h-16 w-16 text-light-on transition-colors"
              aria-label="Flashlight is on"
            />
          ) : (
            <FlashlightOff
              className="h-16 w-16 text-muted-foreground transition-colors"
              aria-label="Flashlight is off"
            />
          )}
        </div>
        <CardTitle className="text-2xl font-headline">ShakeFlash</CardTitle>
        <CardDescription>
          {isServiceEnabled
            ? `Service is running. Flashlight is ${isFlashlightOn ? "ON" : "OFF"}.`
            : "Service is disabled."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-2">
        <div className="flex items-center justify-between rounded-lg border bg-secondary/50 p-4">
          <div className="space-y-0.5">
            <Label htmlFor="service-toggle" className="text-base font-semibold">
              ShakeFlash Service
            </Label>
            <p className="text-sm text-muted-foreground">
              Enable to detect shakes and toggle flashlight.
            </p>
          </div>
          <Switch
            id="service-toggle"
            checked={isServiceEnabled}
            onCheckedChange={setIsServiceEnabled}
            aria-label="Toggle ShakeFlash service"
          />
        </div>

        <div className="space-y-6">
            <div className="flex items-center">
              <SmartphoneNfc className="mr-4 h-6 w-6 text-primary" />
              <div className="flex-1 space-y-2">
                <Label htmlFor="sensitivity-slider">Shake Sensitivity</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    id="sensitivity-slider"
                    defaultValue={[50]}
                    max={100}
                    step={1}
                    value={sensitivity}
                    onValueChange={setSensitivity}
                    disabled={!isServiceEnabled}
                    aria-label="Shake sensitivity"
                  />
                  <span className="w-10 text-right text-sm font-medium text-muted-foreground">
                    {sensitivity[0]}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Vibrate className="mr-4 h-6 w-6 text-primary" />
                <Label htmlFor="vibration-toggle" className="cursor-pointer">Vibrate on Shake</Label>
              </div>
              <Switch
                id="vibration-toggle"
                checked={vibrationEnabled}
                onCheckedChange={setVibrationEnabled}
                disabled={!isServiceEnabled}
                aria-label="Toggle vibration on shake"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Power className="mr-4 h-6 w-6 text-primary" />
                <Label htmlFor="autostart-toggle" className="cursor-pointer">Auto-start on Boot</Label>
              </div>
              <Switch
                id="autostart-toggle"
                checked={autoStartEnabled}
                onCheckedChange={setAutoStartEnabled}
                disabled={!isServiceEnabled}
                aria-label="Toggle auto-start on boot"
              />
            </div>
          </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSimulateShake}
          className="w-full transition-all"
          disabled={!isServiceEnabled}
        >
          {isServiceEnabled ? (
            <Zap className="mr-2 h-4 w-4" />
          ) : (
            <ZapOff className="mr-2 h-4 w-4" />
          )}
          Simulate Shake
        </Button>
      </CardFooter>
    </Card>
  );
}
