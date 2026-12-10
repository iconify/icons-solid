import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mv96rqb6c.css';
import '../../css/x/x1uj7nbcg.css';
import '../../css/h/hjjyot6ak.css';
import '../../css/h/h88wzskax.css';
import '../../css/e/e1dd9tb0b.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="mv96rqb6c"/><path class="x1uj7nbcg"/><path class="hjjyot6ak"/><circle class="h88wzskax"/><path class="e1dd9tb0b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kp-4x3"} {...others} />);
}

export default Component;
