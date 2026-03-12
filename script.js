document.documentElement.className = 'js';
  
/* JSON-LD schema (SEO metadata, non-functional here):
{"@context":"https://schema.org","@type":"Organization","@id":"https://axe.bensmida.com/#","name":"","url":"https://axe.bensmida.com","logo":{"@type":"ImageObject","@id":"https://axe.bensmida.com/#logo","inLanguage":"en-US"},"description":"Axe Finance","sameAs":["https://x.com/"]}
*/

    let jqueryParams = [], jQuery = function (r) { return jqueryParams = [...jqueryParams, r], jQuery }, $ = function (r) { return jqueryParams = [...jqueryParams, r], $ }; window.jQuery = jQuery, window.$ = jQuery; let customHeadScripts = !1; jQuery.fn = jQuery.prototype = {}, $.fn = jQuery.prototype = {}, jQuery.noConflict = function (r) { if (window.jQuery) return jQuery = window.jQuery, $ = window.jQuery, customHeadScripts = !0, jQuery.noConflict }, jQuery.ready = function (r) { jqueryParams = [...jqueryParams, r] }, $.ready = function (r) { jqueryParams = [...jqueryParams, r] }, jQuery.load = function (r) { jqueryParams = [...jqueryParams, r] }, $.load = function (r) { jqueryParams = [...jqueryParams, r] }, jQuery.fn.ready = function (r) { jqueryParams = [...jqueryParams, r] }, $.fn.ready = function (r) { jqueryParams = [...jqueryParams, r] };
