
import RubiksCube from './rubikscube.js';

let knownstatus = "YWBYYGGWROBWOROBROGROBGWGGBWGROOBRRRGOWYBGBRYOYYWWYYBW";
const magiccube = new RubiksCube();

let beforestatus = magiccube.saveStatus();
console.log(`before=${beforestatus}`);

magiccube.operation_R();
magiccube.operation_U();
magiccube.operation_R(false);
magiccube.operation_U(false);

let afterstatus = magiccube.saveStatus();
console.log(`after =${afterstatus}`);
