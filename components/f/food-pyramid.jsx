import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/alk901d-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="alk901d-d"/><line x1="8.73" x2="15.27" y1="9.5" y2="9.5"/><line x1="5.73" x2="18.27" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:food-pyramid"} {...others} />);
}

export default Component;
