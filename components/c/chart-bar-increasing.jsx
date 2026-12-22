import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a6_kgxb0s.css';
import '../../css/p/pf0sh9bzy.css';
import '../../css/e/e7hfl5tql.css';
import '../../css/z/zilvr2bbp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="a6_kgxb0s"/><path class="pf0sh9bzy"/><path class="e7hfl5tql"/><path class="zilvr2bbp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-bar-increasing"} {...others} />);
}

export default Component;
