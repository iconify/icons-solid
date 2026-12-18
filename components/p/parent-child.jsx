import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-2iygbgq.css';
import '../../css/g/gcmpfpb3s.css';
import '../../css/v/v9ujpzbis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="v-2iygbgq"/><circle class="gcmpfpb3s"/><path class="v9ujpzbis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parent-child"} {...others} />);
}

export default Component;
