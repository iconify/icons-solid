import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vomp644jv.css';
import '../../css/e/e98fpm79b.css';
import '../../css/d/d8is1evgl.css';
import '../../css/g/g126vi2ko.css';
import '../../css/q/qf_5v1-yz.css';
import '../../css/x/xyj-l9cjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vomp644jv"/><path class="e98fpm79b"/><path class="d8is1evgl"/><path class="g126vi2ko"/><path class="qf_5v1-yz"/><path class="xyj-l9cjp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bed-single-duotone"} {...others} />);
}

export default Component;
