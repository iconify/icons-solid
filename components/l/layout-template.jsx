import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k-xqto5bu.css';
import '../../css/z/zub80qbqn.css';
import '../../css/c/cjx68_poh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="k-xqto5bu"/><path class="zub80qbqn"/><path class="cjx68_poh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:layout-template"} {...others} />);
}

export default Component;
