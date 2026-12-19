import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oibtnz2qd.css';
import '../../css/h/hiphf9c6z.css';
import '../../css/b/bpm0h1vnd.css';
import '../../css/u/u-tex0bfj.css';
import '../../css/h/hj0gvcbcv.css';
import '../../css/q/q-ohubbvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="oibtnz2qd"/><path class="hiphf9c6z"/><path class="bpm0h1vnd"/><path class="u-tex0bfj"/><path class="hj0gvcbcv"/><path class="q-ohubbvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:candle-2-outline"} {...others} />);
}

export default Component;
