import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx_sn-blk.css';
import '../../css/z/zpti6s6yd.css';
import '../../css/f/fk638obld.css';
import '../../css/z/zh8zxtfuc.css';
import '../../css/s/sdxagd7ag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vx_sn-blk"/><path class="zpti6s6yd"/><path class="fk638obld"/><path class="zh8zxtfuc"/><path class="sdxagd7ag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:test-tube"} {...others} />);
}

export default Component;
