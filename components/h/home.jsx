import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj_sli3za.css';
import '../../css/v/vohe0zb5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dj_sli3za"/><path class="vohe0zb5y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:home"} {...others} />);
}

export default Component;
