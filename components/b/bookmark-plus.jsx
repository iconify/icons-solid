import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bik9i-brk.css';
import '../../css/o/on2pgl2cn.css';
import '../../css/l/ln-jcljti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bik9i-brk"/><path class="on2pgl2cn"/><path class="ln-jcljti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:bookmark-plus"} {...others} />);
}

export default Component;
