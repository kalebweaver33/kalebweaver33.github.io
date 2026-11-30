const form = document.getElementById("introForm");
const courseList = document.getElementById("courseList");
const addCourseButton = document.getElementById("addCourse");
const output = document.getElementById("output");

// Renumber legends, IDs, names, and remove buttons so they stay in order
function renumber() {
    const courses = courseList.querySelectorAll(".course");

    courses.forEach(function (course, index) {
        const n = index + 1;

        course.querySelector("legend").textContent = "Course " + n;

        ["Name", "Link", "Reason"].forEach(function (suffix) {
            const input = course.querySelector(".course-" + suffix.toLowerCase());
            input.id = "course" + n + suffix;
            input.name = "course" + n + suffix;
        });

        course.querySelector(".remove-course").textContent = "Remove Course " + n;
    });
}

function addCourse() {
    const course = document.createElement("fieldset");
    course.className = "course";
    course.innerHTML =
        "<legend></legend>" +
        "<p><label>Course code and name " +
        '<input type="text" class="course-name" size="45" required></label></p>' +
        "<p><label>Course link (optional) " +
        '<input type="url" class="course-link" size="55"></label></p>' +
        "<p><label>Why I'm taking it " +
        '<input type="text" class="course-reason" required></label></p>' +
        '<button type="button" class="remove-course"></button>';

    courseList.appendChild(course);
    renumber();
    course.querySelector(".course-name").focus();
}

addCourseButton.addEventListener("click", addCourse);

courseList.addEventListener("click", function (event) {
    const button = event.target.closest(".remove-course");
    if (!button) {
        return;
    }
    button.closest(".course").remove();
    renumber();
    addCourseButton.focus();
});

// Small helpers for building the output
function make(tag, text) {
    const element = document.createElement(tag);
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

function value(id) {
    return document.getElementById(id).value.trim();
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    output.replaceChildren();

    // Label, image, and intro paragraph
    const label = make("h6", value("firstName") + " " + value("lastName") + " ~ " + value("brand"));
    label.className = "label";

    const figure = make("figure");
    const img = make("img");
    img.src = value("imagePath");
    img.alt = value("imageAlt");
    figure.append(img, make("figcaption", value("imageCaption")));

    const intro = make("p", value("introText"));

    // Bulleted list
    const list = make("ul");

    const items = [
        ["Personal Background:", "personal"],
        ["Professional Background:", "professional"],
        ["Academic Background:", "academic"],
        ["Primary Work Computer:", "primaryComputer"],
        ["Primary Work Location:", "primaryLocation"],
        ["Alternate Computer & Location:", "alternate"]
    ];

    items.forEach(function (item) {
        const li = make("li");
        li.append(make("strong", item[0]), " " + value(item[1]));
        list.appendChild(li);
    });

    // Courses as a nested list
    const courseItem = make("li");
    courseItem.appendChild(make("strong", "Courses I'm Taking, & Why:"));

    const courseCount = courseList.querySelectorAll(".course").length;

    if (courseCount > 0) {
        const courseOl = make("ol");

        for (let n = 1; n <= courseCount; n++) {
            const name = value("course" + n + "Name");
            const link = value("course" + n + "Link");
            const reason = value("course" + n + "Reason");

            const li = make("li");
            const strong = make("strong");

            if (link) {
                const a = make("a", name);
                a.href = link;
                strong.append(a, ":");
            } else {
                strong.textContent = name + ":";
            }

            li.append(strong, " " + reason);
            courseOl.appendChild(li);
        }

        courseItem.appendChild(courseOl);
    }

    list.appendChild(courseItem);

    // Quote
    const blockquote = make("blockquote");
    blockquote.append(
        '"' + value("quote") + '"',
        make("br"),
        make("em", "\u2013 " + value("quoteAuthor"))
    );

    output.append(label, figure, intro, list, blockquote);
});
