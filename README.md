# Razer Battery Taskbar
## A simple electron taskbar icon for wireless device battery level.
This project is a work in progress developed mainly for personal use.

In addition to displaying the battery percentage in the Windows taskbar, the application can also display Windows notifications to alert users when their device's battery is running low or has reached a high charge level.

Much of this code is adapted from other works, credit below:
* OpenRazer https://github.com/openrazer/openrazer
* Hsutungyu https://github.com/hsutungyu/razer-mouse-battery-windows

# Features & Technical Improvements
* Displays battery percentage in the Windows system tray.
* Adds support for the Razer DeathAdder V4 Pro (wired and wireless).
* Implements communication with Razer devices using proprietary USB HID commands.
* Analyzes device responses to retrieve battery information and charging status.
* Identifies and uses device-specific identifiers and protocol commands to communicate with supported hardware.
* Implements Windows notifications for low battery levels and high charge levels.
* Extends the original application's hardware compatibility

## Supported Hardware
* Razer DeathAdder V4 Pro Wired
* Razer DeathAdder V4 Pro Wireless
* Razer Mouse Dock Pro
* Razer Basilisk V3 Pro Wired
* Razer Basilisk V3 Pro Wireless
* Razer Basilisk V3 X HyperSpeed
* Razer DeathAdder V2 Pro Wired
* Razer DeathAdder V2 Pro Wireless
* Razer DeathAdder V2 X HyperSpeed
* Razer Hyperpolling Wireless Dongle
* Razer Deathadder V3 Pro Wired
* Razer Deathadder V3 Pro Wireless
* Razer Basilsk X HyperSpeed
* Razer Basilisk Ultimate
* Razer Basilisk Ultimate Dongle
* Razer Naga v2 Pro Wired
* Razer Naga v2 Pro Wireless
* Razer Viper V2 Pro Wired
* Razer Viper V2 Pro Wireless
* Razer Viper Ultimate Wired
* Razer Viper Ultimate Wireless
* Razer Viper Ultimate Dongle
* Razer Blackshark V2 Pro RZ04-0453
* Razer Blackshark V2 Pro RZ04-0322
* Razer Cobra Pro Wired
* Razer Cobra Pro Wireless

## Transaction IDs
* https://github.com/openrazer/openrazer/blob/1c36fb458af31fdf7c1d84897e2107aad5ba7669/driver/razermouse_driver.c#L1168
