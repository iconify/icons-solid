import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xws5h1bsj.css';
import '../../css/l/lgjxgacqa.css';
import '../../css/r/r4j_ydx3f.css';
import '../../css/m/mvvcrkavd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="xws5h1bsj"/><path class="lgjxgacqa"/><path class="r4j_ydx3f"/><path class="mvvcrkavd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-dislike-broken"} {...others} />);
}

export default Component;
