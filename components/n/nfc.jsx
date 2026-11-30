import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bzvgpacve.css';
import '../../css/r/r3t9rsb-v.css';
import '../../css/e/e1rz-obic.css';
import '../../css/t/t_tca-bfg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bzvgpacve"/><path class="r3t9rsb-v"/><path class="e1rz-obic"/><path class="t_tca-bfg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nfc"} {...others} />);
}

export default Component;
