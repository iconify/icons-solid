import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qvnq-4bzg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aw4yrvbvo.css';
import '../../css/i/iyuyisvdv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qvnq-4bzg secondary"/><g class="dt0cm9dhy primary"><path class="aw4yrvbvo"/><path class="iyuyisvdv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:conjunction-duo"} {...others} />);
}

export default Component;
