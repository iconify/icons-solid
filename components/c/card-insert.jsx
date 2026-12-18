import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wz8dwtj1k.css';
import '../../css/e/ebsqucuaz.css';
import '../../css/m/mhldgmbkz.css';
import '../../css/l/lxryh7b9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wz8dwtj1k"/><path class="ebsqucuaz"/><rect class="mhldgmbkz"/><line x1="18.75" x2="18.75" y1="3.5" y2="11.75"/><path class="lxryh7b9q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:card-insert"} {...others} />);
}

export default Component;
