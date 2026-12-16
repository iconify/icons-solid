import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sge0bhsbh.css';
import '../../css/l/lo5jb7bkp.css';
import '../../css/x/xsuqx7b4e.css';
import '../../css/h/h68sv62hz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="sge0bhsbh"/><path class="lo5jb7bkp wm-k"/><path class="wm-a xsuqx7b4e"/><path class="h68sv62hz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:scan-barcode"} {...others} />);
}

export default Component;
