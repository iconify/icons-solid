import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mx8haui6k.css';
import '../../css/y/yvz9c8brq.css';
import '../../css/i/ihkjtybdh.css';
import '../../css/u/u7aoll4do.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mx8haui6k"/><circle class="yvz9c8brq"/><circle class="ihkjtybdh"/><path class="u7aoll4do"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pinball"} {...others} />);
}

export default Component;
