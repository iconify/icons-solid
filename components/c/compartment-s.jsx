import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9sc_joxu.css';
import '../../css/r/rtzr8e70l.css';
import '../../css/g/gjyrc9bkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y9sc_joxu"/><rect class="rtzr8e70l"/><path class="gjyrc9bkx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:compartment-s"} {...others} />);
}

export default Component;
