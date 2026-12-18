import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fr49e_bvz.css';
import '../../css/w/wyrdhfihv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fr49e_bvz"/><path class="wyrdhfihv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-stream"} {...others} />);
}

export default Component;
