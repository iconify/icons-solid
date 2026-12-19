import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/ydyzeizrx.css';
import '../../css/o/oonj60y0n.css';
import '../../css/u/uf493bcke.css';
import '../../css/f/fz9fhs0-k.css';
import '../../css/j/jm_8guy5x.css';
import '../../css/f/ft65u9fhk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ydyzeizrx"/><path class="oonj60y0n"/><path class="uf493bcke"/></g><path class="fz9fhs0-k"/><path class="jm_8guy5x"/><path class="ft65u9fhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-arrow-duotone"} {...others} />);
}

export default Component;
