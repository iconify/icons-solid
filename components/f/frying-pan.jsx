import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uys7c_3yh.css';
import '../../css/u/uvhv0mjgf.css';
import '../../css/h/h6ysawb0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uys7c_3yh"/><path class="uvhv0mjgf"/><path class="h6ysawb0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:frying-pan"} {...others} />);
}

export default Component;
