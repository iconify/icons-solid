import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mycvj7bnp.css';
import '../../css/v/vd4cu32sh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mycvj7bnp"/><path class="vd4cu32sh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bluetooth-circle"} {...others} />);
}

export default Component;
