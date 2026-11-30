import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eci-lj2kn.css';
import '../../css/n/nxkk4abue.css';
import '../../css/u/ur_2ux6kf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="eci-lj2kn"/><path class="nxkk4abue"/><path class="ur_2ux6kf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:voicemail"} {...others} />);
}

export default Component;
