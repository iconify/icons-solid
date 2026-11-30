import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/kk2ocx9kp.css';
import '../../css/q/qkk06bbmc.css';
import '../../css/m/m991pvdqn.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/g/gl3o38_gx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGbmYsxcbV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kk2ocx9kp"/><path class="qkk06bbmc"/></mask><g mask="url(#SVGbmYsxcbV)"><path class="m991pvdqn"/><path class="j8_7_znbm"/></g><path class="ffs26fbkv"/><path class="gl3o38_gx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:monitor-pause-filled"} {...others} />);
}

export default Component;
