import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhs66acgm.css';
import '../../css/e/ecv3xmb4a.css';
import '../../css/d/deb93xm-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zhs66acgm"/><path class="ecv3xmb4a"/><path class="deb93xm-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-2-broken"} {...others} />);
}

export default Component;
