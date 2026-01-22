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

    save.addEventListener("click", function (e) {
        e.preventDefault();

        const key = document.getElementById("textKey").value;
        const value = document.getElementById("textMemo").value;

        if (key === "" || value === "") {
            window.alert("key and Memoはいずれ必須です。");
            return;
        }

        let w_confirm = window.confirm(
            "このページの内容を LocalStorage に保存します。\n" +
            "key：" + key + "\nvalue：" + value
        );

        if (w_confirm === true) {
            localStorage.setItem(key, value);
            viewStorage();

            window.alert("LocalStorageに " + key + "  " + value + " 保存しました。");

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
        }
    }, false);
}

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

    del.addEventListener("click", function (e) {
        e.preventDefault();

        const chkbox1 = document.getElementsByName("chkbox1");
        const table1 = document.getElementById("table1");

        let w_cnt = SelectCheckBox("del");

        if (w_cnt >= 1) {

            let w_confirm = window.confirm(
                "LocalStorageから選択されている " + w_cnt + " 件を削除しますか？");

            if (w_confirm === true) {
                for (let i = 0; i < chkbox1.length; i++) {
                    if (chkbox1[i].checked) {
                        table1.rows[i + 1].cells[1].textContent;
                        localStorage.removeItem(table1.rows[i + 1].cells[1].firstChild.data);
                    }
                }


                viewStorage();
                let w_msg = "LocalStorageから" + w_cnt + "件を 削除しました。";
                window.alert(w_msg);

                document.getElementById("textKey").value = "";
                document.getElementById("textMemo").value = "";


            }
        }
    }, false);
}

/* ================================
   All Clear
================================ */
function allClearlocalStorage() {

    const allClear = document.getElementById("allClear");

    allClear.addEventListener("click", function (e) {
        e.preventDefault();

        let w_confirm = window.confirm(
            "LocalStorageのデータをすべて削除します。\nよろしいですか？"
        );

        if (w_confirm === true) {
            localStorage.clear();
            viewStorage();

            window.alert("すべて削除しました。");

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
        }
    }, false);
}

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
                w_textKey = table1.rows[i + 1].cells[1].textContent;
                w_textMemo = table1.rows[i + 1].cells[2].textContent;
            }
            w_cnt++;
        }
    }

    if (mode === "select") {

        if (w_cnt === 1) {
            document.getElementById("textKey").value = w_textKey;
            document.getElementById("textMemo").value = w_textMemo;
            return w_cnt;
        } else {
            window.alert("一つ選択(select)してください");
        }

    } else if (mode === "del") {

        if (w_cnt >= 1) {
            return w_cnt;
        } else {
            window.alert("一つ以上選択してください");
        }
    }

    return 0;
}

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
