import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uo9ujm1_m.css';
import '../../css/u/u07j_vb2g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="uo9ujm1_m"/><path class="u07j_vb2g"/><line x1="12" x2="12" y1="7" y2="4.75"/><line x1="6.34" x2="4.75" y1="9.34" y2="7.75"/><line x1="17.66" x2="19.25" y1="9.34" y2="7.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:panic-button"} {...others} />);
}

export default Component;
