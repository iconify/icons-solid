import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/o7yxvugpl.css';
import '../../css/d/d4p05yblq.css';
import '../../css/r/rgb838_nc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="o7yxvugpl wm-a"/><path class="d4p05yblq wm-k"/><path class="rgb838_nc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:move-diagonal-sketch"} {...others} />);
}

export default Component;
