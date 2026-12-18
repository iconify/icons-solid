import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vebul7brs.css';
import '../../css/c/cpkd4wbtz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vebul7brs"/><path class="cpkd4wbtz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cone"} {...others} />);
}

export default Component;
