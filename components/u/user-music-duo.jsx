import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x_h-t5b8i.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/areqnkuhm.css';
import '../../css/o/o4kh3bfty.css';
import '../../css/l/lq4-wsmiv.css';
import '../../css/w/wnnricbqf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary x_h-t5b8i"/><g class="dt0cm9dhy primary"><path class="areqnkuhm"/><path class="o4kh3bfty"/><path class="lq4-wsmiv"/><path class="wnnricbqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:user-music-duo"} {...others} />);
}

export default Component;
