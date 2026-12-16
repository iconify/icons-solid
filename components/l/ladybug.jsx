import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eb98llbrl.css';
import '../../css/z/zwkf802di.css';
import '../../css/y/y0izbhr1n.css';
import '../../css/v/vf8a02bkv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="eb98llbrl wm-shadow"/><path class="zwkf802di"/><path class="wm-shine y0izbhr1n"/><path class="vf8a02bkv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:ladybug"} {...others} />);
}

export default Component;
