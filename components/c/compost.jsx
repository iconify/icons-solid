import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/du6409b5j.css';
import '../../css/i/irlx-hbcz.css';
import '../../css/e/e07p55bmu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="du6409b5j"/><rect class="irlx-hbcz"/><path class="e07p55bmu"/><line x1="9.25" x2="11.75" y1="17.75" y2="15.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:compost"} {...others} />);
}

export default Component;
