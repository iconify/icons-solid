import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/khclf-bsx.css';
import '../../css/q/qculjccun.css';
import '../../css/r/ryqivkbfo.css';
import '../../css/j/j48qnj8wc.css';
import '../../css/d/dcagj5jnd.css';
import '../../css/k/ks7uxhq2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="khclf-bsx wm-k"/><path class="qculjccun wm-k"/><path class="ryqivkbfo wm-k"/><path class="j48qnj8wc wm-k"/><path class="dcagj5jnd wm-shine"/><path class="ks7uxhq2c wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:chart-radar"} {...others} />);
}

export default Component;
