import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/si6aobg_a.css';
import '../../css/r/r7lwhdc4c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="si6aobg_a"/><line x1="12" x2="12" y1="6" y2="14"/><path class="r7lwhdc4c"/><line x1="9.5" x2="9.5" y1="15.5" y2="18.5"/><line x1="14.5" x2="14.5" y1="15.5" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:violin"} {...others} />);
}

export default Component;
