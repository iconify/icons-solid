import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/unui--1ms.css';
import '../../css/z/zicx6pbpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="unui--1ms"/><line x1="11.5" x2="17" y1="7.5" y2="7.5"/><line x1="11.5" x2="17" y1="11" y2="11"/><path class="zicx6pbpv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:assignment-check"} {...others} />);
}

export default Component;
