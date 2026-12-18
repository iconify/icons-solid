import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kj2zp2bct.css';
import '../../css/n/nijugij8c.css';
import '../../css/f/fi-kmbbui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kj2zp2bct"/><rect class="nijugij8c"/><path class="fi-kmbbui"/><line x1="12" x2="12" y1="15.5" y2="19.5"/><line x1="9" x2="15" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dual-monitor"} {...others} />);
}

export default Component;
