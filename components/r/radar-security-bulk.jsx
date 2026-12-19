import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vqze9-b7v.css';
import '../../css/c/c9tr_cb-e.css';
import '../../css/o/o409-cuap.css';
import '../../css/h/hks42qy4u.css';
import '../../css/c/ca7wfuguu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vqze9-b7v"/><path class="c9tr_cb-e"/><path class="o409-cuap"/><path class="hks42qy4u"/><path class="ca7wfuguu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radar-security-bulk"} {...others} />);
}

export default Component;
