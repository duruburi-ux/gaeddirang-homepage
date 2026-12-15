'use strict';
if(['gaeddirang.com','www.gaeddirang.com'].includes(location.hostname) && location.protocol==='https:'){
window.roomDB=window.supabase.createClient("https://zrmljsyxeozcnfqmyumw.supabase.co","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpybWxqc3l4ZW96Y25mcW15dW13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM0NzkwNTAsImV4cCI6MjA5OTA1NTA1MH0.G31yEksYsiR43t2pWPwTdCrpBHcxLkZ4mYSvk5urZxQ",{auth:{detectSessionInUrl:false}});
}
