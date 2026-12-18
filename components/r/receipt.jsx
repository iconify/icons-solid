import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-007b-3c.css';
import '../../css/n/nuft6k_mb.css';
import '../../css/k/kbzug4q7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t-007b-3c"/><path class="nuft6k_mb"/><path class="kbzug4q7v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt"} {...others} />);
}

export default Component;
