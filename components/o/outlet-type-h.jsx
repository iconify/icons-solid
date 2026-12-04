import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lsyu_dbev.css';
import '../../css/y/yqin_fv1h.css';
import '../../css/c/cw2ofabze.css';
import '../../css/y/yi7mi8bde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lsyu_dbev"/><path class="yqin_fv1h"/><path class="cw2ofabze"/><path class="yi7mi8bde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:outlet-type-h"} {...others} />);
}

export default Component;
