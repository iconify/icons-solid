import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qiee02apy.css';
import '../../css/g/g7z0vik9r.css';
import '../../css/w/w4y0zdb1t.css';
import '../../css/f/f_dqr_7ek.css';
import '../../css/h/hwifnpb2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qiee02apy"/><path class="g7z0vik9r"/><path class="w4y0zdb1t"/><path class="f_dqr_7ek"/><path class="hwifnpb2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:passport"} {...others} />);
}

export default Component;
