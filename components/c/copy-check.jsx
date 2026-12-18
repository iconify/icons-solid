import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/ahqonmpyy.css';
import '../../css/l/l1osi1bmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ahqonmpyy"/><path class="l1osi1bmi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:copy-check"} {...others} />);
}

export default Component;
