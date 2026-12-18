import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sjqc263lc.css';
import '../../css/i/irciog2cm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sjqc263lc"/><path class="irciog2cm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:amphitheater"} {...others} />);
}

export default Component;
