import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k_4--s7-w.css';
import '../../css/x/xzjq7mboe.css';
import '../../css/h/h11php9eh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k_4--s7-w"/><path class="xzjq7mboe"/><path class="h11php9eh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bluetooth-2-bold"} {...others} />);
}

export default Component;
