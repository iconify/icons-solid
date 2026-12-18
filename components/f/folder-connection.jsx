import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n30k0z4xd.css';
import '../../css/j/j1vs8bc9d.css';
import '../../css/q/qb5zndblc.css';
import '../../css/y/yatjxgr6k.css';
import '../../css/f/fpjmjab2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n30k0z4xd"/><path class="j1vs8bc9d"/><path class="qb5zndblc"/><path class="yatjxgr6k"/><path class="fpjmjab2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-connection"} {...others} />);
}

export default Component;
