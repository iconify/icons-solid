import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z2q-etbtu.css';
import '../../css/p/p-kx3cbzf.css';
import '../../css/l/lcc_nzs1a.css';
import '../../css/y/y6quy_bfj.css';
import '../../css/y/yo3nlfxkj.css';
import '../../css/h/h1k8x0bcz.css';
import '../../css/e/ebaae_b7y.css';
import '../../css/a/akjqaxbhb.css';
import '../../css/s/s_joph9qy.css';
import '../../css/f/fzlptjfum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z2q-etbtu"/><path class="p-kx3cbzf"/><path class="lcc_nzs1a"/><path class="y6quy_bfj"/><path class="yo3nlfxkj"/><path class="h1k8x0bcz"/><path class="ebaae_b7y"/><path class="akjqaxbhb"/><path class="s_joph9qy"/><path class="fzlptjfum"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rat-duotone"} {...others} />);
}

export default Component;
