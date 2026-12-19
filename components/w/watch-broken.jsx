import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zov1_bb6o.css';
import '../../css/l/lo_hhnbpg.css';
import '../../css/k/kva043bzk.css';
import '../../css/j/jsib7toix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="zov1_bb6o"/><path class="lo_hhnbpg"/><path class="kva043bzk"/><path class="jsib7toix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-broken"} {...others} />);
}

export default Component;
