import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/os-ar-cbf.css';
import '../../css/m/mn2cxspon.css';
import '../../css/c/cjfobebkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="os-ar-cbf"/><path class="mn2cxspon"/><path class="cjfobebkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-left-broken"} {...others} />);
}

export default Component;
