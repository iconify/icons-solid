import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zneabb2ux.css';
import '../../css/m/mmc95ebjb.css';
import '../../css/e/epqjfdcbv.css';
import '../../css/f/f3retgt9d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zneabb2ux"/><path class="mmc95ebjb"/><path class="epqjfdcbv"/><path class="f3retgt9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trailer"} {...others} />);
}

export default Component;
