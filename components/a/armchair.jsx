import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kk4opfc8i.css';
import '../../css/w/whibp2hhy.css';
import '../../css/j/j762dt0ti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kk4opfc8i"/><path class="whibp2hhy"/><path class="j762dt0ti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:armchair"} {...others} />);
}

export default Component;
