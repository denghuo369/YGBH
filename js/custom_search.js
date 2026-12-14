var rule = {
    title: '自定义源',
    host: 'https://m1-a1.cloud.nnpp.vip:2223',
    homeUrl: 'https://m1-a1.cloud.nnpp.vip:2223/api/v/',
    url: 'https://m1-a1.cloud.nnpp.vip:2223/api/v/',
    // 这个地址只作为 vod_id 的“载体”，二级里只从里面取片名，引擎不会真的去请求它
    detailUrl: 'https://m1-a1.cloud.nnpp.vip:2223/api/v/?q=fyid',
    searchUrl: 'https://m1-a1.cloud.nnpp.vip:2223/api/v/?jx=**',
    headers: {
        'User-Agent': 'MOBILE_UA'
    },
    timeout: 8000,
    // 接口本身没有分类，这里用它自带的 hot / new 两批数据做成两个分类
    class_name: '热门&最新',
    class_url: 'hot&new',
    limit: 20,
    searchable: 1,
    quickSearch: 1,
    filterable: 0,
    play_parse: false,
    pagecount: {
        hot: 1,
        new: 1
    },
    推荐: '*',
    一级: `js:
        // ---- 签名：z 只随“日”变化，用预计算表，不依赖 md5 ----
        let __ZT = "7468d5aae4ba551a0069655a67105999,0814d5a17095bfc3591ccc6d13e19f58,31c496f82ffd897502f58e71c7150edf,5117f1b038516d559d873674092a53e5,e090d9a71dfabaeefd49ff1c6afcdfae,a037c5fdaf8efe76bea2b4964f7b3810,15a40fd4c6c6019f8f3dba73ff9242f8,245ecfc77272f060ba74f70aac2cb805,1030abade6431f748eb120d39e107603,5d855143e6fd5d1a252ac6c34b2b7e0f,631b5f669923a20dae94bf2c5b7bd50e,3ce9fd29ae903eedd5c05c128a206681,d48dca120c2cb81c11cfa6eca509066d,22423808d4caf1c00927b1f988f8e61b,1c8af15f8706ec379353f8b04d2b4c3a,13b8fbe74943e18e4f7752b97a2e1aa7,2d1bfc246274e9ce26ef8b729154cfcb,27a9e6d51c8cbc2e461c2bc5eef2481f,07fa0067c4f80182e4fb21ff29a86f87,f132c044a68b5a642e89f9157518addb,f5917cff1d8f2dc50c8e6bf1773e207d,80cbcae8041527fc77204d82c3c725fd,c09c0e4fab25d3ab91d937a0e01780e7,7d7db2f324b1af7fae89ca76e6e863eb,02268e51de6c56b0da64d31ca1928446,e8e56ecaca35c6229baa93884b6b7323,bc901a8b3b752896e398a102cdbc5654,b413af76b43b1a0abc231718862417e2,924269ba54ab81a99a45abc5bab03192,4bbcd9c68c6625b5432721b6290ec694,25ae68c96cbd3899b28768aa1da17cc6".split(",");
        let __now = new Date();
        let __bj = new Date(__now.getTime() + (480 + __now.getTimezoneOffset()) * 60000);
        let __z = __ZT[__bj.getUTCDate() - 1] || "";
        let __url = "https://m1-a1.cloud.nnpp.vip:2223/api/v/?z=" + __z + "&s1ig=" + (__bj.getUTCDay() + 11397) + "&g=" + Math.floor(Math.random() * 1000000);
        let __d = {};
        try {
            __d = JSON.parse(fetch(__url));
        } catch (e) {
            __d = {};
        }
        // vod_id 统一用 n + 十六进制（纯 ASCII），避免百分号被客户端二次处理
        let __hex = function(s) {
            let e = encodeURIComponent(s);
            let o = "";
            for (let i = 0; i < e.length; i++) {
                let h = e.charCodeAt(i).toString(16);
                o += (h.length < 2 ? "0" + h : h);
            }
            return o;
        };
        let __tid = (typeof MY_CATE === "undefined" || !MY_CATE) ? "" : ("" + MY_CATE);
        let __src = __d.hot;
        if (__tid === "new") {
            __src = __d.new;
        }
        let __list = [];
        let __seen = {};
        if (__src) {
            for (let i = 0; i < __src.length; i++) {
                let __nm = __src[i].name || "";
                if (!__nm) continue;
                let __k = __nm.split(" ").join("");
                if (__seen[__k]) continue;
                __seen[__k] = 1;
                __list.push({
                    vod_id: "n" + __hex(__nm),
                    vod_name: __nm,
                    vod_pic: "",
                    vod_remarks: __src[i].year || ""
                });
            }
        }
        VODS = __list;
    `,
    二级: `js:
        // ---- 签名 ----
        let __ZT = "7468d5aae4ba551a0069655a67105999,0814d5a17095bfc3591ccc6d13e19f58,31c496f82ffd897502f58e71c7150edf,5117f1b038516d559d873674092a53e5,e090d9a71dfabaeefd49ff1c6afcdfae,a037c5fdaf8efe76bea2b4964f7b3810,15a40fd4c6c6019f8f3dba73ff9242f8,245ecfc77272f060ba74f70aac2cb805,1030abade6431f748eb120d39e107603,5d855143e6fd5d1a252ac6c34b2b7e0f,631b5f669923a20dae94bf2c5b7bd50e,3ce9fd29ae903eedd5c05c128a206681,d48dca120c2cb81c11cfa6eca509066d,22423808d4caf1c00927b1f988f8e61b,1c8af15f8706ec379353f8b04d2b4c3a,13b8fbe74943e18e4f7752b97a2e1aa7,2d1bfc246274e9ce26ef8b729154cfcb,27a9e6d51c8cbc2e461c2bc5eef2481f,07fa0067c4f80182e4fb21ff29a86f87,f132c044a68b5a642e89f9157518addb,f5917cff1d8f2dc50c8e6bf1773e207d,80cbcae8041527fc77204d82c3c725fd,c09c0e4fab25d3ab91d937a0e01780e7,7d7db2f324b1af7fae89ca76e6e863eb,02268e51de6c56b0da64d31ca1928446,e8e56ecaca35c6229baa93884b6b7323,bc901a8b3b752896e398a102cdbc5654,b413af76b43b1a0abc231718862417e2,924269ba54ab81a99a45abc5bab03192,4bbcd9c68c6625b5432721b6290ec694,25ae68c96cbd3899b28768aa1da17cc6".split(",");
        let __now = new Date();
        let __bj = new Date(__now.getTime() + (480 + __now.getTimezoneOffset()) * 60000);
        let __z = __ZT[__bj.getUTCDate() - 1] || "";
        let __s1ig = __bj.getUTCDay() + 11397;
        let __g = Math.floor(Math.random() * 1000000);

        // ---- 取片名：新格式 ?q=n<hex>，兼容老格式 ?jx=<百分号编码> 或裸片名 ----
        let __in = "" + input;
        let __raw = "";
        let __i = __in.indexOf("q=");
        if (__i > -1) {
            __raw = __in.substring(__i + 2);
        } else {
            __i = __in.indexOf("jx=");
            if (__i > -1) {
                __raw = __in.substring(__i + 3);
            } else {
                __raw = __in;
            }
        }
        let __amp = __raw.indexOf("&");
        if (__amp > -1) __raw = __raw.substring(0, __amp);

        let __isnew = (__raw.charAt(0) === "n" && __raw.length > 2);
        let __name = "";
        if (__isnew) {
            let __h = __raw.substring(1);
            let __s = "";
            for (let i = 0; i + 1 < __h.length; i += 2) {
                __s += String.fromCharCode(parseInt(__h.substring(i, i + 2), 16));
            }
            try {
                __name = decodeURIComponent(__s);
            } catch (e) {
                __name = __s;
            }
        } else {
            try {
                __name = decodeURIComponent(__raw);
            } catch (e) {
                __name = __raw;
            }
        }

        // ---- 片名降级：原名 → 去掉“第X季/部/期” → 前4字，最多问 3 次 ----
        let __base = "https://m1-a1.cloud.nnpp.vip:2223/api/v/?z=" + __z + "&s1ig=" + __s1ig + "&g=" + __g;
        let __cands = [__name];
        let __s1 = __name.replace(/\s*第[0-9一二三四五六七八九十]+[季部期]/g, "").split(" ").join("");
        if (__s1 && __s1 !== __name) __cands.push(__s1);
        let __s2 = __name.split(" ").join("");
        if (__s2.length > 4) {
            __cands.push(__s2.substring(0, 4));
        }

        let __hit = null;
        for (let c = 0; c < __cands.length; c++) {
            let __c = __cands[c];
            if (!__c) continue;
            let __d = {};
            try {
                __d = JSON.parse(fetch(__base + "&jx=" + encodeURIComponent(__c)));
            } catch (e) {
                __d = {};
            }
            // 搜不到时接口会回落成 type=home 的整页推荐，必须排除
            if (!__d.data || ("" + __d.type) === "home") continue;
            let __key = __c.split(" ").join("");
            for (let i = 0; i < __d.data.length; i++) {
                let __nm = ("" + (__d.data[i].name || "")).split(" ").join("");
                if (__nm === __key || __nm === __name.split(" ").join("")) {
                    __hit = __d.data[i];
                    break;
                }
            }
            if (!__hit && __d.data[0]) __hit = __d.data[0];
            if (__hit) break;
        }

        let __vod = {
            vod_id: __isnew ? __raw : __in,
            vod_name: __name,
            vod_pic: "",
            type_name: "影视",
            vod_year: "",
            vod_area: "",
            vod_actor: "",
            vod_director: "",
            vod_content: __name
        };

        if (__hit) {
            let __eps = (__hit.source && __hit.source.eps) || [];
            let __items = [];
            for (let i = 0; i < __eps.length; i++) {
                if (__eps[i] && __eps[i].url) {
                    __items.push((__eps[i].name || ("第" + (i + 1) + "集")) + "$" + __eps[i].url);
                }
            }
            if (__items.length) {
                __vod.vod_name = __hit.name || __vod.vod_name;
                __vod.vod_year = __hit.year || "";
                __vod.vod_play_from = "自定义源";
                __vod.vod_play_url = __items.join("#");
            }
        }
        VOD = __vod;
    `,
    搜索: `js:
        // ---- 签名 ----
        let __ZT = "7468d5aae4ba551a0069655a67105999,0814d5a17095bfc3591ccc6d13e19f58,31c496f82ffd897502f58e71c7150edf,5117f1b038516d559d873674092a53e5,e090d9a71dfabaeefd49ff1c6afcdfae,a037c5fdaf8efe76bea2b4964f7b3810,15a40fd4c6c6019f8f3dba73ff9242f8,245ecfc77272f060ba74f70aac2cb805,1030abade6431f748eb120d39e107603,5d855143e6fd5d1a252ac6c34b2b7e0f,631b5f669923a20dae94bf2c5b7bd50e,3ce9fd29ae903eedd5c05c128a206681,d48dca120c2cb81c11cfa6eca509066d,22423808d4caf1c00927b1f988f8e61b,1c8af15f8706ec379353f8b04d2b4c3a,13b8fbe74943e18e4f7752b97a2e1aa7,2d1bfc246274e9ce26ef8b729154cfcb,27a9e6d51c8cbc2e461c2bc5eef2481f,07fa0067c4f80182e4fb21ff29a86f87,f132c044a68b5a642e89f9157518addb,f5917cff1d8f2dc50c8e6bf1773e207d,80cbcae8041527fc77204d82c3c725fd,c09c0e4fab25d3ab91d937a0e01780e7,7d7db2f324b1af7fae89ca76e6e863eb,02268e51de6c56b0da64d31ca1928446,e8e56ecaca35c6229baa93884b6b7323,bc901a8b3b752896e398a102cdbc5654,b413af76b43b1a0abc231718862417e2,924269ba54ab81a99a45abc5bab03192,4bbcd9c68c6625b5432721b6290ec694,25ae68c96cbd3899b28768aa1da17cc6".split(",");
        let __now = new Date();
        let __bj = new Date(__now.getTime() + (480 + __now.getTimezoneOffset()) * 60000);
        let __z = __ZT[__bj.getUTCDate() - 1] || "";
        let __s1ig = __bj.getUTCDay() + 11397;
        let __g = Math.floor(Math.random() * 1000000);

        let __hex = function(s) {
            let e = encodeURIComponent(s);
            let o = "";
            for (let i = 0; i < e.length; i++) {
                let h = e.charCodeAt(i).toString(16);
                o += (h.length < 2 ? "0" + h : h);
            }
            return o;
        };

        let __kw = "" + KEY;
        let __list = [];
        if (__kw) {
            let __url = "https://m1-a1.cloud.nnpp.vip:2223/api/v/?z=" + __z + "&s1ig=" + __s1ig + "&g=" + __g + "&jx=" + encodeURIComponent(__kw);
            let __d = {};
            try {
                __d = JSON.parse(fetch(__url));
            } catch (e) {
                __d = {};
            }
            // 搜不到时接口会回落成 type=home 的整页推荐，必须排除
            if (__d.data && ("" + __d.type) !== "home") {
                for (let i = 0; i < __d.data.length; i++) {
                    let __nm = __d.data[i].name || "";
                    if (!__nm) continue;
                    let __eps = (__d.data[i].source && __d.data[i].source.eps) || [];
                    __list.push({
                        vod_id: "n" + __hex(__nm),
                        vod_name: __nm,
                        vod_pic: "",
                        vod_remarks: __eps.length ? ("共" + __eps.length + "集") : ""
                    });
                }
            }
        }
        VODS = __list;
    `,
};
