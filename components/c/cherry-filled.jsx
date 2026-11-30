import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cec447bvg.css';
import '../../css/b/b01cajcnv.css';
import '../../css/v/vkdhu_spe.css';
import '../../css/f/f-vj9j0rp.css';
import '../../css/l/l3-mv_b7y.css';
import '../../css/r/rqtyv2bar.css';
import '../../css/q/q22zsxedi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cec447bvg"/><path class="b01cajcnv"/><path class="vkdhu_spe"/><path class="f-vj9j0rp"/><path class="l3-mv_b7y"/><path class="rqtyv2bar"/><path class="q22zsxedi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cherry-filled"} {...others} />);
}

export default Component;
