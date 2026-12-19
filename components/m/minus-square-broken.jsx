import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnmy3ubve.css';
import '../../css/c/cgo5e-bwh.css';
import '../../css/g/gre1xx5ji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lnmy3ubve"/><path class="cgo5e-bwh"/><path class="gre1xx5ji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:minus-square-broken"} {...others} />);
}

export default Component;
