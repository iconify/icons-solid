import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/k390c_bgb.css';
import '../../css/r/r_nlw7bit.css';
import '../../css/c/c-p_uibau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGmtvJdbOZ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="k390c_bgb"/></mask></defs><g mask="url(#SVGmtvJdbOZ)"><path class="r_nlw7bit"/></g><path class="c-p_uibau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-upload"} {...others} />);
}

export default Component;
