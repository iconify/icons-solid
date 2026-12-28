import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t3j49bcfq.css';
import '../../css/k/k8_-1abwd.css';
import '../../css/f/f5c5ogz9s.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t3j49bcfq"/><path class="k8_-1abwd"/><path class="f5c5ogz9s"/><path class="fvd6inbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:network-ai"} {...others} />);
}

export default Component;
