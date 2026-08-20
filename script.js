/* =========================================================
   우리의 기록
========================================================= */

/* =========================================================
   기본 설정
========================================================= */

const EXAM_DATE = new Date("2026-11-19T00:00:00");
const LOVE_DATE = "2026-08-04";
const EXAM_DATE_STRING = "2026-11-19";


/* =========================================================
   데이터
========================================================= */

let diaryData = {};
let eventData = {};


/* =========================================================
   상태
========================================================= */

let currentDate = new Date();

let selectedDate = null;

let editingDate = null;

let selectedPerson = "지윤";
let selectedIcon = "💌";
let selectedEventIcon = "❤️";

let selectedPhotos = [];

let currentDiaryFilter = "all";


/* =========================================================
   DOM
========================================================= */

const cover = document.getElementById("cover");
const app = document.getElementById("app");
const bottomNav = document.getElementById("bottomNav");

const openDiary = document.getElementById("openDiary");

const coverDday = document.getElementById("coverDday");
const dday = document.getElementById("dday");

const monthTitle = document.getElementById("monthTitle");
const calendarDays = document.getElementById("calendarDays");

const calendarPage = document.getElementById("calendarPage");
const diaryPage = document.getElementById("diaryPage");

const dateChoiceModal =
    document.getElementById("dateChoiceModal");

const recordModal =
    document.getElementById("recordModal");

const writeModal =
    document.getElementById("writeModal");

const eventModal =
    document.getElementById("eventModal");

const recordDate =
    document.getElementById("recordDate");

const recordBody =
    document.getElementById("recordBody");

const writeDate =
    document.getElementById("writeDate");

const writeModalTitle =
    document.getElementById("writeModalTitle");

const titleInput =
    document.getElementById("titleInput");

const contentInput =
    document.getElementById("contentInput");

const photoInput =
    document.getElementById("photoInput");

const photoPreview =
    document.getElementById("photoPreview");

const eventDate =
    document.getElementById("eventDate");

const eventModalTitle =
    document.getElementById("eventModalTitle");

const eventTitle =
    document.getElementById("eventTitle");

const diaryList =
    document.getElementById("diaryList");


/* =========================================================
   D-DAY
========================================================= */

function updateDDay() {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const difference =
        EXAM_DATE.getTime() -
        today.getTime();

    const days =
        Math.ceil(
            difference /
            (1000 * 60 * 60 * 24)
        );

    let result;

    if (days > 0) {
        result = `D-${days}`;
    }

    else if (days === 0) {
        result = "D-DAY";
    }

    else {
        result = "수능 끝!";
    }

    dday.textContent = result;
    coverDday.textContent = result;
}


/* =========================================================
   시작
========================================================= */

openDiary.addEventListener("click", () => {

    cover.classList.add("hidden");

    app.classList.remove("hidden");

    bottomNav.classList.remove("hidden");

    updateDDay();

    renderCalendar();

});


/* =========================================================
   캘린더
========================================================= */

