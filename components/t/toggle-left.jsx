import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvllehc_c.css';
import '../../css/e/ejvwunbop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yvllehc_c"/><circle class="ejvwunbop"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toggle-left"} {...others} />);
}

export default Component;
