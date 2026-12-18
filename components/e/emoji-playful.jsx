import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/b/boyqoobob.css';
import '../../css/r/rw5uad2vn.css';
import '../../css/x/xzjeznp4c.css';
import '../../css/g/gd59ohbxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="boyqoobob"/><path class="rw5uad2vn"/><path class="xzjeznp4c"/><path class="gd59ohbxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-playful"} {...others} />);
}

export default Component;
