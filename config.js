// KJ4MES Shack dashboard — the tiles.
// "home" is the address on the house Wi-Fi; "road" is the Tailscale name
// (works anywhere once Tailscale is on, at home too). "url" is used for both.
window.SHACK = [
  {
    title: "Radios",
    big: true,
    tiles: [
      {
        name: "Rig Control · FT-710",
        desc: "HF rig control, audio and spots from the shack computer",
        url: "https://100.117.34.112:3000"
      },
      {
        name: "Pi Radio · FTM-510",
        desc: "EchoLink, SSTV, packet and APRS on piradio",
        home: "http://192.168.1.203",
        road: "http://piradio",
        roadNote: "Road link works once Tailscale is on this Pi"
      },
      {
        name: "Van Radio · UV-Pro",
        desc: "Van Pi (pivan): GPS repeater switching",
        home: "http://192.168.1.102",
        road: "http://pivan",
        roadNote: "Road link works once Tailscale is on this Pi"
      }
    ]
  },
  {
    title: "Online",
    tiles: [
      { name: "POTA spots", desc: "Parks on the Air activations", url: "https://pota.app/#/" },
      { name: "RepeaterBook", desc: "Repeater lookups", url: "https://www.repeaterbook.com/" },
      { name: "EchoLink validation", desc: "KJ4MES-L status", url: "https://secure.echolink.org/validation/" },
      { name: "Tailscale admin", desc: "See which devices are online", url: "https://login.tailscale.com/admin/machines" }
    ]
  }
];
