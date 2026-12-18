import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-eyrzvrd.css';
import '../../css/n/nyuufxbnp.css';
import '../../css/f/fo8libcom.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g-eyrzvrd"/><path class="nyuufxbnp"/><path class="fo8libcom"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:token-down"} {...others} />);
}

export default Component;
