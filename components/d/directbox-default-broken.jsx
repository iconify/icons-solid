import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uz25wwrpu.css';
import '../../css/e/efy-tglum.css';
import '../../css/g/gpbq6hvcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="uz25wwrpu"/><path class="efy-tglum"/><path class="gpbq6hvcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-default-broken"} {...others} />);
}

export default Component;
