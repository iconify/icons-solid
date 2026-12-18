import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oonb0epkc.css';
import '../../css/i/irugn3voi.css';
import '../../css/i/i2k0lccki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oonb0epkc"/><path class="irugn3voi"/><path class="i2k0lccki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:voicemail"} {...others} />);
}

export default Component;
