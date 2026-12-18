import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i06-wy27q.css';
import '../../css/i/icc42m0rk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i06-wy27q"/><path class="icc42m0rk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trending-up"} {...others} />);
}

export default Component;
