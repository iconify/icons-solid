import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dm7cc29ov.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/d/dg20agbgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dm7cc29ov"/><path class="rzssnlc-y"/><path class="dg20agbgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-remove-bulk"} {...others} />);
}

export default Component;
