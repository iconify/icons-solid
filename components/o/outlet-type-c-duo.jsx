import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b2mos61wy.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nyntozbkh.css';
import '../../css/x/xeohr_bxq.css';
import '../../css/b/bo1-jj6up.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b2mos61wy secondary"/><g class="dt0cm9dhy primary"><path class="nyntozbkh"/><path class="xeohr_bxq"/><path class="bo1-jj6up"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:outlet-type-c-duo"} {...others} />);
}

export default Component;
