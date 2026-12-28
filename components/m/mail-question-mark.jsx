import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nw6wnc-2h.css';
import '../../css/i/i1c3v3bii.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nw6wnc-2h"/><path class="i1c3v3bii"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:mail-question-mark"} {...others} />);
}

export default Component;
