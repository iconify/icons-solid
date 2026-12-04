import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g0tkmub1a.css';
import '../../css/q/qeo54vioc.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="g0tkmub1a"/><path class="qeo54vioc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:googleanalytics"} {...others} />);
}

export default Component;
