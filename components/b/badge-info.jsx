import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wm_fse1jw.css';
import '../../css/k/kue63n9at.css';
import '../../css/y/ysmu8yb9k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm_fse1jw"/><path class="kue63n9at"/><path class="ysmu8yb9k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:badge-info"} {...others} />);
}

export default Component;
