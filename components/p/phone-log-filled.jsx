import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wxcjqubsy.css';
import '../../css/q/qqcdp76nz.css';
import '../../css/z/z4m8o347y.css';
import '../../css/i/iekj5_bcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wxcjqubsy"/><path class="qqcdp76nz"/><path class="z4m8o347y"/><path class="iekj5_bcj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-log-filled"} {...others} />);
}

export default Component;
