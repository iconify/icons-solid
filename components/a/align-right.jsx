import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/t/tbtt7zb0b.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/t/tc1s6db7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="tbtt7zb0b"/><path class="zvwj1nbbq"/><path class="tc1s6db7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-right"} {...others} />);
}

export default Component;
