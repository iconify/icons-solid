import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lrrigck8e.css';
import '../../css/n/nir1j8z8o.css';
import '../../css/b/bkl48cc0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="lrrigck8e"/><path class="nir1j8z8o"/><path class="bkl48cc0o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-classic-etc"} {...others} />);
}

export default Component;
