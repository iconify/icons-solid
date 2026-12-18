import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks1qh0ghk.css';
import '../../css/w/wxcw1cbvh.css';
import '../../css/e/ex0z9y7ua.css';
import '../../css/y/yjmyxpr9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ks1qh0ghk"/><path class="wxcw1cbvh"/><circle class="ex0z9y7ua"/><circle class="yjmyxpr9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wheelchair"} {...others} />);
}

export default Component;
