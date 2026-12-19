import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmb9r0brm.css';
import '../../css/y/y_szfh_vf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xmb9r0brm"/><path class="y_szfh_vf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-2-twotone"} {...others} />);
}

export default Component;
