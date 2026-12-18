import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ll_w4kthy.css';
import '../../css/a/arfwosbro.css';
import '../../css/w/w6ebghiji.css';
import '../../css/x/xy4nyy06v.css';
import '../../css/e/eomy1qh-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ll_w4kthy"/><path class="arfwosbro"/><path class="w6ebghiji"/><path class="xy4nyy06v"/><path class="eomy1qh-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hat-glasses"} {...others} />);
}

export default Component;
