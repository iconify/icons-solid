import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v15pb7pyq.css';
import '../../css/p/pddes_5yo.css';
import '../../css/v/vcpligbsu.css';
import '../../css/s/s7hh-sbes.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v15pb7pyq"/><path class="pddes_5yo"/><circle class="vcpligbsu"/><path class="s7hh-sbes"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dragon"} {...others} />);
}

export default Component;
