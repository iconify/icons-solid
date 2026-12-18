import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xucfwivwo.css';
import '../../css/k/klw3s7bbx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xucfwivwo"/><path class="klw3s7bbx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:package-return-check"} {...others} />);
}

export default Component;
