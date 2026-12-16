import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l_b0ipnkq.css';
import '../../css/c/ciwatgsvt.css';
import '../../css/k/kql14tb7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="l_b0ipnkq wm-shadow"/><path class="ciwatgsvt wm-shadow"/><path class="kql14tb7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:atom"} {...others} />);
}

export default Component;
