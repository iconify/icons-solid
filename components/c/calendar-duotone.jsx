import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/q7kpryb3v.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/j/j835zw5-z.css';
import '../../css/f/fozu75u1u.css';
import '../../css/c/cg_f7zb2j.css';
import '../../css/i/i90ro-b9c.css';
import '../../css/n/nh0gmi5pq.css';
import '../../css/k/kyegy4w7z.css';
import '../../css/j/jan4csbax.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="q7kpryb3v"/><path class="a8cyhwbdj"/><path class="irrffbcbq"/><path class="j835zw5-z"/><path class="fozu75u1u"/><path class="cg_f7zb2j"/><path class="i90ro-b9c"/><path class="nh0gmi5pq"/><path class="kyegy4w7z"/><path class="jan4csbax"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-duotone"} {...others} />);
}

export default Component;
