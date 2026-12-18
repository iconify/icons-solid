import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cy1_vgb5e.css';
import '../../css/x/xr401cbmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cy1_vgb5e"/><path class="xr401cbmz"/><line x1="12" x2="12" y1="3" y2="6.5"/><line x1="7.5" x2="8.75" y1="4.5" y2="7"/><line x1="16.5" x2="15.25" y1="4.5" y2="7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:volcano"} {...others} />);
}

export default Component;
