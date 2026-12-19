import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/p_36jbchh.css';
import '../../css/q/qfhmwlbfe.css';
import '../../css/e/e5c-2e9jc.css';
import '../../css/m/mu6ocrb6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="p_36jbchh"/><path class="qfhmwlbfe"/></g><path class="e5c-2e9jc"/><path class="mu6ocrb6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-3-twotone"} {...others} />);
}

export default Component;
