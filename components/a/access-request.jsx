import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrq_8jxcc.css';
import '../../css/m/mqww4uboc.css';
import '../../css/o/ojewnjtlx.css';
import '../../css/s/sd-l97k9e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mrq_8jxcc"/><path class="mqww4uboc"/><line x1="8.5" x2="8.5" y1="14.75" y2="17.25"/><path class="ojewnjtlx"/><circle class="sd-l97k9e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:access-request"} {...others} />);
}

export default Component;
