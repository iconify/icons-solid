import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w2a-k1svd.css';
import '../../css/l/l5-c-l2gs.css';
import '../../css/n/nrrbtjfdg.css';
import '../../css/w/wy09dwbbb.css';
import '../../css/h/hj3tvme5p.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';
import '../../css/h/hf617yxtt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w2a-k1svd"/><path class="l5-c-l2gs"/><path class="nrrbtjfdg"/><path class="wy09dwbbb"/><path class="hj3tvme5p"/><path class="zypd6obgf"/><path class="cl4g72wih"/><path class="hf617yxtt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flip-horizontal-2-filled"} {...others} />);
}

export default Component;
