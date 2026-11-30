import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n8y38nb6e.css';
import '../../css/d/d0u0sxbkx.css';
import '../../css/q/qvy39sbvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n8y38nb6e"/><path class="d0u0sxbkx"/><path class="qvy39sbvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-x"} {...others} />);
}

export default Component;
