import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zrvh6ubyg.css';
import '../../css/a/anm1_zbqw.css';
import '../../css/a/a2ip47biz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zrvh6ubyg"/><path class="anm1_zbqw"/><path class="a2ip47biz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-unread"} {...others} />);
}

export default Component;
