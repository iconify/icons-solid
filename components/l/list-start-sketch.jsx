import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fiiiof4bl.css';
import '../../css/t/tbkk5gbrh.css';
import '../../css/x/xprxscc4w.css';
import '../../css/q/qdrhb6bah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fiiiof4bl wm-k"/><path class="tbkk5gbrh wm-a"/><path class="wm-k xprxscc4w"/><path class="qdrhb6bah wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:list-start-sketch"} {...others} />);
}

export default Component;
