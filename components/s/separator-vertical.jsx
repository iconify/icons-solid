import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x1f4lc3zb.css';
import '../../css/o/oorbizavx.css';
import '../../css/t/th_2vrbuv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x1f4lc3zb"/><path class="oorbizavx"/><path class="th_2vrbuv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:separator-vertical"} {...others} />);
}

export default Component;
