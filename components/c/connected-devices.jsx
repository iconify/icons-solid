import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ua0qkoixy.css';
import '../../css/m/m1wwg5gjw.css';
import '../../css/o/o2cza7b9l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ua0qkoixy"/><line x1="8" x2="8" y1="12" y2="16.5"/><line x1="5.5" x2="10.5" y1="16.5" y2="16.5"/><rect class="m1wwg5gjw"/><line x1="18.5" x2="19.5" y1="18.25" y2="18.25"/><path class="o2cza7b9l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:connected-devices"} {...others} />);
}

export default Component;
