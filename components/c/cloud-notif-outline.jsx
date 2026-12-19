import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fxz3j3x0i.css';
import '../../css/x/x1oloprlz.css';
import '../../css/w/wehfy6qfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fxz3j3x0i"/><path class="x1oloprlz"/><path class="wehfy6qfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-notif-outline"} {...others} />);
}

export default Component;