function renderCalendar() {

    calendarDays.innerHTML = "";

    const year =
        currentDate.getFullYear();

    const month =
        currentDate.getMonth();

    monthTitle.textContent =
        `${year}년 ${month + 1}월`;

    const firstDay =
        new Date(
            year,
            month,
            1
        ).getDay();

    const lastDate =
        new Date(
            year,
            month + 1,
            0
        ).getDate();


    /* 빈 칸 */

    for (
        let i = 0;
        i < firstDay;
        i++
    ) {

        const empty =
            document.createElement("div");

        empty.className =
            "calendar-day empty";

        calendarDays.appendChild(empty);
    }


    /* 날짜 */

    for (
        let day = 1;
        day <= lastDate;
        day++
    ) {

        const dateString =
            `${year}-${String(
                month + 1
            ).padStart(2, "0")}-${String(
                day
            ).padStart(2, "0")}`;


        const dayBox =
            document.createElement("div");

        dayBox.className =
            "calendar-day";


        /* 오늘 */

        const today = new Date();

        if (
            year === today.getFullYear() &&
            month === today.getMonth() &&
            day === today.getDate()
        ) {

            dayBox.classList.add("today");

        }


        /* 숫자 */

        const number =
            document.createElement("div");

        number.innerHTML = `
            <span class="date-number">
                ${day}
            </span>
        `;

        dayBox.appendChild(number);


        /* + 버튼 */

        const plus =
            document.createElement("button");

        plus.className =
            "date-plus";

        plus.textContent = "+";


        plus.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                openDateMenu(dateString);

            }
        );


        dayBox.appendChild(plus);


        /* 아이콘 */

        const icons =
            document.createElement("div");

        icons.className =
            "date-icons";


        /* -----------------------------------------
           우리가 사귄 날
        ----------------------------------------- */

        if (dateString === LOVE_DATE) {

            const loveIcon =
                createCalendarIcon("❤️");

            loveIcon.addEventListener(
                "click",
                (event) => {

                    event.stopPropagation();

                    showFixedEvent(
                        LOVE_DATE,
                        "❤️",
                        "우리가 사귄 날"
                    );

                }
            );

            icons.appendChild(loveIcon);
        }


        /* -----------------------------------------
           수능
        ----------------------------------------- */

        if (dateString === EXAM_DATE_STRING) {

            const examIcon =
                createCalendarIcon("📝");

            examIcon.addEventListener(
                "click",
                (event) => {

                    event.stopPropagation();

                    showFixedEvent(
                        EXAM_DATE_STRING,
                        "📝",
                        "2026 수능"
                    );

                }
            );

            icons.appendChild(examIcon);
        }


        /* -----------------------------------------
           기록
        ----------------------------------------- */

        if (diaryData[dateString]) {

            const recordIcon =
                createCalendarIcon(
                    diaryData[dateString].icon
                );

            recordIcon.addEventListener(
                "click",
                (event) => {

                    event.stopPropagation();

                    openRecord(dateString);

                }
            );

            icons.appendChild(recordIcon);
        }


        /* -----------------------------------------
           이벤트
        ----------------------------------------- */

        if (eventData[dateString]) {

            const eventIcon =
                createCalendarIcon(
                    eventData[dateString].icon
                );

            eventIcon.addEventListener(
                "click",
                (event) => {

                    event.stopPropagation();

                    openEventView(dateString);

                }
            );

            icons.appendChild(eventIcon);
        }


        dayBox.appendChild(icons);

        calendarDays.appendChild(dayBox);
    }
}


/* =========================================================
   캘린더 아이콘
========================================================= */

function createCalendarIcon(icon) {

    const button =
        document.createElement("button");

    button.className =
        "calendar-icon";

    button.textContent =
        icon;

    return button;
}


/* =========================================================
   날짜 + 버튼
========================================================= */

function openDateMenu(dateString) {

    selectedDate = dateString;

    dateChoiceModal.classList.remove("hidden");
}


/* =========================================================
   기록 작성 선택
========================================================= */

document
    .getElementById("choiceWrite")
    .addEventListener("click", () => {

        dateChoiceModal.classList.add("hidden");

        openWriteModal(selectedDate);

    });


/* =========================================================
   이벤트 추가 선택
========================================================= */

document
    .getElementById("choiceEvent")
    .addEventListener("click", () => {

        dateChoiceModal.classList.add("hidden");

        openEventModal(selectedDate);

    });


/* =========================================================
   취소
========================================================= */

document
    .getElementById("choiceCancel")
    .addEventListener("click", () => {

        dateChoiceModal.classList.add("hidden");

    });


document
    .getElementById("closeChoice")
    .addEventListener("click", () => {

        dateChoiceModal.classList.add("hidden");

    });


/* =========================================================
   이전 달
========================================================= */

document
    .getElementById("prevMonth")
    .addEventListener("click", () => {

        currentDate.setMonth(
            currentDate.getMonth() - 1
        );

        renderCalendar();

    });


/* =========================================================
   다음 달
========================================================= */

document
    .getElementById("nextMonth")
    .addEventListener("click", () => {

        currentDate.setMonth(
            currentDate.getMonth() + 1
        );

        renderCalendar();

    });


/* =========================================================
   기록 작성창
========================================================= */

function openWriteModal(
    dateString,
    isEdit = false
) {

    selectedDate = dateString;

    editingDate =
        isEdit
            ? dateString
            : null;


    writeDate.textContent =
        formatDate(dateString);


    writeModalTitle.textContent =
        isEdit
            ? "기록 수정하기"
            : "기록 남기기";


    photoPreview.innerHTML = "";

    photoInput.value = "";

    selectedPhotos = [];


    if (
        isEdit &&
        diaryData[dateString]
    ) {

        const data =
            diaryData[dateString];


        selectedPerson =
            data.author;

        selectedIcon =
            data.icon;

        titleInput.value =
            data.title;

        contentInput.value =
            data.content;


        updatePersonButtons();

        updateIconButtons();


        if (data.photos) {

            data.photos.forEach(
                src => {

                    addPhotoPreview(src);

                }
            );
        }

    }

    else {

        selectedPerson = "지윤";

        selectedIcon = "💌";

        titleInput.value = "";

        contentInput.value = "";

        updatePersonButtons();

        updateIconButtons();

    }


    writeModal.classList.remove("hidden");
}


