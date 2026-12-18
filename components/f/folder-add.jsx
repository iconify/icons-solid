import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zuwzwyzkp.css';
import '../../css/u/um2bg0_gq.css';
import '../../css/h/hqhk4gnnn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zuwzwyzkp"/><path class="um2bg0_gq"/><path class="hqhk4gnnn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-add"} {...others} />);
}

export default Component;
