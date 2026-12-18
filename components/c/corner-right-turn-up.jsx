import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ozb58ap5g.css';
import '../../css/i/ibspyw09w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ozb58ap5g"/><path class="ibspyw09w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-right-turn-up"} {...others} />);
}

export default Component;
