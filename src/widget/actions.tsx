import Tray from 'gi://AstalTray';
import { Accessor, For, createConnection, createBinding } from 'ags';
import Gtk from 'gi://Gtk';
import Gio from 'gi://Gio?version=2.0';
import { execAsync } from 'ags/process';
const tray = Tray.get_default();

const items = createBinding(tray, 'items');

export const Actions = () => {
  async function openSettings() {
    // connecting to ap is not yet supported
    // https://github.com/Aylur/astal/pull/13
    try {
      await execAsync(
        "/usr/bin/env bash -c 'export XDG_CURRENT_DESKTOP=gnome && gnome-control-center'",
      );
    } catch (error) {
      // you can implement a popup asking for password here
      console.error(error);
    }
  }
  async function logout() {
    // connecting to ap is not yet supported
    // https://github.com/Aylur/astal/pull/13
    try {
      await execAsync("/usr/bin/env bash -c 'logout");
    } catch (error) {
      // you can implement a popup asking for password here
      console.error(error);
    }
  }
  async function shutdown() {
    // connecting to ap is not yet supported
    // https://github.com/Aylur/astal/pull/13
    try {
      await execAsync("/usr/bin/env bash -c 'shutdown now");
    } catch (error) {
      // you can implement a popup asking for password here
      console.error(error);
    }
  }

  return (
    <box class="widget actions">
      <box>
        <menubutton class="widget-menubutton">
          <Gtk.Picture
            $type="svg"
            class="actions-icon"
            file={Gio.File.new_for_path(
              `/home/laineh/Projects/astal-bar/icons/hicolor/scalable/actions/component.svg`,
            )}
          />
          <popover class="styled-popover" hasArrow={false} widthRequest={280}>
            <box orientation={Gtk.Orientation.VERTICAL}>
              <button class="action-button" onClicked={openSettings}>
                <label label="Settings" halign={Gtk.Align.START} />
              </button>
              <Gtk.Separator />
              <button class="action-button" onClicked={logout}>
                <label label="Logout" halign={Gtk.Align.START} />
              </button>
              <button class="action-button" onClicked={shutdown}>
                <label label="Shutdown" halign={Gtk.Align.START} />
              </button>
            </box>
          </popover>
        </menubutton>
      </box>
    </box>
  );
};
