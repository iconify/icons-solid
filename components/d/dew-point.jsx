import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g77c_e_hk.css';
import '../../css/i/ium9lbbqp.css';
import '../../css/o/onyy7kjmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g77c_e_hk"/><line x1="7.25" x2="7.25" y1="10" y2="17.25"/><path class="ium9lbbqp"/><path class="onyy7kjmn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dew-point"} {...others} />);
}

export default Component;
