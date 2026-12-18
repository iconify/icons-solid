import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uz8t0yiof.css';
import '../../css/b/buk8-1bup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uz8t0yiof"/><path class="buk8-1bup"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parking-off"} {...others} />);
}

export default Component;
