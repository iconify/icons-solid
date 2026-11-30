import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ro602wbks.css';
import '../../css/p/pip6o0jix.css';
import '../../css/o/oz62puhki.css';
import '../../css/d/d_ii4bcca.css';
import '../../css/m/mytpkzbuv.css';
import '../../css/b/bv45j5bnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ro602wbks"/><path class="ro602wbks"/><path class="pip6o0jix"/><path class="oz62puhki"/><path class="d_ii4bcca"/><path class="mytpkzbuv"/><path class="bv45j5bnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dice-duotone"} {...others} />);
}

export default Component;
