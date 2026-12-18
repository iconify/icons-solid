import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rmvtgzm1e.css';
import '../../css/d/dim_b229i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rmvtgzm1e"/><path class="dim_b229i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:onion"} {...others} />);
}

export default Component;
