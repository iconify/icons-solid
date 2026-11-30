import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nqytibb1o.css';
import '../../css/d/d0sh4wx9s.css';
import '../../css/v/vzzb8kbps.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nqytibb1o"/><path class="d0sh4wx9s"/><path class="vzzb8kbps"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:person-waving"} {...others} />);
}

export default Component;
