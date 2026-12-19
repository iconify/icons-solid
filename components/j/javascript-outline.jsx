import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hx3gyhury.css';
import '../../css/b/b7nfh1_9r.css';
import '../../css/z/z79e_-6tj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hx3gyhury"/><path class="b7nfh1_9r"/><path class="z79e_-6tj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:javascript-outline"} {...others} />);
}

export default Component;
