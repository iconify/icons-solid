import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap7l6wm7c.css';
import '../../css/y/yamg4jbks.css';
import '../../css/u/u4_561ami.css';
import '../../css/e/e1x27xb8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ap7l6wm7c"/><path class="yamg4jbks"/><path class="u4_561ami"/><path class="e1x27xb8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-change-bulk"} {...others} />);
}

export default Component;
