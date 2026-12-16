import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u9eyt3bxo.css';
import '../../css/y/yehhqybxp.css';
import '../../css/x/xvwqlpg7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="u9eyt3bxo wm-a"/><path class="wm-k yehhqybxp"/><path class="wm-a xvwqlpg7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-cycling-sketch"} {...others} />);
}

export default Component;
