import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zby4q2ppn.css';
import '../../css/u/uj7yo4ubo.css';
import '../../css/m/ms923h_zs.css';
import '../../css/g/gu--8gbxs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow zby4q2ppn"/><path class="uj7yo4ubo wm-shadow"/><path class="ms923h_zs"/><path class="gu--8gbxs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:house-wifi"} {...others} />);
}

export default Component;
