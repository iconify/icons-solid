import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvzkvzeww.css';
import '../../css/u/uf9mqyaoz.css';
import '../../css/u/u0j-okbyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gvzkvzeww"/><rect class="uf9mqyaoz"/><path class="u0j-okbyv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hair-bow"} {...others} />);
}

export default Component;