/* =========================================================
   작성자 선택
========================================================= */

document
    .querySelectorAll(".person-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                selectedPerson =
                    button.dataset.person;

                updatePersonButtons();

            }
        );

    });


function updatePersonButtons() {

    document
        .querySelectorAll(".person-button")
        .forEach(button => {

            button.classList.toggle(
                "selected",
                button.dataset.person ===
                selectedPerson
            );

        });
}


/* =========================================================
   기록 아이콘 선택
========================================================= */

document
    .querySelectorAll(".icon-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                selectedIcon =
                    button.dataset.icon;

                updateIconButtons();

            }
        );

    });


function updateIconButtons() {

    document
        .querySelectorAll(".icon-button")
        .forEach(button => {

            button.classList.toggle(
                "selected",
                button.dataset.icon ===
                selectedIcon
            );

        });
}


/* =========================================================
   사진
========================================================= */

photoInput.addEventListener(
    "change",
    event => {

        selectedPhotos =
            Array.from(
                event.target.files
            );

        photoPreview.innerHTML = "";


        selectedPhotos.forEach(file => {

            const reader =
                new FileReader();

            reader.onload =
                event => {

                    addPhotoPreview(
                        event.target.result
                    );

                };

            reader.readAsDataURL(file);

        });

    }
);


function addPhotoPreview(src) {

    const img =
        document.createElement("img");

    img.src = src;

    photoPreview.appendChild(img);
}


/* =========================================================
   기록 저장
========================================================= */

document
    .getElementById("saveRecord")
    .addEventListener("click", () => {

        const title =
            titleInput.value.trim();

        const content =
            contentInput.value.trim();


        if (!title) {

            alert("제목을 적어주세요.");

            return;
        }


        if (!content) {

            alert("내용을 적어주세요.");

            return;
        }


        const oldComments =
            diaryData[selectedDate]
                ?.comments || [];


        const photos =
            Array.from(
                photoPreview.querySelectorAll("img")
            ).map(
                img => img.src
            );


        diaryData[selectedDate] = {

            author:
                selectedPerson,

            title:
                title,

            content:
                content,

            icon:
                selectedIcon,

            photos:
                photos,

            comments:
                oldComments
        };


        writeModal.classList.add("hidden");

        renderCalendar();

        renderDiaryList();

    });


/* =========================================================
   기록 보기
========================================================= */

function openRecord(dateString) {

    const data =
        diaryData[dateString];


    if (!data) return;


    selectedDate =
        dateString;


    recordDate.textContent =
        formatDate(dateString);


    recordBody.innerHTML = `

        <h2>
            ${escapeHTML(data.title)}
        </h2>

        <p class="record-author">
            ${
                data.author === "지윤"
                    ? "지윤 🤍"
                    : "상혁 💙"
            }
        </p>

        <div class="record-content">
            ${escapeHTML(data.content)}
        </div>

    `;


    /* 사진 */

    if (
        data.photos &&
        data.photos.length
    ) {

        const grid =
            document.createElement("div");

        grid.className =
            "photo-grid";


        data.photos.forEach(src => {

            const img =
                document.createElement("img");

            img.src = src;

            grid.appendChild(img);

        });


        recordBody.appendChild(grid);
    }


    /* 수정 / 삭제 */

    const actions =
        document.createElement("div");

    actions.className =
        "record-actions";


    const edit =
        document.createElement("button");

    edit.className =
        "edit-button";

    edit.textContent =
        "수정하기";


    edit.addEventListener(
        "click",
        () => {

            recordModal.classList.add(
                "hidden"
            );

            openWriteModal(
                dateString,
                true
            );

        }
    );


    const remove =
        document.createElement("button");

    remove.className =
        "delete-button";

    remove.textContent =
        "삭제하기";


    remove.addEventListener(
        "click",
        () => {

            if (
                !confirm(
                    "이 기록을 삭제할까요?"
                )
            ) {
                return;
            }


            delete diaryData[dateString];


            recordModal.classList.add(
                "hidden"
            );


            renderCalendar();

            renderDiaryList();

        }
    );


    actions.appendChild(edit);

    actions.appendChild(remove);

    recordBody.appendChild(actions);


    /* 댓글 */

    renderComments(dateString);


    recordModal.classList.remove("hidden");
}


