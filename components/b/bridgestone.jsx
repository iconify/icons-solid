import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/avdwfhb8q.css';
import '../../css/e/e9-7-vh7y.css';

const viewBox = {"width":1000,"height":123.376};
const content = `<path class="avdwfhb8q"/><path class="e9-7-vh7y st1"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:bridgestone"} {...others} />);
}

export default Component;
