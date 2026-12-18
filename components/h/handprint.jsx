import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ufkzg_pet.css';
import '../../css/h/haotylxmq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ufkzg_pet"/><path class="haotylxmq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:handprint"} {...others} />);
}

export default Component;
