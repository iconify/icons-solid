import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wdeubbzzt.css';
import '../../css/d/dab8x6myj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wdeubbzzt"/><path class="dab8x6myj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sun"} {...others} />);
}

export default Component;
