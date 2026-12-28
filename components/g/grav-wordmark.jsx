import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gdds4ib1i.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="gdds4ib1i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:grav-wordmark"} {...others} />);
}

export default Component;
