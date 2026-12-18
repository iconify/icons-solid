import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m75fnzmcd.css';
import '../../css/e/e5-saup_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m75fnzmcd"/><path class="e5-saup_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pill-jar"} {...others} />);
}

export default Component;
