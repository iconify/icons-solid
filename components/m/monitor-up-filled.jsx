import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/aj-385e2w.css';
import '../../css/u/u0nj0mb2n.css';
import '../../css/m/m991pvdqn.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/g/gl3o38_gx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG7B4Mjd4D" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="aj-385e2w"/><path class="u0nj0mb2n"/></mask><g mask="url(#SVG7B4Mjd4D)"><path class="m991pvdqn"/><path class="j8_7_znbm"/></g><path class="ffs26fbkv"/><path class="gl3o38_gx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:monitor-up-filled"} {...others} />);
}

export default Component;
