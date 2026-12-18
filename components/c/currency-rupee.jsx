import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qhg37z-ul.css';
import '../../css/t/tnp2bvbyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qhg37z-ul"/><path class="tnp2bvbyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-rupee"} {...others} />);
}

export default Component;
