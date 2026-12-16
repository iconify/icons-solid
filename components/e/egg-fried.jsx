import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/q3mm7869a.css';
import '../../css/v/vmwidnbgn.css';
import '../../css/i/i3p20pbfz.css';
import '../../css/a/aj6wp8bld.css';
import '../../css/u/uc9vt6bux.css';
import '../../css/x/x0zms_bug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="q3mm7869a wm-shadow"/><path class="vmwidnbgn"/><path class="i3p20pbfz"/><path class="aj6wp8bld"/><path class="uc9vt6bux"/><path class="x0zms_bug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:egg-fried"} {...others} />);
}

export default Component;
