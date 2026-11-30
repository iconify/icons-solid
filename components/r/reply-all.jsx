import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u_r9oeu1b.css';
import '../../css/c/cqgoxytuv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u_r9oeu1b"/><path class="cqgoxytuv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:reply-all"} {...others} />);
}

export default Component;
