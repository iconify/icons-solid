import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkfypwlpv.css';
import '../../css/r/r6e5iwbpy.css';
import '../../css/b/be6af6u0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jkfypwlpv"/><line x1="2.75" x2="15.25" y1="21" y2="21"/><rect class="r6e5iwbpy"/><path class="be6af6u0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fuel"} {...others} />);
}

export default Component;
