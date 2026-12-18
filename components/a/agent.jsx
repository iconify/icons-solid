import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5yqujbuf.css';
import '../../css/r/r0ou64hec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u5yqujbuf"/><line x1="7.5" x2="7.5" y1="13.5" y2="16"/><line x1="12" x2="12" y1="13.5" y2="16"/><path class="r0ou64hec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:agent"} {...others} />);
}

export default Component;
