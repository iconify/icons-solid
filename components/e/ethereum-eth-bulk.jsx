import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sanck2b1k.css';
import '../../css/t/teo9w1btd.css';
import '../../css/r/rvgxreb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sanck2b1k"/><path class="teo9w1btd"/><path class="rvgxreb1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-eth-bulk"} {...others} />);
}

export default Component;
