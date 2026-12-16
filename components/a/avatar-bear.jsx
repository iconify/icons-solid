import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d9nebssfw.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/f/flc--1gvx.css';
import '../../css/b/bfbmtxb-m.css';
import '../../css/v/viy8wqbpe.css';
import '../../css/g/ghcq3vt4r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d9nebssfw"/><path class="kn21p-bsc"/><path class="flc--1gvx wm-shine"/><path class="bfbmtxb-m wm-k"/><path class="viy8wqbpe wm-a"/><path class="ghcq3vt4r wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-bear"} {...others} />);
}

export default Component;
