import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s6g4y4i-k.css';
import '../../css/n/nh8q5pdak.css';
import '../../css/o/oj57piy3w.css';
import '../../css/t/t1qu2gzjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s6g4y4i-k"/><path class="nh8q5pdak"/><path class="oj57piy3w"/><path class="t1qu2gzjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ship-outline"} {...others} />);
}

export default Component;
