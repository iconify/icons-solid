import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hu333sags.css';
import '../../css/n/n2trfgb3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hu333sags"/><path class="n2trfgb3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:speedometer"} {...others} />);
}

export default Component;
