import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/ffrfe0bwv.css';
import '../../css/w/w65hh1wdu.css';
import '../../css/b/bjd69pzgo.css';
import '../../css/o/o0i2yebwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><ellipse class="ffrfe0bwv wm-k"/><path class="w65hh1wdu wm-k"/><path class="bjd69pzgo wm-s"/><path class="o0i2yebwo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lunar-drum"} {...others} />);
}

export default Component;
