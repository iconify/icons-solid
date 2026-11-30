import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/d/d6o08wbog.css';
import '../../css/f/f74i9zsld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="d6o08wbog"/><path class="f74i9zsld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-hail"} {...others} />);
}

export default Component;
