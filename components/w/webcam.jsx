import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hdd__7b1d.css';
import '../../css/k/kybv6g2gj.css';
import '../../css/j/jwuruxbqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hdd__7b1d"/><path class="kybv6g2gj"/><path class="jwuruxbqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:webcam"} {...others} />);
}

export default Component;
