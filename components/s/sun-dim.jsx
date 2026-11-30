import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/byt38nbdd.css';
import '../../css/a/a_4t2xrfw.css';
import '../../css/v/vkffapb9w.css';
import '../../css/i/ic1umub1o.css';
import '../../css/s/s7gij7b-a.css';
import '../../css/s/s0klc34qs.css';
import '../../css/t/tmqa-cbln.css';
import '../../css/n/nskywvu5l.css';
import '../../css/j/jk1qwwigj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="byt38nbdd"/><path class="a_4t2xrfw"/><path class="vkffapb9w"/><path class="ic1umub1o"/><path class="s7gij7b-a"/><path class="s0klc34qs"/><path class="tmqa-cbln"/><path class="nskywvu5l"/><path class="jk1qwwigj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sun-dim"} {...others} />);
}

export default Component;
