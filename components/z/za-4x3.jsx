import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/px05s2u1e.css';
import '../../css/k/kwsgq0bdo.css';
import '../../css/u/uz128obof.css';
import '../../css/q/qo29cqbay.css';
import '../../css/g/g3mrbhw6u.css';
import '../../css/v/v0v2prbbw.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="px05s2u1e"/><path class="kwsgq0bdo"/><path class="uz128obof"/><path class="qo29cqbay"/><path class="g3mrbhw6u"/><path class="v0v2prbbw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:za-4x3"} {...others} />);
}

export default Component;
