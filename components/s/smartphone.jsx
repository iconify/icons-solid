import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e7-chcrqv.css';
import '../../css/y/yd1g8yb2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e7-chcrqv"/><path class="yd1g8yb2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smartphone"} {...others} />);
}

export default Component;
