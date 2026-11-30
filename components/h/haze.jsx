import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r4d8tabxm.css';
import '../../css/n/nydwdbbed.css';
import '../../css/y/yldu7fjhx.css';
import '../../css/i/iwwi_ln9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r4d8tabxm"/><path class="nydwdbbed"/><path class="yldu7fjhx"/><path class="iwwi_ln9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:haze"} {...others} />);
}

export default Component;
