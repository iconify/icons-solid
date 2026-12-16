import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ixne7bbaf.css';
import '../../css/w/wp3jtib1i.css';
import '../../css/e/e85yaib7x.css';
import '../../css/t/t7q66s8sh.css';
import '../../css/v/v38m_bvov.css';
import '../../css/y/yg7-q3bae.css';
import '../../css/v/v23xb4vhi.css';
import '../../css/x/xakf77bsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ixne7bbaf wm-shadow"/><path class="wp3jtib1i"/><path class="e85yaib7x"/><path class="t7q66s8sh"/><path class="v38m_bvov"/><path class="wm-s yg7-q3bae"/><path class="v23xb4vhi"/><path class="wm-s xakf77bsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-cog"} {...others} />);
}

export default Component;
