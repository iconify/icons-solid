import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-8h3m67h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u-8h3m67h"/><line x1="3" x2="21" y1="20.5" y2="20.5"/><line x1="12" x2="12" y1="9" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-bell-curve"} {...others} />);
}

export default Component;
