import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k2-apbbkm.css';
import '../../css/z/z46749b-o.css';
import '../../css/t/tod5bobwq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k2-apbbkm"/><path class="z46749b-o"/><path class="tod5bobwq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:concierge-bell"} {...others} />);
}

export default Component;
