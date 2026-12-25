/**
 * HOTDROP Public Alpha — Google Sheets Telemetry & Bug Reporter Webhook
 *
 * Setup (2 minutes):
 * 1. Create a new Google Sheet (e.g. "HOTDROP Alpha Logs").
 * 2. Go to Extensions -> Apps Script, delete any starter code, paste this file, and save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL (ends in /exec) and paste it into `window.HOTDROP_ALPHA.endpoint` in `index.html`.
 */

function _getOrCreateSheet(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var data = JSON.parse(raw);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.kind === "bug") {
      var bugs = _getOrCreateSheet(ss, "Bugs", [
        "Received At", "Version", "SID", "Category", "Note",
        "Screen", "Viewport", "Region", "Season", "Phase",
        "Stage", "Game", "Org", "Bank", "RunScore",
        "Roster", "Settings", "Errors", "Breadcrumbs", "UserAgent"
      ]);
      var st = data.state || {};
      bugs.appendRow([
        new Date().toISOString(),
        data.version || "",
        data.sid || "",
        data.category || "",
        data.note || "",
        data.screen || "",
        data.vp || "",
        st.region || "",
        st.season || "",
        st.phase || "",
        st.stage || "",
        st.gameInStage != null ? st.gameInStage : "",
        st.org || "",
        st.bank != null ? st.bank : "",
        data.runScore != null ? data.runScore : "",
        JSON.stringify(st.roster || []),
        JSON.stringify(st.set || null),
        JSON.stringify(data.errors || []),
        JSON.stringify(data.breadcrumbs || []),
        data.ua || ""
      ]);
      return _json({ ok: true, kind: "bug" });
    }

    if (data.kind === "events" && Array.isArray(data.events)) {
      var evs = _getOrCreateSheet(ss, "Events", [
        "Received At", "Version", "SID", "Event", "Event TS", "Payload"
      ]);
      var rows = data.events.slice(0, 50).map(function (ev) {
        return [
          new Date().toISOString(),
          data.version || "",
          data.sid || "",
          ev.ev || "",
          ev.t ? new Date(ev.t).toISOString() : "",
          JSON.stringify(ev.data || null)
        ];
      });
      if (rows.length > 0) {
        evs.getRange(evs.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
      }
      return _json({ ok: true, kind: "events", count: rows.length });
    }

    return _json({ ok: false, error: "Unknown payload kind" });
  } catch (err) {
    return _json({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function doGet() {
  return _json({ ok: true, service: "HOTDROP Alpha Telemetry Webhook" });
}

function _json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
