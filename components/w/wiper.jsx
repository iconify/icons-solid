import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a70av4bke.css';
import '../../css/v/v3ui0bcvs.css';
import '../../css/w/w3_4ah0hn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a70av4bke"/><line x1="9.5" x2="16" y1="14.75" y2="7"/><circle class="v3ui0bcvs"/><path class="w3_4ah0hn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wiper"} {...others} />);
}

export default Component;