/* =========================================================
   댓글
   - 작성
   - 수정
   - 삭제
========================================================= */

function renderComments(dateString) {

    const comments =
        diaryData[dateString].comments || [];


    const wrapper =
        document.createElement("div");

    wrapper.className =
        "comments";


    wrapper.innerHTML = `

        <h3>
            💭 댓글
        </h3>

        <div
            class="comment-list"
            id="commentList"
        ></div>

        <div class="comment-input">

            <div class="comment-person">

                <button
                    class="comment-person-button selected"
                    data-person="지윤"
                >
                    지윤 🤍
                </button>

                <button
                    class="comment-person-button"
                    data-person="상혁"
                >
                    상혁 💙
                </button>

            </div>

            <div class="comment-row">

                <input
                    id="commentInput"
                    type="text"
                    placeholder="댓글을 남겨줘..."
                >

                <button id="addComment">
                    보내기
                </button>

            </div>

        </div>

    `;


    recordBody.appendChild(wrapper);


    const list =
        wrapper.querySelector("#commentList");

    const input =
        wrapper.querySelector("#commentInput");

    const add =
        wrapper.querySelector("#addComment");


    let commentPerson = "지윤";

    let editingCommentIndex = null;


    /* -----------------------------------------
       댓글 작성자 선택
    ----------------------------------------- */

    wrapper
        .querySelectorAll(
            ".comment-person-button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    commentPerson =
                        button.dataset.person;


                    wrapper
                        .querySelectorAll(
                            ".comment-person-button"
                        )
                        .forEach(btn => {

                            btn.classList.toggle(
                                "selected",
                                btn.dataset.person ===
                                commentPerson
                            );

                        });

                }
            );

        });


    /* -----------------------------------------
       댓글 그리기
    ----------------------------------------- */

    function drawComments() {

        list.innerHTML = "";


        const currentComments =
            diaryData[dateString].comments || [];


        if (
            currentComments.length === 0
        ) {

            list.innerHTML = `

                <p class="empty-comment">
                    아직 댓글이 없어요.
                </p>

            `;

            return;
        }


        currentComments.forEach(
            (comment, index) => {

                const div =
                    document.createElement("div");

                div.className =
                    "comment";


                div.innerHTML = `

                    <div class="comment-main">

                        <span class="comment-name">
                            ${
                                comment.author === "지윤"
                                    ? "지윤 🤍"
                                    : "상혁 💙"
                            }
                        </span>

                        <div class="comment-content">
                            ${escapeHTML(
                                comment.text
                            )}
                        </div>

                    </div>

                    <div class="comment-actions">

                        <button
                            class="comment-edit"
                            data-index="${index}"
                        >
                            수정
                        </button>

                        <button
                            class="comment-delete"
                            data-index="${index}"
                        >
                            삭제
                        </button>

                    </div>

                `;


                list.appendChild(div);

            }
        );


        /* -----------------------------------------
           댓글 수정
        ----------------------------------------- */

        list
            .querySelectorAll(".comment-edit")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const index =
                            Number(
                                button.dataset.index
                            );


                        const comment =
                            diaryData[
                                dateString
                            ].comments[index];


                        editingCommentIndex =
                            index;


                        commentPerson =
                            comment.author;


                        /* 작성자 선택 */

                        wrapper
                            .querySelectorAll(
                                ".comment-person-button"
                            )
                            .forEach(btn => {

                                btn.classList.toggle(
                                    "selected",
                                    btn.dataset.person ===
                                    commentPerson
                                );

                            });


                        /* 기존 내용 */

                        input.value =
                            comment.text;


                        input.focus();


                        /* 버튼 */

                        add.textContent =
                            "수정 완료";


                        add.classList.add(
                            "editing"
                        );

                    }
                );

            });


        /* -----------------------------------------
           댓글 삭제
        ----------------------------------------- */

        list
            .querySelectorAll(".comment-delete")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const index =
                            Number(
                                button.dataset.index
                            );


                        const shouldDelete =
                            confirm(
                                "이 댓글을 삭제할까요?"
                            );


                        if (!shouldDelete) {
                            return;
                        }


                        diaryData[
                            dateString
                        ].comments.splice(
                            index,
                            1
                        );


                        /* 수정 중이었다면 초기화 */

                        editingCommentIndex =
                            null;

                        input.value = "";

                        add.textContent =
                            "보내기";

                        add.classList.remove(
                            "editing"
                        );


                        drawComments();

                    }
                );

            });
    }


    /* -----------------------------------------
       보내기 / 수정 완료
    ----------------------------------------- */

    add.addEventListener(
        "click",
        () => {

            const text =
                input.value.trim();


            if (!text) {
                return;
            }


            /* 수정 */

            if (
                editingCommentIndex !==
                null
            ) {

                diaryData[
                    dateString
                ].comments[
                    editingCommentIndex
                ] = {

                    author:
                        commentPerson,

                    text:
                        text

                };


                editingCommentIndex =
                    null;

                input.value = "";

                add.textContent =
                    "보내기";

                add.classList.remove(
                    "editing"
                );


                drawComments();

                return;
            }


            /* 새 댓글 */

            diaryData[
                dateString
            ].comments.push({

                author:
                    commentPerson,

                text:
                    text

            });


            input.value = "";


            drawComments();

        }
    );


    /* -----------------------------------------
       엔터
    ----------------------------------------- */

    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                add.click();

            }

        }
    );


    drawComments();
}


