import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o4j2t92bd.css';
import '../../css/q/qshi8wbvv.css';
import '../../css/c/c7ass9but.css';
import '../../css/i/imko651pz.css';
import '../../css/m/ml-xu4zns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="o4j2t92bd"/><path class="qshi8wbvv"/><path class="c7ass9but"/><path class="imko651pz"/><path class="ml-xu4zns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-forbidden-twotone"} {...others} />);
}

export default Component;
