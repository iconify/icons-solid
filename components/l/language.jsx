import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_vyrk26w.css';
import '../../css/p/poon4kb7l.css';
import '../../css/z/z0u86bbfz.css';
import '../../css/y/y54tcm3oy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r_vyrk26w"/><path class="poon4kb7l"/><path class="z0u86bbfz"/><path class="y54tcm3oy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:language"} {...others} />);
}

export default Component;
