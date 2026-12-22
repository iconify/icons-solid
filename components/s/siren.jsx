import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jm6pz6bzq.css';
import '../../css/a/a9k7qj7pq.css';
import '../../css/m/mugml7y8f.css';
import '../../css/m/mo1rqiy7f.css';
import '../../css/p/poe0gklsq.css';
import '../../css/s/s2ikgnbty.css';
import '../../css/y/yw7a9_wnc.css';
import '../../css/z/z6w95jvva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="jm6pz6bzq"/><path class="a9k7qj7pq"/><path class="mugml7y8f"/><path class="mo1rqiy7f"/><path class="poe0gklsq"/><path class="s2ikgnbty"/><path class="yw7a9_wnc"/><path class="z6w95jvva"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:siren"} {...others} />);
}

export default Component;
