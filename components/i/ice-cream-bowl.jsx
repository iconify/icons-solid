import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qn71jswds.css';
import '../../css/o/od2fxjbkx.css';
import '../../css/g/gfztokb1a.css';
import '../../css/l/lvob21v3z.css';
import '../../css/m/m1ibr8prk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qn71jswds wm-shadow"/><path class="od2fxjbkx wm-shadow"/><path class="gfztokb1a"/><path class="lvob21v3z"/><path class="m1ibr8prk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:ice-cream-bowl"} {...others} />);
}

export default Component;
