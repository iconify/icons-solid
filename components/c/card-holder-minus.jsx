import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dgkstibmx.css';
import '../../css/h/hex-qkmfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dgkstibmx"/><path class="hex-qkmfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-holder-minus"} {...others} />);
}

export default Component;
