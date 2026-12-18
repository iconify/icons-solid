import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/y/yaww8xbhy.css';
import '../../css/m/mab0tkbyn.css';
import '../../css/r/r1_gspo-p.css';
import '../../css/m/mho7v5x6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="yaww8xbhy"/><path class="mab0tkbyn"/><path class="r1_gspo-p"/></g><path class="mho7v5x6j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-love-heart-contrast"} {...others} />);
}

export default Component;
