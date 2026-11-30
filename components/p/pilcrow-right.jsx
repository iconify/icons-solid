import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sq3ozeyzk.css';
import '../../css/x/xyvyo9b_t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sq3ozeyzk"/><path class="xyvyo9b_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pilcrow-right"} {...others} />);
}

export default Component;
