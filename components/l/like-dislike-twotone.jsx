import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xws5h1bsj.css';
import '../../css/x/x1vobd46n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/g-e1-h_vp.css';
import '../../css/z/zksozc80q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="xws5h1bsj"/><path class="x1vobd46n"/><g class="n52mgrb1s"><path class="g-e1-h_vp"/><path class="zksozc80q"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-dislike-twotone"} {...others} />);
}

export default Component;
