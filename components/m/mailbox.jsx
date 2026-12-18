import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rs57nt0ie.css';
import '../../css/f/fye5qnbra.css';
import '../../css/n/ne-d4ey9v.css';
import '../../css/e/enf2mpbay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rs57nt0ie"/><path class="fye5qnbra"/><path class="ne-d4ey9v"/><path class="enf2mpbay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mailbox"} {...others} />);
}

export default Component;
