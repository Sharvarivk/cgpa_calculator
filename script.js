

    function calculateCGPA() {

      const sub1 = parseFloat(document.getElementById("sub1").value);
      const sub2 = parseFloat(document.getElementById("sub2").value);
      const sub3 = parseFloat(document.getElementById("sub3").value);
      const sub4 = parseFloat(document.getElementById("sub4").value);

      const errorMsg = document.getElementById("errorMsg");

      // Validation
      if (
        sub1 > 100 || sub2 > 100 ||
        sub3 > 100 || sub4 > 100 ||
        sub1 < 0 || sub2 < 0 ||
        sub3 < 0 || sub4 < 0
      ) {

        errorMsg.innerText =
          "Please enter marks between 0 and 100";

        return;
      }

      errorMsg.innerText = "";

      // Total and Percentage
      const total =
        sub1 + sub2 + sub3 + sub4;

      const percentage =
        total / 4;

      // CGPA Formula
      const cgpa =
        percentage / 9.5;

      // Grade Calculation
      let grade = "";

      if (percentage >= 80) {
        grade = "O";
      }
      else if (percentage >= 70) {
        grade = "A+";
      }
      else if (percentage >= 60) {
        grade = "A";
      }
      else if (percentage >= 55) {
        grade = "B+";
      }
      else if (percentage >= 50) {
        grade = "B";
      }
      else if (percentage >= 40) {
        grade = "C";
      }
      else {
        grade = "Fail";
      }

      // Display Result
      document.getElementById("percentage").innerText =
        percentage.toFixed(2) + "%";

      document.getElementById("grade").innerText =
        grade;

      document.getElementById("cgpa").innerText =
        cgpa.toFixed(2);
    }

