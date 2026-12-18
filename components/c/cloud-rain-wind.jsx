import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddd1lvb-z.css';
import '../../css/f/fynturbzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ddd1lvb-z"/><line x1="13.5" x2="11" y1="15.75" y2="19.5"/><line x1="18" x2="15.5" y1="15.75" y2="19.5"/><path class="fynturbzd"/><line x1="3" x2="8.5" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-rain-wind"} {...others} />);
}

export default Component;
