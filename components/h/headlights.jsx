import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/brcsdwn7l.css';
import '../../css/d/deq1fjb8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="brcsdwn7l"/><path class="deq1fjb8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:headlights"} {...others} />);
}

export default Component;
