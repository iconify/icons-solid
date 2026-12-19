import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pr1peabpl.css';
import '../../css/q/qit9yymje.css';
import '../../css/q/q2rxmacnc.css';
import '../../css/w/w80iqq_wf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pr1peabpl"/><path class="qit9yymje"/><path class="q2rxmacnc"/><path class="w80iqq_wf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-tick-2"} {...others} />);
}

export default Component;
