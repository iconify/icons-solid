import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ko_cc-yyr.css';
import '../../css/w/wh3bfzbmn.css';
import '../../css/g/gz6e5vbuc.css';
import '../../css/b/ba6nalbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ko_cc-yyr"/><path class="wh3bfzbmn"/><path class="gz6e5vbuc"/><path class="ba6nalbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-broken"} {...others} />);
}

export default Component;
