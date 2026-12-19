import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rukdrgscr.css';
import '../../css/w/wuhgv8bir.css';
import '../../css/r/r7nza1b3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rukdrgscr"/><path class="wuhgv8bir"/><path class="r7nza1b3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:health-bulk"} {...others} />);
}

export default Component;
