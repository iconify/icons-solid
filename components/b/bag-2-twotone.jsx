import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_-gpv0fe.css';
import '../../css/q/q2rxmacnc.css';
import '../../css/x/x9p03hedn.css';
import '../../css/n/n520m-fae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_-gpv0fe"/><path class="q2rxmacnc"/><path class="x9p03hedn"/><path class="n520m-fae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-2-twotone"} {...others} />);
}

export default Component;
