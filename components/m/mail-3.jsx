import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xlg8zrbeu.css';
import '../../css/a/adfhq-b4v.css';
import '../../css/f/f4lyuobth.css';
import '../../css/n/ndyr_vseo.css';
import '../../css/s/smimb8itv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="xlg8zrbeu"/><path class="adfhq-b4v"/><path class="f4lyuobth"/><path class="ndyr_vseo"/><path class="smimb8itv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-3"} {...others} />);
}

export default Component;
