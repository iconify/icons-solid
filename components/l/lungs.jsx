import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y8u9brb1b.css';
import '../../css/p/pfufy7zri.css';
import '../../css/i/iuupc4bca.css';
import '../../css/m/m3dicw_pu.css';
import '../../css/g/g-xi776ni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow y8u9brb1b"/><path class="pfufy7zri wm-shadow"/><path class="iuupc4bca"/><path class="m3dicw_pu"/><path class="g-xi776ni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lungs"} {...others} />);
}

export default Component;
