var {
    WebUSB
} = require('usb');
const {
    app,
    Tray,
    Menu,
    nativeImage,
    Notification
} = require('electron');
if (require('electron-squirrel-startup')) app.quit();

const path = require('path');
const rootPath = app.getAppPath();
let tray;
let batteryCheckInterval;
let lowBatteryNotified = false;
let highBatteryNotified = false;

app.whenReady().then(() => {
    const icon = nativeImage.createFromPath(path.join(rootPath, 'src/assets/battery_0.png'));
    tray = new Tray(icon);

    const contextMenu = Menu.buildFromTemplate([
        { label: 'Quit', type: 'normal', click: QuitClick }
    ]);

    batteryCheckInterval = setInterval(() => {
        SetTrayDetails(tray);
    }, 30000);

    SetTrayDetails(tray);

    tray.setContextMenu(contextMenu);
    tray.setToolTip('Searching for device');
    tray.setTitle('Razer battery life');
})

function SetTrayDetails(tray) {
    GetBattery().then(battery => {
        if (!battery) return;

        const { level, isCharging } = battery;

        let assetPath = GetBatteryIconPath(level);

        tray.setImage(nativeImage.createFromPath(
            path.join(rootPath, assetPath)
        ));

        tray.setToolTip(
            `${level}%${isCharging ? ' (Charging)' : ''}`
        );

        // Low battery notification (20%)
        if (level <= 20 && !isCharging && !lowBatteryNotified) {
            new Notification({
                title: 'Razer Battery',
                body: `Low battery (${level}%). Please recharge your mouse.`
            }).show();

            lowBatteryNotified = true;
        }

        if (level > 20 || isCharging) {
            lowBatteryNotified = false;
        }

        // Charging notification (90%)
        if (level >= 90 && isCharging && !highBatteryNotified) {
            new Notification({
                title: 'Razer Battery',
                body: `Your mouse is ${level}% charged. Consider unplugging it to preserve battery health.`
            }).show();

            highBatteryNotified = true;
        }

        if (level < 90) {
            highBatteryNotified = false;
        }
    });
}

function GetBatteryIconPath(val) {
    let iconName;
    iconName = Math.floor(val/10) * 10;
    return `src/assets/battery_${iconName}.png`;
}

function QuitClick() {
    clearInterval(batteryCheckInterval);
    if (process.platform !== 'darwin') app.quit();
};

// mouse stuff
const RazerVendorId = 0x1532;
const RazerProducts = {
    0x00BE: {
        name: 'Razer DeathAdder V4 Pro Wired',
        transactionId: 0x1f
    },
    0x00BF: {
        name: 'Razer DeathAdder V4 Pro Wireless',
        transactionId: 0x1f
    },
    0x00A4: {
        name: 'Razer Mouse Dock Pro',
        transactionId: 0x1f
    },
    0x00AA: {
        name: 'Razer Basilisk V3 Pro Wired',
        transactionId: 0x1f
    },
    0x00AB: {
        name: 'Razer Basilisk V3 Pro Wireless',
        transactionId: 0x1f
    },
    0x00B9: {
        name: 'Razer Basilisk V3 X HyperSpeed',
        transactionId: 0x1f
    },
    0x007C: {
        name: "Razer DeathAdder V2 Pro Wired",
        transactionId: 0x3f
    },
    0x007D: {
        name: "Razer DeathAdder V2 Pro Wireless",
        transactionId: 0x3f
    },
    0x009C: {
        name: "Razer DeathAdder V2 X HyperSpeed",
        transactionId: 0x1f
    },
    0x00B3: {
        name: 'Razer Hyperpolling Wireless Dongle',
        transactionId: 0x1f
    },
    0x00B6: {
        name: 'Razer Deathadder V3 Pro Wired',
        transactionId: 0x1f
    },
    0x00B7: {
        name: 'Razer Deathadder V3 Pro Wireless',
        transactionId: 0x1f
    },
    0x0083: {
        name: "Razer Basilsk X HyperSpeed",
        transactionId: 0x1f
    },
    0x0086: {
        name: "Razer Basilisk Ultimate",
        transactionId: 0x1f
    },
    0x0088: {
        name: "Razer Basilisk Ultimate Dongle",
        transactionId: 0x1f
    },
    0x008F: {
        name: 'Razer Naga v2 Pro Wired',
        transactionId: 0x1f
    },
    0x0090: {
        name: 'Razer Naga v2 Pro Wireless',
        transactionId: 0x1f
    },
    0x00a5: {
        name: 'Razer Viper V2 Pro Wired',
        transactionId: 0x1f
    },
    0x00a6: {
        name: 'Razer Viper V2 Pro Wireless',
        transactionId: 0x1f
    },
    0x007b: {
        name: 'Razer Viper Ultimate Wired',
        transactionId: 0x3f
    },
    0x0078: {
        name: 'Razer Viper Ultimate Wireless',
        transactionId: 0x3f
    },
    0x007a: {
        name: 'Razer Viper Ultimate Dongle',
        transactionId: 0x3f
    },
    0x0555: {
        name: 'Razer Blackshark V2 Pro RZ04-0453',
        transactionId: 0x3f
    },
    0x0528: {
        name: 'Razer Blackshark V2 Pro RZ04-0322',
        transactionId: 0x3f
    },
    0x00af: {
        name: 'Razer Cobra Pro Wired',
        transactionId: 0x1f
    },
    0x00b0: {
        name: 'Razer Cobra Pro Wireless',
        transactionId: 0x1f
    },
};

