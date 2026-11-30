import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rdg4cvwiz.css';
import '../../css/r/rp4mxxxex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rdg4cvwiz"/><path class="rp4mxxxex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-right-from-line"} {...others} />);
}

export default Component;
