import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oyd-rectg.css';
import '../../css/d/d4md28ubz.css';
import '../../css/r/ry7qj1bpw.css';
import '../../css/o/ow0diuu1x.css';
import '../../css/z/z4-pbzbfm.css';
import '../../css/c/ceyplb27a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oyd-rectg"/><path class="d4md28ubz"/><path class="ry7qj1bpw"/><path class="ow0diuu1x"/><path class="z4-pbzbfm"/><path class="ceyplb27a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:eye-closed"} {...others} />);
}

export default Component;
