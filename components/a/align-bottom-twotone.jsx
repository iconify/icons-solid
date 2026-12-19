import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/joz7b5quj.css';
import '../../css/g/gkles7-9j.css';
import '../../css/s/snpzmv6mr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="joz7b5quj"/><path class="gkles7-9j"/><path class="snpzmv6mr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-bottom-twotone"} {...others} />);
}

export default Component;
