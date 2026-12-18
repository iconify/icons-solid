import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/upk2oebkn.css';
import '../../css/p/p4rrelqio.css';
import '../../css/j/jq-_o5jyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="upk2oebkn"/><rect class="p4rrelqio"/><path class="jq-_o5jyy"/><line x1="7" x2="17" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fuse"} {...others} />);
}

export default Component;
