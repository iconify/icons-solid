import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ad68mcbhs.css';
import '../../css/u/uxatdibyf.css';
import '../../css/w/wbzgiwbki.css';
import '../../css/e/ert_ztnnz.css';
import '../../css/h/hsf3a8bxx.css';
import '../../css/m/m-pv7yp7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ad68mcbhs"/><path class="uxatdibyf"/><path class="wbzgiwbki"/><path class="ert_ztnnz"/><path class="hsf3a8bxx"/><path class="m-pv7yp7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:divide-duotone"} {...others} />);
}

export default Component;