function GetMessage(mouse, command = 0x80) {
    let msg = Buffer.from([
        0x00, mouse.transactionId,
        0x00, 0x00, 0x00, 0x02,
        0x07, command
    ]);

    let crc = 0;

    for (let i = 2; i < msg.length; i++) {
        crc ^= msg[i];
    }

    msg = Buffer.concat([msg, Buffer.alloc(80)]);
    msg = Buffer.concat([msg, Buffer.from([crc, 0])]);

    return msg;
}
async function GetMouse() {
    const customWebUSB = new WebUSB({
        // This function can return a promise which allows a UI to be displayed if required
        devicesFound: devices => {
            // let dStr = devices.reduce((acc, d) => acc += `${d.productId}||${d.productName}\r\n`,'')
            // new Notification({title: 'Info', body: dStr}).show()
            return devices.find(device => RazerVendorId && RazerProducts[device.productId] != undefined)
        }
    });

    // Returns device based on injected 'devicesFound' function
    const device = await customWebUSB.requestDevice({
        filters: [{}]
    })

    if (device) {
        return device;
    } else {
        throw new Error('No Razer device found on system');
    }
};
async function GetBattery() {
    try {
        const mouse = await GetMouse();

        await mouse.open();

        if (mouse.configuration === null) {
            await mouse.selectConfiguration(1);
        }

        await mouse.claimInterface(
            mouse.configuration.interfaces[0].interfaceNumber
        );

        async function SendCommand(command) {
            const msg = GetMessage(mouse, command);

            await mouse.controlTransferOut({
                requestType: 'class',
                recipient: 'interface',
                request: 0x09,
                value: 0x300,
                index: 0x00
            }, msg);

            await new Promise(res => setTimeout(res, 500));

            return await mouse.controlTransferIn({
                requestType: 'class',
                recipient: 'interface',
                request: 0x01,
                value: 0x300,
                index: 0x00
            }, 90);
        }

        // Get battery level (command 0x80)
        const batteryReply = await SendCommand(0x80);
        const batteryLevel = Number(
            (batteryReply.data.getUint8(9) / 255 * 100).toFixed(1)
        );

        // Get charging status (command 0x84)
        const chargingReply = await SendCommand(0x84);
        const isCharging = chargingReply.data.getUint8(9) === 1;

        return {
            level: batteryLevel,
            isCharging: isCharging
        };

    } catch (error) {
        console.error(error);
    }
}
