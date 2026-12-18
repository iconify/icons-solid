import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/v/v1w2x1bdg.css';
import '../../css/e/erpd2gbcd.css';
import '../../css/q/qb0oihwfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="v1w2x1bdg"/><circle class="erpd2gbcd"/><path class="qb0oihwfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:upside-down"} {...others} />);
}

export default Component;
