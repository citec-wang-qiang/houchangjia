/**
 * 冒泡排序（Bubble Sort）
 * 时间复杂度: O(n²)  空间复杂度: O(1)  稳定排序
 */
function bubbleSort(arr) {
  const len = arr.length;
  for (let i = 0; i < len - 1; i++) {
    let swapped = false;
    for (let j = 0; j < len - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    // 如果本轮没有发生交换，说明已经有序，提前退出
    if (!swapped) break;
  }
  return arr;
}

// ---------- 测试 ----------
const testCases = [
  [5, 3, 8, 4, 2],
  [1, 2, 3, 4, 5],
  [5, 4, 3, 2, 1],
  [1],
  [],
];

for (const tc of testCases) {
  const input = [...tc];
  console.log(`输入: [${input}]  =>  排序后: [${bubbleSort([...tc])}]`);
}
