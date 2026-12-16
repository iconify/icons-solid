import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bajvtfbek.css';
import '../../css/x/xw2odabpp.css';
import '../../css/j/jt7ltybwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="bajvtfbek wm-k"/><path class="wm-k xw2odabpp"/><path class="jt7ltybwo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sliders-horizontal-sketch"} {...others} />);
}

export default Component;
