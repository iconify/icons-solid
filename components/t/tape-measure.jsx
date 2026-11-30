import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m0ccybcjr.css';
import '../../css/n/ntww4mbjb.css';
import '../../css/w/wnj_or3ha.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="m0ccybcjr"/><path transform="translate(-.664 -.664)scale(1.083)" class="ntww4mbjb"/><path transform="translate(-.664 -.664)scale(1.083)" class="wnj_or3ha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:tape-measure"} {...others} />);
}

export default Component;
