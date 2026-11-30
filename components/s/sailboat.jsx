import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aitz_4enm.css';
import '../../css/a/ab4yrimvg.css';
import '../../css/m/my8fwyb9d.css';
import '../../css/f/fasu037hs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aitz_4enm"/><path class="ab4yrimvg"/><path class="my8fwyb9d"/><path class="fasu037hs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sailboat"} {...others} />);
}

export default Component;
