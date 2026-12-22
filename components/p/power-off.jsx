import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/zxw7o5bvh.css';
import '../../css/i/ig-9luy6i.css';
import '../../css/q/qk-h9mbfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="zxw7o5bvh"/><path class="ig-9luy6i"/><path class="qk-h9mbfh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:power-off"} {...others} />);
}

export default Component;
