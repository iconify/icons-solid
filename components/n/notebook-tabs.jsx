import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy06embgn.css';
import '../../css/d/doxyqcb8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zy06embgn"/><line x1="7.5" x2="7.5" y1="3" y2="21"/><path class="doxyqcb8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:notebook-tabs"} {...others} />);
}

export default Component;
