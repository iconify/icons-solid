import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/u/uh50vxqir.css';
import '../../css/u/uybf15bvr.css';
import '../../css/l/lj2k-1b1y.css';
import '../../css/z/ztylmzb6e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="uh50vxqir"/><path class="uybf15bvr"/><path class="lj2k-1b1y"/><path class="ztylmzb6e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:regex-duotone"} {...others} />);
}

export default Component;
