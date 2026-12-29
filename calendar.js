// Lịch nhắc học mỗi ngày của năm 2027, dạng .ics để ứng dụng Lịch trên điện thoại và máy tính đọc được.
// Trang Cài đặt dùng để đưa file cho người học; build.js dùng để tạo sẵn thư mục lich/ cho trang đặt trên GitHub Pages.
const CALTIMES = Array.from({length:80},(_,i)=>{ const m=240+i*15; return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0') }); // 04:00 tới 23:45
const calPath = time=>`lich/${time.replace(':','')}.ics`;
// Giờ ghi không kèm múi giờ, nên máy ở đâu cũng nhắc đúng giờ trên máy đó.
function calText(time,from='2027-01-01'){
  const [h,m]=time.split(':').map(Number), day=from<'2027-01-01'?'2027-01-01':from>'2027-12-31'?'2027-12-31':from;
  const at=plus=>{ const d=new Date(day+'T00:00:00Z'); d.setUTCMinutes(h*60+m+plus); return d.toISOString().slice(0,19).replace(/[-:]/g,'') };
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mo mieng//Lich hoc 2027//VI','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Học tiếng Anh 2027',
    'BEGIN:VEVENT',`UID:mo-mieng-2027-${time.replace(':','')}@mo-mieng`,'DTSTAMP:20261229T000000Z',`DTSTART:${at(0)}`,`DTEND:${at(45)}`,'RRULE:FREQ=DAILY;UNTIL=20271231T235959',
    'SUMMARY:Học tiếng Anh với Fluentia','DESCRIPTION:Mở ứng dụng Fluentia và bấm Bắt đầu học. Bài hôm nay đã xếp sẵn.',
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Đến giờ học tiếng Anh','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR'];
  // mỗi dòng dài nhất 75 byte, phần còn lại xuống dòng và bắt đầu bằng dấu cách
  const enc=new TextEncoder(), fold=s=>{ let out='', n=0; for(const c of s){ const b=enc.encode(c).length; if(n+b>75){ out+='\r\n '; n=1 } out+=c; n+=b } return out };
  return L.map(fold).join('\r\n')+'\r\n';
}
if(typeof module!=='undefined') module.exports={CALTIMES,calPath,calText};
