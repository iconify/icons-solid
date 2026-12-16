import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/uou6zmpnf.css';
import '../../css/u/upp24xb6t.css';
import '../../css/v/vkcxm4bxe.css';
import '../../css/d/d5axzwzag.css';
import '../../css/s/sy2jhibxc.css';
import '../../css/x/x8x3bybss.css';
import '../../css/l/l72jmob0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="uou6zmpnf wm-shadow"/><path class="upp24xb6t wm-shadow"/><path class="vkcxm4bxe"/><path class="d5axzwzag"/><path class="sy2jhibxc"/><path class="x8x3bybss"/><path class="l72jmob0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:milk"} {...others} />);
}

export default Component;
