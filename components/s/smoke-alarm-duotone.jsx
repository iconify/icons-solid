import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mnv7exq9t.css';
import '../../css/g/g426vtbgx.css';
import '../../css/z/zxse5yb6f.css';
import '../../css/q/q7eiw1wgh.css';
import '../../css/b/b4dol-b-k.css';
import '../../css/g/gnvww2bqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mnv7exq9t"/><path class="g426vtbgx"/><path class="zxse5yb6f"/><path class="q7eiw1wgh"/><path class="b4dol-b-k"/><path class="g426vtbgx"/><path class="gnvww2bqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:smoke-alarm-duotone"} {...others} />);
}

export default Component;
