import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/i/ia12iv2-j.css';
import '../../css/k/kl9vv3e1t.css';
import '../../css/o/oz62puhki.css';
import '../../css/v/vh0domalz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="asi6h5wiw"/><path class="ia12iv2-j"/><path class="kl9vv3e1t"/><path class="oz62puhki"/><path class="vh0domalz"/><path class="asi6h5wiw"/><path class="ia12iv2-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:computer-duotone"} {...others} />);
}

export default Component;
