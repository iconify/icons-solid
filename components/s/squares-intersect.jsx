import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/isa0ypb1i.css';
import '../../css/y/ydehzubsx.css';
import '../../css/s/s_bwsye8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="isa0ypb1i"/><path class="ydehzubsx"/><path class="s_bwsye8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:squares-intersect"} {...others} />);
}

export default Component;
