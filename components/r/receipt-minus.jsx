import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/es2wxm_kd.css';
import '../../css/e/e7vdw55sl.css';
import '../../css/i/iccwyqbam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="es2wxm_kd"/><path class="e7vdw55sl"/><path class="iccwyqbam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-minus"} {...others} />);
}

export default Component;
