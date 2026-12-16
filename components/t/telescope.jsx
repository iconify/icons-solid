import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hnofflbbj.css';
import '../../css/x/xk6ubb6cq.css';
import '../../css/y/yw309dt6f.css';
import '../../css/a/ak8qh47tn.css';
import '../../css/t/t696o2bru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="hnofflbbj wm-shadow"/><path class="wm-shadow xk6ubb6cq"/><path class="yw309dt6f"/><path class="ak8qh47tn"/><path class="t696o2bru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:telescope"} {...others} />);
}

export default Component;
