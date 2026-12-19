import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9sc_joxu.css';
import '../../css/s/sc0j3xb7o.css';
import '../../css/p/pmlw7qb8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y9sc_joxu"/><rect class="sc0j3xb7o"/><path class="pmlw7qb8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:compartment-l"} {...others} />);
}

export default Component;
