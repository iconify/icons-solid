import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/ca5p4gt9v.css';
import '../../css/n/ngrp9cvhp.css';
import '../../css/s/sxs9sgcfc.css';
import '../../css/l/lchi3kbkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ca5p4gt9v"/><path class="ngrp9cvhp"/><path class="sxs9sgcfc"/><path class="lchi3kbkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-support-like-question-outline"} {...others} />);
}

export default Component;
