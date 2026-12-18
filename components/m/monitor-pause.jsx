import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_v823qwi.css';
import '../../css/j/judyhnpup.css';
import '../../css/u/uqf31lbwo.css';
import '../../css/z/z7z2--_-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h_v823qwi"/><path class="judyhnpup"/><path class="uqf31lbwo"/><path class="z7z2--_-z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:monitor-pause"} {...others} />);
}

export default Component;
