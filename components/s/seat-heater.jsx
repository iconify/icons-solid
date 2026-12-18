import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u9tm4pqzh.css';
import '../../css/a/axh674r-a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u9tm4pqzh"/><line x1="5.75" x2="7.75" y1="4.25" y2="4.25"/><path class="axh674r-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seat-heater"} {...others} />);
}

export default Component;
