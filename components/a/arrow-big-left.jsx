import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/of57rpi0f.css';
import '../../css/y/y_qh1yaft.css';
import '../../css/k/kotw6ob8f.css';
import '../../css/u/uaygjbbnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="of57rpi0f wm-shadow"/><path class="wm-shadow y_qh1yaft"/><path class="kotw6ob8f"/><path class="uaygjbbnp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:arrow-big-left"} {...others} />);
}

export default Component;
