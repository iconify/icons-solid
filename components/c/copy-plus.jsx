import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/przt06bma.css';
import '../../css/n/n48oy1bff.css';
import '../../css/f/fchua9kfq.css';
import '../../css/c/c7a66jlwm.css';
import '../../css/l/lisohm2vn.css';
import '../../css/u/u8be8bcbj.css';
import '../../css/u/u5omctb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="przt06bma wm-shadow"/><path class="n48oy1bff"/><path class="fchua9kfq"/><path class="c7a66jlwm"/><path class="lisohm2vn"/><path class="u8be8bcbj"/><path class="u5omctb1n wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:copy-plus"} {...others} />);
}

export default Component;
