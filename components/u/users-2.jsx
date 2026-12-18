import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/y-9e42blc.css';
import '../../css/n/n6haigbqu.css';
import '../../css/l/lsubomvpn.css';
import '../../css/m/m2d5sj83k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="y-9e42blc"/><path class="n6haigbqu"/><path class="lsubomvpn"/><path class="m2d5sj83k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:users-2"} {...others} />);
}

export default Component;
