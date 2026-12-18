import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ig87xlj-z.css';
import '../../css/s/se93hcb2f.css';
import '../../css/e/e-jsvabtn.css';
import '../../css/z/zfetbtb2m.css';
import '../../css/j/jk40zmbpl.css';
import '../../css/s/sdluw0bgu.css';
import '../../css/a/ax151colq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ig87xlj-z"/><path class="se93hcb2f"/><path class="e-jsvabtn"/><path class="zfetbtb2m"/><path class="jk40zmbpl"/><path class="sdluw0bgu"/><path class="ax151colq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bicycle"} {...others} />);
}

export default Component;
