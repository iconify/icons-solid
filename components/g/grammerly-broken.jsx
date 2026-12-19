import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ih689acdm.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ih689acdm"/><path class="z-tmt_byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grammerly-broken"} {...others} />);
}

export default Component;
