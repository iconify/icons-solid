import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/d_sts8kwb.css';
import '../../css/n/nnxngabjv.css';
import '../../css/d/d64lm_bue.css';
import '../../css/u/uv2bqcc-s.css';
import '../../css/z/zdjghua-n.css';
import '../../css/q/qzvmpzbty.css';
import '../../css/h/h3pfu6bqn.css';
import '../../css/g/g6uzypbzk.css';
import '../../css/a/a3p8-b6cu.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="d_sts8kwb"/><path class="nnxngabjv"/><path class="d64lm_bue"/><path class="uv2bqcc-s"/><path class="zdjghua-n"/><path class="qzvmpzbty"/><path class="h3pfu6bqn"/><path class="g6uzypbzk"/><path class="a3p8-b6cu"/><path class="h5aasnoaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wheat-off-duotone"} {...others} />);
}

export default Component;
