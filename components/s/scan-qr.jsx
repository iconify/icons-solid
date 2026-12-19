import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1v86abpj.css';
import '../../css/s/s-14ybbhv.css';
import '../../css/x/x_y_gjb2c.css';
import '../../css/y/y1x_xcrpk.css';
import '../../css/k/kcdkih7rm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y1v86abpj"/><rect class="s-14ybbhv"/><rect class="x_y_gjb2c"/><rect class="y1x_xcrpk"/><path class="kcdkih7rm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:scan-qr"} {...others} />);
}

export default Component;
