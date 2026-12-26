const isOverlapping = function (start1, end1, start2, end2) {
  return start1 <= end2 && end1 >= start2;
};

const isColliding = function (rec1, rec2) {
  const overlapX = isOverlapping(
    rec1.x,
    rec1.x + rec1.width,
    rec2.x,
    rec2.x + rec2.width,
  );
  const overlapY = isOverlapping(
    rec1.y,
    rec1.y + rec1.height,
    rec2.y,
    rec2.y + rec2.height,
  );

  return overlapX && overlapY;
};

const calculateRestingY = function (groundY, groundThickness, height) {
  return groundY - height - groundThickness / 2;
};

module.exports = { isColliding, calculateRestingY };
