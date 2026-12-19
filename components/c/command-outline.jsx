import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/by404fytb.css';
import '../../css/d/dl_w6nvbc.css';
import '../../css/h/h_onkbb9c.css';
import '../../css/z/ztu0c0bhz.css';
import '../../css/x/x5dcmhb9l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="by404fytb"/><path class="dl_w6nvbc"/><path class="h_onkbb9c"/><path class="ztu0c0bhz"/><path class="x5dcmhb9l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-outline"} {...others} />);
}

export default Component;
