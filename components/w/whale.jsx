import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypozkobqo.css';
import '../../css/h/hq2x_gzjj.css';
import '../../css/o/on-pqp_of.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ypozkobqo"/><circle class="hq2x_gzjj"/><path class="on-pqp_of"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:whale"} {...others} />);
}

export default Component;
