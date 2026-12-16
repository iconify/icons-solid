import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fgqaoh3pl.css';
import '../../css/r/rv05ri67y.css';
import '../../css/x/x62ynccdy.css';
import '../../css/o/otzap0blr.css';
import '../../css/i/ivcj16bsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="fgqaoh3pl wm-shadow"/><path class="rv05ri67y"/><path class="x62ynccdy"/><path class="otzap0blr"/><path class="ivcj16bsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:hand-grab"} {...others} />);
}

export default Component;
