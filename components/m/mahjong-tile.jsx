import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6rhkgbsi.css';
import '../../css/j/jj9w_s55v.css';
import '../../css/y/yi8mv6xcz.css';
import '../../css/s/sqbhk3-gb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="j6rhkgbsi"/><path class="jj9w_s55v"/><circle class="yi8mv6xcz"/><circle class="sqbhk3-gb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mahjong-tile"} {...others} />);
}

export default Component;
