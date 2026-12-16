import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hvrhr-jqh.css';
import '../../css/q/qmauy_88m.css';
import '../../css/l/lvk83nb7b.css';
import '../../css/q/q2o9d176l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="hvrhr-jqh wm-deco"/><path class="qmauy_88m wm-deco"/><path class="lvk83nb7b wm-k"/><path class="q2o9d176l wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-double-blueprint"} {...others} />);
}

export default Component;
