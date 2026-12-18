import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z23_2negf.css';
import '../../css/v/vbh06ob2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z23_2negf"/><path class="vbh06ob2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:brackets-square"} {...others} />);
}

export default Component;
