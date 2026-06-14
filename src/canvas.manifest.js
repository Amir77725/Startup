export const manifest = {
  screens: {
    scr_zytxe7: { name: "Marketplace", route: "/", position: { "x": 160, "y": 2200 } },
    scr_8pajx0: { name: "Opportunity Detail", route: "/opportunity/1", position: { "x": 1560, "y": 2200 } },
    scr_7bu4rj: { name: "Investments", route: "/investments", position: { "x": 160, "y": 4180 } },
    scr_7lnfwp: { name: "Ratings & Statistics", route: "/ratings", position: { "x": 1560, "y": 4180 } },
    scr_lndqmy: { name: "Business & Profit", route: "/business", position: { "x": 2960, "y": 4180 } },
    scr_3i2wzs: { name: "Profile", route: "/profile", position: { "x": 4360, "y": 4180 } },
    scr_b16bq0: { name: "Log in", route: "/login", position: { "x": 160, "y": 220 } },
    scr_hiw0gz: { name: "Sign up", route: "/signup", position: { "x": 1560, "y": 220 } }
  },
  sections: {
    sec_x8ddt6: { name: "Authentication", x: 0, y: 0, width: 2920, height: 1180 },
    sec_2w0fn8: { name: "Marketplace", x: 0, y: 1980, width: 2920, height: 1180 },
    sec_cklye1: { name: "Dashboard", x: 0, y: 3960, width: 5720, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_x8ddt6", children: [
    { kind: "screen", id: "scr_b16bq0" },
    { kind: "screen", id: "scr_hiw0gz" }]
  },
  { kind: "section", id: "sec_2w0fn8", children: [
    { kind: "screen", id: "scr_zytxe7" },
    { kind: "screen", id: "scr_8pajx0" }]
  },
  { kind: "section", id: "sec_cklye1", children: [
    { kind: "screen", id: "scr_7bu4rj" },
    { kind: "screen", id: "scr_7lnfwp" },
    { kind: "screen", id: "scr_lndqmy" },
    { kind: "screen", id: "scr_3i2wzs" }]
  }]

};