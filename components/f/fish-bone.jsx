import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w9_zudb1u.css';
import '../../css/z/zh2frob9z.css';
import '../../css/q/qkv0z-bec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w9_zudb1u"/><circle class="zh2frob9z"/><line x1="5" x2="14" y1="12" y2="12"/><path class="qkv0z-bec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fish-bone"} {...others} />);
}

export default Component;
