import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/z/z068zgbfi.css';
import '../../css/d/dl-3vibze.css';
import '../../css/r/r_qr51b0k.css';
import '../../css/q/qmz3jg-fo.css';
import '../../css/z/zul9tq6wu.css';
import '../../css/x/xamugob1y.css';
import '../../css/k/ku8fucbxw.css';
import '../../css/r/rzwyp15fw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="z068zgbfi"/><path class="dl-3vibze"/><path class="r_qr51b0k"/><path class="qmz3jg-fo"/><path class="zul9tq6wu"/><path class="xamugob1y"/><path class="ku8fucbxw"/><path class="rzwyp15fw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-broken"} {...others} />);
}

export default Component;
