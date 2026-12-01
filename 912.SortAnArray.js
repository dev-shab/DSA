const mergeSortedArray = (nums1, nums2) => {
  let i = 0;
  let j = 0;
  const result = [];
  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] < nums2[j]) {
      result.push(nums1[i]);
      i++;
    } else {
      result.push(nums2[j]);
      j++;
    }
  }
  while (i < nums1.length) {
    result.push(nums1[i]);
    i++;
  }
  while (j < nums2.length) {
    result.push(nums2[j]);
    j++;
  }
  return result;
};

const sortArray = (nums) => {
  if (nums.length <= 1) return nums;
  return mergeSortedArray(
    sortArray(nums.slice(0, nums.length / 2)),
    sortArray(nums.slice(nums.length / 2)),
  );
};
