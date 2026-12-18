import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mpzpnac8w.css';
import '../../css/v/v4_4ejbas.css';
import '../../css/a/asay9zqnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mpzpnac8w"/><path class="v4_4ejbas"/><path class="asay9zqnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-bar-left"} {...others} />);
}

export default Component;
