import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn5kni54f.css';
import '../../css/p/pxch3kb2s.css';
import '../../css/n/no56ixb2g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zn5kni54f"/><rect class="pxch3kb2s"/><path class="no56ixb2g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:secure-checkout"} {...others} />);
}

export default Component;
