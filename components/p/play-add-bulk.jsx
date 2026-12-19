import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/d/dg20agbgg.css';
import '../../css/y/y9ho3797w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rzssnlc-y"/><path class="dg20agbgg"/><path class="y9ho3797w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-add-bulk"} {...others} />);
}

export default Component;
