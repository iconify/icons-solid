import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j4nugpcaj.css';
import '../../css/l/lo5jb7bkp.css';
import '../../css/p/p_12qyn0n.css';
import '../../css/h/h68sv62hz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="j4nugpcaj"/><path class="lo5jb7bkp wm-k"/><path class="p_12qyn0n wm-a"/><path class="h68sv62hz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:scan-qr-code"} {...others} />);
}

export default Component;
