import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/s69qlbe6h.css';
import '../../css/m/mdlc_tf_w.css';
import '../../css/v/v5wy4cz_j.css';
import '../../css/r/rg8tlxbym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="s69qlbe6h"/><path class="mdlc_tf_w wm-a"/><path class="v5wy4cz_j wm-k"/><path class="rg8tlxbym wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:postcard-sketch"} {...others} />);
}

export default Component;
