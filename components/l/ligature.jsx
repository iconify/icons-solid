import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xjear2b5z.css';
import '../../css/w/wmwivkb3v.css';
import '../../css/j/j7z5k94uq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xjear2b5z"/><path class="wmwivkb3v"/><path class="j7z5k94uq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ligature"} {...others} />);
}

export default Component;
