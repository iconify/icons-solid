import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e04vjobzb.css';
import '../../css/q/qo5lp0rsu.css';
import '../../css/w/wj400431b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="e04vjobzb"/><rect class="qo5lp0rsu"/><line x1="6.5" x2="8.5" y1="7" y2="7"/><line x1="6.5" x2="8.5" y1="17" y2="17"/><line x1="18.5" x2="18.5" y1="4" y2="20"/><path class="wj400431b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:autoscale"} {...others} />);
}

export default Component;
