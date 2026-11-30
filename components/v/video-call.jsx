import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s_32_ob_y.css';
import '../../css/j/jzguzwbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s_32_ob_y"/><path class="jzguzwbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:video-call"} {...others} />);
}

export default Component;
