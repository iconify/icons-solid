import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k0_u3wkgb.css';
import '../../css/g/gj5j6cbpo.css';
import '../../css/k/kday3ubtm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k0_u3wkgb"/><path class="gj5j6cbpo"/><path class="kday3ubtm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-favorite-2"} {...others} />);
}

export default Component;
