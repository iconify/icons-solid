import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ogfyh9bjy.css';
import '../../css/c/c4v1bn_vk.css';
import '../../css/o/ose_c8bei.css';
import '../../css/c/coowd5bop.css';
import '../../css/h/hn5ichr2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ogfyh9bjy"/><path class="c4v1bn_vk"/><path class="ose_c8bei wm-shine"/><path class="coowd5bop wm-k"/><path class="hn5ichr2x wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:postcard"} {...others} />);
}

export default Component;
