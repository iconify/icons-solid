import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qfmqwls8k.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="qfmqwls8k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:cockroachdb-wordmark"} {...others} />);
}

export default Component;
