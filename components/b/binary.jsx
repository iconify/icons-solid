import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aqo2us6wj.css';
import '../../css/r/r_1j_9c9j.css';
import '../../css/p/ptt4f9bvb.css';
import '../../css/p/p7rmhqkyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aqo2us6wj"/><path class="r_1j_9c9j"/><path class="ptt4f9bvb"/><path class="p7rmhqkyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:binary"} {...others} />);
}

export default Component;
