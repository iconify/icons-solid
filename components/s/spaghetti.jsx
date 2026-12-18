import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ne5d8fbkw.css';
import '../../css/o/ow8meibsb.css';
import '../../css/g/gza4v3bqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ne5d8fbkw"/><path class="ow8meibsb"/><path class="gza4v3bqf"/><line x1="13.63" x2="16.75" y1="8.44" y2="3"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spaghetti"} {...others} />);
}

export default Component;
