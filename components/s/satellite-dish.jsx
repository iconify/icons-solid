import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t_wkh0-ai.css';
import '../../css/x/xat1fachx.css';
import '../../css/f/fbo115bum.css';
import '../../css/o/ood7wvzsz.css';
import '../../css/s/s3vaj9bkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t_wkh0-ai"/><path class="xat1fachx"/><path class="fbo115bum"/><path class="ood7wvzsz"/><path class="s3vaj9bkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:satellite-dish"} {...others} />);
}

export default Component;
