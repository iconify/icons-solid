import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9id-wbrf.css';
import '../../css/z/zpsz7nfqj.css';
import '../../css/a/arvnrebnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="h9id-wbrf"/><path class="zpsz7nfqj"/><path class="arvnrebnk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rotate-ccw-square"} {...others} />);
}

export default Component;
