import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gmbq87bcx.css';
import '../../css/f/f21ov6_9b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gmbq87bcx"/><path class="f21ov6_9b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-down-to-line"} {...others} />);
}

export default Component;
