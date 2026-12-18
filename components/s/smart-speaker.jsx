import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/vbmisrthf.css';
import '../../css/u/uksez2b_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="vbmisrthf"/><path class="uksez2b_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:smart-speaker"} {...others} />);
}

export default Component;
