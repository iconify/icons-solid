import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qi8h5qbei.css';
import '../../css/p/psn6_sdkf.css';
import '../../css/q/qxfah_bco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qi8h5qbei"/><path class="psn6_sdkf"/><path class="qxfah_bco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:octagon-alert"} {...others} />);
}

export default Component;
