import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r7uzspbpw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r7uzspbpw"/><line x1="4.25" x2="2.75" y1="9.5" y2="9.5"/><line x1="5.79" x2="4.73" y1="5.79" y2="4.73"/><line x1="9.5" x2="9.5" y1="4.25" y2="2.75"/><line x1="13.21" x2="14.27" y1="5.79" y2="4.73"/><line x1="5.79" x2="4.73" y1="13.21" y2="14.27"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-sun"} {...others} />);
}

export default Component;
