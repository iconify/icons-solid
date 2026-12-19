import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/df41oibqe.css';
import '../../css/a/amb_lbb-z.css';
import '../../css/z/z96idxqwn.css';
import '../../css/q/qa8a_z-yj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="df41oibqe"/><path class="amb_lbb-z"/><path class="z96idxqwn"/><path class="qa8a_z-yj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-remove-outline"} {...others} />);
}

export default Component;
