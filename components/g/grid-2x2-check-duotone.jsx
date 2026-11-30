import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmxzxmb5e.css';
import '../../css/v/vlc021b-v.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/q/ql9w4rbqj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qmxzxmb5e"/><path class="vlc021b-v"/><path class="l1f8f8wpk"/><path class="ql9w4rbqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-2x2-check-duotone"} {...others} />);
}

export default Component;
