import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/ofcmq1vdb.css';
import '../../css/f/fs679dkos.css';
import '../../css/e/euyzdk8lw.css';
import '../../css/k/ktpazpbkm.css';
import '../../css/a/ap2sr4b3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ofcmq1vdb"/><path class="fs679dkos wm-k"/><path class="euyzdk8lw wm-a"/><path class="ktpazpbkm wm-k"/><path class="ap2sr4b3o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-circle-x-sketch"} {...others} />);
}

export default Component;
