import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r39wwbs5q.css';
import '../../css/s/sda-to0et.css';
import '../../css/z/zlhd5ymlf.css';
import '../../css/x/xu6wb6arn.css';
import '../../css/y/y53r-6bqr.css';
import '../../css/j/j9ycbx8re.css';
import '../../css/z/zal6o-ble.css';
import '../../css/x/xjy9r1b3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="r39wwbs5q wm-k"/><path class="sda-to0et wm-a"/><path class="wm-s zlhd5ymlf"/><path class="wm-shadow xu6wb6arn"/><path class="wm-k y53r-6bqr"/><path class="j9ycbx8re wm-a"/><path class="wm-s zal6o-ble"/><path class="wm-s xjy9r1b3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:git-cherry-pick-engrave"} {...others} />);
}

export default Component;
