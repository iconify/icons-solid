import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dc0gfbjei.css';
import '../../css/w/w9113jqvj.css';
import '../../css/z/zm3rykbzv.css';
import '../../css/s/satvm6rah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dc0gfbjei"/><path class="w9113jqvj wm-shine"/><path class="wm-k zm3rykbzv"/><path class="satvm6rah wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:coins"} {...others} />);
}

export default Component;
