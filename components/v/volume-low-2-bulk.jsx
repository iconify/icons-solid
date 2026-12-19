import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/htlt03btm.css';
import '../../css/g/gwonplbpb.css';
import '../../css/c/cq7evxbqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="htlt03btm"/><path class="gwonplbpb"/><path class="cq7evxbqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-low-2-bulk"} {...others} />);
}

export default Component;
