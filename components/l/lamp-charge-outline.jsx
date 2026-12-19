import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hezi9-12d.css';
import '../../css/n/ntdm4okxz.css';
import '../../css/u/uzpwp6bvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hezi9-12d"/><path class="ntdm4okxz"/><path class="uzpwp6bvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-charge-outline"} {...others} />);
}

export default Component;
