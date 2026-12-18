import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rvbyaxyjl.css';
import '../../css/p/phnr6rbmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rvbyaxyjl"/><path class="phnr6rbmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:undo"} {...others} />);
}

export default Component;
