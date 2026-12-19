import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oq03fpbwr.css';
import '../../css/p/p__hmlbrf.css';
import '../../css/l/lql90bcan.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="oq03fpbwr"/><path class="p__hmlbrf"/><path class="lql90bcan"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-bulk"} {...others} />);
}

export default Component;
