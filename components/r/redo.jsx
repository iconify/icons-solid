import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/avp52yfsc.css';
import '../../css/p/px9sd_o-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="avp52yfsc"/><path class="px9sd_o-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:redo"} {...others} />);
}

export default Component;
