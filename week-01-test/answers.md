## 1. What does box-sizing: border-box change about how an element's width is calculated?
Css adds padding and border on top of the width we set, which makes the box bigger than expected. When we use "box-sizing: border-box" the padding and border are included inside the given width. So the total width of element stays exactly what we set.

## 2. When would you reach for Grid instead of Flexbox? Give one example of each.
I use Flexbox when I want to arrange items in only one line like a row or a column. I use Grid when I need both rows and columns together to make a full layout. For example, a website navbar is good for flexbox and a photo gallery layout is good for grid.

## 3. What is the difference between justify-content and align-items in a flex row?
In a flex row, justify-content aligns items horizontally, while align-items aligns items vertically.

## 4. Why is position: relative on a parent needed for position: absolute on a child to behave the way you want?
If we do not put position: relative on the parent the position: absolute goes outside and moves according to the whole screen. Putting position: relative on the parent keep the child inside the parent box only.

## 5. What is the difference between 1rem and 16px if the user changes their browser's font size?
1rem changes according to the browser's root html font size, so if the user makes the browser font bigger or smaller 1rem also changes. But 16px is fixed and never changes even if the user changes the browser font size.

## 6. What does git add do that git commit does not?
git add selects the changed files and put them in the staging area before saving. git commit only saves those selected files it does not select new files by itself.

## 7. const b = a; b.push(4); — why does a also change? What would be different if a were a string?
I dont know 

## 8. Why does [10, 9, 1].sort() give [1, 10, 9]?
Because .sort() converts numbers into strings. Since 1 and 10 both starts from 1 and they come before 9.

## 9. In makeCounter, where does the count variable live after makeCounter has returned, and why can't outside code reach it?
I dont know .... Outside code cannot reach it because count is made inside makeCounter so only inside functions can use it.

## 10. In the for (var i …) version of the closure experiment, all three functions returned 3. Why, and what did let change?
I dont know
