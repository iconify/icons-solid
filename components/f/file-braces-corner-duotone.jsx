import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c-kt5bbmg.css';
import '../../css/m/mhfayk9ia.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/e/epmxn1buz.css';
import '../../css/d/d2m-v9k-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c-kt5bbmg"/><path class="mhfayk9ia"/><path class="boz1ay-3b"/><path class="epmxn1buz"/><path class="d2m-v9k-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-braces-corner-duotone"} {...others} />);
}

export default Component;
