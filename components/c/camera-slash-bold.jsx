import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i58vyeb_g.css';
import '../../css/c/cmeu_xb7n.css';
import '../../css/x/x29hdtbgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i58vyeb_g"/><path class="cmeu_xb7n"/><path class="x29hdtbgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-slash-bold"} {...others} />);
}

export default Component;
