import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ko_cc-yyr.css';
import '../../css/v/vkdf-llgq.css';
import '../../css/b/ba6nalbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ko_cc-yyr"/><path class="vkdf-llgq"/><path class="ba6nalbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-twotone"} {...others} />);
}

export default Component;
