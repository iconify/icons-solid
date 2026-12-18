import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z159ibb0o.css';
import '../../css/t/t2sse-31s.css';
import '../../css/f/fc4l9lbex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z159ibb0o"/><path class="t2sse-31s"/><path class="fc4l9lbex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gem"} {...others} />);
}

export default Component;
