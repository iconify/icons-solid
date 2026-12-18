import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u76j6wbmt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u76j6wbmt"/><line x1="3" x2="9.5" y1="17" y2="17"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wind-off"} {...others} />);
}

export default Component;
