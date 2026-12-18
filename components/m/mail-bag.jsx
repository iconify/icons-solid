import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jcr791brp.css';
import '../../css/r/r0_y0z1pe.css';
import '../../css/s/s_h0rzkea.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jcr791brp"/><rect class="r0_y0z1pe"/><path class="s_h0rzkea"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail-bag"} {...others} />);
}

export default Component;
