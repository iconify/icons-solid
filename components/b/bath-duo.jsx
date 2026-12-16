import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zhi-7o1fd.css';
import '../../css/y/ypji87bgc.css';
import '../../css/y/yk281_pjt.css';
import '../../css/c/cgrp-jb3h.css';
import '../../css/z/z76aubr4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zhi-7o1fd"/><path class="ypji87bgc"/><path class="yk281_pjt"/><circle class="cgrp-jb3h wm-deco"/><circle class="wm-deco z76aubr4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bath-duo"} {...others} />);
}

export default Component;
