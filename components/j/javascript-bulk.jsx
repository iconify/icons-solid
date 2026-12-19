import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w7lw-0b3r.css';
import '../../css/c/c658wh4qa.css';
import '../../css/x/xnfy7wbut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w7lw-0b3r"/><path class="c658wh4qa"/><path class="xnfy7wbut"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:javascript-bulk"} {...others} />);
}

export default Component;
