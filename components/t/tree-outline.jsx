import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ip6jzppgi.css';
import '../../css/z/zvw1vie2k.css';
import '../../css/o/o-7z-tbda.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ip6jzppgi"/><path class="zvw1vie2k"/><path class="o-7z-tbda"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tree-outline"} {...others} />);
}

export default Component;
