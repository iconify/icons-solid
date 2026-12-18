import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u31k43wmz.css';
import '../../css/l/lle0csb0y.css';
import '../../css/r/rx7vlzbbl.css';
import '../../css/w/wrt22p8pn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u31k43wmz"/><path class="lle0csb0y"/><circle class="rx7vlzbbl"/><path class="wrt22p8pn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail-at"} {...others} />);
}

export default Component;
