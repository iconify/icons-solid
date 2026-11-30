import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kph2e-b8a.css';
import '../../css/y/yd1g8yb2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kph2e-b8a"/><path class="yd1g8yb2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tablet"} {...others} />);
}

export default Component;
