import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qe9p7abfb.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="qe9p7abfb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:oraclecloudintegrator"} {...others} />);
}

export default Component;
