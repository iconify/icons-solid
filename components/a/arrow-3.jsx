import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q5zgm5bfv.css';
import '../../css/q/qfhmwlbfe.css';
import '../../css/e/e5c-2e9jc.css';
import '../../css/m/mu6ocrb6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q5zgm5bfv"/><path class="qfhmwlbfe"/><path class="e5c-2e9jc"/><path class="mu6ocrb6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-3"} {...others} />);
}

export default Component;
