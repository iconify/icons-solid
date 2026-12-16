import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ypih0ybee.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t3erilb4u.css';
import '../../css/d/d_tga5btx.css';
import '../../css/b/b9_kkgmbd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary ypih0ybee"/><g class="dt0cm9dhy primary"><path class="t3erilb4u"/><path class="d_tga5btx"/><path class="b9_kkgmbd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:clock-fast-duo"} {...others} />);
}

export default Component;
