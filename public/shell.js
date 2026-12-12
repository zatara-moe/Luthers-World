/* ============================================================
   LUTHER'S WORLD — APP SHELL
   The Daily page calls LWShell.mount() and gets the same shared
   masthead header every other page uses (see styles.css .topbar),
   with the player pill and settings button tucked into its right
   side. Pages supply only their <main> content.
   ============================================================ */
var LWShell = (function () {

  /* The menu itself lives in site-nav.js (LW_NAV), shared by every page. */
  var NAV = (typeof LW_NAV !== "undefined") ? LW_NAV : [
    { id: "home", href: "index.html", label: "Home" },
    { id: "learn", href: "learn.html", label: "Learn" },
    { id: "play", href: "play.html", label: "Play" },
    { id: "passport", href: "passport.html", label: "Passport" },
    { id: "guides", href: "guides.html", label: "Guides" }
  ];

  var MARK = '<svg width="38" height="38" viewBox="10.7 10.9 576.6 576.6" aria-label="Luther\'s World mark" role="img" style="flex:none"><path fill="#DFA934" fill-rule="evenodd" d="M285.5,126.6 L260.5,139.0 L239.5,153.0 L229.0,163.5 L224.1,171.0 L221.2,178.0 L219.3,186.0 L219.0,195.0 L221.8,208.0 L227.5,221.0 L242.6,244.0 L242.8,246.0 L242.2,247.0 L240.5,247.2 L238.5,246.0 L220.5,227.5 L213.5,221.4 L207.0,217.0 L197.5,212.7 L191.0,211.2 L183.5,210.5 L176.5,211.2 L168.0,213.3 L158.5,217.1 L151.0,221.8 L143.0,228.5 L132.8,239.0 L123.9,250.5 L120.2,256.5 L119.8,261.5 L123.0,277.5 L127.8,294.5 L134.7,311.0 L139.8,319.5 L143.2,324.0 L150.0,330.8 L156.5,335.5 L162.5,338.5 L170.0,341.0 L176.0,342.1 L188.5,342.2 L215.5,336.8 L217.9,337.0 L218.7,337.8 L218.3,339.7 L216.5,341.1 L197.0,350.3 L188.0,355.4 L181.0,361.0 L172.2,371.0 L166.3,383.0 L163.8,394.0 L163.5,400.5 L164.2,407.5 L166.5,417.0 L170.0,426.5 L177.1,440.5 L186.0,453.5 L191.5,459.4 L198.5,461.2 L217.0,463.5 L235.5,464.0 L243.5,463.2 L254.5,460.8 L264.0,456.6 L272.0,451.3 L278.5,444.5 L282.6,438.0 L287.2,427.5 L289.8,416.0 L291.3,403.0 L292.1,401.2 L293.5,400.6 L295.5,403.0 L299.0,422.5 L304.7,437.5 L312.0,447.5 L321.5,455.5 L329.5,459.5 L337.0,461.9 L353.0,464.0 L373.0,463.1 L391.0,460.4 L395.8,457.0 L404.7,444.5 L411.6,432.5 L415.9,422.5 L418.5,414.0 L420.0,404.5 L420.0,396.0 L418.9,388.5 L417.0,382.0 L413.5,374.5 L405.5,364.0 L398.5,358.0 L391.0,353.0 L366.0,340.6 L364.5,339.2 L364.3,337.8 L365.5,336.9 L367.5,336.8 L391.5,341.7 L400.0,342.5 L412.5,341.0 L419.5,338.9 L427.5,335.0 L433.5,330.7 L439.8,324.5 L444.2,318.5 L451.9,303.0 L458.4,280.5 L461.1,262.5 L461.1,257.5 L458.6,253.0 L447.7,239.0 L441.5,232.5 L431.5,224.0 L424.0,219.0 L414.0,214.1 L405.5,211.5 L398.5,210.5 L392.5,210.5 L385.0,211.5 L377.0,214.0 L371.0,217.0 L365.0,221.0 L357.5,227.4 L339.5,245.8 L337.5,246.8 L335.7,246.5 L334.9,245.0 L335.4,243.0 L350.6,219.5 L353.4,213.5 L356.5,204.0 L358.0,191.5 L356.5,181.5 L354.0,174.0 L350.9,168.0 L346.2,161.5 L339.5,154.8 L332.0,148.9 L318.5,140.5 L305.5,133.9 L289.5,126.8Z M334.5,266.1 L340.5,269.3 L345.0,273.0 L350.0,279.5 L353.3,286.5 L354.8,292.5 L355.3,300.5 L354.0,309.0 L351.9,315.5 L345.8,326.5 L338.4,336.5 L331.0,345.0 L316.5,359.5 L296.5,375.7 L292.5,378.1 L289.0,377.9 L282.0,373.7 L270.0,364.9 L253.0,350.0 L243.8,340.0 L235.3,329.0 L228.6,316.5 L225.8,305.5 L225.7,294.0 L228.0,285.5 L231.8,278.5 L237.5,272.1 L243.5,268.1 L251.0,265.5 L258.0,264.5 L263.0,264.9 L272.5,267.5 L279.5,271.5 L283.0,274.5 L288.9,281.4 L290.5,282.1 L292.6,281.0 L300.0,272.2 L309.0,266.5 L320.0,264.0 L327.5,264.3Z M491.3,23.0 L486.5,22.0 L472.0,23.3 L451.0,26.5 L449.4,28.5 L448.3,38.5 L444.7,45.5 L438.0,51.5 L433.0,53.7 L428.5,54.7 L420.5,54.0 L413.0,50.7 L407.1,44.5 L405.0,40.5 L403.4,35.0 L401.5,33.3 L373.0,37.5 L370.7,39.5 L370.0,49.5 L368.5,54.0 L366.2,58.0 L359.5,64.0 L354.5,66.4 L350.5,67.3 L341.0,67.0 L336.0,65.1 L331.0,62.1 L326.0,56.5 L323.5,51.5 L322.2,47.0 L320.4,45.2 L316.0,45.3 L293.0,49.0 L291.1,49.7 L290.0,51.1 L289.5,61.0 L288.0,65.5 L285.7,69.5 L278.5,76.2 L274.0,78.2 L266.0,79.5 L260.0,78.5 L255.5,76.9 L252.0,74.6 L246.0,67.5 L242.9,59.1 L241.4,57.8 L231.0,58.8 L217.0,61.4 L214.3,63.5 L214.5,69.5 L213.5,75.5 L211.9,80.0 L209.7,83.5 L202.0,90.5 L196.0,93.3 L191.5,94.3 L187.0,94.5 L181.0,93.5 L176.5,91.9 L173.0,89.7 L166.7,83.0 L164.4,78.5 L162.9,73.0 L161.4,71.6 L155.5,71.8 L132.5,76.1 L131.1,77.6 L130.2,89.5 L128.6,93.5 L125.4,98.5 L117.5,105.3 L114.0,106.8 L107.5,108.2 L102.0,108.2 L97.0,107.2 L89.0,102.9 L83.1,96.5 L81.0,92.5 L79.5,87.3 L77.9,86.2 L33.5,96.1 L31.5,97.7 L30.6,100.0 L30.5,103.5 L32.4,126.0 L34.2,137.0 L36.5,138.9 L41.5,139.2 L46.5,140.5 L53.0,144.6 L59.0,152.0 L61.8,160.0 L61.5,169.0 L59.8,174.0 L57.1,178.5 L52.0,184.0 L47.5,186.8 L42.1,188.8 L40.8,190.5 L43.5,217.5 L45.5,220.0 L55.5,221.3 L63.0,225.6 L68.1,231.5 L70.1,235.5 L71.8,241.5 L71.4,251.0 L70.0,255.5 L67.9,259.5 L61.5,265.9 L52.6,269.6 L51.0,271.6 L51.9,285.0 L53.8,298.0 L54.6,299.7 L56.0,300.7 L66.5,302.1 L74.5,307.2 L79.9,314.5 L82.3,322.5 L82.0,331.5 L80.5,336.0 L77.8,341.0 L71.5,347.3 L62.5,351.1 L61.0,353.0 L61.9,365.5 L64.3,381.5 L65.1,383.2 L66.5,384.2 L76.0,385.2 L85.5,390.4 L91.5,397.5 L94.2,403.5 L95.2,408.0 L94.9,416.5 L93.5,421.5 L90.9,426.5 L84.5,433.2 L80.5,435.5 L74.5,437.6 L73.0,439.5 L73.8,450.5 L76.6,467.5 L77.3,469.4 L78.6,470.4 L89.5,471.3 L94.5,473.5 L99.0,476.6 L103.5,481.5 L106.4,486.0 L109.1,495.5 L108.5,505.5 L104.4,514.5 L98.5,520.6 L93.5,523.5 L87.1,525.7 L85.9,528.0 L94.0,573.0 L95.6,575.5 L99.0,576.4 L127.5,573.6 L138.0,571.9 L139.9,569.5 L140.2,563.0 L141.5,558.5 L145.7,551.5 L150.0,547.4 L153.5,545.2 L163.0,542.3 L166.0,542.0 L172.0,543.0 L179.0,546.0 L184.0,550.0 L186.9,553.5 L191.5,563.8 L193.5,564.5 L199.0,564.0 L223.4,560.2 L224.6,558.5 L225.7,548.5 L229.9,540.5 L237.0,534.0 L241.0,532.0 L246.0,530.7 L252.5,530.3 L256.5,531.0 L265.0,534.7 L269.0,538.0 L272.4,542.0 L276.6,552.2 L279.5,553.4 L300.5,550.7 L306.4,549.3 L307.6,547.0 L307.8,540.5 L308.7,536.5 L311.9,530.5 L315.0,527.0 L319.5,523.5 L327.5,520.7 L337.5,521.0 L345.5,524.7 L351.9,531.0 L354.1,535.0 L355.9,540.5 L357.5,541.9 L368.0,541.1 L385.0,538.3 L387.5,536.4 L388.0,527.0 L389.6,522.0 L392.8,516.5 L400.0,510.0 L409.0,506.7 L418.5,507.0 L426.5,510.5 L433.1,517.0 L436.0,522.0 L438.0,528.3 L440.5,529.6 L460.5,526.8 L469.9,524.7 L471.1,522.5 L471.6,513.0 L473.0,508.5 L475.2,504.5 L482.0,497.8 L486.0,495.5 L490.5,494.0 L501.5,493.7 L506.0,495.0 L511.0,497.7 L517.6,504.0 L519.9,507.5 L522.4,514.4 L524.5,515.8 L539.5,513.4 L553.0,510.1 L562.0,507.1 L566.1,504.4 L567.5,500.5 L566.2,484.5 L560.4,451.5 L558.0,449.6 L547.5,448.3 L540.5,444.7 L533.5,437.0 L531.0,432.0 L529.7,427.0 L529.5,423.0 L530.5,417.0 L534.6,408.0 L540.0,402.4 L543.5,400.2 L549.4,398.0 L550.9,396.0 L549.7,384.5 L546.5,367.5 L544.5,365.3 L538.5,365.2 L533.5,364.0 L525.0,358.8 L521.9,355.5 L519.1,351.0 L516.4,341.5 L516.2,337.5 L517.0,333.0 L518.5,328.5 L521.2,323.5 L528.0,316.6 L536.4,312.8 L538.0,309.5 L536.2,295.0 L533.2,281.1 L531.0,279.6 L521.5,278.7 L513.5,274.7 L510.2,271.5 L507.4,267.5 L504.2,258.5 L504.6,249.0 L506.0,244.0 L508.1,240.0 L514.0,233.9 L517.5,231.6 L523.5,229.5 L525.1,227.5 L524.7,220.0 L521.5,201.0 L520.7,199.1 L519.4,198.1 L509.0,197.5 L504.5,195.9 L500.0,193.0 L496.7,190.0 L493.5,185.5 L491.7,181.5 L490.3,175.5 L490.4,171.0 L491.7,164.5 L495.5,157.5 L498.5,154.3 L502.5,151.5 L511.3,148.1 L512.9,145.5 L511.8,134.0 L508.7,119.1 L506.5,117.6 L496.0,116.2 L490.0,113.1 L486.0,109.5 L482.0,104.5 L479.8,99.5 L478.7,95.0 L479.0,84.5 L480.5,80.0 L483.2,75.0 L488.5,69.5 L493.0,66.6 L499.4,64.2 L500.6,62.0 L495.5,35.0 L493.2,26.0Z M452.7,72.5 L454.2,75.0 L502.7,415.0 L509.0,462.0 L508.4,464.8 L506.0,466.4 L321.5,495.7 L141.0,523.7 L136.7,523.3 L135.1,521.0 L96.2,248.0 L79.9,139.5 L80.5,137.1 L82.5,135.7 L363.0,86.8 L450.5,71.9Z"/><path fill="#611E41" fill-rule="evenodd" d="M335.0,266.1 L325.0,264.0 L317.0,264.2 L310.5,265.8 L305.5,268.0 L301.0,271.0 L296.7,275.0 L292.6,280.5 L290.5,281.6 L288.9,280.9 L281.5,272.7 L275.0,268.4 L265.5,265.2 L259.5,264.5 L254.0,264.8 L245.5,267.0 L238.5,270.9 L232.9,276.5 L228.5,284.0 L225.7,293.5 L225.8,306.0 L228.6,317.0 L235.3,329.5 L250.5,348.0 L262.0,358.6 L278.5,371.6 L289.0,378.1 L292.0,378.5 L295.5,376.7 L305.5,369.4 L317.0,359.5 L336.7,339.0 L345.8,327.0 L351.0,318.0 L354.0,309.5 L355.4,300.0 L354.8,292.0 L353.6,287.0 L350.0,279.0 L346.8,274.5 L341.0,269.3Z M452.7,72.2 L450.5,71.8 L362.5,86.8 L82.5,135.5 L80.5,136.8 L79.8,140.0 L96.2,248.5 L135.1,521.5 L136.3,523.3 L138.0,524.0 L217.0,512.2 L506.0,466.5 L508.5,465.2 L509.2,462.5 L455.7,84.0 L454.2,74.5Z M285.0,127.0 L289.5,127.0 L305.0,133.9 L318.0,140.5 L331.5,148.9 L339.0,154.8 L346.2,162.0 L350.9,168.5 L354.0,174.5 L356.5,182.0 L358.0,192.0 L356.5,203.5 L353.4,213.0 L350.6,219.0 L335.1,243.0 L334.6,245.4 L335.6,246.8 L337.5,247.1 L340.0,245.8 L357.5,227.8 L365.5,221.0 L371.5,217.0 L377.5,214.0 L385.5,211.5 L398.0,210.5 L405.0,211.5 L413.5,214.1 L423.5,219.0 L431.0,224.0 L441.0,232.5 L447.7,239.5 L458.6,253.5 L461.1,258.0 L460.7,265.5 L458.0,282.0 L451.9,302.5 L447.1,313.0 L439.8,324.0 L433.0,330.7 L427.0,335.0 L419.0,338.9 L412.0,341.0 L400.5,342.5 L392.0,341.7 L367.5,336.7 L365.5,336.7 L364.0,337.8 L364.2,339.2 L365.5,340.6 L390.5,353.0 L398.0,358.0 L405.0,364.0 L413.5,375.0 L417.0,382.5 L418.9,389.0 L420.0,396.5 L419.7,407.0 L415.3,423.5 L411.6,432.0 L402.7,447.0 L394.9,457.5 L390.5,460.4 L372.5,463.1 L353.5,464.0 L337.5,461.9 L330.0,459.5 L322.0,455.5 L317.0,451.8 L312.0,447.0 L304.7,437.0 L299.0,422.0 L295.5,402.5 L293.5,400.2 L292.1,400.8 L291.3,402.5 L289.8,415.5 L287.2,427.0 L282.6,437.5 L278.5,444.0 L271.5,451.3 L263.5,456.6 L254.0,460.8 L243.0,463.2 L235.0,464.0 L217.5,463.5 L199.0,461.2 L192.0,459.4 L186.0,453.0 L177.1,440.0 L170.0,426.0 L166.5,416.5 L164.2,407.0 L163.5,400.0 L163.8,394.5 L166.3,383.5 L172.2,371.5 L181.5,361.0 L188.5,355.4 L197.5,350.3 L217.0,341.1 L219.0,339.3 L219.1,337.8 L217.9,336.8 L215.5,336.7 L194.0,341.3 L181.0,342.5 L172.5,341.5 L166.5,339.8 L160.0,337.1 L152.0,332.0 L145.0,325.5 L140.9,320.5 L135.5,312.0 L131.5,303.5 L127.8,294.0 L123.0,277.0 L119.8,261.0 L120.2,257.0 L123.9,251.0 L132.8,239.5 L141.6,230.2 L150.5,222.5 L159.0,217.1 L168.5,213.3 L176.5,211.3 L183.5,210.5 L197.0,212.7 L206.5,217.0 L213.0,221.4 L220.0,227.5 L238.0,246.0 L240.5,247.5 L242.2,247.3 L243.1,245.5 L242.6,243.5 L227.5,220.5 L221.8,207.5 L219.0,194.5 L219.3,186.5 L221.2,178.5 L224.1,171.5 L229.0,164.0 L240.0,153.0 L261.0,139.0Z"/></svg>';

  var base = "", cur = "", panel = null;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function href(h) { return base + h; }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- text size ---------- */
  var SIZES = { small: "100%", medium: "112.5%", large: "128%" };
  function applyTextSize() {
    var s = LW.get("textSize") || "medium";
    document.documentElement.style.fontSize = SIZES[s] || SIZES.medium;
  }
  function applyTheme() {
    var t = LW.get("theme") || "light";
    if (t === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  /* ---------- player pill + panel ---------- */
  function closePanel() {
    if (panel) { panel.remove(); panel = null; }
    document.removeEventListener("keydown", onEsc);
  }
  function onEsc(e) { if (e.key === "Escape") closePanel(); }

  function openPlayerPanel(anchor) {
    if (panel) { closePanel(); return; }
    panel = el("div", "lw-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Players");
    render();
    anchor.parentNode.appendChild(panel);
    document.addEventListener("keydown", onEsc);

    function render() {
      panel.innerHTML = "";
      var head = el("div", "lw-panel-head", "<span>Who is playing?</span>");
      var x = el("button", "lw-panel-x", "\u2715");
      x.setAttribute("aria-label", "Close");
      x.onclick = closePanel;
      head.appendChild(x);
      panel.appendChild(head);

      var list = el("div", "lw-plist");
      LW.players().forEach(function (p) {
        var on = p.id === LW.activeId();
        var row = el("div", "lw-prow" + (on ? " on" : ""));
        var pick = el("button", "lw-ppick",
          '<span class="av" style="background:' + LW.AVATARS[p.avatar].c + ';color:#fff;font-size:.8rem;font-weight:700;width:28px;height:28px;min-width:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;line-height:1">' + esc((p.name||'?').charAt(0).toUpperCase()) + '</span>' +
          '<span class="nm">' + esc(p.name) + '</span>' +
          '<span class="ct">' + (LW.allStampCount ? LW.allStampCount(p.id) : LW.earnedCount(p.id)) + ' stamps</span>');
        pick.onclick = function () { LW.setActive(p.id); closePanel(); location.reload(); };
        row.appendChild(pick);

        var ed = el("button", "lw-pmini", "Rename");
        ed.onclick = function () {
          var inp = el("input", "lw-prename");
          inp.value = p.name; inp.maxLength = 18;
          row.replaceChild(inp, pick);
          inp.focus(); inp.select();
          function commit() { LW.renamePlayer(p.id, inp.value); render(); }
          inp.onblur = commit;
          inp.onkeydown = function (e) { if (e.key === "Enter") commit(); if (e.key === "Escape") render(); };
        };
        row.appendChild(ed);

        if (LW.players().length > 1) {
          var rm = el("button", "lw-pmini danger", "Remove");
          var armed = false;
          rm.onclick = function () {
            if (armed) { LW.removePlayer(p.id); render(); return; }
            armed = true; rm.textContent = "Sure?";
            setTimeout(function () { armed = false; if (rm.isConnected) rm.textContent = "Remove"; }, 2500);
          };
          row.appendChild(rm);
        }
        list.appendChild(row);
      });
      panel.appendChild(list);

      if (LW.players().length < 6) {
        var add = el("button", "lw-padd", "+ Add a player");
        add.onclick = function () { LW.addPlayer(); closePanel(); location.reload(); };
        panel.appendChild(add);
      }
      var note = el("p", "lw-pnote", "Everyone here shares this device. Progress is kept separately for each name.");
      panel.appendChild(note);
    }
  }

  function openSettingsPanel(anchor) {
    if (panel) { closePanel(); return; }
    panel = el("div", "lw-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Settings");
    var head = el("div", "lw-panel-head", "<span>Settings</span>");
    var x = el("button", "lw-panel-x", "\u2715");
    x.setAttribute("aria-label", "Close");
    x.onclick = closePanel;
    head.appendChild(x);
    panel.appendChild(head);

    /* How I learn best: three switches that follow this player everywhere */
    if (typeof LWModes !== "undefined") {
      var lh = el("div", "lw-lhead", '<b>How I learn best</b><span>Turn on any that help. You can mix them.</span>');
      panel.appendChild(lh);
      LWModes.KEYS.forEach(function (k) {
        var info = LWModes.INFO[k];
        var row = el("div", "lw-srow lw-lrow", '<span class="lw-ltext"><span class="lw-slabel">' + info.t + '</span><span class="lw-ldesc">' + info.d + '</span></span>');
        var b = el("button", "lw-toggle");
        b.type = "button";
        b.setAttribute("aria-label", info.t);
        function paint() { var on = LWModes.on(k); b.textContent = on ? "On" : "Off"; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
        b.onclick = function () { LWModes.set(k, !LWModes.on(k)); paint(); };
        paint();
        row.appendChild(b);
        panel.appendChild(row);
      });
      panel.appendChild(el("div", "lw-lsep"));
    }

    var sRow = el("div", "lw-srow", '<span class="lw-slabel">Sound</span>');
    var sBtn = el("button", "lw-toggle");
    function paintSound() {
      var on = LW.get("sound");
      sBtn.textContent = on ? "On" : "Off";
      sBtn.classList.toggle("on", !!on);
      sBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    sBtn.onclick = function () { LW.set("sound", !LW.get("sound")); paintSound(); };
    paintSound();
    sRow.appendChild(sBtn);
    panel.appendChild(sRow);

    var mRow = el("div", "lw-srow", '<span class="lw-slabel">Theme</span>');
    var seg2 = el("div", "lw-seg");
    [["light", "Light"], ["dark", "Dark"]].forEach(function (pair) {
      var b = el("button", "lw-toggle", pair[1]);
      b.setAttribute("aria-pressed", (LW.get("theme") || "light") === pair[0] ? "true" : "false");
      b.classList.toggle("on", (LW.get("theme") || "light") === pair[0]);
      b.onclick = function () {
        LW.set("theme", pair[0]); applyTheme();
        seg2.querySelectorAll(".lw-toggle").forEach(function (o) { o.classList.remove("on"); o.setAttribute("aria-pressed","false"); });
        b.classList.add("on"); b.setAttribute("aria-pressed","true");
      };
      seg2.appendChild(b);
    });
    mRow.appendChild(seg2);
    panel.appendChild(mRow);

    var tRow = el("div", "lw-srow", '<span class="lw-slabel">Text size</span>');
    var seg = el("div", "lw-seg");
    [["small", "A"], ["medium", "A"], ["large", "A"]].forEach(function (pair, i) {
      var b = el("button", "lw-sz s" + (i + 1), pair[1]);
      b.setAttribute("aria-label", pair[0] + " text");
      b.classList.toggle("on", LW.get("textSize") === pair[0]);
      b.onclick = function () {
        LW.set("textSize", pair[0]); applyTextSize();
        seg.querySelectorAll(".lw-sz").forEach(function (o) { o.classList.remove("on"); });
        b.classList.add("on");
      };
      seg.appendChild(b);
    });
    tRow.appendChild(seg);
    panel.appendChild(tRow);

    var note = el("p", "lw-pnote", "These settings belong to the player who is currently picked.");
    panel.appendChild(note);

    anchor.parentNode.appendChild(panel);
    document.addEventListener("keydown", onEsc);
  }

  /* ---------- shared masthead header (same markup every page uses) ---------- */
  function buildHeader() {
    var header = el("header", "topbar lw-mounted");

    var top = el("div", "tb-top");
    var brand = el("a", "tb-brand");
    brand.href = href(document.documentElement.lang === "es" ? "es/index.html" : "index.html");
    brand.innerHTML = MARK + '<span class="tb-name"><span class="tb-nm">Luther\'s World</span><span class="tb-tag">Walk the story. Learn the faith.</span></span>';
    top.appendChild(brand);

    var side = el("div", "tb-side");
    var p = LW.active();
    var unnamed = /^Player \d+$/.test(p.name || "");
    var pill = el("button", "lw-toppill" + (unnamed ? " lw-toppill-new" : ""),
      '<span class="av" style="background:' + LW.AVATARS[p.avatar].c + ';color:#fff;font-size:.8rem;font-weight:700;width:28px;height:28px;min-width:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;line-height:1">' + (unnamed ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>' : esc((p.name||'?').charAt(0).toUpperCase())) + '</span>' + '<span>' + (unnamed ? '<span class="lw-add-long">Add your name</span><span class="lw-add-short">Add name</span>' : esc(p.name)) + '</span>');
    if (unnamed) pill.setAttribute("aria-label", "Add your name");
    pill.onclick = function (e) { e.stopPropagation(); openPlayerPanel(pill); };
    side.appendChild(pill);
    /* Language switch: always in the header, so a learner can go to
       Spanish and back from any page. It opens the same page in the other
       language when there is one (the page's hreflang link), otherwise that
       language's home page, and remembers the choice for Learn the Faith. */
    var lang = (typeof LW_LANG !== "undefined" && LW_LANG === "es") ? "es" : "en";
    var to = lang === "es" ? "en" : "es";
    var twin = document.querySelector('link[rel="alternate"][hreflang="' + to + '"]');
    var sw = el("a", "lw-toplang", '<span class="lw-lang-long">' + (to === "es" ? "Español" : "English") + '</span><span class="lw-lang-short" aria-hidden="true">' + (to === "es" ? "ES" : "EN") + '</span>');
    try { sw.href = twin ? new URL(twin.href).pathname : href(to === "es" ? "es/index.html" : "index.html"); }
    catch (e) { sw.href = href(to === "es" ? "es/index.html" : "index.html"); }
    sw.setAttribute("lang", to);
    sw.setAttribute("hreflang", to);
    sw.setAttribute("data-no-tr", "");
    sw.setAttribute("aria-label", to === "es" ? "Ver en español" : "View in English");
    sw.onclick = function () { try { localStorage.setItem("lw-lang", to); } catch (e) {} };
    side.appendChild(sw);
    var set = el("button", "lw-topset", '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>');
    set.setAttribute("aria-label", "Settings");
    set.onclick = function (e) { e.stopPropagation(); openSettingsPanel(set); };
    side.appendChild(set);
    top.appendChild(side);


    header.appendChild(top);

    var nav = el("nav", "tb-nav");
    nav.setAttribute("aria-label", "Main navigation");
    NAV.forEach(function (item) {
      var a = el("a", "tb-link" + (item.id === cur ? " active" : ""));
      a.href = href(item.href);
      a.textContent = item.label;
      if (item.id === cur) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
    header.appendChild(nav);

    return header;
  }

  /* Collapsed sections open for printing, and a link to something
     inside a collapsed section opens it. */
  function openAllDetails() { document.querySelectorAll("details").forEach(function (d) { d.open = true; }); }
  function openForHash() {
    if (!location.hash) return;
    var t = null; try { t = document.querySelector(location.hash); } catch (e) {}
    if (!t) return;
    var d = t.tagName === "DETAILS" ? t : t.closest("details");
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest("details"); }
    var inner = t.querySelector && t.querySelector("details"); if (inner) inner.open = true;
  }
  window.addEventListener("beforeprint", openAllDetails);
  window.addEventListener("hashchange", openForHash);
  document.addEventListener("DOMContentLoaded", openForHash);

  /* Register the service worker so the site keeps working without a signal.
     Only on https (or localhost), only once, and never on a Vercel preview URL,
     so a preview you are checking never installs itself. */
  function offlineReady() {
    try {
      if (!("serviceWorker" in navigator)) return;
      var h = location.hostname;
      if (h.indexOf("vercel.app") > -1 && h !== "luthersworld.vercel.app") return;
      var base = (typeof LW_BASE !== "undefined" ? LW_BASE : "") || "";
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    } catch (e) {}
  }
  function leaderNote(header) {
    try {
      var note = new URLSearchParams(location.search).get("note");
      if (!note) return;
      note = String(note).slice(0, 120);
      var es = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
      var box = document.createElement("div");
      box.className = "lw-note-banner";
      box.setAttribute("role", "note");
      box.innerHTML = '<span class="lw-note-k">A note from whoever sent you this link</span><span class="lw-note-t">' + es(note) + '</span>';
      if (header && header.parentNode) header.parentNode.insertBefore(box, header.nextSibling);
    } catch (e) {}
  }
  return {
    /* ?note=... travels inside a link a leader or parent sent (see assign.html).
       It is shown once, under the header, as plain text. Nothing is saved. */
    leaderNote: function () {},
    mount: function (opts) {
      if (document.querySelector("header.lw-mounted")) return;
      opts = opts || {};
      cur = (typeof lwNavCurrent === "function" ? lwNavCurrent() : "") || opts.page || "";
      base = opts.base || "";
      applyTextSize();
      applyTheme();

      /* Runs at the very top of <body>, before the page content is
         parsed, so the header is part of the first paint and nothing
         below it moves. Pages that still call mount() at the bottom
         get the same result, just later. */
      var main = document.querySelector("main");
      var header = buildHeader();
      if (main) {
        main.classList.add("lw-main");
        main.parentNode.insertBefore(header, main);
      } else {
        document.body.insertBefore(header, document.body.firstChild);
        document.addEventListener("DOMContentLoaded", function () {
          var m = document.querySelector("main"); if (m) m.classList.add("lw-main");
        });
      }
      document.body.classList.add("lw-shelled");
      leaderNote(header);
      offlineReady();

      document.addEventListener("click", function (e) {
        if (panel && !panel.contains(e.target)) closePanel();
      });
    },
    closePanel: closePanel
  };
})();
