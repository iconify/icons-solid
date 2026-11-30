import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l9w5xjbiz.css';
import '../../css/m/mo0fh6b_j.css';
import '../../css/h/hhxpg-rnp.css';
import '../../css/z/zqbniubub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l9w5xjbiz"/><path class="mo0fh6b_j"/><path class="hhxpg-rnp"/><path class="zqbniubub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:speech"} {...others} />);
}

export default Component;
