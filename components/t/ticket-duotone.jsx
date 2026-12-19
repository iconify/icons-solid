import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/ryznnu6ph.css';
import '../../css/j/jvw__tbze.css';
import '../../css/o/o650u-b3k.css';
import '../../css/y/y1_0llbmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ryznnu6ph"/><path class="jvw__tbze"/></g><path class="o650u-b3k"/><path class="y1_0llbmz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-duotone"} {...others} />);
}

export default Component;
