import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a_7j5-2mj.css';
import '../../css/k/k8ykhxzwt.css';
import '../../css/i/iirov5b9y.css';
import '../../css/u/uby31ssqk.css';
import '../../css/f/fmip-lb7n.css';
import '../../css/u/u-hmh_b8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a_7j5-2mj"/><path class="k8ykhxzwt"/><path class="iirov5b9y"/><path class="uby31ssqk"/><path class="k8ykhxzwt"/><path class="fmip-lb7n"/><path class="u-hmh_b8z"/><path class="iirov5b9y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:anvil-duotone"} {...others} />);
}

export default Component;
