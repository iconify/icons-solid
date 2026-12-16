import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vlayuy1ew.css';
import '../../css/k/kjdco1k9u.css';
import '../../css/q/qybjb8ipo.css';
import '../../css/l/lj7pxlbdx.css';
import '../../css/j/jgnfambhe.css';
import '../../css/b/bw2cjqg4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vlayuy1ew wm-k"/><path class="kjdco1k9u wm-k"/><path class="qybjb8ipo wm-k"/><path class="lj7pxlbdx wm-a"/><path class="jgnfambhe wm-a"/><path class="bw2cjqg4d wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:undo-2"} {...others} />);
}

export default Component;
