import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rj2-2v3gg.css';
import '../../css/c/cy59dib3q.css';
import '../../css/r/rdkmgmm6o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rj2-2v3gg"/><path class="cy59dib3q"/><path class="rdkmgmm6o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-text-center"} {...others} />);
}

export default Component;
