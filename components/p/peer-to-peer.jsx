import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nl1o82bph.css';
import '../../css/j/j-97t6czk.css';
import '../../css/j/judicibpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="nl1o82bph"/><circle class="j-97t6czk"/><path class="judicibpg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:peer-to-peer"} {...others} />);
}

export default Component;
