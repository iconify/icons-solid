import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlv0crvyh.css';
import '../../css/t/tgy0iq4iw.css';
import '../../css/o/oab5dowjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hlv0crvyh"/><path class="tgy0iq4iw"/><path class="oab5dowjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:import-circle-2"} {...others} />);
}

export default Component;
