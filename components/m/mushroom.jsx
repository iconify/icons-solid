import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/as0vl8b8n.css';
import '../../css/f/fwsgfv-gw.css';
import '../../css/r/rjw45wbgs.css';
import '../../css/h/h97dh4bay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="as0vl8b8n"/><circle class="fwsgfv-gw"/><circle class="rjw45wbgs"/><circle class="h97dh4bay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mushroom"} {...others} />);
}

export default Component;
