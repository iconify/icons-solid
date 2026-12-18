import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l8cic9-xo.css';
import '../../css/z/zzuosebuv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l8cic9-xo"/><path class="zzuosebuv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:stars"} {...others} />);
}

export default Component;
