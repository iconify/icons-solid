import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bn4n2ybpd.css';
import '../../css/l/lei732bka.css';
import '../../css/m/ms_2x-bgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="3" y1="5.5" y2="21"/><line x1="21" x2="21" y1="5.5" y2="21"/><path class="bn4n2ybpd"/><circle class="lei732bka"/><path class="ms_2x-bgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:high-jump"} {...others} />);
}

export default Component;
