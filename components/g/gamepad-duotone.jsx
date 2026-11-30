import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kcujq9bdj.css';
import '../../css/l/lrk8e0ugv.css';
import '../../css/v/vi3_hsbwg.css';
import '../../css/a/a6ualmbxh.css';
import '../../css/r/rwwiokblz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kcujq9bdj"/><path class="lrk8e0ugv"/><path class="vi3_hsbwg"/><path class="a6ualmbxh"/><path class="rwwiokblz"/><path class="kcujq9bdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gamepad-duotone"} {...others} />);
}

export default Component;
