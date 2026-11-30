import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dwu4vnbly.css';
import '../../css/k/kk51i4_oo.css';
import '../../css/q/qcv1kk_ce.css';
import '../../css/a/al9dscbtm.css';
import '../../css/u/unxjolb4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dwu4vnbly"/><path class="kk51i4_oo"/><path class="qcv1kk_ce"/><path class="al9dscbtm"/><path class="unxjolb4d"/><path class="kk51i4_oo"/><path class="qcv1kk_ce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-lock-duotone"} {...others} />);
}

export default Component;
