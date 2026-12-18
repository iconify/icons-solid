import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/badi6cbxt.css';
import '../../css/d/dmfwd0vcz.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="badi6cbxt"/><path class="dmfwd0vcz"/><line x1="9.25" x2="11.25" y1="12.75" y2="14.75"/><path class="hgmq58j-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:track-changes-check"} {...others} />);
}

export default Component;
