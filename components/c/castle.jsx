import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlf2wnb7a.css';
import '../../css/z/zs3onljgc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hlf2wnb7a"/><line x1="6.25" x2="6.25" y1="10" y2="13"/><line x1="17.75" x2="17.75" y1="10" y2="13"/><path class="zs3onljgc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:castle"} {...others} />);
}

export default Component;
