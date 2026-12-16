import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l386-pjui.css';
import '../../css/k/kjcsnsbyq.css';
import '../../css/c/cyq64fbts.css';
import '../../css/x/xrobvhbst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="l386-pjui"/><path class="kjcsnsbyq wm-k"/><path class="cyq64fbts wm-k"/><path class="wm-a xrobvhbst"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:gift-stack-sketch"} {...others} />);
}

export default Component;
