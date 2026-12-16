import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/efmjq4r4a.css';
import '../../css/j/jfj4zmbrt.css';
import '../../css/a/advhy9boj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="efmjq4r4a"/><path class="jfj4zmbrt"/><path class="advhy9boj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:taco"} {...others} />);
}

export default Component;
