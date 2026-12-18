import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l5xmv_n7v.css';
import '../../css/z/zgkxliaqf.css';
import '../../css/n/nio71dbjf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l5xmv_n7v"/><path class="zgkxliaqf"/><path class="nio71dbjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:send"} {...others} />);
}

export default Component;
