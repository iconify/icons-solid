import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/blnhj-b_e.css';
import '../../css/b/by6kz5_si.css';
import '../../css/c/c_nl65ghi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="blnhj-b_e"/><path class="by6kz5_si"/><path class="c_nl65ghi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:medal-star"} {...others} />);
}

export default Component;
