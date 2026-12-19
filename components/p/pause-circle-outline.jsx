import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5swfob7r.css';
import '../../css/n/n91k-4v9h.css';
import '../../css/l/l1ld6giam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w5swfob7r"/><path class="n91k-4v9h"/><path class="l1ld6giam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pause-circle-outline"} {...others} />);
}

export default Component;
