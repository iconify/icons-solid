import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p4x0fxg-e.css';
import '../../css/v/v4m1sab5m.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="p4x0fxg-e"/><path class="v4m1sab5m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:unison-wordmark"} {...others} />);
}

export default Component;
