import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c5i3qnbpg.css';
import '../../css/a/aq552ibfv.css';
import '../../css/i/ipsz91p_q.css';
import '../../css/h/h_xeolbsv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c5i3qnbpg"/><path class="aq552ibfv"/><path class="ipsz91p_q"/><path class="h_xeolbsv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:safe"} {...others} />);
}

export default Component;
