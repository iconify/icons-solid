import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wq70ufbzl.css';
import '../../css/t/tntgf4b7a.css';
import '../../css/y/yuw49ubrd.css';
import '../../css/c/chd3xfbwg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wq70ufbzl"/><path class="tntgf4b7a"/><path class="yuw49ubrd"/><path class="chd3xfbwg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:sandwich"} {...others} />);
}

export default Component;
