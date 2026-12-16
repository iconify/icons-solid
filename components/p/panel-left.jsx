import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wzh0ixbqb.css';
import '../../css/m/mb8gb_27u.css';
import '../../css/q/qn7odqb6c.css';
import '../../css/o/o5mmk05ij.css';
import '../../css/e/eccmmjw4l.css';
import '../../css/u/uk7ndnb4g.css';
import '../../css/i/iifqig7rj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow wzh0ixbqb"/><path class="mb8gb_27u"/><path class="qn7odqb6c"/><path class="o5mmk05ij"/><path class="eccmmjw4l wm-shine"/><path class="uk7ndnb4g wm-deco"/><path class="iifqig7rj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:panel-left"} {...others} />);
}

export default Component;
