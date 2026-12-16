import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/z4crm_bej.css';
import '../../css/i/irem-gbbc.css';
import '../../css/k/kh6aa_b-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow z4crm_bej"/><path class="irem-gbbc wm-shadow"/><path class="kh6aa_b-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-network"} {...others} />);
}

export default Component;
