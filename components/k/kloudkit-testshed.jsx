import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lmydowbfl.css';
import '../../css/w/wqdrl0bpa.css';
import '../../css/x/xyolhw_xr.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="lmydowbfl"/><path class="wqdrl0bpa"/><path class="xyolhw_xr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kloudkit-testshed"} {...others} />);
}

export default Component;
