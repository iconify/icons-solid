import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/frha16b0g.css';
import '../../css/p/pfl-umbdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="frha16b0g"/><path class="pfl-umbdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-field"} {...others} />);
}

export default Component;
