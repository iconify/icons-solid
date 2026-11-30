import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/ygk7l7g5q.css';
import '../../css/y/yu2-xnzgv.css';
import '../../css/t/tq4d-5bsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUwBz6cWc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ygk7l7g5q"/></mask><g mask="url(#SVGUwBz6cWc)"><path class="yu2-xnzgv"/><path class="tq4d-5bsg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:leafy-green-filled"} {...others} />);
}

export default Component;
