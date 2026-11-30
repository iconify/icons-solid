import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/soqfvtbbl.css';
import '../../css/y/y9ht28bha.css';
import '../../css/k/k_k3y2bwc.css';
import '../../css/z/zokbcebgd.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/z/z-exbpbri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="soqfvtbbl"/><path class="y9ht28bha"/><path class="k_k3y2bwc"/><path class="zokbcebgd"/><path class="l0v-b4kbr"/><path class="z-exbpbri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:spell-check-2-duotone"} {...others} />);
}

export default Component;
