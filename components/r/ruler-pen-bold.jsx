import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hbxxt0xmq.css';
import '../../css/d/d4_b7e18q.css';
import '../../css/r/rqgptbcrh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hbxxt0xmq"/><path class="d4_b7e18q"/><path class="rqgptbcrh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-pen-bold"} {...others} />);
}

export default Component;
