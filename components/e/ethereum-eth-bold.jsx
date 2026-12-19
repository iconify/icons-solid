import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rvgxreb1s.css';
import '../../css/a/atju9c87m.css';
import '../../css/z/zi8g1nbpm.css';
import '../../css/r/r5_g_koqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rvgxreb1s"/><path class="atju9c87m"/><path class="zi8g1nbpm"/><path class="r5_g_koqq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-eth-bold"} {...others} />);
}

export default Component;
