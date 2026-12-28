import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mv96rqb6c.css';
import '../../css/x/x1uj7nbcg.css';
import '../../css/w/wyf1-rb_t.css';
import '../../css/l/lb5rghbvy.css';
import '../../css/n/nifr2zxbh.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="mv96rqb6c"/><path class="x1uj7nbcg"/><path class="wyf1-rb_t"/><circle class="lb5rghbvy"/><path class="nifr2zxbh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kp-4x3"} {...others} />);
}

export default Component;
