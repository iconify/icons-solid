import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bv5jne_7b.css';
import '../../css/m/ma073nbaz.css';
import '../../css/u/uj4jcn_-m.css';
import '../../css/m/mxzk029nb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bv5jne_7b"/><path class="ma073nbaz"/><path class="uj4jcn_-m"/><path class="mxzk029nb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:person"} {...others} />);
}

export default Component;
