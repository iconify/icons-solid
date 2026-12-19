import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q0r2e-bme.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q0r2e-bme"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-essetional-bold"} {...others} />);
}

export default Component;
