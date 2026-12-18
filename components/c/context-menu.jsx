import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_vcg3bau.css';
import '../../css/e/epgk7kbnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b_vcg3bau"/><rect class="epgk7kbnd"/><line x1="13" x2="18" y1="13.75" y2="13.75"/><line x1="13" x2="18" y1="17.25" y2="17.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:context-menu"} {...others} />);
}

export default Component;
