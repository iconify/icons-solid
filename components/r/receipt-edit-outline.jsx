import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h2tl7-b8r.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/y/ylp01-7yc.css';
import '../../css/n/n9-rfzbbk.css';
import '../../css/o/o5pxk5bvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h2tl7-b8r"/><path class="xlsmkfbjl"/><path class="ylp01-7yc"/><path class="n9-rfzbbk"/><path class="o5pxk5bvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-edit-outline"} {...others} />);
}

export default Component;
