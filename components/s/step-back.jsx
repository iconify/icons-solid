import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cx0b2pbqa.css';
import '../../css/m/mv-nfui3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cx0b2pbqa"/><path class="mv-nfui3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:step-back"} {...others} />);
}

export default Component;
