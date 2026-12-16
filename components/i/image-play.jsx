import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/vkg45kbxc.css';
import '../../css/d/d1knnk7pq.css';
import '../../css/p/pr48wobyu.css';
import '../../css/m/m4bmr_bdg.css';
import '../../css/a/ab_7s6bfh.css';
import '../../css/f/f_lx5gb-o.css';
import '../../css/o/ook9m21if.css';
import '../../css/l/lwaylxv8t.css';
import '../../css/q/qsi8yj9dg.css';
import '../../css/w/wi43dxb3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="vkg45kbxc wm-shadow"/><path class="d1knnk7pq"/><path class="pr48wobyu"/><path class="m4bmr_bdg"/><path class="ab_7s6bfh"/><path class="f_lx5gb-o wm-shine"/><path class="ook9m21if wm-s"/><path class="lwaylxv8t wm-s"/><path class="qsi8yj9dg wm-deco"/><path class="wi43dxb3d wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:image-play"} {...others} />);
}

export default Component;
