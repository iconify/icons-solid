import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxyheqb6v.css';
import '../../css/o/osjfx7bre.css';
import '../../css/e/enq3lccae.css';
import '../../css/h/h9j55pb7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxyheqb6v"/><path class="osjfx7bre"/><path class="enq3lccae"/><path class="h9j55pb7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xd"} {...others} />);
}

export default Component;
