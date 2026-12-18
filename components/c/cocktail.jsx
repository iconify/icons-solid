import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wl3s47etz.css';
import '../../css/a/ad-2tubmp.css';
import '../../css/o/oquh6j5yh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wl3s47etz"/><path class="ad-2tubmp"/><path class="oquh6j5yh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cocktail"} {...others} />);
}

export default Component;
