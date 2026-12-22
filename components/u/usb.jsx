import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c244gunvx.css';
import '../../css/j/j1dxezczw.css';
import '../../css/m/mw-h8jduh.css';
import '../../css/w/wu-_vgblz.css';
import '../../css/z/zpj87ibwq.css';
import '../../css/c/c63ucsb2y.css';
import '../../css/e/e207i2bbm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="c244gunvx"/><path class="j1dxezczw"/><path class="mw-h8jduh"/><path class="wu-_vgblz"/><path class="zpj87ibwq"/><path class="c63ucsb2y"/><path class="e207i2bbm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:usb"} {...others} />);
}

export default Component;
