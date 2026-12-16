import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rqeoocl3h.css';
import '../../css/r/r7cittb5d.css';
import '../../css/s/s-rlobb9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="rqeoocl3h wm-k"/><path class="r7cittb5d wm-a"/><path class="s-rlobb9g wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:snowflake"} {...others} />);
}

export default Component;