/* JSON-LD schema (SEO metadata, non-functional here):
{"@context":"https://schema.org","@graph":[...]}
*/

                      (function () {
                        'use strict';

                        /* ── MEGA MENU (position:fixed, lives in body) ── */
                        var solBtn = document.getElementById('axfSolBtn');
                        var solItem = document.getElementById('axfSolItem');
                        var mega = document.getElementById('axfMega');
                        var bridge = document.getElementById('axfBridge');
                        if (!solBtn || !mega) return;

                        var megaOpen = false;
                        var closeTimer = null;
                        var CLOSE_DELAY = 180;

                        function positionMega() {
                          var r = solBtn.getBoundingClientRect();
                          var mw = 820;
                          var left = r.left + r.width / 2 - mw / 2;
                          if (left < 8) left = 8;
                          if (left + mw > window.innerWidth - 8) left = window.innerWidth - mw - 8;
                          var top = r.bottom + 6;
                          mega.style.top = top + 'px';
                          mega.style.left = left + 'px';
                          /* Bridge fills gap between button and mega */
                          bridge.style.top = r.bottom + 'px';
                          bridge.style.left = left + 'px';
                          bridge.style.width = mw + 'px';
                          bridge.style.height = '10px';
                        }

                        function showMega() {
                          clearTimeout(closeTimer);
                          if (megaOpen) return;
                          megaOpen = true;
                          positionMega();
                          mega.classList.add('axf-mega-visible');
                          solItem.classList.add('axf-active');
                          solBtn.setAttribute('aria-expanded', 'true');
                          bridge.style.display = 'block';
                          bridge.style.pointerEvents = 'auto';
                        }

                        function scheduledClose() {
                          closeTimer = setTimeout(function () {
                            megaOpen = false;
                            mega.classList.remove('axf-mega-visible');
                            solItem.classList.remove('axf-active');
                            solBtn.setAttribute('aria-expanded', 'false');
                            bridge.style.display = 'none';
                          }, CLOSE_DELAY);
                        }

                        function keepOpen() { clearTimeout(closeTimer); }

                        /* Hover on Solutions button */
                        solBtn.addEventListener('mouseenter', showMega);
                        solBtn.addEventListener('mouseleave', scheduledClose);

                        /* Hover on bridge (invisible gap filler) */
                        bridge.addEventListener('mouseenter', keepOpen);
                        bridge.addEventListener('mouseleave', scheduledClose);

                        /* Hover on mega menu itself */
                        mega.addEventListener('mouseenter', keepOpen);
                        mega.addEventListener('mouseleave', scheduledClose);

                        /* Click fallback */
                        solBtn.addEventListener('click', function (e) {
                          e.preventDefault();
                          e.stopPropagation();
                          megaOpen ? scheduledClose() : showMega();
                        });

                        /* Reposition on scroll (header might be sticky via DIVI) */
                        window.addEventListener('scroll', function () { if (megaOpen) positionMega(); }, { passive: true });
                        window.addEventListener('resize', function () { if (megaOpen) positionMega(); });

                        /* Close on outside click */
                        document.addEventListener('click', function (e) {
                          if (megaOpen && !mega.contains(e.target) && !solItem.contains(e.target)) {
                            megaOpen = false;
                            mega.classList.remove('axf-mega-visible');
                            solItem.classList.remove('axf-active');
                            solBtn.setAttribute('aria-expanded', 'false');
                            bridge.style.display = 'none';
                          }
                        });

                        /* Close on Escape */
                        document.addEventListener('keydown', function (e) {
                          if (e.key === 'Escape' && megaOpen) {
                            megaOpen = false;
                            mega.classList.remove('axf-mega-visible');
                            solItem.classList.remove('axf-active');
                            solBtn.setAttribute('aria-expanded', 'false');
                            bridge.style.display = 'none';
                          }
                        });

                        /* Tab switching */
                        var tabs = mega.querySelectorAll('.axf-mega-tab');
                        var panels = { seg: document.getElementById('axfPanelSeg'), uc: document.getElementById('axfPanelUc') };
                        tabs.forEach(function (tab) {
                          function sw() {
                            tabs.forEach(function (t) { t.classList.remove('axf-tab-active'); t.setAttribute('aria-selected', 'false') });
                            tab.classList.add('axf-tab-active'); tab.setAttribute('aria-selected', 'true');
                            var p = tab.getAttribute('data-panel');
                            Object.keys(panels).forEach(function (k) { panels[k].classList.toggle('axf-panel-active', k === p); });
                          }
                          tab.addEventListener('mouseenter', sw);
                          tab.addEventListener('click', sw);
                        });

                        /* ── MOBILE MENU ── */
                        var ham = document.getElementById('axfHamburger');
                        var ov = document.getElementById('axfMobileOv');
                        var mobClose = document.getElementById('axfMobClose');

                        function openMobile() {
                          ov.style.display = 'block';
                          document.body.style.overflow = 'hidden';
                          ham.classList.add('axf-open');
                          ham.setAttribute('aria-expanded', 'true');
                        }
                        function closeMobile() {
                          ov.style.display = 'none';
                          document.body.style.overflow = '';
                          ham.classList.remove('axf-open');
                          ham.setAttribute('aria-expanded', 'false');
                        }

                        ham.addEventListener('click', function () { ov.style.display === 'block' ? closeMobile() : openMobile(); });
                        mobClose.addEventListener('click', closeMobile);

                        /* Close on any link click */
                        ov.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMobile); });

                        /* Solutions accordion */
                        var mobSol = document.getElementById('axfMobSol');
                        var mobSolSub = document.getElementById('axfMobSolSub');
                        var mobSolChev = document.getElementById('axfMobSolChev');
                        var mobSolOpen = false;

                        mobSol.addEventListener('click', function () {
                          mobSolOpen = !mobSolOpen;
                          mobSolSub.style.maxHeight = mobSolOpen ? '1400px' : '0';
                          mobSolChev.style.transform = mobSolOpen ? 'rotate(180deg)' : 'rotate(0)';
                        });

                      })();
                    

                              (function () {
                                'use strict';

                                /* ═══════════════════════════════════════════
                                   WP REST API INTEGRATION
                                   ═══════════════════════════════════════════ */

                                // Category slug → WP REST API taxonomy term
                                // "News & Blogs" = topics/news-blog (news-blog)
                                // "News & Blog" = topics/resources/news-blogs (news-blogs)  
                                // "News" = topics/resources/news-blogs/news (news)
                                // We'll discover these dynamically via the API

                                var SITE = window.location.origin;
                                var PER_PAGE = 9;
                                var currentPage = 1;
                                var currentFilter = 'all';
                                var allCats = [];
                                var catMap = {}; // slug -> {id, name, count}
                                var totalPages = 1;
                                var isLoading = false;

                                var grid = document.getElementById('nbGrid');
                                var filtersBar = document.getElementById('nbFilters');
                                var loadmoreWrap = document.getElementById('nbLoadmoreWrap');
                                var loadmoreBtn = document.getElementById('nbLoadmore');

                                // Target category slugs we care about
                                var targetSlugs = ['news-blog', 'news-blogs', 'news'];

                                // Step 1: Fetch categories
                                function fetchCategories() {
                                  // WP uses "categories" for default taxonomy.
                                  // Axe Finance uses a custom taxonomy "topics" — try both
                                  return Promise.all([
                                    fetch(SITE + '/wp-json/wp/v2/categories?per_page=100&_fields=id,name,slug,count').then(function (r) { return r.ok ? r.json() : [] }).catch(function () { return [] }),
                                    fetch(SITE + '/wp-json/wp/v2/topics?per_page=100&_fields=id,name,slug,count').then(function (r) { return r.ok ? r.json() : [] }).catch(function () { return [] })
                                  ]).then(function (results) {
                                    var cats = results[0].concat(results[1]);
                                    // Deduplicate by id
                                    var seen = {};
                                    cats.forEach(function (c) {
                                      if (!seen[c.id]) {
                                        seen[c.id] = true;
                                        allCats.push(c);
                                        catMap[c.slug] = c;
                                        // Also map by id for reverse lookup
                                        catMap['id_' + c.id] = c;
                                      }
                                    });
                                    buildFilters();
                                  });
                                }

                                // Step 2: Build filter buttons
                                function buildFilters() {
                                  // "All" button
                                  var allBtn = document.createElement('button');
                                  allBtn.className = 'nb-fbtn nb-factive';
                                  allBtn.setAttribute('data-filter', 'all');
                                  allBtn.textContent = 'All';
                                  filtersBar.appendChild(allBtn);

                                  // For each target category that exists, add a button
                                  targetSlugs.forEach(function (slug) {
                                    if (catMap[slug]) {
                                      var cat = catMap[slug];
                                      var btn = document.createElement('button');
                                      btn.className = 'nb-fbtn';
                                      btn.setAttribute('data-filter', cat.id);
                                      btn.innerHTML = cat.name + '<span class="nb-fcount">' + cat.count + '</span>';
                                      filtersBar.appendChild(btn);
                                    }
                                  });

                                  // Also add any other categories that have posts and aren't in our target list
                                  allCats.forEach(function (c) {
                                    if (targetSlugs.indexOf(c.slug) === -1 && c.count > 0 && c.slug !== 'uncategorized') {
                                      var btn = document.createElement('button');
                                      btn.className = 'nb-fbtn';
                                      btn.setAttribute('data-filter', c.id);
                                      btn.innerHTML = c.name + '<span class="nb-fcount">' + c.count + '</span>';
                                      filtersBar.appendChild(btn);
                                    }
                                  });

                                  // Bind click events
                                  filtersBar.querySelectorAll('.nb-fbtn').forEach(function (btn) {
                                    btn.addEventListener('click', function () {
                                      filtersBar.querySelectorAll('.nb-fbtn').forEach(function (b) { b.classList.remove('nb-factive') });
                                      btn.classList.add('nb-factive');
                                      currentFilter = btn.getAttribute('data-filter');
                                      currentPage = 1;
                                      grid.innerHTML = '<div class="nb-loading">Loading posts...</div>';
                                      fetchPosts();
                                    });
                                  });

                                  // Initial load
                                  fetchPosts();
                                }

                                // Step 3: Fetch posts
                                function fetchPosts(append) {
                                  if (isLoading) return;
                                  isLoading = true;
                                  if (!append) loadmoreWrap.style.display = 'none';
                                  if (loadmoreBtn) loadmoreBtn.classList.add('nb-spin');

                                  var url = SITE + '/wp-json/wp/v2/posts?per_page=' + PER_PAGE + '&page=' + currentPage + '&_embed&_fields=id,title,excerpt,link,date,_embedded,categories,topics';

                                  // If filtering by a category
                                  if (currentFilter !== 'all') {
                                    // Try both taxonomies
                                    url += '&categories=' + currentFilter + '&topics=' + currentFilter;
                                  }

                                  fetch(url).then(function (r) {
                                    totalPages = parseInt(r.headers.get('X-WP-TotalPages')) || 1;
                                    return r.json();
                                  }).then(function (posts) {
                                    if (!append) grid.innerHTML = '';

                                    if (posts.length === 0 && !append) {
                                      grid.innerHTML = '<div class="nb-empty" style="grid-column:1/-1"><div class="nb-empty-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 15s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg></div><h4>No posts found</h4><p>Try selecting a different category filter.</p></div>';
                                      loadmoreWrap.style.display = 'none';
                                    } else {
                                      posts.forEach(function (post) { renderCard(post); });
                                      loadmoreWrap.style.display = currentPage < totalPages ? 'block' : 'none';
                                    }

                                    isLoading = false;
                                    if (loadmoreBtn) loadmoreBtn.classList.remove('nb-spin');
                                  }).catch(function () {
                                    // Fallback: if REST API fails, show a message
                                    if (!append) grid.innerHTML = '<div class="nb-empty" style="grid-column:1/-1"><div class="nb-empty-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg></div><h4>Unable to load posts</h4><p>The WordPress REST API may not be available. Posts will display once the site is live.</p></div>';
                                    isLoading = false;
                                    if (loadmoreBtn) loadmoreBtn.classList.remove('nb-spin');
                                  });
                                }

                                // Step 4: Render a card
                                function renderCard(post) {
                                  var title = post.title && post.title.rendered ? post.title.rendered : 'Untitled';
                                  var excerpt = post.excerpt && post.excerpt.rendered ? post.excerpt.rendered.replace(/<[^>]+>/g, '').substring(0, 160) + '...' : '';
                                  var link = post.link || '#';
                                  var date = post.date ? new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';

                                  // Featured image
                                  var imgSrc = '';
                                  try {
                                    imgSrc = post._embedded['wp:featuredmedia'][0].source_url;
                                  } catch (e) { imgSrc = ''; }

                                  // Categories
                                  var catHtml = '';
                                  var postCats = post.categories || post.topics || [];
                                  if (Array.isArray(postCats)) {
                                    postCats.forEach(function (cid) {
                                      var c = catMap['id_' + cid];
                                      if (c) catHtml += '<span class="nb-cat-tag">' + c.name + '</span>';
                                    });
                                  }
                                  // Also check embedded terms
                                  if (!catHtml && post._embedded && post._embedded['wp:term']) {
                                    post._embedded['wp:term'].forEach(function (termGroup) {
                                      termGroup.forEach(function (term) {
                                        catHtml += '<span class="nb-cat-tag">' + term.name + '</span>';
                                      });
                                    });
                                  }

                                  var card = document.createElement('div');
                                  card.className = 'nb-card';
                                  card.onclick = function () { window.location.href = link; };
                                  card.innerHTML = (imgSrc ? '<div class="nb-card-img"><img decoding="async" src="' + imgSrc + '" alt="' + title.replace(/"/g, '&quot;') + '" loading="lazy"></div>' : '') +
                                    '<div class="nb-card-body">' +
                                    (catHtml ? '<div class="nb-card-cats">' + catHtml + '</div>' : '') +
                                    '<h3>' + title + '</h3>' +
                                    '<p class="nb-card-excerpt">' + excerpt + '</p>' +
                                    '<div class="nb-card-meta">' +
                                    '<span class="nb-card-date">' + date + '</span>' +
                                    '<a href="' + link + '" class="nb-card-readmore">Read More <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
                                    '</div>' +
                                    '</div>';

                                  grid.appendChild(card);
                                }

                                // Load More
                                loadmoreBtn.addEventListener('click', function () {
                                  currentPage++;
                                  fetchPosts(true);
                                });

                                // Init
                                fetchCategories();

                              })();
                            

/* JSON-LD schema (SEO metadata, non-functional here):
{
  "@context": "https://schema.org/",
  "@type": "SoftwareApplication",
  "applicationCategory": "BusinessApplication",
  "name": "Axe Credit Portal",
  "image": "https://sourceforge.net/s/axe-credit-portal/icon",
  "description": "SourceForge Software Rating",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "bestRating": "5",
    "ratingCount": "3"
  }
}
*/


                        (function () { var sc = document.createElement('script'); sc.async = true; sc.src = 'https://b.sf-syn.com/badge_js?sf_id=2987181&variant_id=sf'; var p = document.getElementsByTagName('script')[0]; p.parentNode.insertBefore(sc, p); })();
                        (function () { var sc = document.createElement('script'); sc.async = true; sc.src = 'https://b.sf-syn.com/badge_js?sf_id=2987181&variant_id=sd'; var p = document.getElementsByTagName('script')[0]; p.parentNode.insertBefore(sc, p); })();
                        (function () { var sc = document.createElement('script'); sc.async = true; sc.src = 'https://b.sf-syn.com/badge_js?sf_id=2987181&variant_id=tbs'; var p = document.getElementsByTagName('script')[0]; p.parentNode.insertBefore(sc, p); })();
                      

                      (function () {
                        'use strict';
                        var footer = document.getElementById('axf-footer');
                        if (!footer) return;

                        /* ── Solutions accordions ── */
                        footer.querySelectorAll('.axf-ft-acc-btn').forEach(function (btn) {
                          btn.addEventListener('click', function () {
                            var target = document.getElementById(btn.getAttribute('data-target'));
                            var isOpen = btn.classList.contains('axf-ft-acc-open');

                            /* Close all sibling accordions in same column */
                            var col = btn.closest('.axf-ft-col');
                            if (col) {
                              col.querySelectorAll('.axf-ft-acc-btn').forEach(function (b) {
                                b.classList.remove('axf-ft-acc-open');
                              });
                              col.querySelectorAll('.axf-ft-acc-panel').forEach(function (p) {
                                p.classList.remove('axf-ft-acc-panel-open');
                              });
                            }

                            if (!isOpen) {
                              btn.classList.add('axf-ft-acc-open');
                              target.classList.add('axf-ft-acc-panel-open');
                            }
                          });
                        });

                        /* ── Company sub-accordion ── */
                        footer.querySelectorAll('.axf-ft-link-acc').forEach(function (btn) {
                          btn.addEventListener('click', function () {
                            var target = document.getElementById(btn.getAttribute('data-target'));
                            var isOpen = btn.classList.contains('axf-ft-acc-open');
                            btn.classList.toggle('axf-ft-acc-open', !isOpen);
                            target.classList.toggle('axf-ft-comp-sub-open', !isOpen);
                          });
                        });

                      })();
                    

/* Prefetch config (non-functional outside WordPress):
{"prefetch":[...]}
*/


    /* <![CDATA[ */
    jqueryParams.length && $.each(jqueryParams, function (e, r) { if ("function" == typeof r) { var n = String(r); n.replace("$", "jQuery"); var a = new Function("return " + n)(); $(document).ready(a) } });
    //# sourceURL=jquery-js-after
    /* ]]> */
  

    /* <![CDATA[ */
    var DIVI = { "item_count": "%d Item", "items_count": "%d Items" };
    //# sourceURL=divi-custom-script-js-extra
    /* ]]> */
  

    /* <![CDATA[ */
    var et_pb_custom = { "ajaxurl": "https://axe.bensmida.com/wp-admin/admin-ajax.php", "images_uri": "https://axe.bensmida.com/wp-content/themes/Divi/images", "builder_images_uri": "https://axe.bensmida.com/wp-content/themes/Divi/includes/builder-5/images", "et_frontend_nonce": "c04a4a1954", "subscription_failed": "Please, check the fields below to make sure you entered the correct information.", "et_ab_log_nonce": "446125a45e", "fill_message": "Please, fill in the following fields:", "contact_error_message": "Please, fix the following errors:", "invalid": "Invalid email", "captcha": "Captcha", "prev": "Prev", "previous": "Previous", "next": "Next", "wrong_captcha": "You entered the wrong number in captcha.", "wrong_checkbox": "Checkbox", "ignore_waypoints": "no", "is_divi_theme_used": "1", "widget_search_selector": ".widget_search", "ab_tests": [], "is_ab_testing_active": "", "page_id": "987614841", "unique_test_id": "", "ab_bounce_rate": "5", "is_cache_plugin_active": "no", "is_shortcode_tracking": "off", "tinymce_uri": "https://axe.bensmida.com/wp-content/themes/Divi/includes/builder/frontend-builder/assets/vendors", "accent_color": "#7EBEC5", "waypoints_options": [] };
    var et_frontend_scripts = { "builderCssContainerPrefix": "#et-boc", "builderCssLayoutPrefix": "#et-boc .et-l" };
    var et_builder_utils_params = { "condition": { "diviTheme": true, "extraTheme": false }, "scrollLocations": ["app", "top"], "builderScrollLocations": { "desktop": "app", "tablet": "app", "phone": "app" }, "onloadScrollLocation": "app", "builderType": "fe" };
    //# sourceURL=divi-script-library-frontend-scripts-js-extra
    /* ]]> */
  

    /* <![CDATA[ */
    window.gtranslateSettings = /* document.write */ window.gtranslateSettings || {}; window.gtranslateSettings['61775574'] = { "default_language": "en", "languages": ["ar", "bs", "bg", "hr", "cs", "nl", "en", "fr", "de", "hu", "ms", "es", "th", "vi"], "url_structure": "none", "flag_style": "2d", "wrapper_selector": "#gt-wrapper-61775574", "alt_flags": [], "float_switcher_open_direction": "top", "switcher_horizontal_position": "right", "switcher_vertical_position": "bottom", "flags_location": "\/wp-content\/plugins\/gtranslate\/flags\/" };
    //# sourceURL=gt_widget_script_61775574-js-before
    /* ]]> */
  

    /* <![CDATA[ */
    var diviBreakpointData = { "enabledBreakpoints": [{ "enable": true, "minWidth": { "value": "1440px" }, "order": 70, "name": "ultraWide" }, { "enable": true, "minWidth": { "value": "1280px" }, "order": 60, "name": "widescreen" }, { "enable": true, "order": 50, "name": "desktop", "baseDevice": true }, { "enable": true, "maxWidth": { "value": "1024px" }, "order": 40, "name": "tabletWide" }, { "enable": true, "maxWidth": { "value": "980px" }, "order": 30, "name": "tablet" }, { "enable": true, "maxWidth": { "value": "860px" }, "order": 20, "name": "phoneWide" }, { "enable": true, "maxWidth": { "value": "767px" }, "order": 10, "name": "phone" }], "enabledBreakpointNames": ["ultraWide", "widescreen", "desktop", "tabletWide", "tablet", "phoneWide", "phone"], "baseBreakpointName": "desktop" };
    //# sourceURL=divi-script-library-multi-view-js-extra
    /* ]]> */


