import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jdu6p6bsz.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o9hhfhb2z.css';
import '../../css/w/wdh-ts3gg.css';
import '../../css/z/zknkt558b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jdu6p6bsz secondary"/><g class="dt0cm9dhy primary"><path class="o9hhfhb2z"/><path class="wdh-ts3gg"/><path class="zknkt558b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:image-alt-text-duo"} {...others} />);
}

export default Component;
