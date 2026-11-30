import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/mmfwyyh6u.css';
import '../../css/h/hf9c-934p.css';
import '../../css/s/s7bcm8ban.css';
import '../../css/k/kx8kkknwm.css';
import '../../css/q/qxuetqbbf.css';
import '../../css/g/ga-6d2_sw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="mmfwyyh6u"/><path class="hf9c-934p"/><path class="s7bcm8ban"/><path class="kx8kkknwm"/><path class="qxuetqbbf"/><path class="ga-6d2_sw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:binary-duotone"} {...others} />);
}

export default Component;
