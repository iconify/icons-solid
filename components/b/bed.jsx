import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uaguv5bgl.css';
import '../../css/m/mb3cksk8y.css';
import '../../css/f/fhgx8cc5d.css';
import '../../css/l/lrbtwvsnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uaguv5bgl"/><path class="mb3cksk8y"/><path class="fhgx8cc5d"/><path class="lrbtwvsnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bed"} {...others} />);
}

export default Component;
