import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymjxwdbyw.css';
import '../../css/d/d0g5zhbiz.css';
import '../../css/t/ti5qbczam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ymjxwdbyw"/><path class="d0g5zhbiz"/><path class="ti5qbczam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shield-user"} {...others} />);
}

export default Component;
