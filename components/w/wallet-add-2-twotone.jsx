import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/p/pf67rwb4w.css';
import '../../css/x/xmq45zs8n.css';
import '../../css/s/sz0kxzb4t.css';
import '../../css/w/wibkd91cj.css';
import '../../css/x/xee-89gou.css';
import '../../css/u/uyd5p2b2z.css';
import '../../css/p/p6qzyj1ym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="pf67rwb4w"/><path class="xmq45zs8n"/></g><path class="sz0kxzb4t"/><path class="wibkd91cj"/><path class="xee-89gou"/><path class="uyd5p2b2z"/><path class="p6qzyj1ym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-2-twotone"} {...others} />);
}

export default Component;
