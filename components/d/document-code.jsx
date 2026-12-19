import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/u/ur4hvhm8g.css';
import '../../css/q/qm0b66zpp.css';
import '../../css/c/cfufiogog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="ur4hvhm8g"/><path class="qm0b66zpp"/><path class="cfufiogog"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-code"} {...others} />);
}

export default Component;
