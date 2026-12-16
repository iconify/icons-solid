import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/glsa1fbqp.css';
import '../../css/r/r8ov0ybio.css';
import '../../css/c/ckumxlb1c.css';
import '../../css/s/sj685zbno.css';
import '../../css/a/a5fn38bma.css';
import '../../css/d/dp5qgse4r.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="glsa1fbqp"/><path class="r8ov0ybio wm-s"/><path class="ckumxlb1c wm-shine"/><path class="sj685zbno wm-k"/><path class="a5fn38bma wm-a"/><path class="dp5qgse4r wm-s"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:jingle-bells"} {...others} />);
}

export default Component;
