import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/brrdh6brq.css';
import '../../css/t/tdkjv3bwe.css';
import '../../css/k/kk47h2bpn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="5.5"/><path class="brrdh6brq"/><rect class="tdkjv3bwe"/><path class="kk47h2bpn"/><line x1="7" x2="7" y1="13.5" y2="16.5"/><line x1="17" x2="17" y1="13.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:city-hall"} {...others} />);
}

export default Component;
