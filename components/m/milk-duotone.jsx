import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f1trvukqi.css';
import '../../css/y/ytl1n9-zf.css';
import '../../css/h/hy-r6bbjv.css';
import '../../css/m/mix4tmoeg.css';
import '../../css/g/g2uswbc2x.css';
import '../../css/y/yuuahipjv.css';
import '../../css/x/xorjc2b0f.css';
import '../../css/t/ttoj7abfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f1trvukqi"/><path class="ytl1n9-zf"/><path class="hy-r6bbjv"/></g><path class="mix4tmoeg"/><path class="g2uswbc2x"/><path class="yuuahipjv"/><path class="xorjc2b0f"/><path class="ttoj7abfz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:milk-duotone"} {...others} />);
}

export default Component;
