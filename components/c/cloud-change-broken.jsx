import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oktgkxbyg.css';
import '../../css/h/humjqabpo.css';
import '../../css/g/ghas9qadp.css';
import '../../css/s/srmdw2vfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oktgkxbyg"/><path class="humjqabpo"/><path class="ghas9qadp"/><path class="srmdw2vfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-change-broken"} {...others} />);
}

export default Component;
