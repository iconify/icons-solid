import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5cgmnbed.css';
import '../../css/n/ni9216b9l.css';
import '../../css/b/bymrjbwvt.css';
import '../../css/z/z9692xixi.css';
import '../../css/g/g1mm9r-zl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m5cgmnbed"/><path class="ni9216b9l wm-a"/><path class="bymrjbwvt wm-a"/><path class="z9692xixi"/><path class="g1mm9r-zl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:castle-duo"} {...others} />);
}

export default Component;
