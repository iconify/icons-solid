import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qshi8wbvv.css';
import '../../css/c/c7ass9but.css';
import '../../css/l/lmxj6_e-i.css';
import '../../css/s/sowvguqkw.css';
import '../../css/o/o4j2t92bd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qshi8wbvv"/><path class="c7ass9but"/><path class="lmxj6_e-i"/><path class="sowvguqkw"/><path class="o4j2t92bd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-time-twotone"} {...others} />);
}

export default Component;
