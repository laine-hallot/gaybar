import app from 'ags/gtk4/app';
import { Astal, Gtk, Gdk } from 'ags/gtk4';
import { BatteryWidget } from './widget/battery';
import { SystemTray } from './widget/tray';
import { DateTime } from './widget/date-time';
import { Wifi } from './widget/wifi/wifi';
import { Audio } from './widget/audio/audio';
import { Actions } from './widget/actions';
//import { Mpris } from './widget/mpris';

export default function Bar(gdkmonitor: Gdk.Monitor) {
  const { TOP, LEFT, RIGHT } = Astal.WindowAnchor;

  return (
    <window
      visible
      name="bar"
      class="Bar"
      gdkmonitor={gdkmonitor}
      exclusivity={Astal.Exclusivity.EXCLUSIVE}
      anchor={TOP | LEFT | RIGHT}
      application={app}
    >
      <centerbox cssName="centerbox">
        <box $type="start" halign={Gtk.Align.END} class="bar-start">
          <Actions />
        </box>
        <box $type="end" halign={Gtk.Align.END} class="bar-end">
          <SystemTray />
          {/* <Mpris /> */}
          <BatteryWidget />
          <Wifi />
          <Audio />
          <DateTime />
        </box>
      </centerbox>
    </window>
  );
}
