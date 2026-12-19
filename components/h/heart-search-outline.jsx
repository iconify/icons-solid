import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/icxgtiblu.css';
import '../../css/b/ba7qpfbmj.css';
import '../../css/s/s_q0r8dni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="icxgtiblu"/><path class="ba7qpfbmj"/><path class="s_q0r8dni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-search-outline"} {...others} />);
}

export default Component;
