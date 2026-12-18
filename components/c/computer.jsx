import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/he6s3ybvb.css';
import '../../css/d/dqjao-d-s.css';
import '../../css/q/q8rldjrzw.css';
import '../../css/g/gu6k0o97j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="he6s3ybvb"/><path class="dqjao-d-s"/><path class="q8rldjrzw"/><path class="gu6k0o97j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:computer"} {...others} />);
}

export default Component;
