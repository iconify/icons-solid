import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cd8ebnw.css';
import '../../css/s/sd7fsdbuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w2cd8ebnw"/><path class="sd7fsdbuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-up"} {...others} />);
}

export default Component;
