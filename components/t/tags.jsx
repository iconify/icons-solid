import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g34ujgbee.css';
import '../../css/k/k-uq--g7x.css';
import '../../css/h/hkbtp-h4y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="g34ujgbee"/><path class="k-uq--g7x"/><path class="hkbtp-h4y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:tags"} {...others} />);
}

export default Component;
