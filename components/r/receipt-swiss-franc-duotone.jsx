import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/o/oio7uh0en.css';
import '../../css/k/koz7755_u.css';
import '../../css/l/lnqk7fb0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="oio7uh0en"/><path class="koz7755_u"/><path class="kgj-2cc9w"/><path class="lnqk7fb0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:receipt-swiss-franc-duotone"} {...others} />);
}

export default Component;
