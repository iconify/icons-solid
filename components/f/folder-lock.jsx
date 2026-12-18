import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-mmyxb2y.css';
import '../../css/p/ptjc06t-j.css';
import '../../css/l/lsjvy6ogz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-mmyxb2y"/><path class="ptjc06t-j"/><path class="lsjvy6ogz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-lock"} {...others} />);
}

export default Component;
