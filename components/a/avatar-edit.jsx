import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgsljg3me.css';
import '../../css/z/zxg-upb3t.css';
import '../../css/v/veaz9nc9f.css';
import '../../css/v/v4apigl1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xgsljg3me"/><path class="zxg-upb3t"/><path class="veaz9nc9f"/><path class="v4apigl1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:avatar-edit"} {...others} />);
}

export default Component;
