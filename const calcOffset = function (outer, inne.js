const calcOffset = function (outer, inner) {
  return (outer - inner) / 2;
}

const areRangeOverlapping = function (r1, range1, r2, range2) {
  return (r1 <= range2) && (range1 >= r2);
}

const checkCollisionRecs = function (rec1, rec2) {
  const { x: x1, y: y1, width: width1, height: height1 } = rec1;
  const { x: x2, y: y2, width: width2, height: height2 } = rec2;

  const collidedX = areRangeOverlapping(x1, x1 + width1, x2, x2 + width2);
  const collidedY = areRangeOverlapping(y1, y1 + height1, y2, y2 + height2);

  return collidedX && collidedY;
}

const getYPos = function (groundY, groundThickness, height) {
  return groundY - height - (groundThickness / 2)
}

module.exports = {
  calcOffset,
  checkCollisionRecs,
  getYPos,
};
