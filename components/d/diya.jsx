import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e03ibdc0x.css';
import '../../css/o/ojllxtf7f.css';
import '../../css/u/uhx3ch0ii.css';
import '../../css/z/zhtlx1byg.css';
import '../../css/e/eo-tusz_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="e03ibdc0x wm-shadow"/><path class="ojllxtf7f wm-shadow"/><path class="uhx3ch0ii"/><path class="zhtlx1byg"/><path class="eo-tusz_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:diya"} {...others} />);
}

export default Component;
