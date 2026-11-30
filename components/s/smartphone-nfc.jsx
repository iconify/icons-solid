import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yt6a82c_k.css';
import '../../css/d/doibt4bbu.css';
import '../../css/d/d4wjwvbca.css';
import '../../css/f/fc2ni0bnz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yt6a82c_k"/><path class="doibt4bbu"/><path class="d4wjwvbca"/><path class="fc2ni0bnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smartphone-nfc"} {...others} />);
}

export default Component;
