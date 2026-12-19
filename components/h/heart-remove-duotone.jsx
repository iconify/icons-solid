import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s5j1iurxs.css';
import '../../css/b/bwrk4ickg.css';
import '../../css/z/z2_ks6bqi.css';
import '../../css/y/yld2d4blt.css';
import '../../css/d/da3loxb7r.css';
import '../../css/c/ck_jo8d4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s5j1iurxs"/><path class="bwrk4ickg"/></g><path class="z2_ks6bqi"/><path class="yld2d4blt"/><path class="da3loxb7r"/><path class="ck_jo8d4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-remove-duotone"} {...others} />);
}

export default Component;
