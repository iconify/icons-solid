import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wc_58dbqx.css';
import '../../css/x/x64w0obso.css';
import '../../css/e/e-m1i5bgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wc_58dbqx"/><path class="wm-a x64w0obso"/><path class="e-m1i5bgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:square-split-horizontal-duo"} {...others} />);
}

export default Component;
