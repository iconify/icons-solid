import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eqp7fzbhw.css';
import '../../css/u/uw6indbog.css';
import '../../css/v/vy3atib9l.css';
import '../../css/x/xhpsq0tmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eqp7fzbhw"/><path class="uw6indbog"/><path class="vy3atib9l"/><path class="xhpsq0tmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:lock"} {...others} />);
}

export default Component;
