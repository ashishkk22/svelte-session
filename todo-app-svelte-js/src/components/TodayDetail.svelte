<script lang="ts">
  const days = [
    "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"
  ];
  const monthArr = [
    "JAN", "FEB", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEP", "OCT", "NOV", "DEC"
  ];

  const currentDate = new Date();
  const date = currentDate.getDate();
  const month = monthArr[currentDate.getMonth()];
  const year = currentDate.getFullYear();
  const day = days[currentDate.getDay()];
</script>

<div class="flex justify-between m-12 items-center">
  <div class="flex">
    <div class="text-5xl mr-3 font-medium">{date}</div>
    <div class="flex flex-col">
      <div class="font-medium">{month}</div>
      {year}
    </div>
  </div>
  <div class="font-medium">{day}</div>
</div>
