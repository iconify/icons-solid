import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y_rf8ubdv.css';
import '../../css/r/rngin4b2q.css';
import '../../css/x/xq4_3sgvt.css';
import '../../css/l/llsxanbbh.css';
import '../../css/s/sy5qr0b_t.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="y_rf8ubdv"/><path class="rngin4b2q"/><path class="xq4_3sgvt"/><path class="llsxanbbh"/><path class="sy5qr0b_t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gy-1x1"} {...others} />);
}

export default Component;
