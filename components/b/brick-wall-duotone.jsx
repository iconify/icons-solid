import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/l/l517yxbln.css';
import '../../css/e/ezrvfbljl.css';
import '../../css/k/k21huqbqn.css';
import '../../css/y/yngda3bvc.css';
import '../../css/j/j835zw5-z.css';
import '../../css/t/tv8fpliqa.css';
import '../../css/k/kr30rdb2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="l517yxbln"/><path class="ezrvfbljl"/><path class="k21huqbqn"/><path class="yngda3bvc"/><path class="j835zw5-z"/><path class="tv8fpliqa"/><path class="kr30rdb2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:brick-wall-duotone"} {...others} />);
}

export default Component;
