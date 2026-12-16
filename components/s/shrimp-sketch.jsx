import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oxbaltmyk.css';
import '../../css/c/ceamzemmv.css';
import '../../css/g/g2b3t_bnb.css';
import '../../css/p/px0l6g9ht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="oxbaltmyk wm-k"/><path class="ceamzemmv wm-a"/><path class="g2b3t_bnb wm-k"/><path class="px0l6g9ht wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shrimp-sketch"} {...others} />);
}

export default Component;
