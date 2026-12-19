import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fges9cbin.css';
import '../../css/g/gl87gipcv.css';
import '../../css/b/b56j_o1ws.css';
import '../../css/v/vc_-0cbii.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fges9cbin"/><path class="gl87gipcv"/><path class="b56j_o1ws"/><path class="vc_-0cbii"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:plant-outline"} {...others} />);
}

export default Component;
