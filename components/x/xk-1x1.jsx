import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r4-uf1bww.css';
import '../../css/o/oqdse2byc.css';
import '../../css/d/dn4j981nl.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="r4-uf1bww"/><path class="oqdse2byc"/><path class="dn4j981nl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:xk-1x1"} {...others} />);
}

export default Component;
