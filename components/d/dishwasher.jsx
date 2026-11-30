import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etpvgefuo.css';
import '../../css/c/ccje4domw.css';
import '../../css/c/c48ahdn6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="etpvgefuo"/><path class="ccje4domw"/><path class="c48ahdn6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dishwasher"} {...others} />);
}

export default Component;
