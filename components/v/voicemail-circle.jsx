import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zq3d0wd7s.css';
import '../../css/t/tgwk2-bhw.css';
import '../../css/v/vs8fbouzt.css';
import '../../css/y/yborswh7o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zq3d0wd7s"/><path class="tgwk2-bhw"/><path class="vs8fbouzt"/><path class="yborswh7o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:voicemail-circle"} {...others} />);
}

export default Component;
