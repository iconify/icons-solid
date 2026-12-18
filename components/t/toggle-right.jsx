import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvllehc_c.css';
import '../../css/j/jjka8vbdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yvllehc_c"/><circle class="jjka8vbdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toggle-right"} {...others} />);
}

export default Component;
