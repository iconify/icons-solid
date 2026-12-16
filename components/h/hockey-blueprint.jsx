import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/yx4bvub9q.css';
import '../../css/f/fptevubsi.css';
import '../../css/y/y3a_j_bej.css';
import '../../css/j/j-3-pjmho.css';
import '../../css/u/uugecb2kd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco yx4bvub9q"/><path class="fptevubsi wm-deco"/><path class="wm-k y3a_j_bej"/><path class="j-3-pjmho wm-k"/><path class="uugecb2kd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hockey-blueprint"} {...others} />);
}

export default Component;
