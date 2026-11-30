import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qzlwv_15s.css';
import '../../css/j/jn3xvh3xh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qzlwv_15s"/><path class="jn3xvh3xh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:american-football"} {...others} />);
}

export default Component;
