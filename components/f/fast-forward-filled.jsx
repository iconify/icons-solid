import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o8e_38b2k.css';
import '../../css/n/n6fizubqr.css';
import '../../css/w/wnj1er6uc.css';
import '../../css/u/uzga3ib4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o8e_38b2k"/><path class="n6fizubqr"/><path class="wnj1er6uc"/><path class="uzga3ib4v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fast-forward-filled"} {...others} />);
}

export default Component;
