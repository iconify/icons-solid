import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mjoet6b8u.css';
import '../../css/x/xyokaxplz.css';
import '../../css/i/insirabrg.css';
import '../../css/v/vegwrobdk.css';
import '../../css/y/yy3ouiefo.css';
import '../../css/g/gaetibhhx.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="mjoet6b8u wm-shadow"/><path class="xyokaxplz"/><path class="insirabrg"/><path class="vegwrobdk"/><path class="yy3ouiefo"/><path class="gaetibhhx"/><path class="v0eyaibau wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:keyboard-off"} {...others} />);
}

export default Component;
