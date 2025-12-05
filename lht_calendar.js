"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: T. Pacheco
   Date: November 11, 2025

   Filename:   lht_calendar.js  

   Function List:
   createCalendar(calDate)
      Creates the calendar table for the month specified in the
      calDate parameter. The current date is highlighted in 
      the table.

   calCaption(calDate)
      Writes the caption of the calendar table

   calWeekdayRow()
      Writes the weekday title rows in the calendar table

   daysInMonth(calDate)
      Returns the number of days in the month from calDate

   calDays(calDate)
      Writes the daily rows in the calendar table, highlighting calDate
	
*/

// ===== Create the calendar and write it into the page =====
function createCalendar(calDate) {
   // Build the table HTML
   var calHTML = "<table id='calendar_table'>";
   calHTML += calCaption(calDate);
   calHTML += calWeekdayRow();
   calHTML += calDays(calDate);
   calHTML += "</table>";

   // Write to the element that holds the calendar (id must match your HTML)
   var calContainer = document.getElementById("calendar");
   if (calContainer) {
      calContainer.innerHTML = calHTML;
   }
}

// ===== Caption with Month + Year =====
function calCaption(calDate) {
   var monthNames = [
      "January", "February", "March", "April",
      "May", "June", "July", "August",
      "September", "October", "November", "December"
   ];

   var month = monthNames[calDate.getMonth()];
   var year = calDate.getFullYear();

   return "<caption>" + month + " " + year + "</caption>";
}

// ===== Weekday Heading Row =====
function calWeekdayRow() {
   var weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
   var rowHTML = "<tr>";

   for (var i = 0; i < weekdayNames.length; i++) {
      rowHTML += "<th class='calendar_weekdays'>" + weekdayNames[i] + "</th>";
   }

   rowHTML += "</tr>";
   return rowHTML;
}

// ===== Number of Days in the Month =====
function daysInMonth(calDate) {
   var year = calDate.getFullYear();
   var month = calDate.getMonth();

   // Day 0 of next month gives last day of current month
   var tempDate = new Date(year, month + 1, 0);
   return tempDate.getDate();
}

// ===== Build All Calendar Day Cells =====
function calDays(calDate) {
   var daysHTML = "<tr>";

   var year = calDate.getFullYear();
   var month = calDate.getMonth();

   // First day of this month
   var firstDay = new Date(year, month, 1);
   var startingWeekday = firstDay.getDay(); // 0–6 (Sun–Sat)

   // Today's date to highlight (if same month & year)
   var today = new Date();
   var isCurrentMonth =
      today.getFullYear() === year && today.getMonth() === month;

   // Empty <td> before day 1
   for (var i = 0; i < startingWeekday; i++) {
      daysHTML += "<td class='calendar_empty'></td>";
   }

   var monthLength = daysInMonth(calDate);

   // Loop through each day of the month
   for (var day = 1; day <= monthLength; day++) {

      // Start a new row on Sundays (except first row which is handled above)
      var currentWeekday = (startingWeekday + day - 1) % 7;
      if (currentWeekday === 0 && day !== 1) {
         daysHTML += "</tr><tr>";
      }

      // Check if this is "today"
      var highlightClass = "";
      if (isCurrentMonth && day === today.getDate()) {
         highlightClass = " calendar_today";
      }

      // Get the event text from the dayEvent array (from lht_events.js)
      var eventText = "";
      if (typeof dayEvent !== "undefined" && dayEvent[day]) {
         eventText = dayEvent[day];
      }

      // Each calendar cell
      daysHTML += "<td class='calendar_dates" + highlightClass + "'>";
      daysHTML += "<span class='date_number'>" + day + "</span>";
      daysHTML += eventText;
      daysHTML += "</td>";
   }

   // Empty cells at end of last row
   var trailingCells = (7 - ((startingWeekday + monthLength) % 7)) % 7;
   for (var j = 0; j < trailingCells; j++) {
      daysHTML += "<td class='calendar_empty'></td>";
   }

   daysHTML += "</tr>";
   return daysHTML;
}

// ========== Run the calendar when the page loads ==========
window.addEventListener("load", function () {
   // Show the calendar for the current date
   var thisDay = new Date();
   createCalendar(thisDay);
});

