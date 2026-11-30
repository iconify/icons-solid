import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q183abo9b.css';
import '../../css/y/yf_2jfngg.css';
import '../../css/x/x9gdsovav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q183abo9b"/><path class="yf_2jfngg"/><path class="x9gdsovav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-stack"} {...others} />);
}

export default Component;
