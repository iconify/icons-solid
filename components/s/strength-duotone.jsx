import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eit69n8yi.css';
import '../../css/d/dwzns-u7t.css';
import '../../css/y/ylgp65mpw.css';
import '../../css/s/sk_1bsbgp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eit69n8yi"/><path class="dwzns-u7t"/><path class="ylgp65mpw"/><path class="sk_1bsbgp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:strength-duotone"} {...others} />);
}

export default Component;
