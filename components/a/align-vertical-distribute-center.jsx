import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m0g2xhbzo.css';
import '../../css/n/n21pkqb_i.css';
import '../../css/e/ehcgcp95j.css';
import '../../css/f/f4e--y-zn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m0g2xhbzo"/><path class="n21pkqb_i"/><path class="ehcgcp95j"/><path class="f4e--y-zn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-vertical-distribute-center"} {...others} />);
}

export default Component;
