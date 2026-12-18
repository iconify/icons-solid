import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eflrptbuv.css';
import '../../css/q/q1sjrubqa.css';
import '../../css/e/ee-y-jb6p.css';
import '../../css/r/r7j0wab5m.css';
import '../../css/i/iuenogdrb.css';
import '../../css/d/d31fz3s-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eflrptbuv"/><path class="q1sjrubqa"/><path class="ee-y-jb6p"/><path class="r7j0wab5m"/><path class="iuenogdrb"/><path class="d31fz3s-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cash-2"} {...others} />);
}

export default Component;
