import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jozokubui.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l8uj6_bcy.css';
import '../../css/n/nj4trvbzr.css';
import '../../css/n/n9os_vbee.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jozokubui secondary"/><g class="dt0cm9dhy primary"><path class="l8uj6_bcy"/><path class="nj4trvbzr"/><path class="n9os_vbee"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:text-height-duo"} {...others} />);
}

export default Component;
