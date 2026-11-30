import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kxqnbw64i.css';
import '../../css/l/lmm_mccub.css';
import '../../css/b/b_c8ydbud.css';
import '../../css/w/we8v9sbnz.css';
import '../../css/n/nuq21ebcp.css';
import '../../css/z/zqp02fb8p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kxqnbw64i"/><path class="lmm_mccub"/><path class="b_c8ydbud"/><path class="we8v9sbnz"/><path class="nuq21ebcp"/><path class="zqp02fb8p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:projector"} {...others} />);
}

export default Component;
