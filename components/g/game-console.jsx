import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/y/y20x2hbru.css';
import '../../css/c/c2yw2ebib.css';
import '../../css/z/zve_5pu7u.css';
import '../../css/y/y9ct1bbff.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="y20x2hbru"/><path class="c2yw2ebib"/><path class="zve_5pu7u"/><path class="y9ct1bbff"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:game-console"} {...others} />);
}

export default Component;
