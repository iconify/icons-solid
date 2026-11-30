import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/px672ibil.css';
import '../../css/o/oto4iu56n.css';
import '../../css/m/m7vo1_d0u.css';
import '../../css/c/cyp_lpb3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="px672ibil"/><path class="oto4iu56n"/><path class="m7vo1_d0u"/><path class="cyp_lpb3f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-alert"} {...others} />);
}

export default Component;
