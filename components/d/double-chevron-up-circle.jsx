import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/g/gpmhz66ee.css';
import '../../css/a/azwfhub8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="gpmhz66ee"/><path class="azwfhub8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:double-chevron-up-circle"} {...others} />);
}

export default Component;
