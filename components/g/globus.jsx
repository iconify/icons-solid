import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cpemz3bcy.css';
import '../../css/t/t8eu_i5ja.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="cpemz3bcy"/><path class="t8eu_i5ja"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:globus"} {...others} />);
}

export default Component;
