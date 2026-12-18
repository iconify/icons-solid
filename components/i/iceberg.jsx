import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x-oz-tbsq.css';
import '../../css/r/rkew9t2kq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x-oz-tbsq"/><line x1="2.75" x2="21.25" y1="12" y2="12"/><path class="rkew9t2kq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:iceberg"} {...others} />);
}

export default Component;
