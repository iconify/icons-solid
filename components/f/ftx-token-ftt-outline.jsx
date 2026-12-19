import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i-ob1q7_r.css';
import '../../css/c/cet_-4gig.css';
import '../../css/q/qdvalqcji.css';
import '../../css/z/znzvzmsni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i-ob1q7_r"/><path class="cet_-4gig"/><path class="qdvalqcji"/><path class="znzvzmsni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ftx-token-ftt-outline"} {...others} />);
}

export default Component;
