import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iu_fn_5it.css';
import '../../css/p/p0annkkat.css';
import '../../css/r/r7wn7ovwv.css';
import '../../css/w/w5f-q5bst.css';
import '../../css/f/fn_h5ipyp.css';
import '../../css/e/eu0o8cboj.css';
import '../../css/p/p0cljabgn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="iu_fn_5it"/><path class="p0annkkat"/><path class="r7wn7ovwv"/><path class="w5f-q5bst"/><path class="fn_h5ipyp"/><path class="eu0o8cboj"/><path class="p0cljabgn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:building"} {...others} />);
}

export default Component;
