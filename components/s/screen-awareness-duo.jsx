import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wa6rl_b4v.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/njgx3qbqb.css';
import '../../css/b/b349loblx.css';
import '../../css/t/tmkq7we4y.css';
import '../../css/j/jqzu7ub6c.css';
import '../../css/o/o4zxkbbhh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary wa6rl_b4v"/><g class="dt0cm9dhy primary"><path class="njgx3qbqb"/><path class="b349loblx"/><path class="tmkq7we4y"/><path class="jqzu7ub6c"/><path class="o4zxkbbhh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:screen-awareness-duo"} {...others} />);
}

export default Component;
