import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/natcxcbwg.css';
import '../../css/r/rdq9h-uxl.css';
import '../../css/c/cglo-d4pv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="natcxcbwg"/><path class="rdq9h-uxl"/><path class="cglo-d4pv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paintbrush"} {...others} />);
}

export default Component;
