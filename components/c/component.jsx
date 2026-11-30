import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gcx9hib3l.css';
import '../../css/a/adcgmyw_h.css';
import '../../css/a/aurm8vmih.css';
import '../../css/z/zrcwen1jo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gcx9hib3l"/><path class="adcgmyw_h"/><path class="aurm8vmih"/><path class="zrcwen1jo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:component"} {...others} />);
}

export default Component;
