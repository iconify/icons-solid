import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kkcw5-bfq.css';
import '../../css/q/qiue4t3dh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kkcw5-bfq"/><path class="qiue4t3dh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sparkle-rays"} {...others} />);
}

export default Component;
