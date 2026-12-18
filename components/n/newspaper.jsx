import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukvreybkh.css';
import '../../css/k/krpfwgbdc.css';
import '../../css/y/y57e5nbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ukvreybkh"/><path class="krpfwgbdc"/><rect class="y57e5nbij"/><line x1="10" x2="18" y1="14" y2="14"/><line x1="10" x2="15" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:newspaper"} {...others} />);
}

export default Component;
