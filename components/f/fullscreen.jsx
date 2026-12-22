import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g4w2winqk.css';
import '../../css/i/ia3onashn.css';
import '../../css/z/z_e8zdbsz.css';
import '../../css/a/a3j5nhnve.css';
import '../../css/f/fwjp-eb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="g4w2winqk"/><path class="ia3onashn"/><path class="z_e8zdbsz"/><path class="a3j5nhnve"/><path class="fwjp-eb1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:fullscreen"} {...others} />);
}

export default Component;
