import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-22n9bco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u-22n9bco"/><line x1="12.75" x2="15.25" y1="11" y2="8.5"/><line x1="14.75" x2="17.75" y1="12.5" y2="9.5"/><line x1="3.75" x2="3.75" y1="5" y2="20"/><line x1="3.75" x2="9.5" y1="12.75" y2="12.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:side-mirror"} {...others} />);
}

export default Component;
