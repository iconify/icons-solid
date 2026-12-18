import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u7zzjb7av.css';
import '../../css/p/pjl7iebmr.css';
import '../../css/q/qowmpe8qs.css';
import '../../css/q/qud8rpb1g.css';
import '../../css/a/aq552ibfv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u7zzjb7av"/><path class="pjl7iebmr"/><path class="qowmpe8qs"/><path class="qud8rpb1g"/><path class="aq552ibfv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:heater"} {...others} />);
}

export default Component;
