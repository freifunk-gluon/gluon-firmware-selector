/*
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */

var config = {
  // list images on console that match no model
  listMissingImages: false,
  // see devices.js for different vendor model maps
  vendormodels: vendormodels,
  // set enabled categories of devices (see devices.js)
  enabled_device_categories: ["recommended"],
  // Display a checkbox that allows to display not recommended devices.
  // This only make sense if enabled_device_categories also contains not
  // recommended devices.
  recommended_toggle: false,
  // Optional link to an info page about no longer recommended devices
  recommended_info_link: null,
  // Devices the community especially recommends (optional). Entries are the
  // image names used in devices.js (e.g. 'avm-fritz-box-4040' or
  // 'tp-link-archer-c6-v3' for a single revision). These devices are marked
  // and listed first, and a checkbox to show only them is displayed.
  // featured_devices: ['avm-fritz-box-4040', 'tp-link-archer-c6-v3'],
  // community prefix of the firmware images
  community_prefix: 'gluon-ffda-',
  // firmware version regex
  version_regex: '-(v?[0-9]+.[0-9]+.[0-9]+([+-~][0-9]+)?)[.-]',
  // relative image paths and branch
  directories: {
    // some demo sources
    '/images/stable/factory/': 'stable',
    '/images/stable/other/': 'stable',
    '/images/stable/sysupgrade/': 'stable',
    '/images/beta/factory/': 'beta',
    '/images/beta/other/': 'beta',
    '/images/beta/sysupgrade/': 'beta',
    '/images/testing/factory/': 'testing',
    '/images/testing/other/': 'testing',
    '/images/testing/sysupgrade/': 'testing',
  },
  // page title
  title: 'Firmware',
  // branch descriptions shown during selection
  branch_descriptions: {
    stable: 'Gut getestet, zuverlässig und stabil.',
    beta: 'Vorabtests neuer Stable-Kandidaten.',
    testing: 'Ungetestet, automatisch generiert.'
  },
  // recommended branch will be marked during selection
  recommended_branch: 'stable',
  // experimental branches (show a warning for these branches)
  experimental_branches: ['experimental'],
  // path to preview pictures directory
  preview_pictures: 'pictures/',
  preview_pictures_ext: '.jpg',
  // link to changelog
  changelog: 'CHANGELOG.html',
  // links for instructions like flashing of certain devices (optional)
  // can be set for a whole model or individual revisions
  // overwrites default values from devices_info in devices.js
  // devices_info: {
  //   'AVM': {
  //     "FRITZ!Box 4040": "https://fritz-tools.readthedocs.io"
  //   },
  //   "TP-Link": {
  //     "TL-WR841N/ND": {"v13": "https://wiki.freifunk.net/TP-Link_WR841ND/Flash-Anleitung_v13"}
  //   }
  // }
  // configure a custom accent color (optional)
  // color_accent: '#dc0067'
};
