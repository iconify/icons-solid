import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/abczi9b8k.css';
import '../../css/r/rnqj6wbwz.css';
import '../../css/o/ojbcdkbte.css';
import '../../css/f/fri_i_buu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="abczi9b8k"/><path class="rnqj6wbwz"/><path class="ojbcdkbte"/><path class="fri_i_buu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-programming-broken"} {...others} />);
}

export default Component;
