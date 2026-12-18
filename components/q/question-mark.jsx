import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i834r2yto.css';
import '../../css/u/ucq0obcgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i834r2yto"/><circle class="ucq0obcgb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:question-mark"} {...others} />);
}

export default Component;
