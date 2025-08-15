// The flex-flow property is a shorthand property for setting both the flex-direction and
// flex-wrap properties.

// The stretch value stretches the flex items to fill the container (this is default):

// .flex-container {
//   display: flex;
//   height: 200px;
//   align-items: stretch;
// }

// The baseline value aligns the flex items such as their baselines aligns:

// .flex-container {
//   display: flex;
//   height: 200px;
//   align-items: baseline;
// }
// Note: the example uses different font-size to demonstrate that the items gets aligned by the text baseline:

// align-content determines the spacing between lines

// align-items determines how the items as a whole are aligned within the container.

// When there is only one line, align-content has no effect

//default align-items is stretch

//flex-shrink : 0 - no shrink
//flex-grow : 1//2; it takes the space left
//flex-basis:0 //it tells like start px from 0 basically it grows based on given px but with basis it starts from 0
//shorthand flex:grow shrink basis; or flex:1 it arrange by its
//align-self : The align-self property overrides the grid or flexible container's align-items property.

//grid
// The grid-template-columns property defines the number of columns
// in your grid layout, and it can define the width of each column.

// The grid-template-rows property defines the height of each row.

//grid-column-start,end shrthand property grid-column
