import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ld0u3ybja.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="ld0u3ybja"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:developmentcontainers"} {...others} />);
}

export default Component;
