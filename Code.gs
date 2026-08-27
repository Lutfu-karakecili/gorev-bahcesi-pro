// Görev Bahçesi — Google Apps Script (E-Tablo Bağlantısı)
// E-Tablo: Uzantılar > Apps Script > Bu kodu yapıştır > Dağıt > Web Uygulaması (Herkes)

const SHEET_NAME = 'Sayfa1'; // tablo adın farklıysa değiştir
const HEADERS = ['id','user','key','text','cat','diff','done','timestamp','source'];

function doGet(e){
  try{
    const action = (e.parameter.action || 'list');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    if(action === 'list'){
      const data = sh.getDataRange().getValues();
      if(data.length <= 1) return jsonOut([]);
      const header = data[0].map(h=>String(h).trim());
      const rows = [];
      for(let i=1;i<data.length;i++){
        const r = data[i];
        if(!r[0] && !r[3]) continue;
        const obj={};
        for(let c=0;c<header.length;c++) obj[header[c]||('col'+c)] = r[c];
        // normalize
        obj.id = String(obj.id||'');
        obj.done = String(obj.done).toLowerCase()==='true' || obj.done===true || obj.done==='1' || obj.done==='TRUE' || obj.done==='✅';
        rows.push(obj);
      }
      return jsonOut(rows);
    }
    return jsonOut({ok:false, error:'unknown action'});
  }catch(err){
    return jsonOut({ok:false, error:String(err)});
  }
}

function doPost(e){
  try{
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    ensureHeader_(sh);
    let payload={};
    if(e.postData && e.postData.contents){
      try{ payload = JSON.parse(e.postData.contents); }catch(_){ payload = e.parameter; }
    } else {
      payload = e.parameter;
    }
    const action = payload.action || 'upsert';
    if(action === 'upsert'){
      // tek görev ekle/güncelle
      const row = payload.row || payload;
      upsertRow_(sh, row);
      return jsonOut({ok:true});
    }
    if(action === 'delete'){
      deleteRow_(sh, String(payload.id||''));
      return jsonOut({ok:true});
    }
    if(action === 'bulk'){
      const rows = payload.rows || [];
      rows.forEach(r=> upsertRow_(sh, r));
      return jsonOut({ok:true, count: rows.length});
    }
    if(action === 'clear'){
      sh.clearContents();
      ensureHeader_(sh);
      return jsonOut({ok:true});
    }
    return jsonOut({ok:false, error:'unknown post action'});
  }catch(err){
    return jsonOut({ok:false, error:String(err)});
  }
}

function ensureHeader_(sh){
  const rng = sh.getRange(1,1,1,HEADERS.length);
  const vals = rng.getValues()[0];
  const empty = vals.every(v=> !String(v).trim());
  if(empty) rng.setValues([HEADERS]);
}

function upsertRow_(sh, row){
  const id = String(row.id||'');
  if(!id) return;
  const data = sh.getDataRange().getValues();
  let idx=-1;
  for(let i=1;i<data.length;i++) if(String(data[i][0])===id){ idx=i; break; }
  const values = [
    String(row.id||''),
    String(row.user||''),
    String(row.key||''),
    String(row.text||''),
    String(row.cat||''),
    String(row.diff||''),
    String(row.done||false),
    String(row.timestamp|| new Date().toISOString()),
    String(row.source||'html')
  ];
  if(idx>=0){
    sh.getRange(idx+1,1,1,values.length).setValues([values]);
  } else {
    sh.appendRow(values);
  }
}

function deleteRow_(sh, id){
  const data = sh.getDataRange().getValues();
  for(let i=data.length-1;i>=1;i--) if(String(data[i][0])===id){ sh.deleteRow(i+1); break; }
}

function jsonOut(obj){
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
