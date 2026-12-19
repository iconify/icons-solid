import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/ffx0jxbhm.css';
import '../../css/g/g2bloyjig.css';
import '../../css/i/inqglbcui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="ffx0jxbhm"/><path class="g2bloyjig"/><path class="inqglbcui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:autonio-niox"} {...others} />);
}

export default Component;
