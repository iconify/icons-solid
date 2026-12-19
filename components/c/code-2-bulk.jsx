import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y1filmbms.css';
import '../../css/a/ao1dsyb7o.css';
import '../../css/w/wp4d3-b0y.css';
import '../../css/o/oj9luq8qk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y1filmbms"/><path class="ao1dsyb7o"/><path class="wp4d3-b0y"/><path class="oj9luq8qk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-2-bulk"} {...others} />);
}

export default Component;
