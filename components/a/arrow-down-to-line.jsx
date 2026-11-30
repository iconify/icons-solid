import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ijb86qbmp.css';
import '../../css/g/gjbonnbpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ijb86qbmp"/><path class="gjbonnbpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-down-to-line"} {...others} />);
}

export default Component;
