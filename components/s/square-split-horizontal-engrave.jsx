import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u9jbt0_9p.css';
import '../../css/b/b187fnbnn.css';
import '../../css/o/oy5wtnbkc.css';
import '../../css/e/e-m1i5bgg.css';
import '../../css/x/x64w0obso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="u9jbt0_9p wm-k"/><path class="b187fnbnn wm-a"/><path class="oy5wtnbkc wm-shadow"/><path class="e-m1i5bgg wm-k"/><path class="wm-a x64w0obso"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:square-split-horizontal-engrave"} {...others} />);
}

export default Component;
