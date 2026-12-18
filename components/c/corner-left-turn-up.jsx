import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ric3srb3n.css';
import '../../css/b/b80ay_t1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ric3srb3n"/><path class="b80ay_t1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-left-turn-up"} {...others} />);
}

export default Component;
