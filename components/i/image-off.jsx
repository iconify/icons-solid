import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tep2v5ble.css';
import '../../css/r/rpa0txgxl.css';
import '../../css/g/g9it8fbrj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="tep2v5ble"/><path class="rpa0txgxl"/><path class="g9it8fbrj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:image-off"} {...others} />);
}

export default Component;
