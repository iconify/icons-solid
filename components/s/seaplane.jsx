import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mvyzerf3a.css';
import '../../css/y/ymnqvfb5z.css';
import '../../css/u/u-tukacwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mvyzerf3a"/><line x1="20.25" x2="20.25" y1="5.75" y2="15.25"/><line x1="17.5" x2="20.25" y1="10.5" y2="10.5"/><rect class="ymnqvfb5z"/><path class="u-tukacwy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seaplane"} {...others} />);
}

export default Component;
