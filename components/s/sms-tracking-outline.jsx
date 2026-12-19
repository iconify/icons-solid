import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/owd6-_b3t.css';
import '../../css/j/jcgb-nb5n.css';
import '../../css/b/bm8bpabbq.css';
import '../../css/c/c6pepabsq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="owd6-_b3t"/><path class="jcgb-nb5n"/><path class="bm8bpabbq"/><path class="c6pepabsq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-tracking-outline"} {...others} />);
}

export default Component;
