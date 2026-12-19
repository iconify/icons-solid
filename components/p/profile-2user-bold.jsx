import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nrf7p2znh.css';
import '../../css/r/ray5-95br.css';
import '../../css/l/l-rco3bxs.css';
import '../../css/h/h7ee_lxar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nrf7p2znh"/><path class="ray5-95br"/><path class="l-rco3bxs"/><path class="h7ee_lxar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-2user-bold"} {...others} />);
}

export default Component;