/* =========================================================
   이벤트 작성
========================================================= */

function openEventModal(
    dateString,
    isEdit = false
) {

    selectedDate =
        dateString;


    eventDate.textContent =
        formatDate(dateString);


    eventModalTitle.textContent =
        isEdit
            ? "이벤트 수정하기"
            : "특별한 날 추가";


    if (
        isEdit &&
        eventData[dateString]
    ) {

        eventTitle.value =
            eventData[dateString].title;

        selectedEventIcon =
            eventData[dateString].icon;

    }

    else {

        eventTitle.value = "";

        selectedEventIcon = "❤️";

    }


    updateEventIconButtons();


    eventModal.classList.remove(
        "hidden"
    );
}


/* =========================================================
   이벤트 아이콘
========================================================= */

document
    .querySelectorAll(
        ".event-icon-button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                selectedEventIcon =
                    button.dataset.icon;

                updateEventIconButtons();

            }
        );

    });


function updateEventIconButtons() {

    document
        .querySelectorAll(
            ".event-icon-button"
        )
        .forEach(button => {

            button.classList.toggle(
                "selected",
                button.dataset.icon ===
                selectedEventIcon
            );

        });
}


/* =========================================================
   이벤트 저장
========================================================= */

document
    .getElementById("saveEvent")
    .addEventListener("click", () => {

        const title =
            eventTitle.value.trim();


        if (!title) {

            alert(
                "이벤트 이름을 적어주세요."
            );

            return;
        }


        eventData[selectedDate] = {

            title:
                title,

            icon:
                selectedEventIcon

        };


        eventModal.classList.add(
            "hidden"
        );


        renderCalendar();

    });


/* =========================================================
   고정 이벤트
========================================================= */

function showFixedEvent(
    dateString,
    icon,
    title
) {

    recordDate.textContent =
        formatDate(dateString);


    recordBody.innerHTML = `

        <div class="special-event">

            <div class="special-event-title">

                ${icon}

                ${title}

            </div>

            <p class="special-event-date">

                ${
                    dateString === LOVE_DATE
                        ? "우리가 사귄 날"
                        : "2026 수능"
                }

            </p>

        </div>

    `;


    recordModal.classList.remove(
        "hidden"
    );
}


/* =========================================================
   이벤트 보기
========================================================= */

function openEventView(dateString) {

    const data =
        eventData[dateString];


    if (!data) return;


    recordDate.textContent =
        formatDate(dateString);


    recordBody.innerHTML = `

        <div class="special-event">

            <div class="special-event-title">

                ${data.icon}

                ${escapeHTML(
                    data.title
                )}

            </div>

            <p class="special-event-date">
                특별한 날
            </p>

        </div>

    `;


    const actions =
        document.createElement("div");

    actions.className =
        "event-actions";


    const edit =
        document.createElement("button");

    edit.textContent =
        "수정";


    edit.addEventListener(
        "click",
        () => {

            recordModal.classList.add(
                "hidden"
            );

            openEventModal(
                dateString,
                true
            );

        }
    );


    const remove =
        document.createElement("button");

    remove.textContent =
        "삭제";


    remove.addEventListener(
        "click",
        () => {

            if (
                !confirm(
                    "이 이벤트를 삭제할까요?"
                )
            ) {
                return;
            }


            delete eventData[dateString];


            recordModal.classList.add(
                "hidden"
            );


            renderCalendar();

        }
    );


    actions.appendChild(edit);

    actions.appendChild(remove);

    recordBody.appendChild(actions);


    recordModal.classList.remove(
        "hidden"
    );
}


