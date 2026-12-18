import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/leivs_bsx.css';
import '../../css/k/kowq69b8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="leivs_bsx"/><path class="kowq69b8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:banana"} {...others} />);
}

export default Component;
