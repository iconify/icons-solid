import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gp2gf1b0f.css';
import '../../css/s/sqfgmvb1s.css';
import '../../css/z/zou8y-bpi.css';
import '../../css/q/ql0w9abps.css';
import '../../css/y/y1v4fab3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gp2gf1b0f"/><path class="sqfgmvb1s"/><path class="zou8y-bpi"/><path class="ql0w9abps"/><path class="y1v4fab3k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:task-square-bulk"} {...others} />);
}

export default Component;
