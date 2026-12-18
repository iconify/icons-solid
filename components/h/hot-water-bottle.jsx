import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1a30ijvt.css';
import '../../css/h/h18ufpzwr.css';
import '../../css/r/r-ctvfbvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u1a30ijvt"/><rect class="h18ufpzwr"/><path class="r-ctvfbvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hot-water-bottle"} {...others} />);
}

export default Component;
