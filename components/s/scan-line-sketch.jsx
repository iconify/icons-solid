import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/we0cscb5s.css';
import '../../css/u/uuemf5b4a.css';
import '../../css/t/tx5lvgbjz.css';
import '../../css/v/v6z8bog0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="we0cscb5s wm-k"/><path class="uuemf5b4a wm-a"/><path class="tx5lvgbjz wm-k"/><path class="v6z8bog0b wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:scan-line-sketch"} {...others} />);
}

export default Component;
