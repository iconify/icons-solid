import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sclecccwj.css';
import '../../css/q/qyadnwbel.css';
import '../../css/s/s5eb9p0ha.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/i/i8wovcdil.css';
import '../../css/g/gl3o38_gx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sclecccwj"/><path class="qyadnwbel"/><path class="s5eb9p0ha"/><path class="ffs26fbkv"/><path class="i8wovcdil"/><path class="gl3o38_gx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:monitor-dot-filled"} {...others} />);
}

export default Component;
