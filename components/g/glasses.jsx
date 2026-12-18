import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/heqxh-cau.css';
import '../../css/p/p13cykl6u.css';
import '../../css/x/xjlc4izoh.css';
import '../../css/z/z72b9rn3k.css';
import '../../css/j/jp0jrebmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="heqxh-cau"/><path class="p13cykl6u"/><path class="xjlc4izoh"/><path class="z72b9rn3k"/><path class="jp0jrebmg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:glasses"} {...others} />);
}

export default Component;
