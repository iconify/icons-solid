import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d7dc137mh.css';
import '../../css/k/kht5-bv8j.css';
import '../../css/v/vx95cdixa.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d7dc137mh"/><path class="kht5-bv8j"/><path class="vx95cdixa"/><path class="yr5z-vu-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layers-plus"} {...others} />);
}

export default Component;
