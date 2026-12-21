/* Week 8: C refresher — pointers and manual memory vs Java GC.
   TODO(week-8): dynamic array with malloc/realloc/free; note leak risks. */
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *nums = malloc(3 * sizeof(int));
    if (!nums) return 1;
    nums[0] = 10; nums[1] = 20; nums[2] = 30;
    printf("sum = %d\n", nums[0] + nums[1] + nums[2]);
    free(nums);
    return 0;
}
