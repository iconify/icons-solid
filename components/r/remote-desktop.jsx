import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdiesguhg.css';
import '../../css/m/mna9j_beo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="vdiesguhg"/><line x1="12" x2="12" y1="16.5" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/><path class="mna9j_beo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:remote-desktop"} {...others} />);
}

export default Component;
