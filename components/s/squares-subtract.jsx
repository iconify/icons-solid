import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/br-2ip0vx.css';
import '../../css/l/li9s2_tsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="br-2ip0vx"/><path class="li9s2_tsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:squares-subtract"} {...others} />);
}

export default Component;
