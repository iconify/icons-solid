import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn5kni54f.css';
import '../../css/k/keff8bc4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zn5kni54f"/><path class="keff8bc4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:buyer-protection"} {...others} />);
}

export default Component;
