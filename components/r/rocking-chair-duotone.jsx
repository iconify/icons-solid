import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pw2kpabds.css';
import '../../css/z/z06ysnb0y.css';
import '../../css/l/ly0g52wns.css';
import '../../css/f/fl2nivbxy.css';
import '../../css/g/gqlfidw8u.css';
import '../../css/h/htjr5fxeu.css';
import '../../css/s/s6sfi_bju.css';
import '../../css/c/c1bl7sb4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pw2kpabds"/><path class="z06ysnb0y"/><path class="ly0g52wns"/><path class="fl2nivbxy"/><path class="gqlfidw8u"/><path class="htjr5fxeu"/><path class="s6sfi_bju"/><path class="c1bl7sb4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rocking-chair-duotone"} {...others} />);
}

export default Component;
