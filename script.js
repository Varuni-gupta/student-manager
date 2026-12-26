
const API_URL = "https://6b27c88a15c95b15f6106337.mockapi.io/studentmanager";

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");
const submitBtn = document.getElementById("submitBtn");

let editId = null;

// Form Submit Event
studentForm.addEventListener("submit", handleFormSubmit);

// Fetch students when page loads
window.addEventListener("DOMContentLoaded", getStudents);


// 1. Add or Update Student
async function handleFormSubmit(event) {

    event.preventDefault();

    const studentDetails = {
        name: document.getElementById("name").value,
        mobile: document.getElementById("mobile").value,
        address: document.getElementById("address").value
    };

    try {

        if (editId === null) {

            // POST - Add Student
            await axios.post(API_URL, studentDetails);

            alert("Student Added Successfully!");

        } else {

            // PUT - Update Student
            await axios.put(
                `${API_URL}/${editId}`,
                studentDetails
            );

            alert("Student Updated Successfully!");

        }

        editId = null;

        submitBtn.textContent = "Add Student";

        studentForm.reset();

        await getStudents();

    } catch (error) {

        console.log(error.response?.data || error.message);

        alert("Unable to save student!");

    }
}


// 2. Fetch All Students
async function getStudents() {

    try {

        const response = await axios.get(API_URL);

        studentList.innerHTML = "";

        studentCount.textContent = response.data.length;

        for (let i = 0; i < response.data.length; i++) {

            displayStudentOnScreen(response.data[i]);

        }

    } catch (error) {

        console.log(error.response?.data || error.message);

    }
}


// 3. Display Student on UI
function displayStudentOnScreen(student) {

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = student.name;

    const mobileCell = document.createElement("td");
    mobileCell.textContent = student.mobile;

    const addressCell = document.createElement("td");
    addressCell.textContent = student.address;

    const actionCell = document.createElement("td");


    // Edit Button
    const editBtn = document.createElement("button");

    editBtn.textContent = "Edit";

    editBtn.className = "btn btn-warning btn-sm me-2";

    editBtn.addEventListener("click", function () {

        editStudent(student);

    });


    // Delete Button
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className = "btn btn-danger btn-sm";

    deleteBtn.addEventListener("click", function () {

        deleteStudent(student.id);

    });


    actionCell.appendChild(editBtn);

    actionCell.appendChild(deleteBtn);

    row.appendChild(nameCell);

    row.appendChild(mobileCell);

    row.appendChild(addressCell);

    row.appendChild(actionCell);

    studentList.appendChild(row);

}


// 4. Delete Student
async function deleteStudent(id) {

    try {

        const confirmDelete = confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        await axios.delete(`${API_URL}/${id}`);

        if (String(editId) === String(id)) {

            editId = null;

            studentForm.reset();

            submitBtn.textContent = "Add Student";

        }

        await getStudents();

        alert("Student Deleted Successfully!");

    } catch (error) {

        console.log(error.response?.data || error.message);

        alert("Delete Failed!");

    }

}


// 5. Edit Student
function editStudent(student) {

    document.getElementById("name").value = student.name;

    document.getElementById("mobile").value = student.mobile;

    document.getElementById("address").value = student.address;

    // MockAPI uses id, not _id
    editId = student.id;

    submitBtn.textContent = "Update Student";

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}