/* =========================================================
   다이어리 필터
========================================================= */

document
    .querySelectorAll(
        ".filter-button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".filter-button"
                    )
                    .forEach(btn => {

                        btn.classList.remove(
                            "active"
                        );

                    });


                button.classList.add(
                    "active"
                );


                currentDiaryFilter =
                    button.dataset.filter;


                renderDiaryList();

            }
        );

    });


/* =========================================================
   다이어리 목록
========================================================= */

function renderDiaryList() {

    diaryList.innerHTML = "";


    const entries =
        Object.entries(diaryData)
            .filter(
                ([, data]) => {

                    if (
                        currentDiaryFilter ===
                        "all"
                    ) {

                        return true;
                    }


                    return (
                        data.author ===
                        currentDiaryFilter
                    );

                }
            )
            .sort(
                ([a], [b]) => {

                    return (
                        new Date(b) -
                        new Date(a)
                    );

                }
            );


    if (!entries.length) {

        diaryList.innerHTML = `

            <div class="empty-diary">

                아직 기록이 없어요.<br><br>

                캘린더에서
                오늘의 기록을 남겨보세요 🤍

            </div>

        `;

        return;
    }


    entries.forEach(
        ([date, data]) => {

            const card =
                document.createElement("article");


            card.className =
                "diary-card";


            const author =
                data.author === "지윤"
                    ? "지윤 🤍"
                    : "상혁 💙";


            const preview =
                data.content.length > 80
                    ? data.content.substring(
                        0,
                        80
                    ) + "..."
                    : data.content;


            card.innerHTML = `

                <p class="diary-card-date">
                    ${formatDate(date)}
                </p>

                <p class="diary-card-author">
                    ${author}
                </p>

                <h3>
                    ${data.icon}
                    ${escapeHTML(data.title)}
                </h3>

                <p class="diary-card-preview">
                    ${escapeHTML(preview)}
                </p>

            `;


            card.addEventListener(
                "click",
                () => {

                    openRecord(date);

                }
            );


            diaryList.appendChild(card);

        }
    );
}


/* =========================================================
   모달 닫기
========================================================= */

document
    .getElementById("closeRecord")
    .addEventListener(
        "click",
        () => {

            recordModal.classList.add(
                "hidden"
            );

        }
    );


document
    .getElementById("closeWrite")
    .addEventListener(
        "click",
        () => {

            writeModal.classList.add(
                "hidden"
            );

        }
    );


document
    .getElementById("closeEvent")
    .addEventListener(
        "click",
        () => {

            eventModal.classList.add(
                "hidden"
            );

        }
    );


/* =========================================================
   모달 배경 클릭
========================================================= */

document
    .querySelectorAll(".modal-bg")
    .forEach(bg => {

        bg.addEventListener(
            "click",
            () => {

                bg.parentElement.classList.add(
                    "hidden"
                );

            }
        );

    });


/* =========================================================
   하단 메뉴
========================================================= */

document
    .querySelectorAll(".nav-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".nav-button"
                    )
                    .forEach(btn => {

                        btn.classList.remove(
                            "active"
                        );

                    });


                button.classList.add(
                    "active"
                );


                calendarPage.classList.add(
                    "hidden"
                );

                diaryPage.classList.add(
                    "hidden"
                );


                if (
                    button.dataset.page ===
                    "calendar"
                ) {

                    calendarPage.classList.remove(
                        "hidden"
                    );

                }


                if (
                    button.dataset.page ===
                    "diary"
                ) {

                    diaryPage.classList.remove(
                        "hidden"
                    );

                    renderDiaryList();

                }

            }
        );

    });


/* =========================================================
   날짜 포맷
========================================================= */

function formatDate(dateString) {

    const date =
        new Date(
            `${dateString}T00:00:00`
        );


    return `${date.getFullYear()}.${String(
        date.getMonth() + 1
    ).padStart(2, "0")}.${String(
        date.getDate()
    ).padStart(2, "0")}`;
}


/* =========================================================
   HTML 보안 처리
========================================================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent =
        text;

    return div.innerHTML;
}


/* =========================================================
   초기 실행
========================================================= */

updateDDay();