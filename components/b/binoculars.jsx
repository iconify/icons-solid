import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uavstsbod.css';
import '../../css/n/ndvehac9l.css';
import '../../css/m/mpmupos2x.css';
import '../../css/l/lbnarrbon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uavstsbod"/><circle class="ndvehac9l"/><path class="mpmupos2x"/><circle class="lbnarrbon"/><line x1="10" x2="14" y1="10" y2="10"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:binoculars"} {...others} />);
}

export default Component;
