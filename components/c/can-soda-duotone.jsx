import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nc6pivrjp.css';
import '../../css/i/ilpb0tbqc.css';
import '../../css/n/niumdbq7j.css';
import '../../css/v/v8bo_sbec.css';
import '../../css/p/p0hi_9aen.css';
import '../../css/x/x3jo3zbbe.css';
import '../../css/k/kgjm_ubjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nc6pivrjp"/><path class="ilpb0tbqc"/><path class="niumdbq7j"/><path class="v8bo_sbec"/><path class="p0hi_9aen"/><path class="x3jo3zbbe"/><path class="kgjm_ubjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:can-soda-duotone"} {...others} />);
}

export default Component;
