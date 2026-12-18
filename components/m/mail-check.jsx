import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fcay35dff.css';
import '../../css/o/oj_ni1jof.css';
import '../../css/a/a1e46vbik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fcay35dff"/><path class="oj_ni1jof"/><path class="a1e46vbik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-check"} {...others} />);
}

export default Component;
