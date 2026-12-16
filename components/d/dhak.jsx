import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qo8chh8sv.css';
import '../../css/s/s8yir0bhj.css';
import '../../css/e/e7zvwheaa.css';
import '../../css/r/rvuocdcen.css';
import '../../css/f/fypdvwbgr.css';
import '../../css/w/wb0caebtz.css';
import '../../css/c/c38vh53kv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qo8chh8sv wm-shadow"/><path class="s8yir0bhj wm-a"/><path class="e7zvwheaa"/><path class="rvuocdcen"/><path class="fypdvwbgr"/><path class="wb0caebtz wm-a"/><path class="c38vh53kv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:dhak"} {...others} />);
}

export default Component;
