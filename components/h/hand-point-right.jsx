import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rstu-413g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rstu-413g"/><line x1="13.25" x2="10.5" y1="11" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-point-right"} {...others} />);
}

export default Component;
