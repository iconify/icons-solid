import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bkpt4hpwu.css';
import '../../css/t/tgvrnfofm.css';
import '../../css/x/xrg18ccqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bkpt4hpwu"/><path class="tgvrnfofm"/><path class="xrg18ccqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vuesax-outline"} {...others} />);
}

export default Component;
