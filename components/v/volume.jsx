import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hqnqjj08o.css';
import '../../css/h/h9zp6cbji.css';
import '../../css/p/pnqsj1_wk.css';
import '../../css/m/mt5ctipmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hqnqjj08o"/><path class="h9zp6cbji"/><path class="pnqsj1_wk"/><path class="mt5ctipmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:volume"} {...others} />);
}

export default Component;
