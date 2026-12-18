import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gl-pwxaya.css';
import '../../css/u/ud5x6fbtb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gl-pwxaya"/><path class="ud5x6fbtb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:suspension"} {...others} />);
}

export default Component;
