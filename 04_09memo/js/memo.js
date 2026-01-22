"use strict";

document.addEventListener("DOMContentLoaded", function () {

    if (typeof localStorage === "undefined") {
        window.alert("このブラウザはLocalStorage機能が実装されていません");
        return;
    }

    viewStorage();
    saveLocalStorage();
    selectTable();
    delLocalStorage();
    allClearlocalStorage();
});

/* ================================
   LocalStorage 保存
================================ */
function saveLocalStorage() {

    const save = document.getElementById("save");

    save.addEventListener("click",
        function (e) {
            e.preventDefault();

            const key = document.getElementById("textKey").value;
            const value = document.getElementById("textMemo").value;
            // 値の入力チェック
            if (key == "" || value == "") {
                Swal.fire({
                    title: "Memo app" //タイトルここに設定
                    , html: "Key, Memoはいずれも必須です。"//メッセージ内容個々に設定
                    , type: "error" // ダイアログボックスにアイコン
                    , allowOutsideClick: false// khong click ben ngoai 
                });
                return;
            } else {
                let w_msg = "LocalStorageに\n 「" + key + " " + value + "」\nを保存しますか？";
                Swal.fire({
                    title: "Memo app"
                    , html: w_msg
                    , type: "question"
                    , showCancelButton: true//キャンセルボタン表示
                }).then(function (result) {
                    if (result.value === true) {
                        localStorage.setItem(key, value);
                        viewStorage()
                        let w_msg = "LocalStorageに" + key + " " + value + "を保存しました。";
                        Swal.fire({
                            title: "Memo app"
                            , html: w_msg
                            , type: "success"
                            , allowOutsideClick: false
                        });

                        document.getElementById("textKey").value = "";
                        document.getElementById("textMemo").value = "";
                    }
                });

            }

        }, false
    );
};


/* ================================
   Select ボタン
================================ */
function selectTable() {

    const select = document.getElementById("select");

    select.addEventListener("click", function (e) {
        e.preventDefault();

        let w_cnt = SelectCheckBox("select");

        if (w_cnt === 1) {
            // SelectCheckBox 内ですでに画面へセット済み
        }
    }, false);
}

/* ================================
   Delete ボタン
================================ */
function delLocalStorage() {
    const del = document.getElementById("del");
    del.addEventListener("click",
        function (e) {
            e.preventDefault();
            const chkbox1 = document.getElementsByName("chkbox1");
            const table1 = document.getElementById("table1");
            let w_cnt = 0;
            w_cnt = SelectCheckBox("del");

            if (w_cnt >= 1) {
                let w_msg = "LocalStorageから選択されている " + w_cnt + "件を削除しますか？ ";
                Swal.fire({
                    title: "Memo app"
                    , html: w_msg
                    , type: "question"
                    , showCancelButton: true
                }).then(function (result) {
                    if (result.value) {
                        for (let i = 0; i < chkbox1.length; i++) {
                            if (chkbox1[i].checked) {
                                localStorage.removeItem(table1.rows[i + 1].cells[1].firstChild.data);
                            }
                        }
                        viewStorage();
                        let w_msg = "LocalStorageから" + w_cnt + "件を削除しました。";
                        Swal.fire({
                            title: "Memo app"
                            , html: w_msg
                            , type: "success"
                            , allowOutsideClick: false
                        });
                        document.getElementById("textKey").value = "";
                        document.getElementById("textMemo").value = "";
                    }
                });
            }
        }, false
    );
};

/* ================================
   All Clear
================================ */
function allClearlocalStorage() {

    const allClear = document.getElementById("allClear");

    allClear.addEventListener("click",
        function (e) {
            e.preventDefault();

            let w_msg = "LocalStorageのデータをすべて削除します。\nよろしいですか？";
            Swal.fire({
                title: "Memo app"
                , html: w_msg
                , type: "question"
                , allowOutsideClick: false
                ,
            }).then(function (result) {
                if (result.value) {
                    localStorage.clear();
                    viewStorage();
                    let w_msg = "LocalStoragenoデータすべて削除しました。";
                    Swal.fire({
                        title: "Memo app"
                        , html: w_msg
                        , type: "success"
                        , allowOutsideClick: false
                        , showCancelButton: true
                    });
                    document.getElementById("textKey").value = "";
                    document.getElementById("textMemo").value = "";
                }
            });
        }, false
    );
};


/* ================================
   CheckBox 選択処理
================================ */
function SelectCheckBox(mode) {

    const chkbox1 = document.getElementsByName("chkbox1");
    const table1 = document.getElementById("table1");

    let w_cnt = 0;
    let w_textKey = "";
    let w_textMemo = "";

    for (let i = 0; i < chkbox1.length; i++) {
        if (chkbox1[i].checked) {

            if (w_cnt === 0) {
                w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
                w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
            }
            w_cnt++;
        }
    }

    document.getElementById("textKey").value = w_textKey;
    document.getElementById("textMemo").value = w_textMemo;

    if (mode === "select") {
        if (w_cnt === 1) {

            return w_cnt;
        } else {
            Swal.fire({
                title: "Memo app"
                , html: "一つ選択してください。"
                , type: "error"
                , allowOutsideClick: false
            });
        }

    } if (mode === "del") {

        if (w_cnt >= 1) {
            return w_cnt;
        } else {
            Swal.fire({
                title: "Memo app"
                , html: "一つ以上選択してください。"
                , type: "error"
                , allowOutsideClick: false
            });
        }
    }
};

/* ================================
   表示処理
================================ */
function viewStorage() {

    const list = document.getElementById("list");

    while (list.rows.length > 0) {
        list.deleteRow(0);
    }

    for (let i = 0; i < localStorage.length; i++) {

        let key = localStorage.key(i);

        let tr = document.createElement("tr");
        let td1 = document.createElement("td");
        let td2 = document.createElement("td");
        let td3 = document.createElement("td");

        td1.innerHTML = "<input type='checkbox' name='chkbox1'>";
        td2.textContent = key;
        td3.textContent = localStorage.getItem(key);

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);

        list.appendChild(tr);
    }

    $("#table1").tablesorter({
        sortList: [[1, 0]]
    });

    $("#table1").trigger("update");
}
