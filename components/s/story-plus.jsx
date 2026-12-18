import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jys-4_vyg.css';
import '../../css/y/yukx6eb0d.css';
import '../../css/p/pf9lljb4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jys-4_vyg"/><circle class="yukx6eb0d"/><path class="pf9lljb4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:story-plus"} {...others} />);
}

export default Component;
