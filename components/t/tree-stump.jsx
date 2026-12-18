import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_ydd0t0j.css';
import '../../css/o/olxajccuy.css';
import '../../css/p/paq_yxxtl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c_ydd0t0j"/><path class="olxajccuy"/><path class="paq_yxxtl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tree-stump"} {...others} />);
}

export default Component;
