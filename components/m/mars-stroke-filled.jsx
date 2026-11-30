import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c43wqzboz.css';
import '../../css/y/ytpgbmgat.css';
import '../../css/p/p0w_3-bvb.css';
import '../../css/c/c3147o8ct.css';
import '../../css/l/l1-42qb3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c43wqzboz"/><path class="ytpgbmgat"/><path class="p0w_3-bvb"/><path class="c3147o8ct"/><path class="l1-42qb3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mars-stroke-filled"} {...others} />);
}

export default Component;
