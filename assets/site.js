/* TabCompass User Guide — small progressive enhancements. */
(function () {
  "use strict";

  /* Language switch keeps the current page and anchor. */
  document.querySelectorAll("[data-lang-switch]").forEach(function (link) {
    var page = link.getAttribute("href");
    function updateLanguageLink() {
      link.setAttribute("href", page + (link.search || window.location.search) + window.location.hash);
    }
    updateLanguageLink();
    window.addEventListener("hashchange", updateLanguageLink);
  });

  var language = document.querySelector(".lang-switch");
  if (language) {
    document.addEventListener("click", function (event) {
      if (!language.contains(event.target)) language.open = false;
    });
    language.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && language.open) {
        language.open = false;
        language.querySelector("summary").focus();
      }
    });
  }

  const zh = document.documentElement.lang === "zh-CN";
  const dialog = document.querySelector("#screenshot");
  if (dialog && dialog.showModal) {
    const image = dialog.querySelector("img"), size = dialog.querySelector("[data-size]");
    function zoom(full) {
      image.classList.toggle("full", full);
      size.textContent = full ? (zh ? "适应窗口" : "Fit to screen") : (zh ? "原图尺寸" : "Original size");
      dialog.querySelector(".zoom-body").scrollTo(0,0);
    }
    document.querySelectorAll("[data-zoom]").forEach(a => a.addEventListener("click",event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
      event.preventDefault();
      image.src=a.href;
      image.alt=a.querySelector("img").alt;
      dialog.showModal();
      zoom(false);
    }));
    size.onclick=image.onclick=()=>zoom(!image.classList.contains("full"));
    dialog.querySelector("[data-close]").onclick=()=>dialog.close();
    dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
  }
  document.querySelectorAll("[data-copy]").forEach(btn=>{
    const code=btn.closest(".codewrap").querySelector("code"), original=btn.textContent;
    let timer;
    btn.onclick=async()=>{
      try{
        await navigator.clipboard.writeText(code.textContent);
        btn.textContent=btn.dataset.copied;
      }catch{
        const sel=window.getSelection(),range=document.createRange();
        range.selectNodeContents(code);
        sel.removeAllRanges();sel.addRange(range);
        btn.textContent=zh?"请手动复制":"Copy selection";
      }
      clearTimeout(timer);
      timer=setTimeout(()=>{btn.textContent=original},2200);
    };
  });

  const query=new URLSearchParams(location.search);
  let activeLanguageLink=document.querySelector("[data-lang-switch]");
  function saveChoice(key,value) {
    query.set(key,value);
    const q="?"+query.toString()+location.hash;
    if(location.protocol==="http:"||location.protocol==="https:") {
      history.replaceState(null,"",location.pathname+q);
    }
    activeLanguageLink.setAttribute("href",activeLanguageLink.getAttribute("href").split(/[?#]/)[0]+q);
  }
  document.querySelectorAll("[data-comparison]").forEach(section=>{
    const key=section.dataset.comparison;
    const choices=Array.from(section.querySelectorAll("[data-pick]"));
    function select(value) {
      for(const b of choices)b.setAttribute("aria-pressed", String(b.dataset.pick===value));
      for(const f of section.querySelectorAll("[data-chart]"))f.hidden=f.dataset.chart!==value;
    }
    if(choices.some(b=>b.dataset.pick===query.get(key)))select(query.get(key));
    for(const b of choices)b.onclick=()=>{
      select(b.dataset.pick);
      saveChoice(key,b.dataset.pick);
      const url=activeLanguageLink.getAttribute("href").split("#")[0];
      activeLanguageLink.setAttribute("href",url+"#"+key);
    };
  });

  /* Download page: one selector, one download button. */
  var picker = document.querySelector("[data-dl-picker]");
  if (picker) {
    var isZh = document.documentElement.lang === "zh-CN";
    var META = {
      "py-windows": {
        file: "TabCompass-1.0.0-py-windows.zip",
        size: isZh ? "约 2.0 MB" : "~2.0 MB",
        label: isZh ? "下载 Python · Windows" : "Download Python for Windows",
        launch: isZh ? "解压后双击 <code>Start Windows.cmd</code>。" : "Double-click <code>Start Windows.cmd</code> in the unzipped folder."
      },
      "py-macos": {
        file: "TabCompass-1.0.0-py-macos.zip",
        size: isZh ? "约 2.0 MB" : "~2.0 MB",
        label: isZh ? "下载 Python · macOS" : "Download Python for macOS",
        launch: isZh ? "在访达中双击 <code>Start macOS.command</code>。" : "Double-click <code>Start macOS.command</code> in Finder."
      },
      "py-linux": {
        file: "TabCompass-1.0.0-py-linux.zip",
        size: isZh ? "约 2.0 MB" : "~2.0 MB",
        label: isZh ? "下载 Python · Linux" : "Download Python for Linux",
        launch: isZh ? "在解压目录中运行 <code>sh \"Start Linux.sh\"</code>。" : "Run <code>sh \"Start Linux.sh\"</code> in the unzipped folder."
      },
      "r-windows": {
        file: "TabCompass-1.0.0-r-windows.zip",
        size: isZh ? "约 2.0 MB" : "~2.0 MB",
        label: isZh ? "下载 R · Windows" : "Download R for Windows",
        launch: isZh ? "双击 <code>R</code> 文件夹中的 <code>Start Windows.cmd</code>。" : "Double-click <code>Start Windows.cmd</code> inside the <code>R</code> folder."
      },
      "r-macos": {
        file: "TabCompass-1.0.0-r-macos.zip",
        size: isZh ? "约 2.0 MB" : "~2.0 MB",
        label: isZh ? "下载 R · macOS" : "Download R for macOS",
        launch: isZh ? "在访达中打开 <code>R/Start macOS.command</code>。" : "Open <code>R/Start macOS.command</code> in Finder."
      },
      "r-linux": {
        file: "TabCompass-1.0.0-r-linux.zip",
        size: isZh ? "约 2.0 MB" : "~2.0 MB",
        label: isZh ? "下载 R · Linux" : "Download R for Linux",
        launch: isZh ? "在解压目录中运行 <code>sh \"R/Start Linux.sh\"</code>。" : "Run <code>sh \"R/Start Linux.sh\"</code> in the unzipped folder."
      }
    };

    var platform = navigator.platform || "";
    var ua = navigator.userAgent || "";
    var currentOs = /Mac/i.test(platform) || /Mac/i.test(ua)
      ? "macos"
      : /Linux/i.test(platform) || /Linux/i.test(ua) ? "linux" : "windows";
    if(["windows","macos","linux"].includes(query.get("os")))currentOs=query.get("os");
    var currentIface = query.get("interface")==="r"?"r":"py";

    var osButtons = picker.querySelectorAll("[data-dl-os]");
    var ifaceButtons = picker.querySelectorAll("[data-dl-iface]");

    function setSelections() {
      osButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-dl-os") === currentOs ? "true" : "false");
      });
      ifaceButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-dl-iface") === currentIface ? "true" : "false");
      });
    }

    function apply() {
      var m = META[currentIface + "-" + currentOs] || META["py-windows"];
      picker.querySelector("[data-dl-name]").textContent = m.file;
      picker.querySelector("[data-dl-size]").textContent = m.size;
      picker.querySelector("[data-dl-label]").textContent = m.label;
      var link = picker.querySelector("[data-dl-link]");
      link.setAttribute("href", picker.dataset.dir + m.file);
      link.setAttribute("download", m.file);
      query.set("interface",currentIface);
      saveChoice("os",currentOs);
      picker.querySelector("[data-dl-launch]").innerHTML = m.launch;
    }

    osButtons.forEach(function (b) {
      b.addEventListener("click", function () {
        currentOs = b.getAttribute("data-dl-os");
        setSelections();
        apply();
      });
    });
    ifaceButtons.forEach(function (b) {
      b.addEventListener("click", function () {
        currentIface = b.getAttribute("data-dl-iface");
        setSelections();
        apply();
      });
    });

    setSelections();
    apply();
  }
  const search=document.querySelector("[data-search]");
  if(search) {
    const cards=[...document.querySelectorAll("[data-metric]")];
    const buttons=[...document.querySelectorAll("[data-filter]")];
    let category="all";
    function update() {
      let count=0;
      const term=search.value.trim().toLowerCase();
      buttons.forEach(b=>b.setAttribute("aria-pressed",String(category===b.dataset.filter)));
      cards.forEach(card=>{
        const text=(card.id+" "+card.querySelector(".metric-head").textContent).toLowerCase();
        card.hidden=!(text.includes(term)&&(category==="all"||category===card.dataset.group));
        if(!card.hidden)count++;
      });
      document.querySelector("[data-count]").textContent=zh?"共 "+count+" 项":count+" / "+cards.length;
      document.querySelector("[data-empty]").hidden=count>0;
    }
    buttons.forEach(b=>b.onclick=()=>{category=b.dataset.filter;update()});
    search.oninput=update;
    update();
  }
  function visitSection(){
    if(!location.hash)return;
    const section=document.getElementById(location.hash.slice(1));
    if(!section)return;
    if(section.matches("[data-metric]")){
      if(section.hidden){
        search.value="";
        document.querySelector('[data-filter="all"]').click();
      }
      section.querySelector("details").open=true;
    }
    requestAnimationFrame(()=>section.scrollIntoView({behavior:"instant",block:"start"}));
  }
  window.addEventListener("hashchange",visitSection);
  visitSection();

  /* Guide table of contents: highlight the section in view. */
  var toc = document.querySelector("[data-toc]");
  if (toc) {
    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute("href").slice(1));
    }).filter(Boolean);
    var setActive = function () {
      var current = sections[0];
      var offset = 110;
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= offset) current = sec;
      });
      links.forEach(function (a) {
        a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id);
      });
    };
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { setActive(); ticking = false; });
    }, { passive: true });
    setActive();
  }
})();
