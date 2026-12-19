import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p5e-6ebro.css';
import '../../css/r/ryiax2bdf.css';
import '../../css/j/jz42tp5bt.css';
import '../../css/v/v9-q-2vub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p5e-6ebro"/><path class="ryiax2bdf"/><path class="jz42tp5bt"/><path class="v9-q-2vub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-usd-busd-outline"} {...others} />);
}

export default Component;
