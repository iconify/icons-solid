import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpalj2blb.css';
import '../../css/p/pg6gwubkh.css';
import '../../css/s/s5viyubzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zpalj2blb"/><rect class="pg6gwubkh"/><path class="s5viyubzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cable-tie"} {...others} />);
}

export default Component;
