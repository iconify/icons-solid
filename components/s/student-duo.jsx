import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yn0g09bsd.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kd_4i6xof.css';
import '../../css/t/tswsslb1f.css';
import '../../css/z/z3uv1028r.css';
import '../../css/n/ntgur7q7y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary yn0g09bsd"/><g class="dt0cm9dhy primary"><path class="kd_4i6xof"/><path class="tswsslb1f"/><path class="z3uv1028r"/><path class="ntgur7q7y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:student-duo"} {...others} />);
}

export default Component;
