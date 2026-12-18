import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvd830bse.css';
import '../../css/l/lk2oeublo.css';
import '../../css/v/vzwug5bzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qvd830bse"/><path class="lk2oeublo"/><line x1="12" x2="12" y1="14.5" y2="18"/><path class="vzwug5bzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trophy"} {...others} />);
}

export default Component;
