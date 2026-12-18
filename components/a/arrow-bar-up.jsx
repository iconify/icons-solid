import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2-j60ptv.css';
import '../../css/s/srlxvmbyg.css';
import '../../css/t/tnrvpm1up.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o2-j60ptv"/><path class="srlxvmbyg"/><path class="tnrvpm1up"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-bar-up"} {...others} />);
}

export default Component;
