import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xx5vh_b4s.css';
import '../../css/o/o2ud0_xvb.css';
import '../../css/f/fidj8yb8t.css';
import '../../css/q/qx2avgb1c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow xx5vh_b4s"/><path class="o2ud0_xvb wm-shadow"/><path class="fidj8yb8t"/><path class="qx2avgb1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lucky-coin"} {...others} />);
}

export default Component;
