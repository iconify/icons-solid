import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nmabhdc4u.css';
import '../../css/j/jpfw8u95b.css';
import '../../css/k/kxtfukbcj.css';
import '../../css/x/xk5f1kbxn.css';
import '../../css/i/i09hr_mwi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nmabhdc4u"/><path class="jpfw8u95b"/><circle class="kxtfukbcj"/><circle class="xk5f1kbxn"/><path class="i09hr_mwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:steam-train"} {...others} />);
}

export default Component;
