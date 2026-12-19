import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/ptmyzmtfe.css';
import '../../css/w/we_qcx-bt.css';
import '../../css/r/ri2porsgb.css';
import '../../css/c/cb5rhkgto.css';
import '../../css/e/e-1gc11na.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ptmyzmtfe"/><path class="we_qcx-bt"/><path class="ri2porsgb"/><path class="cb5rhkgto"/><path class="e-1gc11na"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chrome-broken"} {...others} />);
}

export default Component;
