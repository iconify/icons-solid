import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqju40boj.css';
import '../../css/g/gywajewap.css';
import '../../css/y/y0wsxxnkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jqju40boj"/><path class="gywajewap"/><circle class="y0wsxxnkt"/><line x1="13.4" x2="16" y1="15.4" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:customs"} {...others} />);
}

export default Component;
