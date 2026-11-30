import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/veojbacef.css';
import '../../css/i/iyj_k-bwo.css';
import '../../css/m/mm9ogz13k.css';
import '../../css/p/p3g_bpgii.css';
import '../../css/z/zjyeu0bzf.css';
import '../../css/s/sfnyx4wnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="veojbacef"/><path class="iyj_k-bwo"/><path class="mm9ogz13k"/><path class="p3g_bpgii"/><path class="zjyeu0bzf"/><path class="sfnyx4wnk"/><path class="veojbacef"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:medical-kit-duotone"} {...others} />);
}

export default Component;
