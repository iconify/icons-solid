import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o4j2t92bd.css';
import '../../css/q/qsz7jbc9l.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/i/imko651pz.css';
import '../../css/m/ml-xu4zns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="o4j2t92bd"/><path class="qsz7jbc9l"/><path class="h7wqe9wcf"/><path class="imko651pz"/><path class="ml-xu4zns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-forbidden"} {...others} />);
}

export default Component;
