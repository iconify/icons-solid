import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j-sb31qjg.css';
import '../../css/b/b7_k61ybl.css';
import '../../css/r/rlb734c6s.css';
import '../../css/l/ltghwokjd.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="j-sb31qjg"/><path class="b7_k61ybl"/><path class="rlb734c6s"/><path class="ltghwokjd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:knative-wordmark"} {...others} />);
}

export default Component;
