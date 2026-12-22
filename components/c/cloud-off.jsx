import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t_56l0bxg.css';
import '../../css/z/zh23yfb9e.css';
import '../../css/d/d-_4c-bbp.css';
import '../../css/f/f84cehb5n.css';
import '../../css/z/zzt9m-abz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t_56l0bxg"/><path class="zh23yfb9e"/><path class="d-_4c-bbp"/><path class="f84cehb5n"/><path class="zzt9m-abz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-off"} {...others} />);
}

export default Component;
