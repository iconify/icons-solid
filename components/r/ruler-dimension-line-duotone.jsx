import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f__xa09kh.css';
import '../../css/h/hlq-t14xb.css';
import '../../css/i/ineao0_8c.css';
import '../../css/s/sjsddkblj.css';
import '../../css/s/s7i5zzbqx.css';
import '../../css/f/f-1o-biwt.css';
import '../../css/n/nz7emjbiq.css';
import '../../css/k/kvhch-bhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f__xa09kh"/><path class="hlq-t14xb"/><path class="ineao0_8c"/><path class="sjsddkblj"/><path class="s7i5zzbqx"/><path class="f-1o-biwt"/><path class="nz7emjbiq"/><path class="kvhch-bhm"/><path class="f__xa09kh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ruler-dimension-line-duotone"} {...others} />);
}

export default Component;
