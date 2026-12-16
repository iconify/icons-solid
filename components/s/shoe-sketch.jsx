import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/ralrf3zwf.css';
import '../../css/n/n3t6xqgwk.css';
import '../../css/x/xxc7kpb5g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ralrf3zwf wm-a"/><path class="n3t6xqgwk wm-k"/><path class="wm-a xxc7kpb5g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shoe-sketch"} {...others} />);
}

export default Component;
