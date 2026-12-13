import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ke0s4y89g.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ke0s4y89g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:jfrog-apptrust-light"} {...others} />);
}

export default Component;
