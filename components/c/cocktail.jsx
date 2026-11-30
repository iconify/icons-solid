import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vt7w4bc8y.css';
import '../../css/i/ipygq_b1y.css';
import '../../css/w/wjlse2b6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vt7w4bc8y"/><path class="ipygq_b1y"/><path class="wjlse2b6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cocktail"} {...others} />);
}

export default Component;
