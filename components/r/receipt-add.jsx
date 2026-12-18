import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rd4gb0y1p.css';
import '../../css/i/iq8o3jbrz.css';
import '../../css/u/u1j1robpz.css';
import '../../css/i/iccwyqbam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rd4gb0y1p"/><path class="iq8o3jbrz"/><path class="u1j1robpz"/><path class="iccwyqbam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-add"} {...others} />);
}

export default Component;
