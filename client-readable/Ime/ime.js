export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createPageHandler = function() {
            return (()=>{
                var __webpack_modules__ = {
                    "./src/components/InputMethod/InputMethod.ux" (module, __unused_rspack_exports, __webpack_require__) {
                        var $app_style$ = [
                            [
                                [
                                    [
                                        0,
                                        "page"
                                    ]
                                ],
                                {
                                    width: "100%",
                                    position: "absolute",
                                    left: 0,
                                    bottom: 0
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "item"
                                    ]
                                ],
                                {
                                    height: "52px",
                                    flex: 1
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn0"
                                    ]
                                ],
                                {
                                    color: "#ffffff",
                                    fontSize: "28px",
                                    backgroundColor: "rgba(38, 38, 38, 0)",
                                    borderRadius: 0,
                                    height: "52px",
                                    width: "52px",
                                    textAlign: "center"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn02"
                                    ]
                                ],
                                {
                                    color: "rgb(255, 255, 255)",
                                    backgroundColor: "rgba(38, 38, 38, 0)",
                                    borderRadius: "0px",
                                    fontSize: "32px",
                                    textAlign: "center",
                                    height: "42px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn-down"
                                    ]
                                ],
                                {
                                    width: "auto",
                                    minWidth: "52px",
                                    paddingLeft: "14px",
                                    paddingRight: "14px",
                                    textAlign: "center"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "expanded-scroll"
                                    ]
                                ],
                                {
                                    flexDirection: "column",
                                    alignItems: "flex-start"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "expanded-candidates"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    left: "0px",
                                    top: "0px",
                                    width: "100%",
                                    flexDirection: "row",
                                    flexWrap: "wrap",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    alignContent: "flex-start",
                                    flexShrink: 0
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "expanded-candidates66"
                                    ]
                                ],
                                {
                                    paddingTop: "10px",
                                    paddingRight: "10px",
                                    paddingBottom: "10px",
                                    paddingLeft: "10px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn-down-text"
                                    ]
                                ],
                                {
                                    color: "#ffffff",
                                    fontSize: "28px",
                                    paddingTop: "8px",
                                    paddingRight: "10px",
                                    paddingBottom: "8px",
                                    paddingLeft: "10px",
                                    minHeight: "52px",
                                    maxWidth: "100%",
                                    flexShrink: 0,
                                    textAlign: "center"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtnfull"
                                    ]
                                ],
                                {
                                    color: "#ffffff",
                                    fontSize: "24px",
                                    fontWeight: "bold",
                                    backgroundColor: "#202125",
                                    borderRadius: "12px",
                                    marginRight: "4px",
                                    height: "52px",
                                    width: "40px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtnt9"
                                    ]
                                ],
                                {
                                    color: "#ffffff",
                                    fontSize: "25px",
                                    fontWeight: "bold",
                                    backgroundColor: "#202125",
                                    borderRadius: "999px",
                                    marginRight: "4px",
                                    width: "94px",
                                    height: "60px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "caltext"
                                    ]
                                ],
                                {
                                    textAlign: "left",
                                    lineHeight: "38px",
                                    lines: 1,
                                    textOverflow: "ellipsis",
                                    color: "#67adff",
                                    height: "45px",
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                    paddingLeft: "8px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "cvalrow-wrap"
                                    ]
                                ],
                                {
                                    width: "100%",
                                    height: "28px",
                                    backgroundColor: "transparent"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "cvalrow"
                                    ]
                                ],
                                {
                                    color: "#67adff",
                                    fontSize: "22px",
                                    fontWeight: "bold",
                                    lines: 1,
                                    textOverflow: "ellipsis",
                                    textAlign: "left",
                                    paddingLeft: "14px",
                                    width: "100%"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "list3"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    top: "38px",
                                    left: "78px",
                                    width: "324px",
                                    height: "160px",
                                    flexDirection: "column",
                                    backgroundColor: "#202125",
                                    borderRadius: "12px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn67"
                                    ]
                                ],
                                {
                                    color: "rgb(255, 255, 255)",
                                    fontSize: "32px",
                                    fontWeight: "bold",
                                    backgroundColor: "#292b2f",
                                    marginRight: "4px",
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "30px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        1,
                                        "keyboard67"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    left: "0px",
                                    top: "82px",
                                    width: "100%",
                                    height: "170px"
                                }
                            ],
                            [
                                [
                                    [
                                        1,
                                        "keyboard66"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    left: "0px",
                                    top: "82px",
                                    width: "100%",
                                    height: "170px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "list67"
                                    ]
                                ],
                                {
                                    top: "0px",
                                    width: "96.4%",
                                    height: "170px",
                                    borderRadius: "30px",
                                    backgroundColor: "#202125",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px",
                                    paddingTop: "0px",
                                    paddingRight: "10px",
                                    paddingBottom: "0px",
                                    paddingLeft: "10px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn66"
                                    ]
                                ],
                                {
                                    color: "rgb(255, 255, 255)",
                                    fontSize: "32px",
                                    fontWeight: "bold",
                                    backgroundColor: "#292b2f",
                                    marginRight: "3px",
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "30px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "list66"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    left: "3px",
                                    top: "0px",
                                    width: "186px",
                                    height: "186px",
                                    borderRadius: "30px",
                                    backgroundColor: "#202125",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "waiting-keys"
                                    ]
                                ],
                                {
                                    width: "36px",
                                    height: "40px",
                                    textAlign: "center"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "keyboard-rows-rect-t9"
                                    ]
                                ],
                                {
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    flexDirection: "row",
                                    flexShrink: 0,
                                    height: "55px",
                                    width: "100%"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtnt9-rect"
                                    ]
                                ],
                                {
                                    flex: 1,
                                    height: "55px",
                                    marginTop: "0",
                                    marginRight: "3px",
                                    marginBottom: "0",
                                    marginLeft: "3px",
                                    width: "unset"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (min-width:230) and (max-width:235) and (shape:circle)"
                                },
                                [
                                    [
                                        1,
                                        "full-keyboard"
                                    ]
                                ],
                                {
                                    transform: "{\"scaleX\":0.96,\"scaleY\":0.96}",
                                    transformOrigin: "0 225px",
                                    overflow: "visible"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "item"
                                    ]
                                ],
                                {
                                    height: "36px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "calbtn0"
                                    ]
                                ],
                                {
                                    fontSize: "20px",
                                    height: "36px",
                                    width: "36px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "calbtn02"
                                    ]
                                ],
                                {
                                    fontSize: "22px",
                                    height: "29px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "calbtnfull"
                                    ]
                                ],
                                {
                                    fontSize: "17px",
                                    marginRight: "3px",
                                    height: "36px",
                                    width: "28px",
                                    borderRadius: "8px",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "2px",
                                    borderRightWidth: "2px",
                                    borderBottomWidth: "2px",
                                    borderLeftWidth: "2px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "calbtnt9"
                                    ]
                                ],
                                {
                                    fontSize: "18px",
                                    marginRight: "3px",
                                    width: "66px",
                                    height: "42px",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "2px",
                                    borderRightWidth: "2px",
                                    borderBottomWidth: "2px",
                                    borderLeftWidth: "2px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "caltext"
                                    ]
                                ],
                                {
                                    lineHeight: "27px",
                                    height: "32px",
                                    fontSize: "20px",
                                    paddingLeft: "6px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "calbtn-down"
                                    ]
                                ],
                                {
                                    minWidth: "36px",
                                    paddingLeft: "10px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "calbtn-down-text"
                                    ]
                                ],
                                {
                                    fontSize: "20px",
                                    minHeight: "36px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "list3"
                                    ]
                                ],
                                {
                                    top: "27px",
                                    left: "55px",
                                    width: "227px",
                                    height: "112px",
                                    borderRadius: "8px"
                                }
                            ],
                            [
                                {
                                    condition: "screen and (shape:circle)"
                                },
                                [
                                    [
                                        0,
                                        "input-line"
                                    ]
                                ],
                                {
                                    width: "179px",
                                    height: "38px"
                                }
                            ]
                        ];
                        var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                            "use strict";
                            Object.defineProperty(exports, "__esModule", {
                                value: true
                            });
                            exports.default = void 0;
                            var _system = _interopRequireDefault($app_require$1("@app-module/system.vibrator"));
                            var _system2 = _interopRequireDefault($app_require$1("@app-module/system.device"));
                            var _dictionaryLoader = __webpack_require__("./src/components/InputMethod/assets/dictionaryLoader.js");
                            function _interopRequireDefault(e) {
                                return e && e.__esModule ? e : {
                                    default: e
                                };
                            }
                            function deleteLast(t) {
                                if (t) return t.substr(0, t.length - 1);
                                return "";
                            }
                            var _default = exports.default = {
                                props: {
                                    dictionarypath: {
                                        default: "/components/InputMethod/assets/dictionary/"
                                    },
                                    hide: {
                                        default: true
                                    },
                                    keyboardtype: {
                                        default: "QWERTY"
                                    },
                                    maxlength: {
                                        default: 5
                                    },
                                    vibratemode: {
                                        default: ""
                                    },
                                    screentype: {
                                        default: "circle"
                                    },
                                    langlock: {
                                        default: ""
                                    },
                                    jpkanaonly: {
                                        default: false
                                    }
                                },
                                data: {
                                    cval: "",
                                    cvalDisplay: "",
                                    resultList: [],
                                    resultList2: [],
                                    resultWordList: [],
                                    resultRow0: [],
                                    resultRow0IsWord: [],
                                    candidateOffsets: [],
                                    dictionaryPending: false,
                                    matchedLen: 0,
                                    sylTopChars: [],
                                    waitingList: [],
                                    waitingIndex: -1,
                                    lastWaitingStr: "",
                                    downFlag: "",
                                    lang: "cn",
                                    numFlag: false,
                                    numFlag_jp: false,
                                    upperFlag: false,
                                    keyboardCreated: false,
                                    cvalList: [
                                        0,
                                        1,
                                        2,
                                        3,
                                        4
                                    ],
                                    percent67: 52,
                                    percent66: 0,
                                    screenWidth: 336,
                                    keys: {
                                        full: [
                                            [
                                                "Q",
                                                "W",
                                                "E",
                                                "R",
                                                "T",
                                                "Y",
                                                "U",
                                                "I",
                                                "O",
                                                "P"
                                            ],
                                            [
                                                "A",
                                                "S",
                                                "D",
                                                "F",
                                                "G",
                                                "H",
                                                "J",
                                                "K",
                                                "L"
                                            ],
                                            [
                                                "Z",
                                                "X",
                                                "C",
                                                "V",
                                                "B",
                                                "N",
                                                "M"
                                            ]
                                        ],
                                        sign: [
                                            [
                                                "1",
                                                "2",
                                                "3",
                                                "4",
                                                "5",
                                                "6",
                                                "7",
                                                "8",
                                                "9",
                                                "0"
                                            ],
                                            [
                                                "~",
                                                "!",
                                                "@",
                                                "#",
                                                "%",
                                                "“",
                                                "”",
                                                "*",
                                                "?",
                                                "/"
                                            ],
                                            [
                                                "(",
                                                ")",
                                                "-",
                                                "_",
                                                ":",
                                                ";",
                                                "，",
                                                "。",
                                                "."
                                            ]
                                        ],
                                        sign_jp: [
                                            [
                                                "1",
                                                "2",
                                                "3",
                                                "4",
                                                "5",
                                                "6",
                                                "7",
                                                "8",
                                                "9",
                                                "0"
                                            ],
                                            [
                                                "~",
                                                "•",
                                                "@",
                                                "#",
                                                "%",
                                                "「",
                                                "」",
                                                "*",
                                                "?",
                                                "/"
                                            ],
                                            [
                                                "(",
                                                ")",
                                                "-",
                                                "…",
                                                ":",
                                                ";",
                                                "、",
                                                "。",
                                                "!"
                                            ]
                                        ],
                                        sign62: [
                                            [
                                                "2",
                                                "3",
                                                "4",
                                                "5",
                                                "6",
                                                "7",
                                                "8",
                                                "9"
                                            ],
                                            [
                                                "!",
                                                "@",
                                                "#",
                                                "%",
                                                "“",
                                                "”",
                                                "*"
                                            ],
                                            [
                                                ")",
                                                "-",
                                                "_",
                                                ":",
                                                ";"
                                            ]
                                        ],
                                        sign62_jp: [
                                            [
                                                "2",
                                                "3",
                                                "4",
                                                "5",
                                                "6",
                                                "7",
                                                "8",
                                                "9"
                                            ],
                                            [
                                                "•",
                                                "@",
                                                "#",
                                                "%",
                                                "「",
                                                "」",
                                                "*"
                                            ],
                                            [
                                                ")",
                                                "-",
                                                "…",
                                                ":",
                                                ";"
                                            ]
                                        ],
                                        full62: [
                                            [
                                                "W",
                                                "E",
                                                "R",
                                                "T",
                                                "Y",
                                                "U",
                                                "I",
                                                "O"
                                            ],
                                            [
                                                "S",
                                                "D",
                                                "F",
                                                "G",
                                                "H",
                                                "J",
                                                "K"
                                            ],
                                            [
                                                "X",
                                                "C",
                                                "V",
                                                "B",
                                                "N"
                                            ]
                                        ],
                                        t9: [
                                            [
                                                "abc",
                                                "def"
                                            ],
                                            [
                                                "ghi",
                                                "jkl",
                                                "mno"
                                            ],
                                            [
                                                "pqrs",
                                                "tuv",
                                                "wxyz"
                                            ]
                                        ]
                                    }
                                },
                                onInit () {
                                    if ("jp" === this.langlock && "T9" !== this.keyboardtype) this.lang = "jp";
                                    Object.defineProperty(this, "_dictionary", {
                                        value: (0, _dictionaryLoader.createDictionaryLoader)(this.dictionarypath),
                                        configurable: true
                                    });
                                    if (this.maxlength) {
                                        const tempCvalList = [];
                                        for(let i = 0; i < this.maxlength; i++)tempCvalList.push(i);
                                        this.cvalList = tempCvalList;
                                    }
                                    if ("rect" === this.screentype || "pill-shaped" === this.screentype) this.adjustScreenWidth();
                                    if (!this.hide) this.keyboardCreated = true;
                                    this.$watch("hide", "watchHidePropsChange");
                                    this.$watch("maxlength", "watchMaxLengthPropsChange");
                                    this.$watch("keyboardtype", "watchKeyboardTypePropsChange");
                                },
                                onDestroy () {
                                    this._dictionary.destroy();
                                },
                                addAllTxt (txt) {
                                    this.$emit("complete", {
                                        content: txt
                                    });
                                },
                                onRsSelect (txt) {
                                    this.onVibrate();
                                    if ("jp" === this.lang) {
                                        const candidate = this.candidateOffsets.find(function(item) {
                                            return item.text === txt;
                                        });
                                        if (!candidate) return;
                                        this.cval = this.cval.slice(candidate.offset);
                                        this.addAllTxt(txt);
                                        this.clearWaiting();
                                        this.resetResultList();
                                        this.downFlag = "";
                                        return;
                                    }
                                    var consumed = false;
                                    if (1 === txt.length && this.sylTopChars.length > 0 && this.cval.length > 0) {
                                        for(var si = 0; si < this.sylTopChars.length; si++)if (this.sylTopChars[si].char === txt && this.sylTopChars[si].offset > 0 && this.sylTopChars[si].offset <= this.cval.length) {
                                            this.cval = this.cval.slice(this.sylTopChars[si].offset);
                                            this.addAllTxt(txt);
                                            this.clearWaiting();
                                            this.resetResultList();
                                            this.downFlag = "";
                                            consumed = true;
                                            break;
                                        }
                                    }
                                    if (consumed) return;
                                    if (1 === txt.length && this.matchedLen > 0 && this.cval.length > this.matchedLen) {
                                        this.cval = this.cval.slice(this.matchedLen);
                                        this.addAllTxt(txt);
                                        this.clearWaiting();
                                        this.resetResultList();
                                        this.downFlag = "";
                                        return;
                                    }
                                    this.cval = "";
                                    this.addAllTxt(txt);
                                    this.clearWaiting();
                                    this.resetResultList();
                                    this.downFlag = "";
                                },
                                onBtnClick (sign) {
                                    if ("lang" === sign && "jp" === this.langlock) return;
                                    this.onVibrate();
                                    switch(sign){
                                        case "AC":
                                            this.cval = "";
                                            this.clearWaiting();
                                            this.resetResultList();
                                            break;
                                        case "lang":
                                            if ("T9" === this.keyboardtype) this.lang = "cn" === this.lang ? "en" : "cn";
                                            else if ("cn" === this.lang) this.lang = "en";
                                            else if ("en" === this.lang) this.lang = "jp";
                                            else this.lang = "cn";
                                            this.cval = "";
                                            this.clearWaiting();
                                            this.resetResultList();
                                            break;
                                        case "D":
                                            if (this.waitingIndex >= 0) {
                                                this.clearWaiting();
                                                this.resetResultList();
                                            } else if (this.cval.length > 0) {
                                                this.cval = deleteLast(this.cval);
                                                this.resetResultList();
                                            } else this.$emit("delete", {});
                                            break;
                                        case "space":
                                            if ("jp" === this.lang && this.cval) {
                                                if (this.dictionaryPending) return;
                                                if (this.resultRow0.length) this.onRsSelect(this.resultRow0[0]);
                                                else this.pushCval();
                                            } else this.addAllTxt(" ");
                                            break;
                                        case "down":
                                            this.downFlag = "down" === this.downFlag ? "" : "down";
                                            break;
                                        case "select":
                                            if (this.lastWaitingStr != sign && this.lastWaitingStr) {
                                                if ("cn" === this.lang || 'jp' === this.lang) this.cval += this.waitingList[this.waitingIndex];
                                                else if (this.upperFlag) this.addAllTxt(this.waitingList[this.waitingIndex].toUpperCase());
                                                else this.addAllTxt(this.waitingList[this.waitingIndex].toLowerCase());
                                                this.clearWaiting();
                                                this.resetResultList();
                                            }
                                            break;
                                        case "switchNum":
                                            this.numFlag = true;
                                            this.numFlag_jp = "jp" === this.lang;
                                            if ("jp" !== this.lang) this.cval = "";
                                            this.clearWaiting();
                                            this.resetResultList();
                                            break;
                                        case "switchNum_jp":
                                            this.numFlag = true;
                                            this.numFlag_jp = true;
                                            this.cval = "";
                                            this.clearWaiting();
                                            this.resetResultList();
                                            break;
                                        case "switchCn":
                                            this.numFlag = false;
                                            this.numFlag_jp = false;
                                            break;
                                        case "switchUpper":
                                            this.upperFlag = true;
                                            break;
                                        case "switchLow":
                                            this.upperFlag = false;
                                            break;
                                        default:
                                            if (1 === sign.length) this.addAllTxt(sign);
                                            else {
                                                if (this.waitingIndex >= 0) if (this.lastWaitingStr === sign) {
                                                    this.waitingIndex++;
                                                    if (this.waitingIndex >= this.lastWaitingStr.length) this.waitingIndex = 0;
                                                } else {
                                                    if ("cn" === this.lang || 'jp' === this.lang) this.cval += this.waitingList[this.waitingIndex];
                                                    else if (this.upperFlag) this.addAllTxt(this.waitingList[this.waitingIndex].toUpperCase());
                                                    else this.addAllTxt(this.waitingList[this.waitingIndex].toLowerCase());
                                                    this.lastWaitingStr = sign;
                                                    this.waitingIndex = 0;
                                                    this.waitingList = sign.split("");
                                                }
                                                else {
                                                    this.lastWaitingStr = sign;
                                                    this.waitingIndex = 0;
                                                    this.waitingList = sign.split("");
                                                }
                                                this.resetResultList();
                                            }
                                            break;
                                    }
                                },
                                clearWaiting () {
                                    this.waitingList = [];
                                    this.waitingIndex = -1;
                                    this.lastWaitingStr = "";
                                },
                                resetResultList () {
                                    this.$emit("compositionchange", {
                                        pending: !!this.cval || this.waitingIndex >= 0
                                    });
                                    let watingStr = "";
                                    if (this.lastWaitingStr && this.lastWaitingStr[this.waitingIndex]) watingStr = this.lastWaitingStr[this.waitingIndex];
                                    this.cvalDisplay = this.cval + watingStr;
                                    if (!(this.cval + watingStr) || "cn" !== this.lang && "jp" !== this.lang) {
                                        this._dictionary.release();
                                        this.dictionaryPending = false;
                                        this.clearCandidates();
                                        return;
                                    }
                                    this.getResultByWord(this.cval + watingStr);
                                },
                                clearCandidates () {
                                    this.resultList = [];
                                    this.resultWordList = [];
                                    this.candidateOffsets = [];
                                    this.matchedLen = 0;
                                    this.sylTopChars = [];
                                    this.setResultListAll();
                                },
                                setResultListAll () {
                                    const cap = parseInt(this.maxlength);
                                    let row0 = [];
                                    let row0IsWord = [];
                                    for(let i = 0; i < this.resultWordList.length && row0.length < cap; i++){
                                        row0.push(this.resultWordList[i]);
                                        row0IsWord.push(true);
                                    }
                                    for(let i = 0; i < this.resultList.length && row0.length < cap; i++)if (-1 === this.resultWordList.indexOf(this.resultList[i])) {
                                        row0.push(this.resultList[i]);
                                        row0IsWord.push(false);
                                    }
                                    this.resultRow0 = row0;
                                    this.resultRow0IsWord = row0IsWord;
                                    const expanded = this.resultWordList.slice();
                                    for(let i = 0; i < this.resultList.length; i++)if (-1 === this.resultWordList.indexOf(this.resultList[i])) expanded.push(this.resultList[i]);
                                    this.resultList2 = expanded;
                                },
                                getResultByWord (val) {
                                    const that = this;
                                    let completed = false;
                                    this.dictionaryPending = true;
                                    this._dictionary.search(val, that.lang, function(data, display) {
                                        completed = true;
                                        that.dictionaryPending = false;
                                        that.cvalDisplay = display;
                                        that.resultList = "jp" === that.lang && that.jpkanaonly
                                            ? data.chars.filter(function(value) {
                                                return /^[\u3040-\u30ff]+$/.test(value);
                                            })
                                            : data.chars;
                                        const candidateTextSet = Object.create(null);
                                        for(let ci = 0; ci < that.resultList.length; ci++) candidateTextSet[that.resultList[ci]] = true;
                                        that.candidateOffsets = (data.candidates || []).filter(function(candidate) {
                                            return candidateTextSet[candidate.text] === true;
                                        });
                                        that.matchedLen = data.matched ? data.matched.length : 0;
                                        const multi = data.multi || {
                                            words: [],
                                            composed: "",
                                            sylTopChars: []
                                        };
                                        that.sylTopChars = (multi.sylTopChars || []).filter(function(sc) {
                                            return sc.char && sc.offset > 0;
                                        });
                                        let words = (multi.words || []).slice();
                                        if (0 === words.length && multi.composed && multi.composed.length >= 2) words = [
                                            multi.composed
                                        ];
                                        else if (multi.composed && multi.composed.length >= 2 && -1 === words.indexOf(multi.composed)) words.push(multi.composed);
                                        const sylOnlyChars = that.sylTopChars.map(function(sc) {
                                            return sc.char;
                                        });
                                        const seen = {};
                                        const uniqueSylChars = [];
                                        for(var si = 0; si < sylOnlyChars.length; si++)if (!seen[sylOnlyChars[si]]) {
                                            seen[sylOnlyChars[si]] = 1;
                                            uniqueSylChars.push(sylOnlyChars[si]);
                                        }
                                        for(var si = 0; si < uniqueSylChars.length; si++)if (-1 === words.indexOf(uniqueSylChars[si])) words.push(uniqueSylChars[si]);
                                        that.resultWordList = words;
                                        that.setResultListAll();
                                    });
                                    if (!completed) this.clearCandidates();
                                },
                                onSelect (num) {
                                    this.$emit("keyDown", {
                                        content: num
                                    });
                                    if ("T9" === this.keyboardtype && "pill-shaped" !== this.screentype) return void this.onBtnClick(num);
                                    this.onVibrate();
                                    if ("jp" === this.lang && this.numFlag) {
                                        if ("'" === num || "-" === num) this.cval += num;
                                        else {
                                            if (this.cval && this.dictionaryPending) return;
                                            if (this.cval && this.matchedLen > 0 && this.resultRow0.length) this.onRsSelect(this.resultRow0[0]);
                                            if (this.cval) this.pushCval();
                                            this.addAllTxt(num);
                                        }
                                    } else if ('cn' !== this.lang && 'jp' !== this.lang || this.numFlag) if ("en" !== this.lang || this.numFlag) this.addAllTxt(num);
                                    else if (this.upperFlag) this.addAllTxt(num.toUpperCase());
                                    else this.addAllTxt(num.toLowerCase());
                                    else this.cval += num.toLowerCase();
                                    this.resetResultList();
                                },
                                onSelectWaiting (num) {
                                    this.onVibrate();
                                    if ("cn" === this.lang) this.cval += this.waitingList[num].toString();
                                    else if (this.upperFlag) this.addAllTxt(this.waitingList[num].toUpperCase());
                                    else this.addAllTxt(this.waitingList[num].toLowerCase());
                                    this.clearWaiting();
                                    this.resetResultList();
                                },
                                watchHidePropsChange (newV, oldV) {
                                    this.$emit("visibilityChange", {
                                        visible: newV
                                    });
                                    if (false === newV) {
                                        this.keyboardCreated = true;
                                        this.resetResultList();
                                    } else {
                                        this._dictionary.release();
                                        this.dictionaryPending = false;
                                        this.clearCandidates();
                                    }
                                },
                                watchMaxLengthPropsChange (newV, oldV) {
                                    if (newV) {
                                        const tempCvalList = [];
                                        for(let i = 0; i < newV; i++)tempCvalList.push(i);
                                        this.cvalList = tempCvalList;
                                    }
                                },
                                watchKeyboardTypePropsChange (newV, oldV) {
                                    if ("T9" === newV && "jp" === this.lang) {
                                        this.lang = "cn";
                                        this.cval = "";
                                        this.clearWaiting();
                                        this.resetResultList();
                                    }
                                },
                                onVibrate () {
                                    if ("" != this.vibratemode) _system.default.vibrate({
                                        mode: this.vibratemode
                                    });
                                },
                                handelScroll (event) {
                                    let percentTemp67 = event.scrollX / 636 * 100 + 52.8;
                                    this.percent67 = parseInt(percentTemp67 <= 100 ? percentTemp67 : 100);
                                    let percentTemp66 = event.scrollX / 633 * 100;
                                    this.percent66 = parseInt(percentTemp66 <= 100 ? percentTemp66 : 100);
                                },
                                pushCval () {
                                    this.onVibrate();
                                    let temp = this.cval;
                                    this.cval = "";
                                    this.clearWaiting();
                                    this.resetResultList();
                                    this.addAllTxt(temp);
                                },
                                adjustScreenWidth () {
                                    _system2.default.getInfo({
                                        success: (data)=>{
                                            this.screenWidth = data.screenWidth;
                                        }
                                    });
                                }
                            };
                        };
                        var $app_template$ = function(vm) {
                            const _vm_ = vm || this;
                            return aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "page"
                                    ],
                                    style: function() {
                                        return __webpack_require__.g.$translateStyle$("flex-direction: column; height: " + (_vm_.hide ? "0px" : "auto") + "; overflow: " + (_vm_.hide ? "hidden" : "visible") + ";");
                                    }
                                }
                            }, [
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return !_vm_.hide || _vm_.keyboardCreated;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {}
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    show: function() {
                                                        return !_vm_.hide;
                                                    },
                                                    style: {
                                                        backgroundColor: "black",
                                                        flexDirection: "column"
                                                    }
                                                }
                                            }, [
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return "circle" !== _vm_.screentype;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cvalrow-wrap"
                                                                ],
                                                                show: function() {
                                                                    return ("cn" === _vm_.lang || "jp" === _vm_.lang) && "" === _vm_.downFlag && !_vm_.numFlag && _vm_.cval;
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ce__("text", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "cvalrow"
                                                                    ],
                                                                    value: function() {
                                                                        return _vm_.cvalDisplay;
                                                                    }
                                                                }
                                                            }, [])
                                                        ])
                                                    ];
                                                }),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return "circle" === _vm_.screentype;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                style: {
                                                                    width: "336px",
                                                                    height: "225px"
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "T9" != _vm_.keyboardtype;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            id: "full-keyboard",
                                                                            style: {
                                                                                width: "336px",
                                                                                height: "225px"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/back2.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "27px",
                                                                                    left: "5px",
                                                                                    width: "326px",
                                                                                    height: "36px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchCn", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/123.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "83px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchNum", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/123.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "83px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchNum_jp", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "jp" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/bigA.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "83px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchLow", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && _vm_.upperFlag && "en" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/A.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "83px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchUpper", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.upperFlag && "en" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "27px",
                                                                                    left: "55px",
                                                                                    width: "227px",
                                                                                    height: "36px",
                                                                                    backgroundColor: "#292b2f",
                                                                                    borderRadius: "8px",
                                                                                    borderTopColor: "#333333",
                                                                                    borderRightColor: "#333333",
                                                                                    borderBottomColor: "#333333",
                                                                                    borderLeftColor: "#333333",
                                                                                    borderStyle: "solid",
                                                                                    borderTopWidth: "2px",
                                                                                    borderRightWidth: "2px",
                                                                                    borderBottomWidth: "2px",
                                                                                    borderLeftWidth: "2px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                show: function() {
                                                                                    return _vm_.resultRow0.length > 0;
                                                                                },
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "30px",
                                                                                    left: "248px"
                                                                                },
                                                                                src: "/components/InputMethod/assets/full/down.png",
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("down", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "jp" != _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        src: function() {
                                                                                            return "/components/InputMethod/assets/full/" + _vm_.lang + ".png";
                                                                                        },
                                                                                        style: {
                                                                                            position: "absolute",
                                                                                            top: "27px",
                                                                                            left: "5px",
                                                                                            width: "47px",
                                                                                            height: "36px"
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onBtnClick("lang", evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "jp" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        src: "/components/InputMethod/assets/full/jp.png",
                                                                                        style: {
                                                                                            position: "absolute",
                                                                                            top: "27px",
                                                                                            left: "5px",
                                                                                            width: "47px",
                                                                                            height: "36px"
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onBtnClick("lang", evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "-3px",
                                                                                    left: "55px",
                                                                                    width: "227px"
                                                                                },
                                                                                show: function() {
                                                                                    return ("cn" === _vm_.lang || "jp" === _vm_.lang) && "" === _vm_.downFlag && !_vm_.numFlag && _vm_.cval;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "caltext"
                                                                                    ],
                                                                                    style: {
                                                                                        width: "207px"
                                                                                    },
                                                                                    value: function() {
                                                                                        return _vm_.cvalDisplay + "_";
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "27px",
                                                                                    left: "55px",
                                                                                    width: "192px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return ("cn" === _vm_.lang || "jp" === _vm_.lang) && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("scroll", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    scrollX: function() {
                                                                                        return true;
                                                                                    },
                                                                                    style: {
                                                                                        position: "absolute",
                                                                                        left: "0px",
                                                                                        width: "100%",
                                                                                        height: "29px",
                                                                                        top: "4px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            position: "absolute",
                                                                                            left: "0px",
                                                                                            height: "29px",
                                                                                            paddingLeft: "14px",
                                                                                            paddingRight: "14px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.resultRow0;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "$item"
                                                                                        }
                                                                                    }, function($idx, $item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    show: function() {
                                                                                                        return _vm_.resultRow0.length > $idx;
                                                                                                    },
                                                                                                    classList: [
                                                                                                        "calbtn02"
                                                                                                    ],
                                                                                                    style: {
                                                                                                        paddingRight: "7px"
                                                                                                    },
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onRsSelect(_vm_.resultRow0[$idx], evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return _vm_.resultRow0[$idx];
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "27px",
                                                                                    left: "56px",
                                                                                    width: "224px",
                                                                                    height: "36px",
                                                                                    alignContent: "center",
                                                                                    alignItems: "center",
                                                                                    justifyContent: "center"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchNum", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/123_boardless.png"
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return "down" === _vm_.downFlag;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("scroll", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "list3",
                                                                                            "expanded-scroll"
                                                                                        ],
                                                                                        scrollY: function() {
                                                                                            return true;
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__ce__("div", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "expanded-candidates"
                                                                                            ]
                                                                                        }
                                                                                    }, [
                                                                                        aiot.__cf__({
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                exp: function() {
                                                                                                    return _vm_.resultList2;
                                                                                                },
                                                                                                key: "$idx",
                                                                                                value: "item"
                                                                                            }
                                                                                        }, function($idx, item) {
                                                                                            return [
                                                                                                aiot.__ce__("text", {
                                                                                                    __vm__: _vm_,
                                                                                                    __opts__: {
                                                                                                        classList: [
                                                                                                            "calbtn-down-text"
                                                                                                        ],
                                                                                                        events: {
                                                                                                            click: function(evt) {
                                                                                                                return _vm_.onRsSelect(item, evt);
                                                                                                            }
                                                                                                        },
                                                                                                        value: function() {
                                                                                                            return item;
                                                                                                        }
                                                                                                    }
                                                                                                }, [])
                                                                                            ];
                                                                                        })
                                                                                    ])
                                                                                ])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "66px",
                                                                                    left: "6px",
                                                                                    width: "325px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/Q.png",
                                                                                    style: {
                                                                                        width: "38px",
                                                                                        height: "36px",
                                                                                        marginRight: "3px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("Q", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, []),
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.keys["full62"][0];
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "item"
                                                                                }
                                                                            }, function($idx, item) {
                                                                                return [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "calbtnfull"
                                                                                            ],
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                }
                                                                                            },
                                                                                            value: function() {
                                                                                                return item;
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            }),
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/P.png",
                                                                                    style: {
                                                                                        width: "38px",
                                                                                        height: "36px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("P", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "106px",
                                                                                    left: "16px",
                                                                                    width: "307px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/btA.png",
                                                                                    style: {
                                                                                        width: "42px",
                                                                                        height: "36px",
                                                                                        marginRight: "3px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("A", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, []),
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.keys["full62"][1];
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "item"
                                                                                }
                                                                            }, function($idx, item) {
                                                                                return [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "calbtnfull"
                                                                                            ],
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                }
                                                                                            },
                                                                                            value: function() {
                                                                                                return item;
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            }),
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/L.png",
                                                                                    style: {
                                                                                        width: "42px",
                                                                                        height: "36px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("L", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "146px",
                                                                                    left: "39px",
                                                                                    width: "258px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/Z.png",
                                                                                    style: {
                                                                                        width: "50px",
                                                                                        height: "36px",
                                                                                        marginRight: "3px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("Z", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, []),
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.keys["full62"][2];
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "item"
                                                                                }
                                                                            }, function($idx, item) {
                                                                                return [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "calbtnfull"
                                                                                            ],
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                }
                                                                                            },
                                                                                            value: function() {
                                                                                                return item;
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            }),
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/M.png",
                                                                                    style: {
                                                                                        width: "50px",
                                                                                        height: "36px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("M", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "66px",
                                                                                    left: "6px",
                                                                                    width: "325px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/1.png",
                                                                                    style: {
                                                                                        width: "38px",
                                                                                        height: "36px",
                                                                                        marginRight: "3px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("1", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, []),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return !_vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign62"][0];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtnfull"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ];
                                                                            }),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return !!_vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign62_jp"][0];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtnfull"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ];
                                                                            }),
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/0.png",
                                                                                    style: {
                                                                                        width: "38px",
                                                                                        height: "36px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("0", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "106px",
                                                                                    left: "16px",
                                                                                    width: "307px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/2-1.png",
                                                                                    style: {
                                                                                        width: "42px",
                                                                                        height: "36px",
                                                                                        marginRight: "3px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("~", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, []),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return !_vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign62"][1];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtnfull"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ];
                                                                            }),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return !!_vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign62_jp"][1];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtnfull"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ];
                                                                            }),
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/2-2.png",
                                                                                    style: {
                                                                                        width: "42px",
                                                                                        height: "36px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("?", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "146px",
                                                                                    left: "39px",
                                                                                    width: "258px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/3-1.png",
                                                                                    style: {
                                                                                        width: "50px",
                                                                                        height: "36px",
                                                                                        marginRight: "3px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("(", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, []),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return !_vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign62"][2];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtnfull"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ];
                                                                            }),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return !!_vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign62_jp"][2];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtnfull"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ];
                                                                            }),
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/3-2.png",
                                                                                    style: {
                                                                                        width: "50px",
                                                                                        height: "36px"
                                                                                    },
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("\u3001", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/del.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "27px",
                                                                                    left: "284px",
                                                                                    width: "47px",
                                                                                    height: "36px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("D", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/space.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "169px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("space", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/4-2.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "169px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("\u3002", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/4-1.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "83px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("\uFF0C", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag && !_vm_.numFlag_jp;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/4-1.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "186px",
                                                                                    left: "83px",
                                                                                    width: "84px",
                                                                                    height: "34px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("\u3001", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag_jp;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "143px",
                                                                                    left: "55px"
                                                                                },
                                                                                src: "/components/InputMethod/assets/full/up.png",
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("down", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "down" === _vm_.downFlag;
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return !("T9" != _vm_.keyboardtype);
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                width: "336px",
                                                                                height: "225px"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/t9/back2.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "24px",
                                                                                    left: "22px",
                                                                                    width: "42px",
                                                                                    height: "42px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchCn", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/t9/123.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "69px",
                                                                                    left: "22px",
                                                                                    width: "42px",
                                                                                    height: "42px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchNum", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/t9/bigA.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "69px",
                                                                                    left: "22px",
                                                                                    width: "42px",
                                                                                    height: "42px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchLow", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && _vm_.upperFlag && "en" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/t9/a.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "69px",
                                                                                    left: "22px",
                                                                                    width: "42px",
                                                                                    height: "42px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchUpper", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && !_vm_.upperFlag && "en" === _vm_.lang;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "24px",
                                                                                    left: "66px",
                                                                                    width: "203px",
                                                                                    height: "42px",
                                                                                    backgroundColor: "#292b2f",
                                                                                    borderRadius: "999px",
                                                                                    borderTopColor: "#333333",
                                                                                    borderRightColor: "#333333",
                                                                                    borderBottomColor: "#333333",
                                                                                    borderLeftColor: "#333333",
                                                                                    borderStyle: "solid",
                                                                                    borderTopWidth: "2px",
                                                                                    borderRightWidth: "2px",
                                                                                    borderBottomWidth: "2px",
                                                                                    borderLeftWidth: "2px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                show: function() {
                                                                                    return _vm_.resultRow0.length > 0;
                                                                                },
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "31px",
                                                                                    left: "237px"
                                                                                },
                                                                                src: "/components/InputMethod/assets/full/down.png",
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("down", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        src: function() {
                                                                                            return "/components/InputMethod/assets/t9/" + _vm_.lang + ".png";
                                                                                        },
                                                                                        style: {
                                                                                            position: "absolute",
                                                                                            top: "24px",
                                                                                            left: "22px",
                                                                                            width: "42px",
                                                                                            height: "42px"
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onBtnClick("lang", evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                },
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "-3px",
                                                                                    left: "168px",
                                                                                    width: "102px",
                                                                                    height: "28px",
                                                                                    justifyContent: "flex-end"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.waitingList;
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "$item"
                                                                                }
                                                                            }, function($idx, $item) {
                                                                                return [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "waiting-keys"
                                                                                            ],
                                                                                            style: function() {
                                                                                                return __webpack_require__.g.$translateStyle$("color:" + ($idx === _vm_.waitingIndex ? "rgb(13,132,255)" : "white") + ";");
                                                                                            },
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onSelectWaiting($idx, evt);
                                                                                                }
                                                                                            },
                                                                                            value: function() {
                                                                                                return _vm_.waitingList[$idx];
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            })
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "-3px",
                                                                                    left: "66px",
                                                                                    width: "102px",
                                                                                    height: "28px"
                                                                                },
                                                                                show: function() {
                                                                                    return ("cn" === _vm_.lang || "jp" === _vm_.lang) && "" === _vm_.downFlag && !_vm_.numFlag && _vm_.cval;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "caltext"
                                                                                    ],
                                                                                    style: {
                                                                                        width: "102px"
                                                                                    },
                                                                                    value: function() {
                                                                                        return _vm_.cvalDisplay + "_";
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "27px",
                                                                                    left: "74px",
                                                                                    width: "163px",
                                                                                    height: "36px"
                                                                                },
                                                                                show: function() {
                                                                                    return ("cn" === _vm_.lang || "jp" === _vm_.lang) && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("scroll", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    scrollX: function() {
                                                                                        return true;
                                                                                    },
                                                                                    style: {
                                                                                        position: "absolute",
                                                                                        left: "0px",
                                                                                        width: "100%",
                                                                                        height: "29px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            position: "absolute",
                                                                                            left: "0px",
                                                                                            height: "29px",
                                                                                            paddingLeft: "14px",
                                                                                            paddingRight: "14px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.resultRow0;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "$item"
                                                                                        }
                                                                                    }, function($idx, $item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    show: function() {
                                                                                                        return _vm_.resultRow0.length > $idx;
                                                                                                    },
                                                                                                    classList: [
                                                                                                        "calbtn02"
                                                                                                    ],
                                                                                                    style: {
                                                                                                        paddingRight: "7px"
                                                                                                    },
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onRsSelect(_vm_.resultRow0[$idx], evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return _vm_.resultRow0[$idx];
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "24px",
                                                                                    left: "66px",
                                                                                    width: "203px",
                                                                                    height: "42px",
                                                                                    alignContent: "center",
                                                                                    alignItems: "center",
                                                                                    justifyContent: "center"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchNum", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    src: "/components/InputMethod/assets/full/123_boardless.png"
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return "down" === _vm_.downFlag;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("scroll", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "list3",
                                                                                            "expanded-scroll"
                                                                                        ],
                                                                                        scrollY: function() {
                                                                                            return true;
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__ce__("div", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "expanded-candidates"
                                                                                            ]
                                                                                        }
                                                                                    }, [
                                                                                        aiot.__cf__({
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                exp: function() {
                                                                                                    return _vm_.resultList2;
                                                                                                },
                                                                                                key: "$idx",
                                                                                                value: "item"
                                                                                            }
                                                                                        }, function($idx, item) {
                                                                                            return [
                                                                                                aiot.__ce__("text", {
                                                                                                    __vm__: _vm_,
                                                                                                    __opts__: {
                                                                                                        classList: [
                                                                                                            "calbtn-down-text"
                                                                                                        ],
                                                                                                        events: {
                                                                                                            click: function(evt) {
                                                                                                                return _vm_.onRsSelect(item, evt);
                                                                                                            }
                                                                                                        },
                                                                                                        value: function() {
                                                                                                            return item;
                                                                                                        }
                                                                                                    }
                                                                                                }, [])
                                                                                            ];
                                                                                        })
                                                                                    ])
                                                                                ])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "69px",
                                                                                    left: "66px",
                                                                                    width: "206px",
                                                                                    height: "42px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("select", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "选择"
                                                                                }
                                                                            }, []),
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.keys["t9"][0];
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "item"
                                                                                }
                                                                            }, function($idx, item) {
                                                                                return [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "calbtnt9"
                                                                                            ],
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                }
                                                                                            },
                                                                                            value: function() {
                                                                                                return item.toUpperCase();
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            })
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "114px",
                                                                                    left: "66px",
                                                                                    width: "206px",
                                                                                    height: "42px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.keys["t9"][1];
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "item"
                                                                                }
                                                                            }, function($idx, item) {
                                                                                return [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "calbtnt9"
                                                                                            ],
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                }
                                                                                            },
                                                                                            value: function() {
                                                                                                return item.toUpperCase();
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            })
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "159px",
                                                                                    left: "66px",
                                                                                    width: "206px",
                                                                                    height: "42px"
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.keys["t9"][2];
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "item"
                                                                                }
                                                                            }, function($idx, item) {
                                                                                return [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "calbtnt9"
                                                                                            ],
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                }
                                                                                            },
                                                                                            value: function() {
                                                                                                return item.toUpperCase();
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            })
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "24px",
                                                                                    left: "66px",
                                                                                    width: "206px",
                                                                                    height: "42px"
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("7", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "7"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("8", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "8"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("9", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "9"
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "69px",
                                                                                    left: "66px",
                                                                                    width: "206px",
                                                                                    height: "42px"
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("4", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "4"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("5", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "5"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("6", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "6"
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "114px",
                                                                                    left: "66px",
                                                                                    width: "206px",
                                                                                    height: "42px"
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("1", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "1"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("2", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "2"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("3", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "3"
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "159px",
                                                                                    left: "66px",
                                                                                    width: "206px",
                                                                                    height: "42px"
                                                                                },
                                                                                show: function() {
                                                                                    return _vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("\uFF0C", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "，"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("0", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "0"
                                                                                }
                                                                            }, []),
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "calbtnt9"
                                                                                    ],
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onSelect("\u3002", evt);
                                                                                        }
                                                                                    },
                                                                                    value: "。"
                                                                                }
                                                                            }, [])
                                                                        ]),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/t9/del.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "24px",
                                                                                    left: "272px",
                                                                                    width: "42px",
                                                                                    height: "42px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("D", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/t9/space.png",
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "69px",
                                                                                    left: "272px",
                                                                                    width: "42px",
                                                                                    height: "42px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("space", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    top: "143px",
                                                                                    left: "55px"
                                                                                },
                                                                                src: "/components/InputMethod/assets/full/up.png",
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("down", evt);
                                                                                    }
                                                                                },
                                                                                show: function() {
                                                                                    return "down" === _vm_.downFlag;
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ])
                                                                ];
                                                            })
                                                        ])
                                                    ];
                                                }),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return "rect" === _vm_.screentype;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                style: {
                                                                    width: "100%",
                                                                    height: "255px",
                                                                    flexDirection: "column"
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "T9" == _vm_.keyboardtype && !_vm_.numFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "-11px",
                                                                                width: "100%",
                                                                                height: "276px",
                                                                                justifyContent: "center"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    top: "77px",
                                                                                    height: "189px",
                                                                                    width: "100%",
                                                                                    alignItems: "stretch",
                                                                                    justifyContent: "space-between",
                                                                                    flexDirection: "column",
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "3px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "3px"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "keyboard-rows-rect-t9"
                                                                                    ]
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnt9",
                                                                                            "calbtnt9-rect"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect("select", evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__ce__("span", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            value: "选择"
                                                                                        }
                                                                                    }),
                                                                                    aiot.__ci__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            shown: function() {
                                                                                                return 0 != _vm_.waitingList.length;
                                                                                            }
                                                                                        }
                                                                                    }, function() {
                                                                                        return [
                                                                                            aiot.__ce__("span", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "waiting-keys"
                                                                                                    ],
                                                                                                    style: {
                                                                                                        color: "rgb(13, 132, 255)"
                                                                                                    },
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelectWaiting(_vm_.waitingIndex, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return _vm_.waitingList[_vm_.waitingIndex].toUpperCase();
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ]),
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["t9"][0];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtnt9",
                                                                                                    "calbtnt9-rect"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item.toUpperCase();
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "keyboard-rows-rect-t9"
                                                                                    ]
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["t9"][1];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtnt9",
                                                                                                    "calbtnt9-rect"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item.toUpperCase();
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "keyboard-rows-rect-t9"
                                                                                    ]
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["t9"][2];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtnt9",
                                                                                                    "calbtnt9-rect"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item.toUpperCase();
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ])
                                                                        ])
                                                                    ])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return !("T9" == _vm_.keyboardtype && !_vm_.numFlag);
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "-11px",
                                                                                width: "100%",
                                                                                height: "276px",
                                                                                justifyContent: "center"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("progress", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                percent: function() {
                                                                                    return _vm_.percent67;
                                                                                },
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    bottom: "12px",
                                                                                    width: "80px",
                                                                                    color: "#ffffff",
                                                                                    strokeWidth: "6px",
                                                                                    layerColor: "#262626"
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("scroll", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                id: "keyboard67",
                                                                                scrollX: function() {
                                                                                    return true;
                                                                                },
                                                                                events: {
                                                                                    scroll: function(evt) {
                                                                                        return _vm_.handelScroll(evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return !_vm_.numFlag;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__ce__("div", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            style: {
                                                                                                left: "6px",
                                                                                                flexDirection: "column"
                                                                                            }
                                                                                        }
                                                                                    }, [
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "0px",
                                                                                                    marginTop: "0px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["full"][0];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ]),
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "32px",
                                                                                                    marginTop: "-5px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["full"][1];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ]),
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "64px",
                                                                                                    marginTop: "-5px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["full"][2];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            }),
                                                                                            aiot.__ce__("image", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    src: "/components/InputMethod/assets/horizontal/space.png",
                                                                                                    style: {
                                                                                                        width: "60px",
                                                                                                        height: "60px"
                                                                                                    },
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onBtnClick("space", evt);
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ])
                                                                                    ])
                                                                                ];
                                                                            }),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return _vm_.numFlag && !_vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__ce__("div", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            style: {
                                                                                                left: "6px",
                                                                                                flexDirection: "column"
                                                                                            }
                                                                                        }
                                                                                    }, [
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "0px",
                                                                                                    marginTop: "0px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["sign"][0];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ]),
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "32px",
                                                                                                    marginTop: "-5px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["sign"][1];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ]),
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "64px",
                                                                                                    marginTop: "-5px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["sign"][2];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ])
                                                                                    ])
                                                                                ];
                                                                            }),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return _vm_.numFlag_jp;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__ce__("div", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            style: {
                                                                                                left: "6px",
                                                                                                flexDirection: "column"
                                                                                            }
                                                                                        }
                                                                                    }, [
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "0px",
                                                                                                    marginTop: "0px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["sign_jp"][0];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ]),
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "32px",
                                                                                                    marginTop: "-5px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["sign_jp"][1];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ]),
                                                                                        aiot.__ce__("div", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                style: {
                                                                                                    marginLeft: "64px",
                                                                                                    marginTop: "-5px",
                                                                                                    height: "60px"
                                                                                                }
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return _vm_.keys["sign_jp"][2];
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("text", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn67"
                                                                                                            ],
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onSelect(item, evt);
                                                                                                                }
                                                                                                            },
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ];
                                                                                            })
                                                                                        ])
                                                                                    ])
                                                                                ];
                                                                            })
                                                                        ])
                                                                    ])
                                                                ];
                                                            }),
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    style: {
                                                                        width: "100%",
                                                                        flexDirection: "row",
                                                                        justifyContent: "center",
                                                                        top: "6px",
                                                                        paddingTop: "0",
                                                                        paddingRight: "6px",
                                                                        paddingBottom: "0",
                                                                        paddingLeft: "6px"
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/cn.png",
                                                                                style: {
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    width: "60px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("lang", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.numFlag && "jp" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/jp.png",
                                                                                style: {
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    width: "60px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("lang", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return ("cn" === _vm_.lang || "jp" === _vm_.lang) && !_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    marginLeft: "6px",
                                                                                    flex: 1,
                                                                                    height: "60px",
                                                                                    backgroundColor: "#262626",
                                                                                    borderTopColor: "#333333",
                                                                                    borderRightColor: "#333333",
                                                                                    borderBottomColor: "#333333",
                                                                                    borderLeftColor: "#333333",
                                                                                    borderTopWidth: "3px",
                                                                                    borderRightWidth: "3px",
                                                                                    borderBottomWidth: "3px",
                                                                                    borderLeftWidth: "3px",
                                                                                    borderRadius: "100px",
                                                                                    flexDirection: "row",
                                                                                    alignItems: "center"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("scroll", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    id: "cvalWaiting",
                                                                                    scrollX: function() {
                                                                                        return true;
                                                                                    },
                                                                                    style: {
                                                                                        position: "absolute",
                                                                                        width: "85%",
                                                                                        height: "42px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            position: "absolute",
                                                                                            left: "0px",
                                                                                            height: "42px",
                                                                                            paddingLeft: "20px",
                                                                                            paddingRight: "20px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.resultRow0;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "$item"
                                                                                        }
                                                                                    }, function($idx, $item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    show: function() {
                                                                                                        return _vm_.resultRow0.length > $idx;
                                                                                                    },
                                                                                                    classList: [
                                                                                                        "calbtn02"
                                                                                                    ],
                                                                                                    style: {
                                                                                                        paddingRight: "10px"
                                                                                                    },
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onRsSelect(_vm_.resultRow0[$idx], evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return _vm_.resultRow0[$idx];
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ]),
                                                                            aiot.__ci__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    shown: function() {
                                                                                        return _vm_.resultRow0.length > 0;
                                                                                    }
                                                                                }
                                                                            }, function() {
                                                                                return [
                                                                                    aiot.__ce__("image", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            style: {
                                                                                                position: "absolute",
                                                                                                right: "5px",
                                                                                                width: "60px",
                                                                                                height: "40px"
                                                                                            },
                                                                                            src: "/components/InputMethod/assets/horizontal/down2.png",
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onBtnClick("down", evt);
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            })
                                                                        ])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/en.png",
                                                                                style: {
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    width: "60px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("lang", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return "" === _vm_.downFlag && _vm_.upperFlag && "en" === _vm_.lang && !_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/bigA.png",
                                                                                style: {
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    marginLeft: "6px",
                                                                                    width: "94px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchLow", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.upperFlag && "en" === _vm_.lang && !_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/a.png",
                                                                                style: {
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    marginLeft: "6px",
                                                                                    width: "94px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchUpper", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/123.png",
                                                                                style: {
                                                                                    marginLeft: "6px",
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    width: "94px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchNum", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return _vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/back2.png",
                                                                                style: {
                                                                                    marginLeft: "6px",
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    width: "159px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("switchCn", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return !_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/del.png",
                                                                                style: {
                                                                                    marginLeft: "6px",
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px",
                                                                                    width: "60px",
                                                                                    height: "60px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("D", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return !!_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/horizontal/del2.png",
                                                                                style: {
                                                                                    marginLeft: "6px",
                                                                                    paddingTop: "6px",
                                                                                    paddingRight: "6px",
                                                                                    paddingBottom: "6px",
                                                                                    paddingLeft: "6px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("D", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                })
                                                            ]),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "down" === _vm_.downFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                left: "0px",
                                                                                top: "0px",
                                                                                width: "100%",
                                                                                height: "252px",
                                                                                backgroundColor: "black",
                                                                                justifyContent: "center",
                                                                                flexDirection: "column",
                                                                                alignItems: "center"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "list67"
                                                                                ]
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("scroll", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "expanded-scroll"
                                                                                    ],
                                                                                    scrollY: function() {
                                                                                        return true;
                                                                                    },
                                                                                    style: {
                                                                                        width: "100%",
                                                                                        height: "100%"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "expanded-candidates"
                                                                                        ]
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.resultList2;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn-down-text"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onRsSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ])
                                                                        ]),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    marginTop: "5px"
                                                                                },
                                                                                src: "/components/InputMethod/assets/horizontal/up2.png",
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onBtnClick("down", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ])
                                                                ];
                                                            })
                                                        ])
                                                    ];
                                                }),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return "pill-shaped" === _vm_.screentype;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                style: {
                                                                    width: "100%",
                                                                    height: "305px"
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    style: {
                                                                        position: "absolute",
                                                                        left: "0px",
                                                                        top: "34px",
                                                                        width: "100%",
                                                                        height: "276px"
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ce__("progress", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        percent: function() {
                                                                            return 30 + _vm_.percent66;
                                                                        },
                                                                        type: "arc",
                                                                        style: function() {
                                                                            return __webpack_require__.g.$translateStyle$("start-angle:204deg;total-angle:-48deg;width:188px;height:188px;top:82px;left:2px;position:absolute;color:#ffffff;stroke-width:6px;layer-color:#262626;margin-left: " + (_vm_.screenWidth - 192) / 2 + "px;");
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("scroll", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        id: "keyboard66",
                                                                        scrollX: function() {
                                                                            return true;
                                                                        },
                                                                        events: {
                                                                            scroll: function(evt) {
                                                                                return _vm_.handelScroll(evt);
                                                                            }
                                                                        },
                                                                        style: function() {
                                                                            return __webpack_require__.g.$translateStyle$("padding-left: " + (_vm_.screenWidth - 192) / 2 + "px;padding-right: " + (_vm_.screenWidth - 192) / 2 + "px;");
                                                                        }
                                                                    }
                                                                }, [
                                                                    aiot.__ci__({
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            shown: function() {
                                                                                return !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, function() {
                                                                        return [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        left: "3px",
                                                                                        flexDirection: "column"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "0px",
                                                                                            marginTop: "0px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["full"][0];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ]),
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "32px",
                                                                                            marginTop: "-5px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["full"][1];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ]),
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "64px",
                                                                                            marginTop: "-5px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["full"][2];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    }),
                                                                                    aiot.__ce__("image", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            src: "/components/InputMethod/assets/arc/space.png",
                                                                                            style: {
                                                                                                width: "60px",
                                                                                                height: "60px"
                                                                                            },
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onBtnClick("space", evt);
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ])
                                                                            ])
                                                                        ];
                                                                    }),
                                                                    aiot.__ci__({
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            shown: function() {
                                                                                return _vm_.numFlag && !_vm_.numFlag_jp;
                                                                            }
                                                                        }
                                                                    }, function() {
                                                                        return [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        left: "3px",
                                                                                        flexDirection: "column"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "0px",
                                                                                            marginTop: "0px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign"][0];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ]),
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "32px",
                                                                                            marginTop: "-5px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign"][1];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ]),
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "64px",
                                                                                            marginTop: "-5px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign"][2];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ])
                                                                        ];
                                                                    }),
                                                                    aiot.__ci__({
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            shown: function() {
                                                                                return _vm_.numFlag_jp;
                                                                            }
                                                                        }
                                                                    }, function() {
                                                                        return [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        left: "3px",
                                                                                        flexDirection: "column"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "0px",
                                                                                            marginTop: "0px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign_jp"][0];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ]),
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "32px",
                                                                                            marginTop: "-5px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign_jp"][1];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ]),
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            marginLeft: "64px",
                                                                                            marginTop: "-5px",
                                                                                            height: "60px"
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.keys["sign_jp"][2];
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn66"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ])
                                                                        ];
                                                                    })
                                                                ])
                                                            ]),
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    style: function() {
                                                                        return __webpack_require__.g.$translateStyle$("position: absolute;left: " + (_vm_.screenWidth - 192) / 2 + "px;top: 0px;width: 192px;height: 110px;");
                                                                    },
                                                                    static: true
                                                                }
                                                            }, [
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        style: {
                                                                            position: "absolute",
                                                                            left: "3px",
                                                                            top: "47px",
                                                                            width: "186px",
                                                                            height: "60px"
                                                                        },
                                                                        src: "/components/InputMethod/assets/arc/search.png"
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("scroll", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        id: "cvalWaiting",
                                                                        scrollX: function() {
                                                                            return true;
                                                                        },
                                                                        style: {
                                                                            position: "absolute",
                                                                            left: "15px",
                                                                            top: "56px",
                                                                            width: "144px",
                                                                            height: "42px"
                                                                        }
                                                                    }
                                                                }, [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                left: "0px",
                                                                                top: "0px",
                                                                                height: "42px",
                                                                                paddingRight: "20px"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.resultRow0;
                                                                                },
                                                                                key: "$idx",
                                                                                value: "$item"
                                                                            }
                                                                        }, function($idx, $item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        show: function() {
                                                                                            return _vm_.resultRow0.length > $idx;
                                                                                        },
                                                                                        classList: [
                                                                                            "calbtn02"
                                                                                        ],
                                                                                        style: {
                                                                                            paddingRight: "10px"
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onRsSelect(_vm_.resultRow0[$idx], evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return _vm_.resultRow0[$idx];
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })
                                                                    ])
                                                                ]),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        show: function() {
                                                                            return _vm_.resultRow0.length > 0;
                                                                        },
                                                                        style: {
                                                                            position: "absolute",
                                                                            left: "120px",
                                                                            top: "57px",
                                                                            width: "60px",
                                                                            height: "40px"
                                                                        },
                                                                        src: "/components/InputMethod/assets/arc/down2.png",
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("down", evt);
                                                                            }
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        src: function() {
                                                                            return "/components/InputMethod/assets/arc/" + _vm_.lang + ".png";
                                                                        },
                                                                        style: {
                                                                            position: "absolute",
                                                                            top: "0px",
                                                                            left: "9px",
                                                                            width: "48px",
                                                                            height: "42px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("lang", evt);
                                                                            }
                                                                        },
                                                                        show: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.numFlag && !_vm_.numFlag_jp;
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        src: "/components/InputMethod/assets/arc/back2.png",
                                                                        style: {
                                                                            position: "absolute",
                                                                            top: "0px",
                                                                            left: "9px",
                                                                            width: "48px",
                                                                            height: "42px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("switchCn", evt);
                                                                            }
                                                                        },
                                                                        show: function() {
                                                                            return _vm_.numFlag && "cn" === _vm_.lang || _vm_.numFlag_jp && "jp" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        src: "/components/InputMethod/assets/arc/123.png",
                                                                        style: {
                                                                            position: "absolute",
                                                                            left: "70px",
                                                                            top: "0px",
                                                                            width: "52px",
                                                                            height: "42px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("switchNum", evt);
                                                                            }
                                                                        },
                                                                        show: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        src: "/components/InputMethod/assets/arc/123.png",
                                                                        style: {
                                                                            position: "absolute",
                                                                            left: "70px",
                                                                            top: "0px",
                                                                            width: "52px",
                                                                            height: "42px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("switchNum_jp", evt);
                                                                            }
                                                                        },
                                                                        show: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.numFlag_jp && "jp" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        src: "/components/InputMethod/assets/arc/bigA.png",
                                                                        style: {
                                                                            position: "absolute",
                                                                            top: "0px",
                                                                            left: "72px",
                                                                            width: "48px",
                                                                            height: "42px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("switchLow", evt);
                                                                            }
                                                                        },
                                                                        show: function() {
                                                                            return "" === _vm_.downFlag && _vm_.upperFlag && "en" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        src: "/components/InputMethod/assets/arc/a.png",
                                                                        style: {
                                                                            position: "absolute",
                                                                            top: "0px",
                                                                            left: "72px",
                                                                            width: "48px",
                                                                            height: "42px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("switchUpper", evt);
                                                                            }
                                                                        },
                                                                        show: function() {
                                                                            return "" === _vm_.downFlag && !_vm_.upperFlag && "en" === _vm_.lang;
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        src: "/components/InputMethod/assets/arc/del.png",
                                                                        style: {
                                                                            position: "absolute",
                                                                            left: "135px",
                                                                            top: "0px",
                                                                            width: "48px",
                                                                            height: "42px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.onBtnClick("D", evt);
                                                                            }
                                                                        }
                                                                    }
                                                                }, [])
                                                            ]),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "down" === _vm_.downFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "47px",
                                                                                width: "100%",
                                                                                height: "263px",
                                                                                backgroundColor: "black"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: function() {
                                                                                    return __webpack_require__.g.$translateStyle$("position: absolute;left: " + (_vm_.screenWidth - 192) / 2 + "px;width: 192px;height: 263px;");
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("scroll", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    scrollY: function() {
                                                                                        return true;
                                                                                    },
                                                                                    classList: [
                                                                                        "list66",
                                                                                        "expanded-scroll"
                                                                                    ]
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "expanded-candidates",
                                                                                            "expanded-candidates66"
                                                                                        ]
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return _vm_.resultList2;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("text", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "calbtn-down-text"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.onRsSelect(item, evt);
                                                                                                        }
                                                                                                    },
                                                                                                    value: function() {
                                                                                                        return item;
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ]),
                                                                            aiot.__ce__("image", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        position: "absolute",
                                                                                        top: "196px",
                                                                                        left: "56px",
                                                                                        width: "80px",
                                                                                        height: "60px"
                                                                                    },
                                                                                    src: "/components/InputMethod/assets/arc/up2.png",
                                                                                    events: {
                                                                                        click: function(evt) {
                                                                                            return _vm_.onBtnClick("down", evt);
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ])
                                                                    ])
                                                                ];
                                                            })
                                                        ])
                                                    ];
                                                })
                                            ])
                                        ])
                                    ];
                                })
                            ]);
                        };
                        module.exports = function($app_exports$) {
                            $app_script$({}, $app_exports$, $app_require$1);
                            $app_exports$.default.template = $app_template$;
                            $app_exports$.default.style = $app_style$;
                        };
                    },
                    "./src/components/InputMethod/assets/dicUtil.js" (__unused_rspack_module, exports) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.createInputMethod = createInputMethod;
                        function pushWordHits(val, arr) {
                            if (!val) return;
                            if (Array.isArray(val)) {
                                for(var i = 0; i < val.length; i++)if (val[i] && -1 === arr.indexOf(val[i])) arr.push(val[i]);
                            } else if (-1 === arr.indexOf(val)) arr.push(val);
                        }
                        let SimpleInputMethod = {
                            dict: {}
                        };
                        function createInputMethod() {
                            const engine = Object.create(SimpleInputMethod);
                            engine.dict = {
                                shards: {}
                            };
                            return engine;
                        }
                        SimpleInputMethod.initDict = function(data) {
                            this.dict.py2hz = data.chars;
                            this.dict.py2hz2 = {
                                i: 'i'
                            };
                            this.dict.syllableSet = new Set(data.syllables);
                            for(const key in data.chars){
                                const first = key[0];
                                if (!this.dict.py2hz2[first]) this.dict.py2hz2[first] = data.chars[key];
                                this.dict.syllableSet.add(key);
                            }
                        };
                        function getWord(dict, key) {
                            const shard = dict.shards[key[0]];
                            return shard && shard.words[key];
                        }
                        SimpleInputMethod.installShard = function(letter, shard) {
                            const keys = Object.keys(shard.words);
                            for (const index of [
                                shard.initials,
                                shard.forward
                            ]){
                                for(const key in index){
                                    const references = index[key];
                                    for(let i = 0; i < references.length; i++)references[i] = keys[references[i]];
                                }
                            }
                            this.dict.shards[letter] = shard;
                        };
                        SimpleInputMethod.requiredShards = function(pinyin) {
                            const letters = [];
                            const add = (key)=>{
                                const first = key && key[0];
                                if (first && /^[a-z]$/.test(first) && -1 === letters.indexOf(first)) letters.push(first);
                            };
                            add(pinyin);
                            let offset = 0;
                            while(offset < pinyin.length){
                                let token = pinyin[offset];
                                for(let length = Math.min(6, pinyin.length - offset); length >= 1; length--){
                                    const part = pinyin.substr(offset, length);
                                    if (this.dict.syllableSet.has(part)) {
                                        token = part;
                                        break;
                                    }
                                }
                                add(token);
                                offset += token.length;
                            }
                            const raw = this.segmentPinyin(pinyin);
                            const stitched = raw && this.tryStitchTrailing(raw);
                            for (const result of [
                                raw,
                                stitched
                            ])if (result) {
                                for (const syl of result.segs)add(syl);
                                add(result.rest);
                            }
                            return letters;
                        };
                        SimpleInputMethod.getSingleHanzi = function(pinyin, lang = 'cn') {
                            if ('cn' === lang) return (this.dict.py2hz2 || {})[pinyin] || (this.dict.py2hz || {})[pinyin] || '';
                            if ('jp' === lang) return (this.dict.romaji2kanji || {})[pinyin] || '';
                            return '';
                        };
                        function getSylTopChar(dict, syl) {
                            const c = dict.py2hz[syl] || '';
                            if (c) return c[0];
                            const w = getWord(dict, syl);
                            if (w) {
                                const f = Array.isArray(w) ? w[0] : w;
                                return f ? f[0] : '';
                            }
                            return '';
                        }
                        SimpleInputMethod.segmentPinyin = function(pinyin) {
                            if (!pinyin) return null;
                            const set = this.dict.syllableSet;
                            const result = [];
                            const pos = [];
                            let i = 0;
                            const maxLen = 24;
                            while(i < pinyin.length && i < maxLen){
                                let matched = '';
                                for(let len = Math.min(6, pinyin.length - i); len >= 1; len--){
                                    const s = pinyin.substr(i, len);
                                    if (set.has(s)) {
                                        matched = s;
                                        break;
                                    }
                                }
                                if (!matched) break;
                                result.push(matched);
                                i += matched.length;
                                pos.push(i);
                            }
                            let rest = pinyin.substr(i);
                            const DUMMY_ENDING = {
                                m: 1,
                                n: 1,
                                ng: 1,
                                hm: 1,
                                hng: 1
                            };
                            if (!rest && result.length >= 2) {
                                const lastSeg = result[result.length - 1];
                                if (DUMMY_ENDING[lastSeg]) {
                                    rest = result.pop();
                                    pos.pop();
                                }
                            }
                            if (!rest && 1 === result.length) return null;
                            if (0 === result.length) return null;
                            return {
                                segs: result,
                                rest: rest,
                                pos: pos
                            };
                        };
                        SimpleInputMethod.completeSyllable = function(prefix, prevSyl) {
                            if (!prefix) return '';
                            const COMMON = {
                                z: 'zai',
                                m: 'ma',
                                b: 'bu',
                                d: 'de',
                                g: 'ge',
                                h: 'he',
                                j: 'ji',
                                k: 'ke',
                                l: 'le',
                                n: 'ne',
                                q: 'qi',
                                r: 'ren',
                                s: 'shi',
                                t: 'ta',
                                w: 'wo',
                                x: 'xi',
                                y: 'yi',
                                zh: 'zhe',
                                ch: 'chi',
                                sh: 'shi',
                                p: 'ping',
                                f: 'fa',
                                c: 'ci',
                                a: 'ai',
                                o: 'ou'
                            };
                            const set = this.dict.syllableSet;
                            const candidates = [];
                            for (const syl of set)if (0 === syl.indexOf(prefix) && syl.length > prefix.length) candidates.push(syl);
                            if (0 === candidates.length) return '';
                            if (prevSyl) {
                                for (const c of candidates)if (getWord(this.dict, prevSyl + c)) return c;
                            }
                            if (COMMON[prefix]) return COMMON[prefix];
                            return candidates[0];
                        };
                        SimpleInputMethod.tryStitchTrailing = function(segResult) {
                            if (!segResult || !segResult.rest) return segResult;
                            const { segs, rest, pos } = segResult;
                            if (!rest) return segResult;
                            const last = segs[segs.length - 1];
                            if (last.length > 2) return segResult;
                            const combined = last + rest;
                            if (this.dict.syllableSet.has(combined)) {
                                const newSegs = segs.slice(0, -1).concat([
                                    combined
                                ]);
                                const newPos = pos.slice();
                                newPos[newPos.length - 1] = (newPos[newPos.length - 1] || 0) + rest.length;
                                return {
                                    segs: newSegs,
                                    rest: '',
                                    pos: newPos
                                };
                            }
                            if (last.length <= 2) {
                                const cleanSegs = segs.slice(0, -1);
                                const cleanPos = pos.slice(0, -1);
                                if (cleanSegs.length >= 2) return {
                                    segs: cleanSegs,
                                    rest: '',
                                    pos: cleanPos
                                };
                            }
                            return segResult;
                        };
                        SimpleInputMethod.matchMixedWords = function(pinyin) {
                            if (!pinyin) return null;
                            const set = this.dict.syllableSet;
                            const tokens = [];
                            const offsets = [];
                            let i = 0;
                            while(i < pinyin.length){
                                let matched = '';
                                for(let len = Math.min(6, pinyin.length - i); len >= 1; len--){
                                    const s = pinyin.substr(i, len);
                                    if (set.has(s)) {
                                        matched = s;
                                        break;
                                    }
                                }
                                if (matched) {
                                    tokens.push(matched);
                                    i += matched.length;
                                } else {
                                    tokens.push(pinyin[i]);
                                    i += 1;
                                }
                                offsets.push(i);
                            }
                            if (tokens.length < 2) return null;
                            let mixedAbbr = '';
                            for(var ti = 0; ti < tokens.length; ti++)mixedAbbr += tokens[ti][0];
                            const idx = (this.dict.shards[pinyin[0]] || {}).initials || {};
                            const matchedKeys = idx[mixedAbbr] || [];
                            if (0 === matchedKeys.length) return null;
                            const hits = [];
                            for(var ki = 0; ki < matchedKeys.length && hits.length < 8; ki++){
                                const key = matchedKeys[ki];
                                const keySegs = this.segmentPinyin(key);
                                if (keySegs && keySegs.segs && keySegs.segs.length === tokens.length) {
                                    var syls = keySegs.segs;
                                    var ok = true;
                                    for(var j = 0; j < tokens.length; j++){
                                        var t = tokens[j];
                                        var s = syls[j];
                                        if (t.length > 1) {
                                            if (t !== s) {
                                                ok = false;
                                                break;
                                            }
                                        } else if (t !== s[0]) {
                                            ok = false;
                                            break;
                                        }
                                    }
                                    if (ok) hits.push({
                                        key: key,
                                        syls: syls,
                                        offsets: offsets
                                    });
                                }
                            }
                            return hits.length > 0 ? hits : null;
                        };
                        SimpleInputMethod.getSegmentedDisplay = function(pinyin) {
                            if (!pinyin) return '';
                            if (!this.dict.syllableSet) return pinyin;
                            var len = pinyin.length;
                            if (1 === len || this.dict.syllableSet.has(pinyin)) return pinyin;
                            const set = this.dict.syllableSet;
                            const tokens = [];
                            let ii = 0;
                            while(ii < len){
                                let mtch = '';
                                for(let l = Math.min(6, len - ii); l >= 1; l--)if (set.has(pinyin.substr(ii, l))) {
                                    mtch = pinyin.substr(ii, l);
                                    break;
                                }
                                if (mtch) {
                                    tokens.push(mtch);
                                    ii += mtch.length;
                                } else {
                                    tokens.push(pinyin[ii]);
                                    ii += 1;
                                }
                            }
                            if (tokens.length >= 2) return tokens.join("'");
                            return pinyin;
                        };
                        SimpleInputMethod.getMultiHanzi = function(pinyin, lang = 'cn') {
                            const empty = {
                                words: [],
                                composed: '',
                                segs: null
                            };
                            if ('cn' !== lang) return empty;
                            if (!this.dict.syllableSet) return empty;
                            const wordHits = [];
                            var matchSource = '';
                            if (getWord(this.dict, pinyin)) {
                                pushWordHits(getWord(this.dict, pinyin), wordHits);
                                matchSource = 'exact';
                            }
                            if (0 === wordHits.length) {
                                const max = Math.min(pinyin.length, 12);
                                for(let len = max; len >= 2; len--){
                                    const head = pinyin.substr(0, len);
                                    if (getWord(this.dict, head)) {
                                        pushWordHits(getWord(this.dict, head), wordHits);
                                        matchSource = 'prefix';
                                        break;
                                    }
                                }
                            }
                            if (0 === wordHits.length && pinyin.length >= 2 && !this.dict.syllableSet.has(pinyin)) {
                                const pref = pinyin.substr(0, 2);
                                const fwdIdx = (this.dict.shards[pinyin[0]] || {}).forward || {};
                                const candidates = fwdIdx[pref] || [];
                                let fwdCount = 0;
                                for(let ki = 0; ki < candidates.length && fwdCount < 6; ki++)if (0 === candidates[ki].indexOf(pinyin)) {
                                    pushWordHits(getWord(this.dict, candidates[ki]), wordHits);
                                    matchSource = 'forward';
                                    fwdCount++;
                                }
                            }
                            if (0 === wordHits.length && pinyin.length >= 2 && pinyin.length <= 8 && !this.dict.syllableSet.has(pinyin)) {
                                const idx = (this.dict.shards[pinyin[0]] || {}).initials || {};
                                const keys = idx[pinyin] || [];
                                for(let k = 0; k < keys.length && k < 6; k++){
                                    pushWordHits(getWord(this.dict, keys[k]), wordHits);
                                    matchSource = 'initials';
                                }
                            }
                            var mixedInfo = null;
                            if (0 === wordHits.length && pinyin.length >= 2 && pinyin.length <= 8 && !this.dict.syllableSet.has(pinyin)) {
                                const mixed = this.matchMixedWords(pinyin);
                                if (mixed && mixed.length > 0) {
                                    for(let mi = 0; mi < mixed.length; mi++)pushWordHits(getWord(this.dict, mixed[mi].key), wordHits);
                                    matchSource = 'mixed';
                                    mixedInfo = mixed[0];
                                }
                            }
                            const rawSeg = this.segmentPinyin(pinyin);
                            const segResult = rawSeg ? this.tryStitchTrailing(rawSeg) : null;
                            let segs = segResult ? segResult.segs : null;
                            let pos = segResult ? segResult.pos : null;
                            const rest = segResult ? segResult.rest : '';
                            if (segs) {
                                const DUMMY = {
                                    m: 1,
                                    n: 1,
                                    ng: 1,
                                    hm: 1,
                                    hng: 1
                                };
                                const keep = [];
                                const keepPos = [];
                                for(let j = 0; j < segs.length; j++)if (DUMMY[segs[j]]) {
                                    if ((this.dict.py2hz[segs[j]] || '')[0]) {
                                        keep.push(segs[j]);
                                        keepPos.push(pos[j]);
                                    }
                                } else {
                                    keep.push(segs[j]);
                                    keepPos.push(pos[j]);
                                }
                                segs = keep.length > 0 ? keep : segs;
                                pos = keep.length > 0 ? keepPos : pos;
                            }
                            let sylTopChars = [];
                            if (segs) {
                                for(let j = 0; j < segs.length; j++){
                                    const ch = getSylTopChar(this.dict, segs[j]);
                                    if (ch) sylTopChars.push({
                                        char: ch,
                                        offset: pos[j]
                                    });
                                }
                            }
                            if (segs && rest) {
                                const prevSyl = segs.length >= 1 ? segs[segs.length - 1] : '';
                                const completed = this.completeSyllable(rest, prevSyl);
                                if (completed) {
                                    segs = segs.concat([
                                        completed
                                    ]);
                                    const rawOffset = (pos.length > 0 ? pos[pos.length - 1] : 0) + completed.length;
                                    const lastOffset = Math.min(rawOffset, pinyin.length);
                                    const ch = getSylTopChar(this.dict, completed);
                                    if (ch) sylTopChars.push({
                                        char: ch,
                                        offset: lastOffset
                                    });
                                }
                            }
                            let composed = '';
                            if (segs) {
                                const result = [];
                                let i = 0;
                                while(i < segs.length){
                                    let matched = false;
                                    for(let len = Math.min(4, segs.length - i); len >= 2; len--){
                                        const key = segs.slice(i, i + len).join('');
                                        const hit = getWord(this.dict, key);
                                        if (hit) {
                                            result.push(Array.isArray(hit) ? hit[0] : hit);
                                            i += len;
                                            matched = true;
                                            break;
                                        }
                                    }
                                    if (!matched) {
                                        const ch = getSylTopChar(this.dict, segs[i]);
                                        result.push(ch);
                                        i++;
                                    }
                                }
                                composed = result.join('');
                                if (composed.length !== segs.length) composed = '';
                            }
                            const wout = [];
                            for (const w of wordHits)if (w && -1 === wout.indexOf(w)) wout.push(w);
                            if ('initials' === matchSource && pinyin.length >= 2) {
                                const abbrChars = [];
                                for(var wi = 0; wi < wout.length && abbrChars.length < 12; wi++){
                                    var word = wout[wi];
                                    for(var ci = 0; ci < word.length && abbrChars.length < 12; ci++){
                                        var ch = word[ci];
                                        var offset = ci + 1;
                                        var found = false;
                                        for(var ai = 0; ai < abbrChars.length; ai++)if (abbrChars[ai].char === ch && abbrChars[ai].offset === offset) {
                                            found = true;
                                            break;
                                        }
                                        if (!found) abbrChars.push({
                                            char: ch,
                                            offset: offset
                                        });
                                    }
                                }
                                if (abbrChars.length > 0) sylTopChars = abbrChars;
                            } else if (!segs && wout.length > 0) {
                                const fullChars = [];
                                for(var fi = 0; fi < wout.length && fullChars.length < 8; fi++){
                                    const fch = wout[fi].charAt(0) || '';
                                    let fdup = false;
                                    for(let di = 0; di < fullChars.length; di++)if (fullChars[di].char === fch) {
                                        fdup = true;
                                        break;
                                    }
                                    if (fch && !fdup) fullChars.push({
                                        char: fch,
                                        offset: pinyin.length
                                    });
                                }
                                if (fullChars.length > 0) sylTopChars = fullChars;
                            }
                            if ('mixed' === matchSource && mixedInfo && mixedInfo.syls) {
                                var miSyls = mixedInfo.syls;
                                var mchars = [];
                                for(var mj = 0; mj < miSyls.length; mj++){
                                    var mch = getSylTopChar(this.dict, miSyls[mj]);
                                    if (mch) mchars.push({
                                        char: mch,
                                        offset: mixedInfo.offsets[mj]
                                    });
                                }
                                if (mchars.length > 0) sylTopChars = mchars;
                            }
                            return {
                                words: wout,
                                composed: composed,
                                segs: segs,
                                sylTopChars: sylTopChars
                            };
                        };
                        SimpleInputMethod.getHanzi = function(pinyin, lang = 'cn') {
                            if ('cn' === lang && !this.dict.syllableSet) return {
                                chars: [],
                                matched: '',
                                multi: null
                            };
                            let chars = [];
                            let matched = '';
                            let result = this.getSingleHanzi(pinyin, lang);
                            if (result) {
                                chars = result.split('');
                                matched = pinyin;
                            } else {
                                let max = Math.min(pinyin.length, 6);
                                for(let len = max; len >= 1; len--){
                                    let head = pinyin.substr(0, len);
                                    let rs = this.getSingleHanzi(head, lang);
                                    if (rs) {
                                        chars = rs.split('');
                                        matched = head;
                                        break;
                                    }
                                }
                            }
                            let multi = null;
                            if ('cn' === lang) multi = this.getMultiHanzi(pinyin, lang);
                            return {
                                chars,
                                matched,
                                multi
                            };
                        };
                    },
                    "./src/components/InputMethod/assets/dictionaryLoader.js" (__unused_rspack_module, exports, __webpack_require__) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.createDictionaryLoader = createDictionaryLoader;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.file"));
                        var _dicUtil = __webpack_require__("./src/components/InputMethod/assets/dicUtil.js");
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        const DEFAULT_ROOT = '/components/InputMethod/assets/dictionary/';
                        function createDictionaryLoader(root = DEFAULT_ROOT, readText = (options)=>_system.default.readText(options)) {
                            let engine = (0, _dicUtil.createInputMethod)();
                            let pending = null;
                            let reading = false;
                            let generation = 0;
                            let language = '';
                            let disposed = false;
                            function pump() {
                                if (reading || !pending || disposed) return;
                                const request = pending;
                                if (language !== request.lang) {
                                    engine = (0, _dicUtil.createInputMethod)();
                                    language = request.lang;
                                }
                                if (!request.word || 'cn' !== language && 'jp' !== language) {
                                    pending = null;
                                    request.callback({
                                        chars: [],
                                        matched: '',
                                        multi: null
                                    }, request.word);
                                    return;
                                }
                                let resource = '';
                                if ('jp' === language) {
                                    if (!engine.dict.romaji2kanji) resource = 'jp';
                                } else if (engine.dict.syllableSet) {
                                    const letters = engine.requiredShards(request.word);
                                    for(const key in engine.dict.shards)if (-1 === letters.indexOf(key)) delete engine.dict.shards[key];
                                    for (const letter of letters)if (!engine.dict.shards[letter]) {
                                        resource = 'words-' + letter;
                                        break;
                                    }
                                } else resource = 'cn';
                                if (!resource) {
                                    pending = null;
                                    request.callback(engine.getHanzi(request.word, language), 'cn' === language ? engine.getSegmentedDisplay(request.word) : request.word);
                                    return;
                                }
                                reading = true;
                                const token = generation;
                                const requestedLanguage = language;
                                function finish(data, error) {
                                    reading = false;
                                    if (disposed) return;
                                    if (token !== generation || !pending || pending.lang !== requestedLanguage) return void pump();
                                    if (!error) {
                                        try {
                                            const parsed = JSON.parse(data.text);
                                            if ('cn' === resource) engine.initDict(parsed);
                                            else if ('jp' === resource) engine.dict.romaji2kanji = parsed;
                                            else engine.installShard(resource.slice(-1), parsed);
                                        } catch (failure) {
                                            error = failure;
                                        }
                                    }
                                    if (error) {
                                        const failed = pending;
                                        pending = null;
                                        engine = (0, _dicUtil.createInputMethod)();
                                        console.warn('InputMethod dictionary read failed: ' + resource + ': ' + (error.message || error));
                                        failed.callback({
                                            chars: [],
                                            matched: '',
                                            multi: null
                                        }, failed.word);
                                        return;
                                    }
                                    pump();
                                }
                                try {
                                    readText({
                                        uri: root + resource + '.txt',
                                        success: (data)=>finish(data, null),
                                        fail: (message, code)=>finish(null, new Error(code + ': ' + message))
                                    });
                                } catch (error) {
                                    finish(null, error);
                                }
                            }
                            function release() {
                                generation++;
                                pending = null;
                                engine = (0, _dicUtil.createInputMethod)();
                                language = '';
                            }
                            return {
                                search (word, lang, callback) {
                                    if (disposed) return;
                                    pending = {
                                        word,
                                        lang,
                                        callback
                                    };
                                    pump();
                                },
                                release,
                                destroy () {
                                    release();
                                    disposed = true;
                                }
                            };
                        }
                    }
                };
                var __webpack_module_cache__ = {};
                function __webpack_require__(moduleId) {
                    var cachedModule = __webpack_module_cache__[moduleId];
                    if (void 0 !== cachedModule) return cachedModule.exports;
                    var module = __webpack_module_cache__[moduleId] = {
                        exports: {}
                    };
                    __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
                    return module.exports;
                }
                (()=>{
                    __webpack_require__.g = (()=>{
                        if ('object' == typeof globalThis) return globalThis;
                        try {
                            return this || new Function('return this')();
                        } catch (e) {
                            if ('object' == typeof window) return window;
                        }
                    })();
                })();
                (()=>{
                    __webpack_require__.rv = ()=>"1.7.12";
                })();
                (()=>{
                    __webpack_require__.ruid = "bundler=rspack@1.7.12";
                })();
                var __webpack_exports__ = {};
                (()=>{
                    $app_exports$['input-method'] = __webpack_require__("./src/components/InputMethod/InputMethod.ux");
                    var $app_style$ = [
                        [
                            [
                                [
                                    0,
                                    "ime-page"
                                ]
                            ],
                            {
                                width: "100%",
                                height: "100%",
                                flexDirection: "column",
                                backgroundColor: "#000000"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "line"
                                ]
                            ],
                            {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                flexGrow: 1,
                                width: "100%"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-line"
                                ]
                            ],
                            {
                                height: "54px",
                                width: "256px",
                                backgroundColor: "#262626",
                                borderTopColor: "rgba(255, 255, 255, 0.06)",
                                borderRightColor: "rgba(255, 255, 255, 0.06)",
                                borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                borderStyle: "solid",
                                borderTopWidth: "3px",
                                borderRightWidth: "3px",
                                borderBottomWidth: "3px",
                                borderLeftWidth: "3px",
                                borderRadius: "100%",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-text"
                                ]
                            ],
                            {
                                lines: 1,
                                position: "absolute",
                                color: "#ffffff",
                                paddingTop: "0",
                                paddingRight: "12px",
                                paddingBottom: "0",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-switch"
                                ]
                            ],
                            {
                                marginBottom: "6px",
                                paddingTop: "4px",
                                paddingRight: "14px",
                                paddingBottom: "4px",
                                paddingLeft: "14px",
                                fontSize: "20px",
                                color: "#70b7ff",
                                backgroundColor: "#262626",
                                borderTopColor: "rgba(255, 255, 255, 0.06)",
                                borderRightColor: "rgba(255, 255, 255, 0.06)",
                                borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                borderStyle: "solid",
                                borderTopWidth: "2px",
                                borderRightWidth: "2px",
                                borderBottomWidth: "2px",
                                borderLeftWidth: "2px",
                                borderRadius: "20px",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "page"
                                ]
                            ],
                            {
                                width: "100%",
                                flexShrink: 0,
                                position: "relative"
                            }
                        ],
                        [
                            {
                                condition: "screen and (shape:pill-shaped)"
                            },
                            [
                                [
                                    0,
                                    "line"
                                ]
                            ],
                            {
                                paddingTop: "36px"
                            }
                        ],
                        [
                            {
                                condition: "screen and (shape:pill-shaped)"
                            },
                            [
                                [
                                    0,
                                    "input-line"
                                ]
                            ],
                            {
                                width: "88%"
                            }
                        ],
                        [
                            {
                                condition: "screen and (shape:pill-shaped)"
                            },
                            [
                                [
                                    0,
                                    "page"
                                ]
                            ],
                            {
                                marginBottom: "24px"
                            }
                        ]
                    ];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.router"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            private: {
                                context: '',
                                displayText: '',
                                sensitive: false,
                                label: '',
                                screentype: 'pill-shaped',
                                inputScrollH: 42,
                                inputScrollM: 6,
                                keyboardType: 'QWERTY'
                            },
                            onInit () {
                                this.context = __webpack_require__.g.__imeText || '';
                                this.sensitive = true === __webpack_require__.g.__imeSensitive;
                                __webpack_require__.g.__imeSensitive = false;
                                this.updateDisplay();
                                this.label = __webpack_require__.g.__imeLabel || '';
                                this.keyboardType = 'T9' === __webpack_require__.g.__imeKeyboardType ? 'T9' : 'QWERTY';
                                this.screentype = 'circle' === __webpack_require__.g.screenShape || 'rect' === __webpack_require__.g.screenShape ? __webpack_require__.g.screenShape : 'pill-shaped';
                                if ('circle' === this.screentype) {
                                    this.inputScrollH = 30;
                                    this.inputScrollM = 2;
                                }
                                if (__webpack_require__.g.deviceProfile) this._unsubscribeDevice = __webpack_require__.g.deviceProfile.subscribe(()=>{
                                    this.screentype = __webpack_require__.g.screenShape;
                                });
                            },
                            onDestroy () {
                                if (this._unsubscribeDevice) this._unsubscribeDevice();
                            },
                            toggleKeyboard () {
                                this.keyboardType = 'T9' === this.keyboardType ? 'QWERTY' : 'T9';
                                __webpack_require__.g.__imeKeyboardType = this.keyboardType;
                            },
                            onComplete (evt) {
                                const content = evt && evt.detail && evt.detail.content;
                                if (content) this.context += String(content);
                                this.updateDisplay();
                            },
                            onDelete () {
                                this.context = this.context.slice(0, -1);
                                this.updateDisplay();
                            },
                            updateDisplay () {
                                this.displayText = this.sensitive ? this.context.replace(/[\s\S]/g, '*') : this.context;
                            },
                            finish (confirmed) {
                                __webpack_require__.g.__imeResult = {
                                    text: this.context,
                                    confirmed: confirmed
                                };
                                _system.default.back();
                            },
                            onBackPress () {
                                this.finish(false);
                                return true;
                            }
                        };
                        const moduleOwn = exports.default || module.exports;
                        const accessors = [
                            'public',
                            'protected',
                            'private'
                        ];
                        if (moduleOwn.data && accessors.some(function(acc) {
                            return moduleOwn[acc];
                        })) throw new Error('页面VM对象中的属性data不可与"' + accessors.join(',') + '"同时存在，请使用private替换data名称');
                        if (!moduleOwn.data) {
                            moduleOwn.data = {};
                            moduleOwn._descriptor = {};
                            accessors.forEach(function(acc) {
                                const accType = typeof moduleOwn[acc];
                                if ('object' === accType) {
                                    moduleOwn.data = Object.assign(moduleOwn.data, moduleOwn[acc]);
                                    for(const name in moduleOwn[acc])moduleOwn._descriptor[name] = {
                                        access: acc
                                    };
                                } else if ('function' === accType) console.warn('页面VM对象中的属性' + acc + '的值不能是函数，请使用对象');
                            });
                        }
                    };
                    var $app_template$ = function(vm) {
                        const _vm_ = vm || this;
                        return aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "ime-page"
                                ]
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "line"
                                    ],
                                    style: function() {
                                        return __webpack_require__.g.$translateStyle$("margin-bottom: 10px; justify-content: " + ("circle" === _vm_.screentype ? "flex-end" : "center") + ";");
                                    }
                                }
                            }, [
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.label;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                style: {
                                                    marginBottom: "4px",
                                                    color: "#ffffff"
                                                },
                                                value: function() {
                                                    return _vm_.label;
                                                },
                                                static: true
                                            }
                                        }, [])
                                    ];
                                }),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "kb-switch"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.toggleKeyboard(evt);
                                            }
                                        },
                                        value: function() {
                                            return "T9" === _vm_.keyboardType ? "\u4E5D\u5BAB\u683C \u25BE" : "\u5168\u952E\u76D8 \u25BE";
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "input-line"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.finish(true, evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("scroll", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("position: absolute; width: 100%; height: " + _vm_.inputScrollH + "px; margin: " + _vm_.inputScrollM + "px 0");
                                            },
                                            scrollX: "true"
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "input-text"
                                                ],
                                                value: function() {
                                                    return _vm_.displayText;
                                                }
                                            }
                                        }, [])
                                    ])
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "page"
                                    ],
                                    style: function() {
                                        return __webpack_require__.g.$translateStyle$("flex-direction: column; height: " + ("circle" === _vm_.screentype ? "225px" : "rect" === _vm_.screentype ? "283px" : "333px"));
                                    }
                                }
                            }, [
                                aiot.__cc__("input-method", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        hide: function() {
                                            return false;
                                        },
                                        keyboardtype: function() {
                                            return _vm_.keyboardType;
                                        },
                                        maxlength: "5",
                                        vibratemode: "short",
                                        screentype: function() {
                                            return _vm_.screentype;
                                        },
                                        events: {
                                            complete: function(evt) {
                                                return _vm_.onComplete(evt);
                                            },
                                            delete: function(evt) {
                                                return _vm_.onDelete(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ])
                        ]);
                    };
                    $app_exports$['entry'] = function($app_exports$) {
                        $app_script$({}, $app_exports$, $app_require$1);
                        $app_exports$.default.template = $app_template$;
                        $app_exports$.default.style = $app_style$;
                    };
                })();
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
